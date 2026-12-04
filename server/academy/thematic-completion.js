import {fail,readJSON,now,token} from '../security.js';
import {studentIdentity,seal} from '../identity.js';
import {hazid} from './hazid-config.js';
import {mercadoPagoAPI,checkoutURL,secretReady} from './mercadopago.js';
const sql=(env,query,...args)=>env.DB.prepare(query).bind(...args);
export async function thematicEligibility(env,user){
 const id=hazid.id,edition=hazid.edition,reasons=[];
 const enrolled=await sql(env,'SELECT enrolled_at FROM academy_thematic_enrollments WHERE user_id=? AND course_id=? AND edition=?',user.id,id,edition).first();
 if(!enrolled)reasons.push('Matrícula HAZID pendente.');
 const read=await sql(env,'SELECT COUNT(*) AS total FROM academy_thematic_pages WHERE user_id=? AND course_id=? AND edition=?',user.id,id,edition).first();
 if(read.total!==150)reasons.push('Leituras HAZID pendentes.');
 const modules=(await sql(env,'SELECT module,MAX(grade) AS grade FROM academy_thematic_attempts WHERE user_id=? AND course_id=? AND edition=? GROUP BY module',user.id,id,edition).all()).results;
 const average=modules.length===10?modules.reduce((s,x)=>s+x.grade,0)/10:null;
 if(average===null||average<7)reasons.push('Aprovação teórica HAZID pendente.');
 const practice=await sql(env,'SELECT grade,critical_failure,reviewed_at FROM academy_thematic_practices WHERE user_id=? AND course_id=? AND edition=? ORDER BY created_at DESC,id DESC LIMIT 1',user.id,id,edition).first();
 if(!practice?.reviewed_at||practice.grade===null||practice.grade<70||practice.critical_failure)reasons.push('Aprovação prática HAZID pendente.');
 const academicEligible=reasons.length===0;
 const right=await sql(env,'SELECT 1 AS ok FROM academy_thematic_entitlements WHERE user_id=? AND course_id=? AND edition=? AND active=1',user.id,id,edition).first();
 if(!right)reasons.push('Pagamento do certificado HAZID ainda não confirmado.');
 if(env.ACADEMY_HAZID_RELEASE_APPROVED!=='true'||env.ACADEMY_HAZID_HOURS_VALIDATED!=='20'||env.LEGAL_READY!=='true')reasons.push('Validação final HAZID pendente.');
 if(![env.ACADEMY_ISSUER_NAME,env.ACADEMY_SIGNATORY_NAME].every(x=>typeof x==='string'&&x.trim().length>=3&&x.length<=120))reasons.push('Emissor e responsável pela emissão pendentes.');
 const checkoutAvailable=academicEligible&&!right&&secretReady(env)&&env.MP_ENVIRONMENT==='production'&&env.ACADEMY_HAZID_PAYMENTS_ENABLED==='true'&&env.ACADEMY_HAZID_PAYMENT_VALIDATED==='true'&&env.ACADEMY_HAZID_RELEASE_APPROVED==='true'&&env.ACADEMY_HAZID_HOURS_VALIDATED==='20'&&env.LEGAL_READY==='true';
 return {checkoutAvailable,academicEligible,certificateEligible:reasons.length===0,reasons,theoryAverage:average,practiceGrade:practice?.grade??null,hasPaymentRight:Boolean(right)};
}
export async function thematicCheckout(request,env,user,state,fetcher=fetch){
 if(!state.academicEligible)fail(403,'Conclua os requisitos acadêmicos antes de solicitar o certificado.');
 if(state.hasPaymentRight)fail(409,'Direito de emissão já confirmado.');
 if(!secretReady(env)||env.MP_ENVIRONMENT!=='production'||env.ACADEMY_HAZID_PAYMENTS_ENABLED!=='true'||env.ACADEMY_HAZID_PAYMENT_VALIDATED!=='true'||env.ACADEMY_HAZID_RELEASE_APPROVED!=='true'||env.ACADEMY_HAZID_HOURS_VALIDATED!=='20'||env.LEGAL_READY!=='true')fail(503,'Pagamento HAZID aguarda configuração e validação financeira.');
 const b=(await readJSON(request,2000))??{},method=b.paymentMethod,key=request.headers.get('Idempotency-Key')||'';
 if(!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(key)||!['pix','credit_card','boleto'].includes(method)||Object.keys(b).some(k=>k!=='paymentMethod'))fail(400,'Pedido de certificado inválido.');
 const base=env.ACADEMY_PUBLIC_ORIGIN;
 if(!['https://bomnegocioia.com.br','https://www.bomnegocioia.com.br'].includes(base))fail(503,'Origem de pagamento não confirmada.');
 const id=crypto.randomUUID(),inserted=await sql(env,"INSERT INTO academy_thematic_payment_intents(id,user_id,course_id,edition,total_cents,currency,live_mode,idempotency_key,status,created_at) VALUES(?,?,?, ?,3000,'BRL',1,?,'creating',?) ON CONFLICT(user_id,idempotency_key) DO NOTHING RETURNING id",id,user.id,hazid.id,hazid.edition,key,now()).first();
 if(!inserted){const prior=await sql(env,'SELECT checkout_url,status FROM academy_thematic_payment_intents WHERE user_id=? AND idempotency_key=?',user.id,key).first();if(prior?.checkout_url&&prior.status==='pending')return {url:checkoutURL(prior.checkout_url,false)};fail(409,'Tentativa em conciliação. Consulte seu histórico antes de reenviar.');}
 const type=method==='pix'?'bank_transfer':method==='boleto'?'ticket':'credit_card';
 const preference=await mercadoPagoAPI(env,'/checkout/preferences','POST',{items:[{id:hazid.id+'-certificate',title:'Certificado opcional - '+hazid.title,quantity:1,currency_id:'BRL',unit_price:30}],external_reference:id,metadata:{intent_id:id,course_id:hazid.id,edition:hazid.edition},back_urls:{success:base+'/academia/cursos/qsms-004/previa/leitor/',pending:base+'/academia/cursos/qsms-004/previa/leitor/',failure:base+'/academia/cursos/qsms-004/previa/leitor/'},notification_url:base+'/api/academy/payments/mercadopago/webhook',payment_methods:{installments:1,default_payment_method_id:method==='pix'?'pix':undefined,excluded_payment_types:['ticket','atm','debit_card','credit_card','bank_transfer'].filter(x=>x!==type).map(id=>({id}))},expires:true,expiration_date_from:new Date((now()-60)*1000).toISOString(),expiration_date_to:new Date((now()+86400)*1000).toISOString()},fetcher);
 if(String(preference.collector_id)!==env.MP_COLLECTOR_ID||typeof preference.id!=='string')fail(503,'Recebedor do pagamento não confirmado.');
 const url=checkoutURL(preference.init_point,false);
 await sql(env,"UPDATE academy_thematic_payment_intents SET preference_id=?,checkout_url=?,status='pending' WHERE id=? AND status='creating'",preference.id,url,id).run();return {id,url};
}
export async function thematicCertificate(env,user,state){
 if(!state.certificateEligible)fail(403,state.reasons.join(' '));
 const identity=await studentIdentity(env,user);if(!identity)fail(403,'Complete seus dados de identificação antes da emissão.');
 const date=new Date().toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'}),id=crypto.randomUUID();
 const snapshot={studentName:identity.name,cpf:identity.cpf,title:hazid.title,edition:hazid.edition,hours:hazid.hours,date,completionDate:date,modality:'On-line',badgeLabel:'HAZID',disciplines:['Identificação de perigos','Cenários e barreiras','Análise de riscos','Prática offshore'],issuer:env.ACADEMY_ISSUER_NAME,signatory:env.ACADEMY_SIGNATORY_NAME,syllabus:hazid.modules.map(m=>m.title),syllabusDetails:hazid.modules.map(m=>({title:m.title,lessons:[m.objective]})),code:token()};
 await sql(env,'INSERT INTO academy_certificates(id,code,user_id,course_id,edition,snapshot_json,issued_at) VALUES(?,?,?,?,?,?,?) ON CONFLICT(user_id,course_id,edition) DO NOTHING',id,snapshot.code,user.id,hazid.id,hazid.edition,'sealed:'+await seal(env,JSON.stringify(snapshot)),now()).run();
 const row=await sql(env,'SELECT id FROM academy_certificates WHERE user_id=? AND course_id=? AND edition=? AND revoked_at IS NULL',user.id,hazid.id,hazid.edition).first();
 if(!row)fail(409,'Certificado indisponível. Consulte a instituição.');return {id:row.id,url:'/api/academy/certificates/'+row.id+'.pdf'};
}
