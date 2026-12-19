import {seal,identityHash} from '../server/identity.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import worker,{api} from '../server/worker.js';
import {TestD1} from './sqlite-adapter.js';
import {course} from '../public/academia/course-data.js';
import {scheduledCourses,academyPolicy} from '../public/academia/catalog-data.js';
import {totp,verifyTotp} from '../server/academy/mfa.js';
import {validateBank,selectQuestions,gradePractice} from '../server/academy/assessment.js';
import {validateOffer,quote} from '../server/academy/commerce.js';
import {certificatePDF} from '../server/academy/certificate.js';
const origin='https://bomnegocioia.com.br',secret='GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ';
const env=()=>({DB:new TestD1(),AUTH_PEPPER:'test-only-pepper-never-a-production-secret'.repeat(2),AUTH_REGISTRATION_ENABLED:'true',LEGAL_READY:'true',OPERATOR_NAME:'Operador fictício',OPERATOR_CONTACT:'test@example.invalid',ACADEMY_PILOT_ENABLED:'true'});
const req=(path,method='GET',body,cookie='',adminToken='')=>new Request(origin+'/api'+path,{method,headers:{'Content-Type':'application/json',Origin:origin,'CF-Connecting-IP':'192.0.2.5',Cookie:cookie,'X-Academy-Admin':adminToken},body:body===undefined?undefined:JSON.stringify(body)});
async function register(e,name){const r=await api(req('/auth/register','POST',{username:name,password:'senha-de-teste-123456',acceptTerms:true}),e);const user=(await r.json()).user;await e.DB.prepare('INSERT INTO user_profiles(user_id,email_hash,cpf_hash,full_name_cipher,email_cipher,cpf_cipher,terms_version,privacy_version,accepted_at) VALUES(?,?,?,?,?,?,?,?,1)').bind(user.id,await identityHash(e,'email',name+'@example.invalid'),await identityHash(e,'cpf',user.id),await seal(e,'Aluno Fictício '+name),await seal(e,name+'@example.invalid'),await seal(e,'11144477735'),'test','test').run();return {cookie:r.headers.get('set-cookie').split(';')[0],user};}
async function call(e,person,path,method='GET',body,token=''){return worker.fetch(req('/academy'+path,method,body,person?.cookie||'',token),e,{});}
async function data(e,p,path,method='GET',body,t=''){const r=await call(e,p,path,method,body,t);const d=await r.json();assert(r.ok,JSON.stringify(d));return d;}
async function enroll(e,p){return data(e,p,'/enroll','POST',{acceptPilot:true});}
const bank=()=>Array.from({length:70},(_,i)=>({id:'test-q'+i,moduleId:'m'+(i%7+1),prompt:'Questão sintética de teste de autorização '+i,options:['Alternativa sintética A','Alternativa sintética B','Alternativa sintética C'],correctIndex:i%3,explanations:['Justificativa sintética A para teste.','Justificativa sintética B para teste.','Justificativa sintética C para teste.']}));
async function staff(e){const p=await register(e,'instrutor');e.ADMIN_USER_ID=p.user.id;e.ACADEMY_ADMIN_TOTP_SECRET=secret;const code=await totp(secret,Math.floor(Date.now()/30000));const t=await data(e,p,'/admin/unlock','POST',{password:'senha-de-teste-123456',code});return {...p,token:t.token,consumedCode:code};}
async function complete(e,p){for(const m of course.modules){for(const l of m.lessons)await e.DB.prepare('INSERT INTO academy_progress(user_id,course_id,edition,lesson_id,completed,updated_at) VALUES(?,?,?,?,1,1)').bind(p.user.id,course.id,course.version,l.id).run();await e.DB.prepare('INSERT INTO academy_activities(user_id,course_id,edition,module_id,response,updated_at) VALUES(?,?,?,?,?,1)').bind(p.user.id,course.id,course.version,m.id,'Resposta fictícia e completa. '.repeat(10)).run();}}
const rubric=()=>Object.fromEntries([['plan',20],['questions',15],['evidence',20],['findings',25],['report',20]].map(([k,score])=>[k,{score,reason:'Critério avaliado com evidência fictícia consistente.'}]));

