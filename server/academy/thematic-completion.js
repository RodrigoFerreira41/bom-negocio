import {newThematicPilot} from '../../public/academia/thematic-pilot-data.js';
import {freeCertificateRight} from './free-certificate.js';
import {paidCertificateWindow} from './certificate-window.js';
import {fail,readJSON,now,token} from '../security.js';
import {studentIdentity,seal} from '../identity.js';
import {hazid} from './hazid-config.js';
import {mercadoPagoAPI,checkoutURL,secretReady} from './mercadopago.js';
const sql=(env,query,...args)=>env.DB.prepare(query).bind(...args);
export async function thematicEligibility(env,user,config=hazid){
 const prefix=config.prefix||'ACADEMY_HAZID',entitlements=newThematicPilot(config.id)?'academy_new_thematic_entitlements':config.id==='qsms-007'?'academy_eightd_entitlements':config.id==='qsms-006'?'academy_porques_entitlements':config.id==='qsms-005'?'academy_ishikawa_entitlements':'academy_thematic_entitlements';
 const id=config.id,edition=config.edition,reasons=[];
 const enrolled=await sql(env,'SELECT enrolled_at FROM academy_thematic_enrollments WHERE user_id=? AND course_id=? AND edition=?',user.id,id,edition).first();
 if(!enrolled)reasons.push('Matrícula do curso pendente.');
 const read=await sql(env,'SELECT COUNT(*) AS total FROM academy_thematic_pages WHERE user_id=? AND course_id=? AND edition=?',user.id,id,edition).first();
 if(read.total!==150)reasons.push('Leituras do curso pendentes.');
 const modules=(await sql(env,'SELECT module,MAX(grade) AS grade FROM academy_thematic_attempts WHERE user_id=? AND course_id=? AND edition=? GROUP BY module',user.id,id,edition).all()).results;
 const average=modules.length===10?modules.reduce((s,x)=>s+x.grade,0)/10:null;
 if(average===null||average<7)reasons.push('Aprovação teórica do curso pendente.');
 const practice=await sql(env,'SELECT grade,critical_failure,reviewed_at FROM academy_thematic_practices WHERE user_id=? AND course_id=? AND edition=? ORDER BY created_at DESC,id DESC LIMIT 1',user.id,id,edition).first();
 if(!practice?.reviewed_at||practice.grade===null||practice.grade<70||practice.critical_failure)reasons.push('Aprovação prática do curso pendente.');
 const academicEligible=reasons.length===0;
 const right=await sql(env,`SELECT 1 AS ok FROM ${entitlements} WHERE user_id=? AND course_id=? AND edition=? AND active=1`,user.id,id,edition).first();
 const freeRight=!right&&await freeCertificateRight(env,user,id,edition);
 if(!right&&!freeRight)reasons.push('Pagamento do certificado deste curso ainda não confirmado.');
 const paymentFamily=newThematicPilot(config.id)?'new-thematic':config.id==='qsms-007'?'eightd':config.id==='qsms-006'?'porques':config.id==='qsms-005'?'ishikawa':'hazid';
 const window=right?await paidCertificateWindow(env,user.id,id,edition,paymentFamily):null;
 if(window&&!window.ready)reasons.push(window.reason);
 if(env[prefix+'_RELEASE_APPROVED']!=='true'||env[prefix+'_HOURS_VALIDATED']!==String(config.hours)||env.LEGAL_READY!=='true')reasons.push('Validação final da edição pendente.');
 if(![env.ACADEMY_ISSUER_NAME,env.ACADEMY_SIGNATORY_NAME].every(x=>typeof x==='string'&&x.trim().length>=3&&x.length<=120))reasons.push('Emissor e responsável pela emissão pendentes.');
 const checkoutAvailable=academicEligible&&!right&&!freeRight&&secretReady(env)&&env.MP_ENVIRONMENT==='production'&&env[prefix+'_PAYMENTS_ENABLED']==='true'&&env[prefix+'_PAYMENT_VALIDATED']==='true'&&env[prefix+'_RELEASE_APPROVED']==='true'&&env[prefix+'_HOURS_VALIDATED']===String(config.hours)&&env.LEGAL_READY==='true';
 return {checkoutAvailable,academicEligible,certificateEligible:reasons.length===0,reasons,theoryAverage:average,practiceGrade:practice?.grade??null,hasPaymentRight:Boolean(right),hasFreeRight:Boolean(freeRight),certificateReleaseAt:window?.releaseAt??null};
}
export async function thematicCheckout(request,env,user,state,fetcher=fetch,config=hazid){
 const prefix=config.prefix||'ACADEMY_HAZID',intents=newThematicPilot(config.id)?'academy_new_thematic_payment_intents':config.id==='qsms-007'?'academy_eightd_payment_intents':config.id==='qsms-006'?'academy_porques_payment_intents':config.id==='qsms-005'?'academy_ishikawa_payment_intents':'academy_thematic_payment_intents';
 if(!state.academicEligible)fail(403,'Conclua os requisitos acadêmicos antes de solicitar o certificado.');
 if(await freeCertificateRight(env,user,config.id,config.edition))fail(409,'O certificado deste curso pode usar sua gratuidade por CPF. Solicite a emissão sem pagamento.');
 if(state.hasPaymentRight)fail(409,'Direito de emissão já confirmado.');
 if(!secretReady(env)||env.MP_ENVIRONMENT!=='production'||env[prefix+'_PAYMENTS_ENABLED']!=='true'||env[prefix+'_PAYMENT_VALIDATED']!=='true'||env[prefix+'_RELEASE_APPROVED']!=='true'||env[prefix+'_HOURS_VALIDATED']!==String(config.hours)||env.LEGAL_READY!=='true')fail(503,'Pagamento do certificado aguarda configuração e validação financeira.');
 const b=(await readJSON(request,2000))??{},method=b.paymentMethod,key=request.headers.get('Idempotency-Key')||'';
 if(!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(key)||!['pix','credit_card','boleto'].includes(method)||Object.keys(b).some(k=>k!=='paymentMethod'))fail(400,'Pedido de certificado inválido.');
 const base=env.ACADEMY_PUBLIC_ORIGIN;
 if(!['https://bomnegocioia.com.br','https://www.bomnegocioia.com.br'].includes(base))fail(503,'Origem de pagamento não confirmada.');
 const id=crypto.randomUUID(),inserted=await sql(env,`INSERT INTO ${intents}(id,user_id,course_id,edition,total_cents,currency,live_mode,idempotency_key,status,created_at) VALUES(?,?,?, ?,3000,'BRL',1,?,'creating',?) ON CONFLICT(user_id,idempotency_key) DO NOTHING RETURNING id`,id,user.id,config.id,config.edition,key,now()).first();
 if(!inserted){const prior=await sql(env,`SELECT checkout_url,status FROM ${intents} WHERE user_id=? AND idempotency_key=?`,user.id,key).first();if(prior?.checkout_url&&prior.status==='pending')return {url:checkoutURL(prior.checkout_url,false)};fail(409,'Tentativa em conciliação. Consulte seu histórico antes de reenviar.');}
 const type=method==='pix'?'bank_transfer':method==='boleto'?'ticket':'credit_card';
 const preference=await mercadoPagoAPI(env,'/checkout/preferences','POST',{items:[{id:config.id+'-certificate',title:'Certificado opcional - '+config.title,quantity:1,currency_id:'BRL',unit_price:30}],external_reference:id,metadata:{intent_id:id,course_id:config.id,edition:config.edition},back_urls:{success:base+'/academia/cursos/'+config.id+'/previa/leitor/',pending:base+'/academia/cursos/'+config.id+'/previa/leitor/',failure:base+'/academia/cursos/'+config.id+'/previa/leitor/'},notification_url:base+'/api/academy/payments/mercadopago/webhook',payment_methods:{installments:1,default_payment_method_id:method==='pix'?'pix':undefined,excluded_payment_types:['ticket','atm','debit_card','credit_card','bank_transfer'].filter(x=>x!==type).map(id=>({id}))},expires:true,expiration_date_from:new Date((now()-60)*1000).toISOString(),expiration_date_to:new Date((now()+86400)*1000).toISOString()},fetcher);
 if(String(preference.collector_id)!==env.MP_COLLECTOR_ID||typeof preference.id!=='string')fail(503,'Recebedor do pagamento não confirmado.');
 const url=checkoutURL(preference.init_point,false);
 await sql(env,`UPDATE ${intents} SET preference_id=?,checkout_url=?,status='pending' WHERE id=? AND status='creating'`,preference.id,url,id).run();return {id,url};
}
export async function thematicCertificate(env,user,state,config=hazid){
 state=await thematicEligibility(env,user,config);
 if(!state.certificateEligible)fail(403,state.reasons.join(' '));
 const identity=await studentIdentity(env,user);if(!identity)fail(403,'Complete seus dados de identificação antes da emissão.');
 const date=new Date().toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'}),id=crypto.randomUUID();
 const snapshot={studentName:identity.name,cpf:identity.cpf,title:config.title,edition:config.edition,hours:config.hours,date,completionDate:date,modality:'On-line',badgeLabel:config.badgeLabel||'HAZID',disciplines:config.disciplines||['Identificação de perigos','Cenários e barreiras','Análise de riscos','Prática offshore'],issuer:env.ACADEMY_ISSUER_NAME,signatory:env.ACADEMY_SIGNATORY_NAME,syllabus:config.modules.map(m=>m.title),syllabusDetails:config.modules.map(m=>({title:m.title,lessons:[m.objective]})),code:token()};
 const freeRight=state.hasFreeRight?await freeCertificateRight(env,user,config.id,config.edition):null;
 if(state.hasFreeRight&&!freeRight)fail(409,'A gratuidade já foi utilizada. Atualize a situação do certificado.');
 const sealed='sealed:'+await seal(env,JSON.stringify(snapshot));
 if(freeRight){
  // D1 executa o lote em transação: requisições concorrentes não emitem dois cursos grátis.
  await env.DB.batch([
   sql(env,'INSERT OR IGNORE INTO academy_free_certificates(cpf_hash,user_id,course_id,edition,granted_at) VALUES(?,?,?,?,?)',freeRight.cpfHash,user.id,config.id,config.edition,now()),
   sql(env,`INSERT INTO academy_certificates(id,code,user_id,course_id,edition,snapshot_json,issued_at)
    SELECT ?,?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM academy_free_certificates WHERE cpf_hash=? AND user_id=? AND course_id=? AND edition=?)
    ON CONFLICT(user_id,course_id,edition) DO NOTHING`,id,snapshot.code,user.id,config.id,config.edition,sealed,now(),freeRight.cpfHash,user.id,config.id,config.edition)
  ]);
 }else{
 await sql(env,'INSERT INTO academy_certificates(id,code,user_id,course_id,edition,snapshot_json,issued_at) VALUES(?,?,?,?,?,?,?) ON CONFLICT(user_id,course_id,edition) DO NOTHING',id,snapshot.code,user.id,config.id,config.edition,sealed,now()).run();
 }
 const row=await sql(env,'SELECT id FROM academy_certificates WHERE user_id=? AND course_id=? AND edition=? AND revoked_at IS NULL',user.id,config.id,config.edition).first();
 if(!row)fail(409,'Certificado indisponível. Consulte a instituição.');return {id:row.id,url:'/api/academy/certificates/'+row.id+'.pdf'};
}
