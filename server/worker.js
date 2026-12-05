import {registerProfile,findEmailUser,requestReset,resetPassword,mailReady,TERMS as ACADEMY_TERMS_VERSION,PRIVACY as ACADEMY_PRIVACY_VERSION} from './identity.js';
import {paymentWebhook} from './academy/mercadopago.js';
import {academyAPI} from './academy.js';
import {ownerSetupStatus,createPrivateOwner} from './owner-setup.js';
import {blankState,normalizeState} from '../public/core.js';
import {ApiError,fail,readJSON,username,validatePassword,passwordHash,same,sha256,token,now,businessDay,sessionCookie,secureHeaders} from './security.js';
import {publicProviders,chooseProvider,invokeProvider,resolveProviderModel,validateProviderForRequest} from './providers.js';

const TERMS_VERSION='2026-11-29-preview';
const authReady=env=>Boolean(env.DB && typeof env.AUTH_PEPPER==='string' && env.AUTH_PEPPER.length>=32);
// Conta gratuita tem revisão própria, sem liberar contratos pagos ou certificados.
const registrationReady=env=>authReady(env)&&env.AUTH_REGISTRATION_ENABLED==='true'&&(env.LEGAL_READY==='true'||(env.ACADEMY_REGISTRATION_TERMS_VERSION===ACADEMY_TERMS_VERSION&&env.ACADEMY_REGISTRATION_PRIVACY_VERSION===ACADEMY_PRIVACY_VERSION))&&Boolean(env.OPERATOR_NAME&&env.OPERATOR_CONTACT);
const admin=(user,env)=>Boolean(env.ADMIN_USER_ID&&user.id===env.ADMIN_USER_ID);
const reply=(data,status=200,cookie)=>{const headers=secureHeaders(new Headers({'Content-Type':'application/json; charset=utf-8'}),true);if(cookie)headers.set('Set-Cookie',cookie);return new Response(JSON.stringify(data),{status,headers});};
const statement=(env,sql,...args)=>env.DB.prepare(sql).bind(...args);
async function rate(env,key,limit,period=900){
  const window=Math.floor(now()/period),bucket=await sha256(env.AUTH_PEPPER+'\0'+key+'\0'+window);
  const row=await statement(env,'INSERT INTO attempts(bucket,count,expires_at) VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET count=count+1 RETURNING count',bucket,now()+period*2).first();
  if(row.count>limit)fail(429,'Muitas tentativas. Aguarde antes de tentar novamente.');
}
async function sessionUser(request,env){
  const raw=(request.headers.get('cookie')||'').split(';').map(v=>v.trim()).find(v=>v.startsWith('__Host-bnia-session='))?.slice(20);
  if(!raw||!/^[a-f0-9]{64}$/.test(raw))return null;
  return statement(env,'SELECT u.id,u.username,u.credits FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>?',await sha256(raw),now()).first();
}
async function openSession(env,userId){const raw=token();await statement(env,'INSERT INTO sessions(token_hash,user_id,expires_at) VALUES (?,?,?)',await sha256(raw),userId,now()+43200).run();return sessionCookie(raw);}
const userInfo=(user,env)=>({id:user.id,username:user.username,credits:user.credits,admin:admin(user,env)});
const recoveryHash=(env,code)=>sha256(env.AUTH_PEPPER+'\0recovery\0'+code);
async function cleanup(env){await env.DB.batch([statement(env,'DELETE FROM sessions WHERE expires_at<?',now()),statement(env,'DELETE FROM attempts WHERE expires_at<?',now()),statement(env,'UPDATE ai_requests SET result_json=NULL WHERE created_at<? AND result_json IS NOT NULL',now()-86400),statement(env,'DELETE FROM ai_requests WHERE created_at<?',now()-90*86400)]);}

