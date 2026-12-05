import {paidCertificateWindow} from './academy/certificate-window.js';
import {thematicAPI} from './academy/thematic.js';
import {dailyAPI} from './academy/daily.js';
import {supportAgents,supportAnswer} from './academy/sac.js';
import {studentIdentity,seal,unseal} from './identity.js';
import {paymentReadiness,createCheckout,hasPaymentRight} from './academy/mercadopago.js';
import {course} from '../public/academia/course-data.js';
import {academyPolicy,scheduledCourses} from '../public/academia/catalog-data.js';
import {ApiError,fail,readJSON,token,sha256,now,passwordHash,same,validatePassword,secureHeaders} from './security.js';
import {verifyTotp,newSecret,encryptSecret,decryptSecret} from './academy/mfa.js';
import {validateBank,selectQuestions,publicQuestions,gradeExam,gradePractice} from './academy/assessment.js';
import {validateOffer,quote} from './academy/commerce.js';
import {certificatePDF} from './academy/certificate.js';
const edition=course.version,courseId=course.id;
const requiredLessons=course.modules.flatMap(m=>m.lessons).filter(l=>l.required);
const stmt=(env,sql,...args)=>env.DB.prepare(sql).bind(...args);
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:secureHeaders(new Headers({'Content-Type':'application/json; charset=utf-8'}),true)});
const text=(value,min,max)=>{if(typeof value!=='string'||value.trim().length<min||value.length>max)fail(400,`Texto deve ter entre ${min} e ${max} caracteres.`);return value.trim();};
const audit=(env,user,action,resource)=>stmt(env,'INSERT INTO academy_audit(id,actor_id,action,resource,created_at) VALUES(?,?,?,?,?)',crypto.randomUUID(),user.id,action,resource,now());
async function schemaReady(env){try{return Boolean(env.DB&&await stmt(env,"SELECT version FROM academy_schema WHERE version='0002_academy'").first());}catch{return false;}}
const sessionHash=request=>sha256(request.headers.get('cookie')||'');
async function staffRole(env,user){if(!user)return null;if(user.id===env.ADMIN_USER_ID)return 'admin';return (await stmt(env,'SELECT role FROM academy_roles WHERE user_id=?',user.id).first())?.role||null;}
async function mfaSecret(env,user){if(user.id===env.ADMIN_USER_ID&&/^[A-Z2-7]{32,128}$/.test(env.ACADEMY_ADMIN_TOTP_SECRET||''))return env.ACADEMY_ADMIN_TOTP_SECRET;const row=await stmt(env,'SELECT encrypted_secret FROM academy_mfa WHERE user_id=? AND active=1',user.id).first();return row?decryptSecret(row.encrypted_secret,env.AUTH_PEPPER,user.id):null;}
async function requireAdmin(request,env,user){
  const role=await staffRole(env,user);if(!role)fail(403,'Acesso administrativo negado.');
  if(!await mfaSecret(env,user))fail(503,'Administração aguarda configuração segura de MFA.');
  const raw=request.headers.get('X-Academy-Admin')||'';
  if(!/^[a-f0-9]{64}$/.test(raw))fail(403,'Confirme senha e MFA para acessar a administração.');
  const row=await stmt(env,'SELECT user_id FROM academy_admin_sessions WHERE token_hash=? AND user_id=? AND session_hash=? AND expires_at>?',await sha256(raw),user.id,await sessionHash(request),now()).first();
  if(!row)fail(403,'Autorização administrativa expirada. Confirme senha e MFA.');
  return role;
}
async function enrollment(env,user){const row=await stmt(env,'SELECT * FROM academy_enrollments WHERE user_id=? AND course_id=? AND edition=?',user.id,courseId,edition).first();if(!row||row.status!=='active')fail(403,'Matrícula ativa necessária para esta edição.');if(row.origin==='mercadopago'&&!await hasPaymentRight(env,user.id,courseId,edition)&&!row.certificate_right)fail(403,'Direito financeiro em conciliação.');return row;}
async function learningState(env,user){
  const {results:progress}=await stmt(env,'SELECT lesson_id,completed,note,revision,updated_at FROM academy_progress WHERE user_id=? AND course_id=? AND edition=?',user.id,courseId,edition).all();
  const {results:activities}=await stmt(env,'SELECT module_id,response,revision,updated_at FROM academy_activities WHERE user_id=? AND course_id=? AND edition=?',user.id,courseId,edition).all();
  return {progress,activities};
}
async function eligibility(env,user){
  const e=await enrollment(env,user),state=await learningState(env,user);
  const theory=await stmt(env,'SELECT MAX(grade) AS grade FROM academy_exams WHERE user_id=? AND course_id=? AND edition=? AND submitted_at IS NOT NULL',user.id,courseId,edition).first();
  const practice=await stmt(env,'SELECT grade,critical_failure FROM academy_practices WHERE user_id=? AND course_id=? AND edition=? ORDER BY created_at DESC,id DESC LIMIT 1',user.id,courseId,edition).first();
  const completed=requiredLessons.filter(l=>state.progress.some(p=>p.lesson_id===l.id&&p.completed===1)).length;
  const delivered=course.modules.filter(m=>state.activities.some(a=>a.module_id===m.id&&a.response.length>=m.activity.minimumCharacters)).length;
  const reasons=[];if(completed!==requiredLessons.length)reasons.push('Aulas obrigatórias pendentes.');if(delivered!==course.modules.length)reasons.push('Atividades obrigatórias pendentes.');if(theory?.grade==null||theory.grade<70)reasons.push('Aprovação teórica pendente.');if(practice?.grade==null||practice.grade<70||practice.critical_failure)reasons.push('Aprovação prática pendente.');
  const academic=reasons.length===0;const paid=await hasPaymentRight(env,user.id,courseId,edition);if(!e.certificate_right&&!paid)reasons.push('Direito comercial de emissão ainda não confirmado.');
  const window=paid?await paidCertificateWindow(env,user.id,courseId,edition):null;if(window&&!window.ready)reasons.push(window.reason);
  if(env.LEGAL_READY!=='true'||env.ACADEMY_RELEASE_APPROVED!=='true'||env.ACADEMY_HOURS_VALIDATED!=='40')reasons.push('Validação técnica, pedagógica e da carga horária pendente.');
  if(!env.ACADEMY_ISSUER_NAME||!env.ACADEMY_SIGNATORY_NAME)reasons.push('Identificação do emissor e responsável pendente.');
  return {completed,totalLessons:requiredLessons.length,activities:delivered,totalActivities:course.modules.length,theoryGrade:theory?.grade??null,practiceGrade:practice?.grade??null,academicEligible:academic,certificateEligible:reasons.length===0,certificateReleaseAt:window?.releaseAt??null,reasons};
}
export async function academyAPI(request,env,user,rate){
  const url=new URL(request.url),path=url.pathname.slice('/api/academy'.length),method=request.method;
  if(path.startsWith('/daily/'))return dailyAPI(request,env,user,rate);
  if(path.startsWith('/thematic/'))return thematicAPI(request,env,user,rate,requireAdmin);
  if(path==='/subscription'&&method==='GET'){let active=false;if(user){if(user.id===env.ADMIN_USER_ID)active=true;else try{active=Boolean(await stmt(env,'SELECT user_id FROM academy_subscriptions WHERE user_id=? AND active_until>?',user.id,now()).first());}catch{}}return json({active});}
  if(path==='/sac'&&method==='GET')return json({agents:supportAgents,automated:true});
  if(path==='/sac'&&method==='POST'){await rate(env,'sac:'+request.headers.get('cf-connecting-ip'),30);const b=await readJSON(request,1000);const answer=supportAnswer(b.topic);if(!answer)fail(400,'Escolha uma área de atendimento.');return json(answer);}
  if(path==='/catalog'&&method==='GET')return json({courses:[course],scheduledCourses,policy:academyPolicy,paymentsEnabled:false});
  const ready=await schemaReady(env);
  if(path==='/status'&&method==='GET')return json({schemaReady:ready,pilotEnabled:ready&&env.ACADEMY_PILOT_ENABLED==='true',releaseApproved:env.ACADEMY_RELEASE_APPROVED==='true',staffRole:ready?await staffRole(env,user):null,mfaConfigured:Boolean(ready&&user&&await mfaSecret(env,user)),paymentsEnabled:false,tutorMode:'Busca no material, sem IA conectada',videoCount:0});
  if(path.startsWith('/verify/')&&method==='GET'){
    if(!ready)fail(503,'Verificação de certificados ainda não configurada.');
    const code=path.slice(8);if(!/^[a-f0-9]{64}$/.test(code))fail(404,'Certificado não localizado.');
    const row=await stmt(env,'SELECT snapshot_json,issued_at,revoked_at FROM academy_certificates WHERE code=?',code).first();if(!row)fail(404,'Certificado não localizado.');
    const s=JSON.parse(row.snapshot_json.startsWith('sealed:')?await unseal(env,row.snapshot_json.slice(7)):row.snapshot_json);return json({valid:!row.revoked_at,course:s.title,edition:s.edition,issuedAt:row.issued_at,revokedAt:row.revoked_at,issuer:s.issuer});
  }
  if(!user)fail(401,'Entre na sua conta para continuar.');
  if(!ready)fail(503,'Módulos privados aguardam aplicação da migração da Academia.');
  if(path==='/admin/mfa/setup'&&method==='POST'){
    if(!await staffRole(env,user))fail(403,'Acesso administrativo negado.');await rate(env,'academy-mfa-setup:'+user.id,5);
    if(await mfaSecret(env,user))fail(409,'MFA já configurado. A chave existente foi preservada.');
    const body=await readJSON(request,4096),record=await stmt(env,'SELECT * FROM users WHERE id=?',user.id).first();
    if(!record||!same(await passwordHash(validatePassword(body.password),record.salt,env.AUTH_PEPPER),record.password_hash))fail(401,'Verificação de senha inválida.');
    const secret=newSecret(),encrypted=await encryptSecret(secret,env.AUTH_PEPPER,user.id);
    await stmt(env,'INSERT INTO academy_mfa(user_id,encrypted_secret,active,issued_at,session_hash) VALUES(?,?,0,?,?) ON CONFLICT(user_id) DO UPDATE SET encrypted_secret=excluded.encrypted_secret,active=0,issued_at=excluded.issued_at,session_hash=excluded.session_hash WHERE academy_mfa.active=0',user.id,encrypted,now(),await sessionHash(request)).run();
    return json({secret,issuer:'Bom Negócio IA',account:user.username,expiresAt:now()+600});
  }
  if(path==='/admin/mfa/confirm'&&method==='POST'){
    if(!await staffRole(env,user))fail(403,'Acesso administrativo negado.');await rate(env,'academy-mfa-confirm:'+user.id,5);
    const body=await readJSON(request,4096),row=await stmt(env,'SELECT * FROM academy_mfa WHERE user_id=? AND active=0 AND issued_at>? AND session_hash=?',user.id,now()-600,await sessionHash(request)).first();if(!row)fail(409,'Configuração pendente não localizada ou expirada.');
    const step=await verifyTotp(await decryptSecret(row.encrypted_secret,env.AUTH_PEPPER,user.id),body.code,now());if(step===null)fail(401,'Código do autenticador inválido.');
    await env.DB.batch([stmt(env,'UPDATE academy_mfa SET active=1 WHERE user_id=? AND active=0 AND encrypted_secret=?',user.id,row.encrypted_secret),stmt(env,'INSERT INTO academy_mfa_used(user_id,step) VALUES(?,?) ON CONFLICT DO NOTHING',user.id,step),audit(env,user,'mfa_enabled','academy')]);return json({ok:true});
  }
  if(path==='/admin/unlock'&&method==='POST'){
    if(!await staffRole(env,user))fail(403,'Acesso administrativo negado.');
    await rate(env,'academy-mfa:'+user.id,5);
    const secret=await mfaSecret(env,user);if(!secret)fail(503,'Configure MFA administrativo antes de continuar.');
    const body=await readJSON(request,4096),record=await stmt(env,'SELECT * FROM users WHERE id=?',user.id).first();
    if(!record||!same(await passwordHash(validatePassword(body.password),record.salt,env.AUTH_PEPPER),record.password_hash))fail(401,'Verificação reforçada inválida.');
    const step=await verifyTotp(secret,body.code,now());if(step===null)fail(401,'Verificação reforçada inválida.');
    const used=await stmt(env,'INSERT INTO academy_mfa_used(user_id,step) VALUES(?,?) ON CONFLICT DO NOTHING RETURNING step',user.id,step).first();if(!used)fail(409,'Código já utilizado. Aguarde o próximo código do autenticador.');
    const raw=token();await env.DB.batch([stmt(env,'DELETE FROM academy_admin_sessions WHERE expires_at<?',now()),stmt(env,'DELETE FROM academy_mfa_used WHERE step<?',Math.floor(now()/30)-3),stmt(env,'INSERT INTO academy_admin_sessions(token_hash,user_id,session_hash,expires_at) VALUES(?,?,?,?)',await sha256(raw),user.id,await sessionHash(request),now()+600),audit(env,user,'admin_unlock','academy')]);
    return json({token:raw,expiresAt:now()+600});
  }
  if(path.startsWith('/admin/')){
    const role=await requireAdmin(request,env,user);await rate(env,'academy-admin:'+user.id,60,60);
    if(role==='instructor'&&!['/admin/overview','/admin/bank','/admin/practice'].includes(path))fail(403,'Função restrita à administração ou ao suporte.');
    if(role==='support'&&!['/admin/overview','/admin/ticket'].includes(path))fail(403,'Função fora da permissão de suporte.');
    if(path==='/admin/role'&&method==='POST'){
      const b=await readJSON(request,4096);if(!['instructor','support','student'].includes(b.role)||typeof b.userId!=='string'||b.userId===env.ADMIN_USER_ID||!await stmt(env,'SELECT id FROM users WHERE id=?',b.userId).first())fail(400,'Conta ou função inválida.');
      const mutation=b.role==='student'?stmt(env,'DELETE FROM academy_roles WHERE user_id=?',b.userId):stmt(env,'INSERT INTO academy_roles(user_id,role) VALUES(?,?) ON CONFLICT(user_id) DO UPDATE SET role=excluded.role',b.userId,b.role);
      await env.DB.batch([mutation,stmt(env,'DELETE FROM academy_admin_sessions WHERE user_id=?',b.userId),audit(env,user,'role_updated',b.userId)]);return json({ok:true});
    }
    if(path==='/admin/payments/readiness'&&method==='GET')return json(await paymentReadiness(env));
    if(path==='/admin/payments/test-checkout'&&method==='POST')return json(await createCheckout(request,env,user,fetch,true));
    if(path==='/admin/overview'&&method==='GET'){
      const query=async(sql,allowed)=> allowed?(await stmt(env,sql).all()).results:[];
      return json({role,enrollments:await query('SELECT e.*,u.username FROM academy_enrollments e JOIN users u ON u.id=e.user_id ORDER BY e.created_at DESC LIMIT 500',role==='admin'),practices:await query('SELECT p.*,u.username FROM academy_practices p JOIN users u ON u.id=p.user_id ORDER BY p.created_at DESC,p.id DESC LIMIT 100',role!=='support'),tickets:await query('SELECT t.*,u.username FROM academy_tickets t JOIN users u ON u.id=t.user_id ORDER BY t.created_at DESC LIMIT 100',role!=='instructor'),offers:await query('SELECT * FROM academy_commerce ORDER BY updated_at DESC LIMIT 100',role==='admin'),banks:await query('SELECT id,course_id,edition,created_at FROM academy_banks ORDER BY created_at DESC LIMIT 20',role!=='support'),audit:await query('SELECT * FROM academy_audit ORDER BY created_at DESC LIMIT 100',role==='admin')});
    }
    if(path==='/admin/enrollment'&&method==='POST'){
      const b=await readJSON(request,4096);if(!['active','suspended'].includes(b.status)||typeof b.userId!=='string'||!await stmt(env,'SELECT id FROM users WHERE id=?',b.userId).first())fail(400,'Conta ou situação inválida.');
      if(b.certificateRight!==undefined&&typeof b.certificateRight!=='boolean')fail(400,'Direito de certificado inválido.');
      // Matrícula piloto nunca confere direito comercial sem lançamento aprovado.
      if(b.certificateRight&&env.ACADEMY_RELEASE_APPROVED!=='true')fail(403,'Direito de emissão bloqueado até aprovação de lançamento.');
      await env.DB.batch([stmt(env,'INSERT INTO academy_enrollments(user_id,course_id,edition,status,origin,certificate_right,created_at) VALUES(?,?,?,?,?,?,?) ON CONFLICT(user_id,course_id,edition) DO UPDATE SET status=excluded.status,certificate_right=excluded.certificate_right',b.userId,courseId,edition,b.status,'admin-pilot',b.certificateRight?1:0,now()),audit(env,user,'enrollment_update',b.userId)]);return json({ok:true});
    }
    if(path==='/admin/bank'&&method==='POST'){
      const b=await readJSON(request,800000),questions=validateBank(b.questions),id=crypto.randomUUID();
      await env.DB.batch([stmt(env,'INSERT INTO academy_banks(id,course_id,edition,questions_json,reviewer_id,created_at) VALUES(?,?,?,?,?,?)',id,courseId,edition,JSON.stringify(questions),user.id,now()),audit(env,user,'bank_created',id)]);return json({id,count:questions.length},201);
    }
    if(path==='/admin/practice'&&method==='POST'){
      const b=await readJSON(request,18000),feedback=text(b.feedback,30,4000),grade=gradePractice(b.rubric,b.criticalFailure);
      const row=await stmt(env,'SELECT * FROM academy_practices WHERE id=?',b.id).first();if(!row)fail(404,'Entrega não localizada.');if(row.user_id===user.id)fail(403,'O avaliador não pode aprovar a própria entrega.');
      const updated=await stmt(env,'UPDATE academy_practices SET grade=?,rubric_json=?,feedback=?,critical_failure=?,reviewer_id=?,reviewed_at=? WHERE id=? AND reviewed_at IS NULL RETURNING id',grade,JSON.stringify(b.rubric),feedback,b.criticalFailure?1:0,user.id,now(),b.id).first();if(!updated)fail(409,'Entrega já avaliada. A reavaliação exige nova entrega.');
      await audit(env,user,'practice_reviewed',b.id).run();return json({grade,approved:grade>=70&&!b.criticalFailure});
    }
    if(path==='/admin/ticket'&&method==='POST'){
      const b=await readJSON(request,8000);if(!['open','in_progress','resolved'].includes(b.status))fail(400,'Situação inválida.');const reply=text(b.reply,10,5000);
      const row=await stmt(env,'UPDATE academy_tickets SET status=?,reply=?,updated_at=? WHERE id=? RETURNING id',b.status,reply,now(),b.id).first();if(!row)fail(404,'Protocolo não localizado.');await audit(env,user,'ticket_updated',b.id).run();return json({ok:true});
    }
    if(path==='/admin/offer'&&method==='POST'){
      const b=await readJSON(request,12000),offer=validateOffer(b,courseId),id=text(b.id,3,60);if(!/^[a-z0-9-]+$/.test(id))fail(400,'Identificador de oferta inválido.');
      await env.DB.batch([stmt(env,"INSERT INTO academy_commerce(id,kind,data_json,updated_at) VALUES(?,'offer',?,?) ON CONFLICT(id) DO UPDATE SET data_json=excluded.data_json,revision=revision+1,updated_at=excluded.updated_at",id,JSON.stringify(offer),now()),audit(env,user,'offer_draft_saved',id)]);return json({id,...offer});
    }
    if(path==='/admin/revoke'&&method==='POST'){
      const b=await readJSON(request,4096),reason=text(b.reason,15,500);const row=await stmt(env,'UPDATE academy_certificates SET revoked_at=?,revocation_reason=? WHERE id=? AND revoked_at IS NULL RETURNING id',now(),reason,b.id).first();if(!row)fail(404,'Certificado ativo não localizado.');await audit(env,user,'certificate_revoked',b.id).run();return json({ok:true});
    }
    if(path==='/admin/privacy-export'&&method==='POST'){
      const b=await readJSON(request,4096);text(b.userId,1,100);const tables=['academy_enrollments','academy_progress','academy_activities','academy_tickets','academy_orders'];const result={};
      for(const table of tables)result[table]=(await stmt(env,`SELECT * FROM ${table} WHERE user_id=?`,b.userId).all()).results;
      if((await paymentReadiness(env)).schema){
        result.paymentIntents=(await stmt(env,'SELECT id,course_id,edition,total_cents,currency,live_mode,status,created_at FROM academy_payment_intents WHERE user_id=?',b.userId).all()).results;
        result.paymentRights=(await stmt(env,'SELECT course_id,edition,payment_id,active FROM academy_entitlements WHERE user_id=?',b.userId).all()).results;
      }
      result.account=await stmt(env,'SELECT id,username,created_at,terms_version FROM users WHERE id=?',b.userId).first();
      result.certificates=(await stmt(env,'SELECT id,course_id,edition,snapshot_json,issued_at,revoked_at FROM academy_certificates WHERE user_id=?',b.userId).all()).results;
      result.exams=(await stmt(env,'SELECT id,course_id,edition,created_at,submitted_at,grade FROM academy_exams WHERE user_id=?',b.userId).all()).results;
      result.practices=(await stmt(env,'SELECT id,course_id,edition,response,created_at,reviewed_at,feedback,grade FROM academy_practices WHERE user_id=?',b.userId).all()).results;
      await audit(env,user,'privacy_export',b.userId).run();return json(result);
    }
    fail(404,'Operação administrativa não encontrada.');
  }
  if(path==='/enroll'&&method==='POST'){
    if(env.ACADEMY_PILOT_ENABLED!=='true')fail(503,'Matrículas piloto ainda não habilitadas.');
    const b=await readJSON(request,4096);if(b.courseId!==undefined&&b.courseId!==courseId)fail(409,'Este curso está programado e ainda não recebe matrículas.');if(b.edition!==undefined&&b.edition!==edition)fail(409,'Edição de curso indisponível.');if(b.acceptPilot!==true)fail(400,'Confirme as condições do piloto sem certificado ou cobrança.');
    await rate(env,'academy-enroll:'+user.id,5);await stmt(env,'INSERT INTO academy_enrollments(user_id,course_id,edition,status,origin,certificate_right,created_at) VALUES(?,?,?,?,?,0,?) ON CONFLICT(user_id,course_id,edition) DO NOTHING',user.id,courseId,edition,'active','free-pilot',now()).run();return json({ok:true,courseId,edition,certificateRight:false},201);
  }
  if(path==='/me'&&method==='GET'){
    const rows=await stmt(env,'SELECT * FROM academy_enrollments WHERE user_id=?',user.id).all();return json({enrollments:rows.results,courseId,edition});
  }
  if(path==='/tickets'&&method==='GET')return json({tickets:(await stmt(env,'SELECT * FROM academy_tickets WHERE user_id=? ORDER BY created_at DESC LIMIT 100',user.id).all()).results});
  if(path==='/tickets'&&method==='POST'){
    await rate(env,'academy-ticket:'+user.id,5,3600);const b=await readJSON(request,10000),categories=['access','learning','grade_review','privacy','cancellation','complaint'];if(!categories.includes(b.category))fail(400,'Categoria inválida.');const id=crypto.randomUUID();
    await stmt(env,'INSERT INTO academy_tickets(id,user_id,category,subject,message,created_at,updated_at) VALUES(?,?,?,?,?,?,?)',id,user.id,b.category,text(b.subject,5,120),text(b.message,20,6000),now(),now()).run();return json({id,status:'open'},201);
  }
  if(path==='/orders'&&method==='GET'){
    const orders=(await stmt(env,'SELECT * FROM academy_orders WHERE user_id=? ORDER BY created_at DESC LIMIT 100',user.id).all()).results;
    const payment=await paymentReadiness(env);if(payment.schema){const more=(await stmt(env,'SELECT id,total_cents,status,created_at,live_mode FROM academy_payment_intents WHERE user_id=? ORDER BY created_at DESC LIMIT 100',user.id).all()).results;orders.push(...more.map(o=>({...o,status:(o.live_mode?'':'Teste · ')+o.status})));}
    return json({orders,paymentsEnabled:payment.ready});
  }
  if(path==='/quote'&&method==='POST'){
    const b=await readJSON(request,4096),row=await stmt(env,"SELECT data_json FROM academy_commerce WHERE id=? AND kind='offer'",b.offerId).first();if(!row)fail(404,'Oferta não localizada.');return json(quote(JSON.parse(row.data_json),null,now()));
  }
  if(path==='/checkout'&&method==='POST'){await rate(env,'academy-checkout:'+user.id,3);return json(await createCheckout(request,env,user));}
  if(path==='/certificates'&&method==='GET')return json({certificates:(await stmt(env,'SELECT id,course_id,edition,issued_at,revoked_at FROM academy_certificates WHERE user_id=? ORDER BY issued_at DESC',user.id).all()).results});
  if(path.startsWith('/certificates/')&&method==='GET'){
    const id=path.slice('/certificates/'.length).replace(/\.pdf$/,'');const row=await stmt(env,'SELECT * FROM academy_certificates WHERE id=? AND user_id=?',id,user.id).first();if(!row||row.revoked_at)fail(404,'Certificado não disponível.');
    const origin=env.ACADEMY_PUBLIC_ORIGIN;if(!/^https:\/\/(www\.)?bomnegocioia\.com\.br$/.test(origin||''))fail(503,'Origem de verificação não configurada.');
    const s=JSON.parse(row.snapshot_json.startsWith('sealed:')?await unseal(env,row.snapshot_json.slice(7)):row.snapshot_json),pdf=certificatePDF(s,origin+'/academia/verificar.html?codigo='+row.code);
    return new Response(pdf,{headers:secureHeaders(new Headers({'Content-Type':'application/pdf','Content-Disposition':'attachment; filename="'+(row.course_id==='qsms-007'?'certificado-8d':row.course_id==='qsms-006'?'certificado-porques':row.course_id==='qsms-005'?'certificado-ishikawa':row.course_id==='qsms-004'?'certificado-hazid':'certificado-sgi')+'.pdf"'}),true)});
  }
  await enrollment(env,user);
  if(path==='/dashboard'&&method==='GET')return json({...await learningState(env,user),eligibility:await eligibility(env,user)});
  if(path==='/progress'&&method==='PUT'){
    await rate(env,'academy-progress:'+user.id,60,60);const b=await readJSON(request,12000);if(!requiredLessons.some(l=>l.id===b.lessonId)||typeof b.completed!=='boolean'||!Number.isSafeInteger(b.revision)||b.revision<0)fail(400,'Aula, versão ou conclusão inválida.');const note=typeof b.note==='string'&&b.note.length<=8000?b.note:fail(400,'Anotação inválida.');
    const args=[b.completed?1:0,note,now(),user.id,courseId,edition,b.lessonId];
    const row=b.revision===0?await stmt(env,'INSERT INTO academy_progress(completed,note,updated_at,user_id,course_id,edition,lesson_id) VALUES(?,?,?,?,?,?,?) ON CONFLICT DO NOTHING RETURNING revision',...args).first():await stmt(env,'UPDATE academy_progress SET completed=?,note=?,updated_at=?,revision=revision+1 WHERE user_id=? AND course_id=? AND edition=? AND lesson_id=? AND revision=? RETURNING revision',...args,b.revision).first();
    if(!row)fail(409,'A aula mudou em outra aba. Recarregue antes de salvar.');return json({revision:row.revision});
  }
  if(path==='/activity'&&method==='PUT'){
    const b=await readJSON(request,22000),module=course.modules.find(m=>m.id===b.moduleId);if(!module||!Number.isSafeInteger(b.revision)||b.revision<0)fail(400,'Módulo ou versão inválida.');const response=text(b.response,module.activity.minimumCharacters,16000);let row;
    if(b.revision===0)row=await stmt(env,'INSERT INTO academy_activities(user_id,course_id,edition,module_id,response,updated_at) VALUES(?,?,?,?,?,?) ON CONFLICT DO NOTHING RETURNING revision',user.id,courseId,edition,module.id,response,now()).first();
    else row=await stmt(env,'UPDATE academy_activities SET response=?,revision=revision+1,updated_at=? WHERE user_id=? AND course_id=? AND edition=? AND module_id=? AND revision=? RETURNING revision',response,now(),user.id,courseId,edition,module.id,b.revision).first();
    if(!row)fail(409,'A atividade mudou em outra aba. Recarregue antes de salvar.');return json({revision:row.revision});
  }
  if(path==='/exam'&&method==='POST'){
    await rate(env,'academy-exam:'+user.id,5,3600);const state=await eligibility(env,user);if(state.completed!==state.totalLessons||state.activities!==state.totalActivities)fail(403,'Conclua aulas e atividades obrigatórias antes da prova.');
    const existing=await stmt(env,'SELECT * FROM academy_exams WHERE user_id=? AND course_id=? AND edition=? AND submitted_at IS NULL AND expires_at>? ORDER BY created_at DESC LIMIT 1',user.id,courseId,edition,now()).first();
    if(existing)return json({id:existing.id,expiresAt:existing.expires_at,questions:publicQuestions(JSON.parse(existing.questions_json))});
    const bank=await stmt(env,'SELECT id,questions_json FROM academy_banks WHERE course_id=? AND edition=? ORDER BY created_at DESC,id DESC LIMIT 1',courseId,edition).first();if(!bank)fail(503,'Banco de questões privado ainda não revisado e importado pelo instrutor.');
    const questions=selectQuestions(JSON.parse(bank.questions_json)),id=crypto.randomUUID();
    const row=await stmt(env,'INSERT INTO academy_exams(id,user_id,course_id,edition,bank_id,questions_json,created_at,expires_at) VALUES(?,?,?,?,?,?,?,?) RETURNING id',id,user.id,courseId,edition,bank.id,JSON.stringify(questions),now(),now()+7200).first();
    return json({id,expiresAt:now()+7200,questions:publicQuestions(questions)},201);
  }
  if(path==='/exam/submit'&&method==='POST'){
    const b=await readJSON(request,8000),row=await stmt(env,'SELECT * FROM academy_exams WHERE id=? AND user_id=? AND course_id=? AND edition=?',b.id,user.id,courseId,edition).first();if(!row)fail(404,'Avaliação não localizada.');
    if(row.submitted_at!==null)return json({grade:row.grade,approved:row.grade>=70,alreadySubmitted:true});if(row.expires_at<now())fail(409,'Prazo da tentativa encerrado.');
    const grade=gradeExam(JSON.parse(row.questions_json),b.answers);
    const changed=await stmt(env,'UPDATE academy_exams SET grade=?,answers_json=?,submitted_at=? WHERE id=? AND user_id=? AND submitted_at IS NULL AND expires_at>=? RETURNING id',grade,JSON.stringify(b.answers),now(),row.id,user.id,now()).first();if(!changed)fail(409,'A avaliação já foi enviada ou expirou.');return json({grade,approved:grade>=70});
  }
  if(path==='/practice'&&method==='GET')return json({practices:(await stmt(env,'SELECT id,response,created_at,reviewed_at,feedback,grade,critical_failure,rubric_json FROM academy_practices WHERE user_id=? AND course_id=? AND edition=? ORDER BY created_at DESC,id DESC LIMIT 20',user.id,courseId,edition).all()).results});
  if(path==='/practice'&&method==='POST'){
    await rate(env,'academy-practice:'+user.id,3,3600);const b=await readJSON(request,60000),response=text(b.response,400,48000);const pending=await stmt(env,'SELECT id FROM academy_practices WHERE user_id=? AND course_id=? AND edition=? AND reviewed_at IS NULL',user.id,courseId,edition).first();if(pending)fail(409,'Há uma entrega aguardando avaliação. Consulte o retorno antes de reenviar.');
    const id=crypto.randomUUID();await stmt(env,'INSERT INTO academy_practices(id,user_id,course_id,edition,response,created_at) VALUES(?,?,?,?,?,?)',id,user.id,courseId,edition,response,now()).run();return json({id,status:'Aguardando avaliação humana'},201);
  }
  if(path==='/eligibility'&&method==='GET')return json(await eligibility(env,user));
  if(path==='/certificates/issue'&&method==='POST'){
    const state=await eligibility(env,user);if(!state.certificateEligible)fail(403,state.reasons.join(' '));const b=await readJSON(request,4096),identity=await studentIdentity(env,user);if(!identity)fail(403,'Complete seus dados de identificação antes da emissão.');const studentName=identity.name;
    const snapshot={studentName,cpf:identity.cpf,modality:"On-line",completionDate:new Date().toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'}),syllabus:course.modules.map(m=>m.title),syllabusDetails:course.modules.map(m=>({title:m.title,lessons:m.lessons.map(l=>l.title)})),title:course.title,edition,hours:40,date:new Date().toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'}),issuer:text(env.ACADEMY_ISSUER_NAME,3,120),signatory:text(env.ACADEMY_SIGNATORY_NAME,3,120),code:token()};const id=crypto.randomUUID();
    await stmt(env,'INSERT INTO academy_certificates(id,code,user_id,course_id,edition,snapshot_json,issued_at) VALUES(?,?,?,?,?,?,?) ON CONFLICT(user_id,course_id,edition) DO NOTHING',id,snapshot.code,user.id,courseId,edition,'sealed:'+await seal(env,JSON.stringify(snapshot)),now()).run();const row=await stmt(env,'SELECT id FROM academy_certificates WHERE user_id=? AND course_id=? AND edition=? AND revoked_at IS NULL',user.id,courseId,edition).first();if(!row)fail(409,'Certificado indisponível. Consulte a instituição.');return json({id:row.id},201);
  }
  fail(404,'Operação da Academia não encontrada.');
}
