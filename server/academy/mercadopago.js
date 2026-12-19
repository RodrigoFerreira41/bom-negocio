import {newThematicPilot} from '../../public/academia/thematic-pilot-data.js';
import {fail,same,readJSON,now} from '../security.js';
import {course} from '../../public/academia/course-data.js';
const API='https://api.mercadopago.com';
const statement=(env,sql,...args)=>env.DB.prepare(sql).bind(...args);
const reply=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
const secretReady=env=>typeof env.MP_ACCESS_TOKEN==='string'&&env.MP_ACCESS_TOKEN.length>=20&&typeof env.MP_WEBHOOK_SECRET==='string'&&env.MP_WEBHOOK_SECRET.length>=20&&/^\d+$/.test(env.MP_COLLECTOR_ID||'');
export async function paymentReadiness(env){
 const reasons=[];
 if(!secretReady(env))reasons.push('Credenciais e conta recebedora não confirmadas.');
 if(!['test','production'].includes(env.MP_ENVIRONMENT))reasons.push('Ambiente de pagamento não definido.');
 if(env.ACADEMY_PAYMENT_VALIDATED!=='true')reasons.push('Validação financeira ponta a ponta pendente.');
 if(env.ACADEMY_RELEASE_APPROVED!=='true'||env.ACADEMY_HOURS_VALIDATED!=='40'||env.LEGAL_READY!=='true')reasons.push('Validação técnica e pedagógica do curso pendente.');
 if(env.ACADEMY_FLIPBOOK_RELEASE_APPROVED!=='true')reasons.push('Flipbooks completos e revisados pendentes.');
 let schema=false;try{schema=!!await statement(env,"SELECT version FROM academy_schema WHERE version='0003_academy_payments'").first();}catch{}
 if(!schema)reasons.push('Migração financeira pendente.');
 return {provider:'mercadopago',ready:reasons.length===0&&env.MP_ENVIRONMENT==='production'&&env.ACADEMY_PAYMENTS_ENABLED==='true',configured:secretReady(env),environment:env.MP_ENVIRONMENT==='production'?'production':'test',reasons,enabled:env.ACADEMY_PAYMENTS_ENABLED==='true',schema};
}
async function api(env,path,method='GET',body,fetcher=fetch){
 let r;try{r=await fetcher(API+path,{method,headers:{Authorization:'Bearer '+env.MP_ACCESS_TOKEN,'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body),redirect:'error',signal:AbortSignal.timeout(12000)});}catch{fail(503,'Mercado Pago não confirmou a operação. Não repita automaticamente.');}
 if(!r.ok){await r.body?.cancel();fail(503,'Mercado Pago não confirmou a operação.');}
 try{return await r.json();}catch{fail(503,'Resposta financeira inválida.');}
}
function checkoutURL(value,test){try{const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password||u.port||u.hostname!==(test?'sandbox.mercadopago.com.br':'www.mercadopago.com.br'))throw Error();return u.href;}catch{fail(503,'URL de checkout não confirmada.');}}
export async function createCheckout(request,env,user,fetcher=fetch,testing=false){
 const state=await paymentReadiness(env);const testAllowed=testing&&env.MP_ENVIRONMENT==='test'&&env.ACADEMY_PAYMENTS_TEST_ENABLED==='true'&&state.configured&&state.schema;if(!state.ready&&!testAllowed)fail(503,'Checkout indisponível. '+state.reasons.join(' '));
 const b=await readJSON(request,4096),key=request.headers.get('Idempotency-Key')||'';
 if(!/^[a-f0-9-]{36}$/.test(key))fail(400,'Identificador de tentativa inválido.');
 if(b.courseId!==course.id||b.edition!==course.version||Object.keys(b).some(k=>!['courseId','edition','paymentMethod'].includes(k)))fail(400,'Oferta indisponível.');
 const paymentMethod=b.paymentMethod||'credit_card';if(!['credit_card','pix'].includes(paymentMethod))fail(400,'Escolha Pix ou cartão de crédito à vista.');
 if(course.priceCents!==49900||course.certificatePriceCents!==0)fail(503,'Oferta precisa de revisão comercial.');
 const right=await statement(env,'SELECT 1 AS ok FROM academy_entitlements WHERE user_id=? AND course_id=? AND edition=? AND active=1',user.id,course.id,course.version).first();
 const old=await statement(env,'SELECT certificate_right FROM academy_enrollments WHERE user_id=? AND course_id=? AND edition=?',user.id,course.id,course.version).first();
 if(right||old?.certificate_right)fail(409,'Você já possui direito de acesso ou emissão para esta edição.');
 const id=crypto.randomUUID(),test=env.MP_ENVIRONMENT==='test';
 const inserted=await statement(env,"INSERT INTO academy_payment_intents(id,user_id,course_id,edition,total_cents,currency,live_mode,idempotency_key,status,created_at) VALUES(?,?,?,?,49900,'BRL',?,?,'creating',?) ON CONFLICT(user_id,idempotency_key) DO NOTHING RETURNING id",id,user.id,course.id,course.version,test?0:1,key,now()).first();
 if(!inserted){const prior=await statement(env,'SELECT * FROM academy_payment_intents WHERE user_id=? AND idempotency_key=?',user.id,key).first();if(prior?.checkout_url&&prior.status==='pending')return {id:prior.id,url:checkoutURL(prior.checkout_url,test),environment:state.environment};fail(409,'Tentativa anterior em conciliação. Consulte o histórico antes de tentar novamente.');}
 const base=env.ACADEMY_PUBLIC_ORIGIN;
 if(!['https://bomnegocioia.com.br','https://www.bomnegocioia.com.br'].includes(base))fail(503,'Origem comercial não confirmada.');
 const preference=await api(env,'/checkout/preferences','POST',{items:[{id:course.id,title:course.title,quantity:1,currency_id:'BRL',unit_price:499}],external_reference:id,metadata:{intent_id:id,course_id:course.id,edition:course.version},back_urls:{success:base+'/academia/#compras',pending:base+'/academia/#compras',failure:base+'/academia/#compras'},notification_url:base+'/api/academy/payments/mercadopago/webhook',payment_methods:{installments:1,default_payment_method_id:paymentMethod==='pix'?'pix':undefined,excluded_payment_types:['ticket','atm','debit_card',...(paymentMethod==='pix'?['credit_card']:['bank_transfer'])].map(id=>({id}))},expires:true,expiration_date_to:new Date((now()+86400)*1000).toISOString()},fetcher);
 if(String(preference.collector_id)!==env.MP_COLLECTOR_ID||typeof preference.id!=='string')fail(503,'Conta recebedora não corresponde à configuração.');
 const url=checkoutURL(test?preference.sandbox_init_point:preference.init_point,test);
 await statement(env,"UPDATE academy_payment_intents SET preference_id=?,checkout_url=?,status='pending' WHERE id=? AND status='creating'",preference.id,url,id).run();
 return {id,url,environment:state.environment};
}
export async function verifyWebhook(request,secret,time=Date.now()){
 const u=new URL(request.url),id=u.searchParams.get('data.id')||'',requestId=request.headers.get('x-request-id')||'',signature=request.headers.get('x-signature')||'';
 if(!/^\d{1,30}$/.test(id)||!requestId||requestId.length>100||/[\r\n;]/.test(requestId))fail(401,'Notificação não autenticada.');
 const parts=signature.split(',').map(x=>x.trim().split('='));if(parts.length!==2||new Set(parts.map(x=>x[0])).size!==2)fail(401,'Assinatura inválida.');
 const fields=Object.fromEntries(parts),{ts,v1}=fields;
 if(!/^\d{10}(?:\d{3})?$/.test(ts||'')||!/^[a-f0-9]{64}$/.test(v1||'')||typeof secret!=='string'||secret.length<20)fail(401,'Assinatura inválida.');
 const timestamp=Number(ts)*(ts.length===10?1000:1);if(Math.abs(time-timestamp)>300000)fail(401,'Notificação expirada.');
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 const bytes=await crypto.subtle.sign('HMAC',key,new TextEncoder().encode(`id:${id};request-id:${requestId};ts:${ts};`));
 const digest=[...new Uint8Array(bytes)].map(n=>n.toString(16).padStart(2,'0')).join('');if(!same(digest,v1))fail(401,'Assinatura inválida.');
 return id;
}
export function cents(value){const n=Number(value);if(!Number.isFinite(n)||n<0||!Number.isSafeInteger(Math.round(n*100))||Math.abs(n*100-Math.round(n*100))>1e-7)fail(400,'Valor financeiro inválido.');return Math.round(n*100);}
export async function acceptPayment(env,payment,intent,thematic=false){
 const kind=thematic==='new-thematic'?'new-thematic':thematic==='eightd'?'eightd':thematic==='porques'?'porques':thematic==='ishikawa'?'ishikawa':thematic?'hazid':'sgi';
 const tables=kind==='new-thematic'?{intents:'academy_new_thematic_payment_intents',payments:'academy_new_thematic_provider_payments',entitlements:'academy_new_thematic_entitlements'}:kind==='eightd'?{intents:'academy_eightd_payment_intents',payments:'academy_eightd_provider_payments',entitlements:'academy_eightd_entitlements'}:kind==='porques'?{intents:'academy_porques_payment_intents',payments:'academy_porques_provider_payments',entitlements:'academy_porques_entitlements'}:kind==='ishikawa'?{intents:'academy_ishikawa_payment_intents',payments:'academy_ishikawa_provider_payments',entitlements:'academy_ishikawa_entitlements'}:thematic?{intents:'academy_thematic_payment_intents',payments:'academy_thematic_provider_payments',entitlements:'academy_thematic_entitlements'}:{intents:'academy_payment_intents',payments:'academy_provider_payments',entitlements:'academy_entitlements'};
 if(kind==='new-thematic'){const c=newThematicPilot(intent.course_id);if(!c||c.edition!==intent.edition||intent.total_cents!==3000)fail(409,'Oferta temática inválida.');}
 else if(thematic&&(intent.course_id!==(kind==='eightd'?'qsms-007':kind==='porques'?'qsms-006':kind==='ishikawa'?'qsms-005':'qsms-004')||intent.edition!==(kind==='eightd'?'8d-2026-01':kind==='porques'?'porques-2026-01':kind==='ishikawa'?'ishikawa-fundamentos-2026-01':'hazid-2026-01')||intent.total_cents!==3000))fail(409,'Oferta temática inválida.');
 if(String(payment.collector_id)!==env.MP_COLLECTOR_ID||payment.currency_id!=='BRL'||cents(payment.transaction_amount)!==intent.total_cents||payment.external_reference!==intent.id||payment.live_mode!==(intent.live_mode===1))fail(409,'Pagamento não corresponde ao pedido.');
 if(payment.metadata?.intent_id!==intent.id||payment.metadata?.course_id!==intent.course_id||payment.metadata?.edition!==intent.edition)fail(409,'Edição financeira divergente.');
 const prior=await statement(env,`SELECT intent_id FROM ${tables.payments} WHERE id=?`,String(payment.id)).first();if(prior&&prior.intent_id!==intent.id)fail(409,'Pagamento já vinculado a outro pedido.');
 const updated=Date.parse(payment.date_last_updated);if(!Number.isFinite(updated)||!/^\d{1,30}$/.test(String(payment.id)))fail(409,'Identificação financeira inválida.');
 const states=['approved','pending','in_process','authorized','in_mediation','rejected','cancelled','refunded','charged_back'];if(!states.includes(payment.status))fail(409,'Estado financeiro não reconhecido.');
 const active=intent.live_mode===1&&payment.status==='approved'&&payment.captured===true&&cents(payment.transaction_amount_refunded||0)===0;
 const terminal=['refunded','charged_back','cancelled'].includes(payment.status)||cents(payment.transaction_amount_refunded||0)>0;
 // A terminal observation cannot be reversed by an old or replayed approval.
 const statements=[statement(env,`INSERT INTO ${tables.payments}(id,intent_id,status,active,terminal,provider_updated_at) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET status=excluded.status,active=excluded.active,terminal=excluded.terminal,provider_updated_at=excluded.provider_updated_at WHERE excluded.intent_id=${tables.payments}.intent_id AND (excluded.provider_updated_at>${tables.payments}.provider_updated_at OR (excluded.provider_updated_at=${tables.payments}.provider_updated_at AND excluded.terminal=1)) AND ${tables.payments}.terminal=0`,String(payment.id),intent.id,payment.status,active?1:0,terminal?1:0,updated),
 statement(env,`INSERT INTO ${tables.entitlements}(user_id,course_id,edition,payment_id,active) SELECT i.user_id,i.course_id,i.edition,p.id,p.active FROM ${tables.payments} p JOIN ${tables.intents} i ON i.id=p.intent_id WHERE p.id=? AND i.id=? ON CONFLICT(payment_id) DO UPDATE SET active=excluded.active`,String(payment.id),intent.id),
 statement(env,`INSERT INTO academy_enrollments(user_id,course_id,edition,status,origin,certificate_right,created_at) SELECT e.user_id,e.course_id,e.edition,'active','mercadopago',0,? FROM ${tables.entitlements} e WHERE e.payment_id=? AND e.active=1 ON CONFLICT(user_id,course_id,edition) DO NOTHING`,now(),String(payment.id)),
 statement(env,`UPDATE ${tables.intents} SET status=CASE WHEN EXISTS(SELECT 1 FROM ${tables.entitlements} e JOIN ${tables.payments} p ON p.id=e.payment_id WHERE p.intent_id=${tables.intents}.id AND e.active=1) THEN 'paid' ELSE 'review' END WHERE id=?`,intent.id)];
 // Um reembolso não elimina direitos independentes (gratuidade ou concessão anterior).
 const freeSchema=thematic&&await statement(env,"SELECT version FROM academy_schema WHERE version='0013_free_certificate'").first();
 const independent=thematic
  ?(freeSchema?"AND NOT EXISTS(SELECT 1 FROM academy_free_certificates f WHERE f.user_id=academy_certificates.user_id AND f.course_id=academy_certificates.course_id AND f.edition=academy_certificates.edition)":"")
  :"AND NOT EXISTS(SELECT 1 FROM academy_enrollments e WHERE e.user_id=academy_certificates.user_id AND e.course_id=academy_certificates.course_id AND e.edition=academy_certificates.edition AND e.certificate_right=1)";
 statements.push(statement(env,`UPDATE academy_certificates SET revoked_at=?,revocation_reason='Direito financeiro cancelado ou reembolsado.' WHERE user_id=? AND course_id=? AND edition=? AND revoked_at IS NULL AND NOT EXISTS(SELECT 1 FROM ${tables.entitlements} WHERE user_id=? AND course_id=? AND edition=? AND active=1) AND EXISTS(SELECT 1 FROM ${tables.payments} WHERE intent_id=? AND terminal=1) ${independent}`,now(),intent.user_id,intent.course_id,intent.edition,intent.user_id,intent.course_id,intent.edition,intent.id));
 await env.DB.batch(statements);
}
export async function paymentWebhook(request,env,fetcher=fetch){
 if(!secretReady(env))fail(503,'Recepção financeira ainda indisponível.');
 const id=await verifyWebhook(request,env.MP_WEBHOOK_SECRET),body=await readJSON(request,16384);
 if(body.type!=='payment'||String(body.data?.id)!==id)fail(400,'Evento financeiro não suportado.');
 const payment=await api(env,'/v1/payments/'+id,'GET',undefined,fetcher);if(String(payment.id)!==id)fail(409,'Identificador do pagamento divergente.');
 let intent=await statement(env,'SELECT * FROM academy_payment_intents WHERE id=?',payment.external_reference||'').first(),thematic=false;
 if(!intent&&await statement(env,"SELECT version FROM academy_schema WHERE version='0009_thematic_commerce'").first()){intent=await statement(env,'SELECT * FROM academy_thematic_payment_intents WHERE id=?',payment.external_reference||'').first();thematic=Boolean(intent);}
 if(!intent&&await statement(env,"SELECT version FROM academy_schema WHERE version='0010_ishikawa_commerce'").first()){intent=await statement(env,'SELECT * FROM academy_ishikawa_payment_intents WHERE id=?',payment.external_reference||'').first();if(intent)thematic='ishikawa';}
 if(!intent&&await statement(env,"SELECT version FROM academy_schema WHERE version='0011_porques_commerce'").first()){intent=await statement(env,'SELECT * FROM academy_porques_payment_intents WHERE id=?',payment.external_reference||'').first();if(intent)thematic='porques';}
 if(!intent&&await statement(env,"SELECT version FROM academy_schema WHERE version='0012_eightd_commerce'").first()){intent=await statement(env,'SELECT * FROM academy_eightd_payment_intents WHERE id=?',payment.external_reference||'').first();if(intent)thematic='eightd';}
 if(!intent&&await statement(env,"SELECT version FROM academy_schema WHERE version='0019_new_thematic_commerce'").first()){intent=await statement(env,'SELECT * FROM academy_new_thematic_payment_intents WHERE id=?',payment.external_reference||'').first();if(intent)thematic='new-thematic';}
 if(!intent)fail(409,'Pedido financeiro não localizado.');
 await acceptPayment(env,payment,intent,thematic);return reply({received:true});
}
export async function hasPaymentRight(env,userId,courseId,edition){try{return !!await statement(env,'SELECT 1 AS ok FROM academy_entitlements WHERE user_id=? AND course_id=? AND edition=? AND active=1',userId,courseId,edition).first();}catch{return false;}}

export {api as mercadoPagoAPI,checkoutURL,secretReady};