export async function api(request,env,ctx={},upstream=fetch){
  const url=new URL(request.url),path=url.pathname,method=request.method;
  if(path==='/api/academy/payments/mercadopago/webhook'&&method==='POST')return paymentWebhook(request,env,upstream);
  if(method!=='GET'&&method!=='HEAD'){
    if(request.headers.get('origin')!==url.origin)fail(403,'Origem não autorizada.');
    const site=request.headers.get('sec-fetch-site');if(site&&site!=='same-origin'&&site!=='none')fail(403,'Solicitação externa bloqueada.');
  }
  if(path.startsWith('/api/academy/'))return academyAPI(request,env,authReady(env)?await sessionUser(request,env):null,rate);
  if(path==='/api/status'&&method==='GET')return reply({version:'0.3.0',authEnabled:authReady(env),registrationEnabled:registrationReady(env),passwordResetAvailable:mailReady(env),providers:authReady(env)?publicProviders(env):[],paymentsEnabled:false,termsVersion:TERMS_VERSION,academyTermsVersion:ACADEMY_TERMS_VERSION,academyPrivacyVersion:ACADEMY_PRIVACY_VERSION,operator:env.OPERATOR_NAME&&env.OPERATOR_CONTACT?{name:env.OPERATOR_NAME,contact:env.OPERATOR_CONTACT}:null});
  if(!authReady(env))fail(503,'Contas indisponíveis: banco de dados e configuração segura ainda não foram ativados.');
  if(path==='/api/setup/status'&&method==='GET')return reply(await ownerSetupStatus(env));
  if(path==='/api/setup/owner'&&method==='POST'){
    await rate(env,'owner-setup:'+request.headers.get('cf-connecting-ip'),5);
    return reply(await createPrivateOwner(request,env),201);
  }
  if(['/api/auth/signup','/api/auth/request-reset','/api/auth/reset-password'].includes(path)&&method==='POST'){
    await rate(env,'identity:'+request.headers.get('cf-connecting-ip'),8);
    if(path==='/api/auth/signup'){if(!registrationReady(env))fail(403,'Novos cadastros aguardam liberação.');return reply(await registerProfile(request,env),201);}
    if(path==='/api/auth/request-reset')return reply(await requestReset(request,env,upstream));
    return reply(await resetPassword(request,env));
  }
  if(path.startsWith('/api/auth/')&&method==='POST'){
    await rate(env,'ip:'+request.headers.get('cf-connecting-ip'),15);
    const body=await readJSON(request,4096);
    if(path==='/api/auth/logout'){
      const raw=(request.headers.get('cookie')||'').split(';').map(v=>v.trim()).find(v=>v.startsWith('__Host-bnia-session='))?.slice(20);
      if(raw)await statement(env,'DELETE FROM sessions WHERE token_hash=?',await sha256(raw)).run();
      return reply({ok:true},200,sessionCookie('',true));
    }
    const emailLogin=path==='/api/auth/login'&&String(body.username||'').includes('@');
    const name=emailLogin?String(body.username).trim().toLowerCase():username(body.username);await rate(env,'user:'+name,10);
    const password=validatePassword(body.password);
    if(path==='/api/auth/register'){
      if(!registrationReady(env)||env.AUTH_PROFILE_REQUIRED==='true')fail(403,'Use a página de cadastro completo.');
      if(body.acceptTerms!==true)fail(400,'Leia e aceite as condições e a política de dados.');
      const salt=token(),recoveryCode=token(),userId=crypto.randomUUID(),hash=await passwordHash(password,salt,env.AUTH_PEPPER);
      try{
        const maxUsers=Math.max(1,Math.min(1000,Number(env.MAX_USERS)||100));
        const created=await statement(env,'INSERT INTO users(id,username,password_hash,salt,recovery_hash,created_at,terms_version) SELECT ?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM users) < ? RETURNING id',userId,name,hash,salt,await recoveryHash(env,recoveryCode),now(),TERMS_VERSION,maxUsers).first();
        if(!created)fail(403,'Limite de cadastros atingido.');
      }catch(error){if(error instanceof ApiError)throw error;fail(409,'Não foi possível cadastrar este usuário. Escolha outro nome ou tente entrar.');}
      return reply({user:{id:userId,username:name,credits:0,admin:admin({id:userId},env)},recoveryCode},201,await openSession(env,userId));
    }
    const user=emailLogin?await findEmailUser(env,name):await statement(env,'SELECT * FROM users WHERE username=?',name).first();
    if(path==='/api/auth/login'){
      const hash=await passwordHash(password,user?.salt||'00000000000000000000000000000000',env.AUTH_PEPPER);
      if(!user||!same(hash,user.password_hash))fail(401,'Usuário ou senha inválidos.');
      ctx.waitUntil?.(cleanup(env).catch(()=>{}));
      return reply({user:userInfo(user,env)},200,await openSession(env,user.id));
    }
    if(path==='/api/auth/recover'){
      const code=typeof body.recoveryCode==='string'?body.recoveryCode.trim():'';
      if(!user||code.length!==64||!same(await recoveryHash(env,code),user.recovery_hash))fail(401,'Usuário ou código de recuperação inválidos.');
      const salt=token(),replacement=token(),hash=await passwordHash(password,salt,env.AUTH_PEPPER);
      const update=statement(env,'UPDATE users SET password_hash=?,salt=?,recovery_hash=? WHERE id=? AND recovery_hash=?',hash,salt,await recoveryHash(env,replacement),user.id,user.recovery_hash);
      const results=await env.DB.batch([update,statement(env,'DELETE FROM sessions WHERE user_id=? AND EXISTS(SELECT 1 FROM users WHERE id=? AND recovery_hash=?)',user.id,user.id,await recoveryHash(env,replacement))]);
      if(!results[0].meta.changes)fail(409,'Este código já foi usado.');
      return reply({user:userInfo(user,env),recoveryCode:replacement},200,await openSession(env,user.id));
    }
    fail(404,'Operação não encontrada.');
  }
  const user=await sessionUser(request,env);
  if(path==='/api/me'&&method==='GET')return reply({user:user?userInfo(user,env):null});
  if(!user)fail(401,'Entre na sua conta para continuar.');
  if(path==='/api/state'&&method==='GET'){
    const row=await statement(env,'SELECT data,revision FROM workspaces WHERE user_id=?',user.id).first();
    return reply({state:row?JSON.parse(row.data):blankState(),revision:row?.revision||0});
  }
  if(path==='/api/state'&&method==='PUT'){
    const body=await readJSON(request);
    if(!Number.isSafeInteger(body.revision)||body.revision<0)fail(400,'Versão dos dados inválida.');
    let data;try{data=JSON.stringify(normalizeState(body.state));}catch(error){fail(400,error.message);}
    let row;
    if(body.revision===0)row=await statement(env,'INSERT INTO workspaces(user_id,data,revision,updated_at) VALUES (?,?,1,?) ON CONFLICT(user_id) DO NOTHING RETURNING revision',user.id,data,now()).first();
    else row=await statement(env,'UPDATE workspaces SET data=?,revision=revision+1,updated_at=? WHERE user_id=? AND revision=? RETURNING revision',data,now(),user.id,body.revision).first();
    if(!row)fail(409,'Os dados mudaram em outra aba ou dispositivo. Recarregue antes de salvar.');
    return reply({revision:row.revision});
  }
  if(path==='/api/usage'&&method==='GET'){
    const totals=await statement(env,"SELECT COUNT(*) AS calls,COALESCE(SUM(input_tokens),0) AS inputTokens,COALESCE(SUM(output_tokens),0) AS outputTokens FROM ai_requests WHERE user_id=? AND day=?",user.id,businessDay()).first();
    return reply({credits:user.credits,...totals,paymentsEnabled:false});
  }
  if(path==='/api/requests'&&method==='GET'){
    const {results}=await statement(env,'SELECT id,provider,model,status,created_at FROM ai_requests WHERE user_id=? ORDER BY created_at DESC LIMIT 50',user.id).all();
    return reply({requests:results});
  }
  if(path.startsWith('/api/requests/')&&method==='GET'){
    const row=await statement(env,'SELECT result_json,created_at FROM ai_requests WHERE id=? AND user_id=?',path.slice('/api/requests/'.length),user.id).first();
    if(!row?.result_json||row.created_at<now()-86400)fail(404,'Resposta indisponível ou prazo de recuperação encerrado.');
    return reply(JSON.parse(row.result_json));
  }
  if(path==='/api/chat'&&method==='POST'){
    const body=await readJSON(request,80000);
    if(typeof body.requestId!=='string'||!/^[a-zA-Z0-9-]{16,80}$/.test(body.requestId))fail(400,'Identificador da solicitação inválido.');
    if(!Array.isArray(body.messages)||!body.messages.length||body.messages.length>30)fail(400,'Envie de 1 a 30 mensagens.');
    let total=0;const messages=body.messages.map(m=>{if(!m||!['user','assistant','system'].includes(m.role)||typeof m.content!=='string')fail(400,'Mensagem inválida.');total+=m.content.length;return {role:m.role,content:m.content};});
    if(total>16000)fail(413,'O contexto deve ter até 16 mil caracteres.');
    if(messages.at(-1).role!=='user')fail(400,'A última mensagem deve ser uma solicitação do usuário.');
    if(!Array.isArray(body.allowedProviders)||!body.allowedProviders.every(p=>typeof p==='string'))fail(400,'Autorize os fornecedores de destino.');
    const hash=await sha256(JSON.stringify({messages,model:body.model,allowedProviders:body.allowedProviders}));
    const previous=await statement(env,'SELECT user_id,request_hash,status,result_json FROM ai_requests WHERE id=?',body.requestId).first();
    if(previous){if(previous.user_id!==user.id||previous.request_hash!==hash)fail(409,'Identificador já utilizado para outra solicitação.');if(previous.result_json)return reply({...JSON.parse(previous.result_json),replayed:true});fail(409,'Solicitação já registrada. Consulte o histórico antes de tentar novamente.');}
    const {provider,reason}=chooseProvider(env,body.model,body.allowedProviders,messages.at(-1).content);
    const day=businessDay(),model=resolveProviderModel(provider,env);
    await rate(env,'chat:'+user.id,10,60);
    await validateProviderForRequest(provider,env,upstream);
    const reserved=await statement(env,'INSERT INTO ai_requests(id,user_id,request_hash,provider,model,created_at,day) SELECT ?,?,?,?,?,?,? WHERE (SELECT credits FROM users WHERE id=?) >= 1 AND (SELECT COUNT(*) FROM ai_requests WHERE day=?) < ? RETURNING id',body.requestId,user.id,hash,provider.id,model,now(),day,user.id,day,Number(env.MAX_AI_CALLS_PER_DAY)).first();
    if(!reserved)fail(402,'Créditos insuficientes ou limite diário global atingido. Nenhuma chamada foi enviada.');
    try{
      const result={...await invokeProvider(provider,env,messages,upstream),requestId:body.requestId,reason};
      await statement(env,"UPDATE ai_requests SET status='complete',result_json=?,input_tokens=?,output_tokens=? WHERE id=?",JSON.stringify(result),result.inputTokens,result.outputTokens,body.requestId).run();
      return reply(result);
    }catch(error){await statement(env,"UPDATE ai_requests SET status='failed' WHERE id=?",body.requestId).run();if(error instanceof ApiError)throw error;fail(502,'Falha ou tempo limite no fornecedor. Não houve nova tentativa automática.');}
  }
  if(path==='/api/account/recovery'&&method==='POST'){
    await rate(env,'new-recovery:'+user.id,5);
    const body=await readJSON(request,4096),record=await statement(env,'SELECT * FROM users WHERE id=?',user.id).first();
    if(!record||!same(await passwordHash(validatePassword(body.password),record.salt,env.AUTH_PEPPER),record.password_hash))fail(401,'Senha inválida.');
    const recoveryCode=token();
    const changed=await statement(env,'UPDATE users SET recovery_hash=? WHERE id=? AND password_hash=?',await recoveryHash(env,recoveryCode),user.id,record.password_hash).run();
    if(!changed.meta.changes)fail(409,'A conta mudou durante a operação. Entre novamente.');
    return reply({recoveryCode});
  }
  if(path==='/api/account'&&method==='DELETE'){
    const body=await readJSON(request,4096),record=await statement(env,'SELECT * FROM users WHERE id=?',user.id).first();
    await rate(env,'delete:'+user.id,5);
    if(!same(await passwordHash(validatePassword(body.password),record.salt,env.AUTH_PEPPER),record.password_hash))fail(401,'Senha inválida.');
    await statement(env,'DELETE FROM users WHERE id=?',user.id).run();return reply({ok:true},200,sessionCookie('',true));
  }
  if(path==='/api/admin/users'&&method==='GET'){
    if(!admin(user,env))fail(403,'Acesso administrativo negado.');
    const {results}=await statement(env,'SELECT id,username,credits,created_at FROM users ORDER BY created_at DESC LIMIT 1000').all();
    return reply({users:results,globalDailyLimit:Number(env.MAX_AI_CALLS_PER_DAY)||0,providers:publicProviders(env)});
  }
  if(path==='/api/admin/credits'&&method==='POST'){
    if(!admin(user,env))fail(403,'Acesso administrativo negado.');
    const body=await readJSON(request,4096);
    if(typeof body.userId!=='string'||!Number.isInteger(body.amount)||body.amount<1||body.amount>1000)fail(400,'Informe usuário e quantidade de 1 a 1000 chamadas.');
    const target=await statement(env,'SELECT id FROM users WHERE id=?',body.userId).first();if(!target)fail(404,'Usuário não encontrado.');
    await env.DB.batch([statement(env,'UPDATE users SET credits=credits+? WHERE id=?',body.amount,body.userId),statement(env,'INSERT INTO credit_events(id,actor_id,user_id,amount,created_at) VALUES (?,?,?,?,?)',crypto.randomUUID(),user.id,body.userId,body.amount,now())]);
    return reply({ok:true});
  }
  fail(404,'Operação não encontrada.');
}