test('seven reconciled modules preserve 42 lessons and proposed 40 hours',()=>{assert.equal(course.modules.length,7);assert.equal(course.modules.flatMap(m=>m.lessons).length,42);assert.equal(course.modules.reduce((n,m)=>n+m.hoursProposed,0),40);assert.equal(course.hoursValidated,false);assert.equal(course.complement.required,false);assert(course.modules.every(m=>m.lessons.every(l=>l.video===null&&l.text.length>200)));});
test('public catalog works without database and private routes fail closed',async()=>{assert.equal((await call({},null,'/catalog')).status,200);assert.equal((await call({},null,'/dashboard')).status,401);const e=env(),p=await register(e,'aluno');e.DB.db.exec('DROP TABLE academy_schema');assert.equal((await call(e,p,'/dashboard')).status,503);assert.equal((await api(req('/status'),e)).status,200);});
test('catalog preserves all 100 consecutive dates and distinct commercial models without activating sales',async()=>{
  const catalog=await data({},null,'/catalog');
  assert.equal(catalog.scheduledCourses.length,100);
  assert.equal(new Set(scheduledCourses.map(c=>c.id)).size,100);
  assert.equal(scheduledCourses[0].scheduledDate,'2026-12-02');
  assert.equal(scheduledCourses.at(-1).scheduledDate,'2027-03-11');
  scheduledCourses.forEach((c,i)=>{
    assert.equal(c.scheduledDate,new Date(Date.UTC(2026,11,2+i)).toISOString().slice(0,10));
    assert(c.scheduledAt.endsWith('T08:00:00-03:00'));
    assert.equal(c.commercialModel,'free_optional');assert.equal(c.priceCents,0);assert.equal(c.certificatePriceCents,3000);
    assert.equal(c.status,'published');assert.ok(c.readerURL, c.id);assert.equal(c.enrollmentEnabled,false);
  });
  assert.equal(catalog.policy.timezone,'America/Sao_Paulo');assert.equal(catalog.paymentsEnabled,false);
  const audit=catalog.courses.find(c=>c.id==='sgi-integrado');
  assert.equal(audit.commercialModel,'paid_included');assert.equal(audit.priceCents,49900);assert.equal(audit.certificatePriceCents,0);
  assert.deepEqual(academyPolicy.plans.map(p=>p.name),['Bronze','Prata','Ouro']);
  assert.deepEqual(academyPolicy.plans.map(p=>p.totalPriceCents),[14999,77994,119988]);
  assert(academyPolicy.plans.every(p=>p.totalPriceCents===p.monthlyPriceCents*p.accessMonths&&p.purchaseEnabled===false));
  assert.deepEqual(academyPolicy.plans.map(p=>p.auditorIncluded),[false,true,true]);
  assert.equal(academyPolicy.plans[0].blocked,true);
  assert.equal(academyPolicy.bundle.purchaseEnabled,false);
  assert.deepEqual(academyPolicy.plans.map(p=>p.accessMonths),[1,6,12]);
  assert.equal(academyPolicy.loyaltyMonthlyPriceCents,null);
  assert(academyPolicy.plans.every(p=>p.automaticRenewal===false&&p.upfrontPayment===true));
});
test('planned course or wrong edition cannot silently create an SGI pilot enrollment',async()=>{
  const e=env(),p=await register(e,'aluno-calendario');
  assert.equal((await call(e,p,'/enroll','POST',{acceptPilot:true,courseId:'qsms-001'})).status,409);
  assert.equal((await call(e,p,'/enroll','POST',{acceptPilot:true,courseId:course.id,edition:'inexistente'})).status,409);
  assert.equal((await e.DB.prepare('SELECT COUNT(*) AS n FROM academy_enrollments').first()).n,0);
  assert.equal((await data(e,p,'/enroll','POST',{acceptPilot:true,courseId:course.id,edition:course.version})).courseId,course.id);
});
test('TOTP matches RFC 6238 vector and rejects malformed codes',async()=>{assert.equal(await totp(secret,Math.floor(59/30),8),'94287082');assert.equal(await verifyTotp(secret,'287082',59),1);assert.equal(await verifyTotp(secret,'000000',59),null);assert.equal(await verifyTotp(secret,'28708x',59),null);});
test('enrollment, progress, version conflicts and course isolation are enforced by server',async()=>{const e=env(),a=await register(e,'aluno-a'),b=await register(e,'aluno-b');assert.equal((await call(e,a,'/dashboard')).status,403);await enroll(e,a);assert.equal((await call(e,b,'/progress','PUT',{lessonId:'m1-a01',revision:0,note:'Outro',completed:true})).status,403);const body={lessonId:'m1-a01',revision:0,note:'Anotação privada',completed:true,userId:b.user.id};assert.equal((await data(e,a,'/progress','PUT',body)).revision,1);assert.equal((await call(e,a,'/progress','PUT',body)).status,409);assert.equal((await data(e,a,'/dashboard')).progress[0].note,'Anotação privada');await enroll(e,b);assert.equal((await data(e,b,'/dashboard')).progress.length,0);assert.equal((await call(e,a,'/progress','PUT',{...body,lessonId:'outro-curso-a01'})).status,400);assert.equal((await call(e,a,'/activity','PUT',{moduleId:'m1',revision:0,response:'curta'})).status,400);e.ACADEMY_PILOT_ENABLED='false';assert.equal((await call(e,b,'/enroll','POST',{acceptPilot:true})).status,503);});
test('administrator needs password, MFA and a grant bound to their authenticated session',async()=>{const e=env(),s=await staff(e),other=await register(e,'outro');assert.equal((await call(e,s,'/admin/overview')).status,403);assert.equal((await call(e,other,'/admin/overview','GET',undefined,s.token)).status,403);assert.equal((await call(e,s,'/admin/overview','GET',undefined,s.token)).status,200);const repeated=await call(e,s,'/admin/unlock','POST',{password:'senha-de-teste-123456',code:s.consumedCode});assert.equal(repeated.status,409);await api(req('/auth/logout','POST',{},s.cookie),e);assert.equal((await call(e,s,'/admin/overview','GET',undefined,s.token)).status,401);});
test('official bank stays private, randomized exams require prerequisites and submission is idempotent',async()=>{const e=env(),s=await staff(e),a=await register(e,'aluno'),b=await register(e,'aluno-b');await enroll(e,a);assert.equal((await call(e,a,'/exam','POST',{})).status,403);assert.equal((await call(e,a,'/admin/bank','POST',{questions:bank()})).status,403);await data(e,s,'/admin/bank','POST',{questions:bank()},s.token);await complete(e,a);const exam=await data(e,a,'/exam','POST',{});assert.equal(exam.questions.length,20);assert.equal(new Set(exam.questions.map(q=>q.moduleId)).size,7);assert(!JSON.stringify(exam).includes('correctIndex'));assert(!JSON.stringify(exam).includes('explanations'));assert.equal((await data(e,a,'/exam','POST',{})).id,exam.id);await enroll(e,b);assert.equal((await call(e,b,'/exam/submit','POST',{id:exam.id,answers:[]})).status,404);const stored=JSON.parse((await e.DB.prepare('SELECT questions_json FROM academy_exams WHERE id=?').bind(exam.id).first()).questions_json);const answers=stored.map(q=>q.correctIndex);assert.equal((await data(e,a,'/exam/submit','POST',{id:exam.id,answers})).grade,100);assert.equal((await data(e,a,'/exam/submit','POST',{id:exam.id,answers:answers.map(()=>0)})).grade,100);assert.equal((await call(e,a,'/certificates/issue','POST',{studentName:'Aluno fictício'})).status,403);});
test('practical review, certificate eligibility, PDF, public verification and revocation preserve ownership',async()=>{const e=env(),s=await staff(e),a=await register(e,'aluno'),b=await register(e,'outro');await enroll(e,a);await enroll(e,s);await complete(e,a);await data(e,s,'/admin/bank','POST',{questions:bank()},s.token);const exam=await data(e,a,'/exam','POST',{}),questions=JSON.parse((await e.DB.prepare('SELECT questions_json FROM academy_exams WHERE id=?').bind(exam.id).first()).questions_json);await data(e,a,'/exam/submit','POST',{id:exam.id,answers:questions.map(q=>q.correctIndex)});const practice=await data(e,a,'/practice','POST',{response:'Relatório de auditoria inteiramente fictício. '.repeat(20)});assert.equal((await call(e,a,'/practice','POST',{response:'Outro relatório fictício. '.repeat(30)})).status,409);const review={id:practice.id,rubric:rubric(),criticalFailure:false,feedback:'Plano, evidências e conclusões rastreáveis no caso fictício.'};await data(e,s,'/admin/practice','POST',review,s.token);assert.equal((await call(e,s,'/admin/practice','POST',review,s.token)).status,409);assert.equal((await data(e,a,'/eligibility')).academicEligible,true);assert.equal((await data(e,a,'/eligibility')).certificateEligible,false);assert.equal((await call(e,s,'/admin/enrollment','POST',{userId:a.user.id,status:'active',certificateRight:true},s.token)).status,403);e.ACADEMY_RELEASE_APPROVED='true';e.ACADEMY_HOURS_VALIDATED='40';e.ACADEMY_ISSUER_NAME='Emissor Fictício de Teste';e.ACADEMY_SIGNATORY_NAME='Responsável de Teste';e.ACADEMY_PUBLIC_ORIGIN=origin;await data(e,s,'/admin/enrollment','POST',{userId:a.user.id,status:'active',certificateRight:true},s.token);assert.equal((await data(e,a,'/eligibility')).certificateEligible,true);e.LEGAL_READY='false';assert.equal((await call(e,a,'/certificates/issue','POST',{})).status,403);e.LEGAL_READY='true';const cert=await data(e,a,'/certificates/issue','POST',{studentName:'Aluno Fictício de Teste'});assert.equal((await data(e,a,'/certificates/issue','POST',{studentName:'Outro nome não substitui histórico'})).id,cert.id);const pdf=await call(e,a,'/certificates/'+cert.id+'.pdf');assert.equal(pdf.headers.get('content-type'),'application/pdf');assert.equal(pdf.headers.get('cache-control'),'no-store');assert.equal((await pdf.text()).slice(0,8),'%PDF-1.4');assert.equal((await call(e,b,'/certificates/'+cert.id+'.pdf')).status,404);const record=await e.DB.prepare('SELECT * FROM academy_certificates WHERE id=?').bind(cert.id).first();const verified=await data(e,null,'/verify/'+record.code);assert.equal(verified.valid,true);assert(!JSON.stringify(verified).includes('Aluno Fictício'));await data(e,s,'/admin/revoke','POST',{id:cert.id,reason:'Revogação fictícia para teste de integridade.'},s.token);assert.equal((await data(e,null,'/verify/'+record.code)).valid,false);assert.equal((await call(e,a,'/certificates/'+cert.id+'.pdf')).status,404);assert.equal((await call(e,a,'/certificates/issue','POST',{})).status,409);});
test('practice rubric requires reasons, caps critical failure and prevents self approval',async()=>{assert.equal(gradePractice(rubric(),true),69);assert.throws(()=>gradePractice({plan:{score:20,reason:'curto'}},false));const e=env(),s=await staff(e);await enroll(e,s);const p=await data(e,s,'/practice','POST',{response:'Relatório de teste do próprio instrutor. '.repeat(20)});assert.equal((await call(e,s,'/admin/practice','POST',{id:p.id,rubric:rubric(),criticalFailure:false,feedback:'A própria avaliação deve ser recusada pelo sistema.'},s.token)).status,403);});
test('SAC and privacy export do not disclose another account or protected answer banks',async()=>{const e=env(),s=await staff(e),a=await register(e,'aluno-a'),b=await register(e,'aluno-b');const t=await data(e,a,'/tickets','POST',{category:'privacy',subject:'Exportar dados da minha conta',message:'Pedido fictício de portabilidade dos dados desta conta.'});assert.equal((await data(e,b,'/tickets')).tickets.length,0);await data(e,s,'/admin/ticket','POST',{id:t.id,status:'resolved',reply:'Pedido fictício analisado e retorno registrado.'},s.token);assert.equal((await data(e,a,'/tickets')).tickets[0].status,'resolved');const exported=await data(e,s,'/admin/privacy-export','POST',{userId:a.user.id},s.token);assert.equal(exported.academy_tickets[0].id,t.id);assert(!JSON.stringify(exported).includes('questions_json'));assert(!JSON.stringify(exported).includes('password_hash'));});
test('commercial draft enforces certificate models and keeps checkout disabled',async()=>{const paid={model:'paid_included',currency:'BRL',items:[course.id],priceCents:10000,certificatePriceCents:0};assert.equal(validateOffer(paid,course.id).status,'draft');assert.throws(()=>validateOffer({...paid,certificatePriceCents:100},course.id));assert.throws(()=>validateOffer({...paid,model:'free_optional'},course.id));assert.throws(()=>validateOffer({...paid,model:'bundle',items:[course.id,course.id]},course.id));assert.equal(quote(paid,{percent:10,startsAt:1,endsAt:100},2).totalCents,9000);assert.throws(()=>quote(paid,{percent:10,startsAt:1,endsAt:100},100));const e=env(),a=await register(e,'aluno');assert.equal((await call(e,a,'/checkout','POST',{priceCents:1})).status,503);assert.equal((await data(e,a,'/orders')).orders.length,0);});
test('bank validation rejects missing disciplines and invalid keys',()=>{assert.equal(validateBank(bank()).length,70);assert.throws(()=>validateBank(bank().map(q=>({...q,moduleId:'m1'}))));const b=bank();b[0].correctIndex=9;assert.throws(()=>validateBank(b));const selected=selectQuestions(bank());assert.equal(new Set(selected.map(q=>q.id)).size,20);});
test('MFA self-enrollment encrypts its key, binds setup to session and preserves active configuration',async()=>{
  const e=env(),owner=await register(e,'proprietario');e.ADMIN_USER_ID=owner.user.id;
  assert.equal((await data(e,owner,'/status')).mfaConfigured,false);
  assert.equal((await call(e,owner,'/admin/mfa/setup','POST',{password:'senha-errada-123456'})).status,401);
  const setup=await data(e,owner,'/admin/mfa/setup','POST',{password:'senha-de-teste-123456'});
  const record=await e.DB.prepare('SELECT * FROM academy_mfa WHERE user_id=?').bind(owner.user.id).first();assert(!record.encrypted_secret.includes(setup.secret));
  const code=await totp(setup.secret,Math.floor(Date.now()/30000));await data(e,owner,'/admin/mfa/confirm','POST',{code});
  assert.equal((await data(e,owner,'/status')).mfaConfigured,true);
  assert.equal((await call(e,owner,'/admin/mfa/setup','POST',{password:'senha-de-teste-123456'})).status,409);
  assert.equal((await call(e,owner,'/admin/unlock','POST',{password:'senha-de-teste-123456',code})).status,409);
});
test('staff roles cannot read or mutate data outside their responsibilities',async()=>{
  const e=env(),admin=await staff(e),teacher=await register(e,'professor'),support=await register(e,'suporte');
  for(const [p,role] of [[teacher,'instructor'],[support,'support']]){
    await data(e,admin,'/admin/role','POST',{userId:p.user.id,role},admin.token);
    const setup=await data(e,p,'/admin/mfa/setup','POST',{password:'senha-de-teste-123456'});
    // Instalação de teste: ativar a chave e usar o código atual para desbloquear.
    await e.DB.prepare('UPDATE academy_mfa SET active=1 WHERE user_id=?').bind(p.user.id).run();
    const grant=await data(e,p,'/admin/unlock','POST',{password:'senha-de-teste-123456',code:await totp(setup.secret,Math.floor(Date.now()/30000))});p.token=grant.token;
  }
  const s=await data(e,support,'/admin/overview','GET',undefined,support.token);assert.deepEqual(s.practices,[]);assert.deepEqual(s.banks,[]);
  const t=await data(e,teacher,'/admin/overview','GET',undefined,teacher.token);assert.deepEqual(t.tickets,[]);assert.deepEqual(t.enrollments,[]);
  assert.equal((await call(e,support,'/admin/bank','POST',{questions:bank()},support.token)).status,403);
  assert.equal((await call(e,teacher,'/admin/privacy-export','POST',{userId:admin.user.id},teacher.token)).status,403);
  await data(e,admin,'/admin/role','POST',{userId:teacher.user.id,role:'student'},admin.token);
  assert.equal((await call(e,teacher,'/admin/overview','GET',undefined,teacher.token)).status,403);
});
test('account deletion removes personal Academy records without preventing instructor departure',async()=>{
  const e=env(),s=await staff(e),a=await register(e,'aluno');await enroll(e,a);await data(e,a,'/progress','PUT',{lessonId:'m1-a01',note:'Nota fictícia privada',completed:true,revision:0});await data(e,s,'/admin/bank','POST',{questions:bank()},s.token);
  const p=await data(e,a,'/practice','POST',{response:'Relatório fictício para avaliação e exclusão de teste. '.repeat(12)});await data(e,s,'/admin/practice','POST',{id:p.id,rubric:rubric(),criticalFailure:false,feedback:'Entrega fictícia coerente com os fatos e critérios do exercício.'},s.token);
  assert.equal((await api(req('/account','DELETE',{password:'senha-de-teste-123456'},s.cookie),e)).status,200);
  assert.equal((await e.DB.prepare('SELECT reviewer_id FROM academy_banks').first()).reviewer_id,null);
  assert.equal((await e.DB.prepare('SELECT reviewer_id FROM academy_practices').first()).reviewer_id,null);
  await api(req('/account','DELETE',{password:'senha-de-teste-123456'},a.cookie),e);
  assert.equal((await e.DB.prepare('SELECT COUNT(*) AS n FROM academy_progress').first()).n,0);
  assert.equal((await e.DB.prepare('SELECT COUNT(*) AS n FROM academy_practices').first()).n,0);
});
test('SQLite backup restores fictitious enrollment and private progress consistently',async()=>{
  const {backup,DatabaseSync}=await import('node:sqlite'),{mkdtemp,rm}=await import('node:fs/promises'),{tmpdir}=await import('node:os'),{join}=await import('node:path');
  const e=env(),a=await register(e,'backup-aluno');await enroll(e,a);await data(e,a,'/progress','PUT',{lessonId:'m1-a01',note:'Somente dado fictício de teste',completed:true,revision:0});
  const dir=await mkdtemp(join(tmpdir(),'sgi-restore-'));let restored;
  try{const file=join(dir,'snapshot.sqlite');await backup(e.DB.db,file);restored=new DatabaseSync(file);assert.equal(restored.prepare('PRAGMA integrity_check').get().integrity_check,'ok');assert.equal(restored.prepare('SELECT note FROM academy_progress WHERE user_id=?').get(a.user.id).note,'Somente dado fictício de teste');assert.equal(restored.prepare('SELECT COUNT(*) AS n FROM academy_enrollments').get().n,1);}finally{restored?.close();await rm(dir,{recursive:true,force:true});}
});
