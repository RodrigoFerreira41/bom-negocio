import test from 'node:test';
import assert from 'node:assert/strict';
import {TestD1} from './sqlite-adapter.js';
import worker from '../server/worker.js';
import {course} from '../public/academia/course-data.js';
import {paymentReadiness,verifyWebhook,acceptPayment,createCheckout,hasPaymentRight,cents} from '../server/academy/mercadopago.js';
const secret='test-only-webhook-secret-value-never-production';
async function signature(id,ts,requestId='test-request'){
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 const b=await crypto.subtle.sign('HMAC',key,new TextEncoder().encode(`id:${id};request-id:${requestId};ts:${ts};`));
 return `ts=${ts},v1=${[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}`;
}
async function fixture(live=1){
 const env={DB:new TestD1(),MP_ACCESS_TOKEN:'test-only-token-not-real-00000000',MP_WEBHOOK_SECRET:secret,MP_COLLECTOR_ID:'123',MP_ENVIRONMENT:live?'production':'test',ACADEMY_PUBLIC_ORIGIN:'https://bomnegocioia.com.br'};
 await env.DB.prepare("INSERT INTO users(id,username,password_hash,salt,recovery_hash,terms_version,created_at) VALUES('u','payment-test','test','test','test','test',1)").run();
 const intent={id:'intent',user_id:'u',course_id:course.id,edition:course.version,total_cents:49900,live_mode:live};
 await env.DB.prepare("INSERT INTO academy_payment_intents(id,user_id,course_id,edition,total_cents,currency,live_mode,idempotency_key,status,created_at) VALUES('intent','u',?,?,49900,'BRL',?,'key','pending',1)").bind(course.id,course.version,live).run();
 const payment={id:456,collector_id:123,currency_id:'BRL',transaction_amount:499,transaction_amount_refunded:0,external_reference:'intent',live_mode:!!live,status:'approved',captured:true,date_last_updated:'2026-12-02T12:00:00Z',metadata:{intent_id:'intent',course_id:course.id,edition:course.version}};
 return {env,intent,payment};
}
test('production checkout remains closed while flipbooks and financial validation are pending',async()=>{
 const {env}=await fixture();const s=await paymentReadiness(env);assert.equal(s.ready,false);assert(s.reasons.some(x=>x.includes('Flipbooks')));
 let calls=0;await assert.rejects(()=>createCheckout(new Request('https://bomnegocioia.com.br/api/academy/checkout'),env,{id:'u'},async()=>{calls++;}),e=>e.status===503);assert.equal(calls,0);
});
test('webhook authenticates exact provider manifest and rejects replay window or tampering',async()=>{
 const time=Date.now(),ts=String(time),id='456';const headers={'x-request-id':'test-request','x-signature':await signature(id,ts)};
 const req=()=>new Request(`https://bomnegocioia.com.br/api/academy/payments/mercadopago/webhook?data.id=${id}`,{headers});
 assert.equal(await verifyWebhook(req(),secret,time),id);await assert.rejects(()=>verifyWebhook(req(),secret,time+300001),e=>e.status===401);
 await assert.rejects(()=>verifyWebhook(new Request('https://bomnegocioia.com.br/?data.id=457',{headers}),secret,time),e=>e.status===401);
});
test('synthetic approved production-mode payment grants one edition once; refund blocks replay without erasing prior rights',async()=>{
 const {env,intent,payment}=await fixture();await acceptPayment(env,payment,intent);await acceptPayment(env,payment,intent);
 assert.equal(await hasPaymentRight(env,'u',course.id,course.version),true);assert.equal(await hasPaymentRight(env,'other',course.id,course.version),false);assert.equal(await hasPaymentRight(env,'u',course.id,'other'),false);
 assert.equal((await env.DB.prepare('SELECT COUNT(*) AS n FROM academy_entitlements').first()).n,1);
 await env.DB.prepare('UPDATE academy_enrollments SET certificate_right=1 WHERE user_id=?').bind('u').run();
 await acceptPayment(env,{...payment,status:'refunded',transaction_amount_refunded:499,date_last_updated:payment.date_last_updated},intent);
 await acceptPayment(env,payment,intent);await acceptPayment(env,{...payment,date_last_updated:'2026-12-02T14:00:00Z'},intent);
 assert.equal(await hasPaymentRight(env,'u',course.id,course.version),false);assert.equal((await env.DB.prepare("SELECT certificate_right FROM academy_enrollments WHERE user_id='u'").first()).certificate_right,1);
});
test('sandbox approvals never grant production access and mismatched financial data fail closed',async()=>{
 const {env,intent,payment}=await fixture(0);await acceptPayment(env,payment,intent);assert.equal(await hasPaymentRight(env,'u',course.id,course.version),false);assert.equal((await env.DB.prepare('SELECT COUNT(*) AS n FROM academy_enrollments').first()).n,0);
 for(const change of [{collector_id:999},{currency_id:'USD'},{transaction_amount:1},{live_mode:true},{metadata:{...payment.metadata,edition:'other'}}])await assert.rejects(()=>acceptPayment(env,{...payment,...change},intent),e=>e.status===409);
 assert.throws(()=>cents('499.001'));assert.equal(cents('499.00'),49900);
});
test('authenticated webhook route is exempt from browser Origin only for its exact path',async()=>{
 const r=await worker.fetch(new Request('https://bomnegocioia.com.br/api/academy/payments/mercadopago/webhook',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'}),{},{});assert.equal(r.status,503);
 const other=await worker.fetch(new Request('https://bomnegocioia.com.br/api/academy/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'}),{},{});assert.equal(other.status,403);
});
test('test checkout uses server amount, verified seller and stable attempt key without granting enrollment',async()=>{
 const {env}=await fixture(0);env.ACADEMY_PAYMENTS_TEST_ENABLED='true';
 const key='00000000-0000-0000-0000-000000000001';let calls=0;
 const request=(body={courseId:course.id,edition:course.version})=>new Request('https://bomnegocioia.com.br/api/academy/checkout',{method:'POST',headers:{'Content-Type':'application/json','Idempotency-Key':key},body:JSON.stringify(body)});
 const fetcher=async(url,init)=>{calls++;assert.equal(url,'https://api.mercadopago.com/checkout/preferences');const b=JSON.parse(init.body);assert.equal(b.items[0].unit_price,499);assert.equal(b.items[0].quantity,1);return Response.json({collector_id:123,id:'pref',sandbox_init_point:'https://sandbox.mercadopago.com.br/checkout/pay?pref_id=pref'});};
 const a=await createCheckout(request(),env,{id:'u'},fetcher,true);const b=await createCheckout(request(),env,{id:'u'},fetcher,true);assert.equal(a.id,b.id);assert.equal(calls,1);
 await assert.rejects(()=>createCheckout(request({courseId:course.id,edition:course.version,priceCents:1}),env,{id:'u'},fetcher,true),e=>e.status===400);
});
test('Pix and credit-card choices do not change the server price and exclude the opposite payment type',async()=>{
 for(const method of ['pix','credit_card']){const {env}=await fixture(0);env.ACADEMY_PAYMENTS_TEST_ENABLED='true';let preference;
 const request=new Request('https://bomnegocioia.com.br/api/academy/checkout',{method:'POST',headers:{'Content-Type':'application/json','Idempotency-Key':crypto.randomUUID()},body:JSON.stringify({courseId:course.id,edition:course.version,paymentMethod:method})});
 await createCheckout(request,env,{id:'u'},async(url,init)=>{preference=JSON.parse(init.body);return Response.json({collector_id:123,id:'pref-'+method,sandbox_init_point:'https://sandbox.mercadopago.com.br/checkout/pay?pref_id=sample'});},true);
 assert.equal(preference.items[0].unit_price,499);assert.equal(preference.payment_methods.installments,1);assert(preference.payment_methods.excluded_payment_types.some(t=>t.id===(method==='pix'?'credit_card':'bank_transfer')));
 }
});

test('SGI refund revokes a payment-only certificate but preserves independently granted prior rights',async()=>{for(const independent of [false,true]){const {env,intent,payment}=await fixture();await acceptPayment(env,payment,intent);if(independent)await env.DB.prepare('UPDATE academy_enrollments SET certificate_right=1').run();await env.DB.prepare('INSERT INTO academy_certificates(id,code,user_id,course_id,edition,snapshot_json,issued_at) VALUES(?,?,?,?,?,?,1)').bind('cert','code','u',course.id,course.version,'{}').run();await acceptPayment(env,{...payment,status:'refunded',transaction_amount_refunded:499,date_last_updated:'2026-12-03T12:00:00Z'},intent);const cert=await env.DB.prepare('SELECT revoked_at FROM academy_certificates').first();assert.equal(Boolean(cert.revoked_at),!independent);}});