export default {
  async fetch(request,env,ctx){
    const rawPath=new URL(request.url).pathname,path=rawPath.replace(/\/{2,}/g,'/');
    try{
      if(rawPath.includes('%')){let decoded;try{decoded=decodeURIComponent(rawPath);}catch{fail(400,'Endereço inválido.');}if(decoded.toLowerCase().startsWith('/academia/'))fail(400,'Endereço não canônico.');}
      if(path==='/api'||path.startsWith('/api/'))return await api(request,env,ctx);
      if(path.toLowerCase()==='/academia/simulator.js'){
        const user=authReady(env)?await sessionUser(request,env):null;
        if(!user)fail(401,'Entre para continuar.');
        const subscribed=user.id===env.ADMIN_USER_ID||Boolean(await statement(env,'SELECT user_id FROM academy_subscriptions WHERE user_id=? AND active_until>?',user.id,now()).first());
        if(!subscribed)fail(403,'Recurso exclusivo para assinantes ativos.');
      }
      if(/^\/academia\/sgi-2026\/(?:course\.json|modulo[0-9]+-revisao\.(?:json|pdf)|curso-completo-revisao\.pdf)$/i.test(path)){const person=authReady(env)?await sessionUser(request,env):null;if(!person)return reply({error:'Entre na conta administrativa para revisar o manuscrito completo.'},401);if(!admin(person,env))return reply({error:'Manuscrito em revisão. Acesso comercial ainda não liberado.'},403);}
      const response=await env.ASSETS.fetch(request);return new Response(response.body,{status:response.status,statusText:response.statusText,headers:secureHeaders(new Headers(response.headers))});
    }catch(error){return reply({error:error instanceof ApiError?error.message:'Serviço temporariamente indisponível. Tente novamente mais tarde.'},error instanceof ApiError?error.status:503);}
  }
};
