import test from 'node:test';
import assert from 'node:assert/strict';
import {TestD1} from './sqlite-adapter.js';
import {CERTIFICATE_WAIT_SECONDS,releaseTimestamp,paidCertificateWindow} from '../server/academy/certificate-window.js';
async function fixture(){
 const env={DB:new TestD1()};
 await env.DB.prepare("INSERT INTO users(id,username,password_hash,salt,recovery_hash,terms_version,created_at) VALUES('u','wait-test','test','test','test','test',1)").run();
 await env.DB.prepare("INSERT INTO academy_enrollments(user_id,course_id,edition,status,origin,certificate_right,created_at) VALUES('u','sgi-integrado','edition','active','mercadopago',0,1000)").run();
 await env.DB.prepare("INSERT INTO academy_payment_intents VALUES('order','u','sgi-integrado','edition',49900,'BRL',1,'key','paid',NULL,NULL,1000)").run();
 await env.DB.prepare("INSERT INTO academy_provider_payments VALUES('payment','order','approved',1,0,1000000)").run();
 await env.DB.prepare("INSERT INTO academy_entitlements VALUES('u','sgi-integrado','edition','payment',1)").run();
 return env;
}
test('paid certificate stays blocked until the full seven-day window, with no rounding shortcut',async()=>{
 const env=await fixture(),boundary=1000+CERTIFICATE_WAIT_SECONDS;
 assert.equal((await paidCertificateWindow(env,'u','sgi-integrado','edition','sgi',boundary-1)).ready,false);
 assert.equal((await paidCertificateWindow(env,'u','sgi-integrado','edition','sgi',boundary)).ready,true);
 assert.equal((await paidCertificateWindow(env,'u','sgi-integrado','edition','sgi',boundary+1)).ready,true);
 assert.equal(releaseTimestamp(1000001,1000,1000),1001+CERTIFICATE_WAIT_SECONDS);
 assert.equal(releaseTimestamp(1000000,1000,2000),2000+CERTIFICATE_WAIT_SECONDS);
});
test('cancellation, refund, another account or another edition cannot pass the issuance check',async()=>{
 const env=await fixture(),check=()=>paidCertificateWindow(env,'u','sgi-integrado','edition','sgi',2000000);
 await env.DB.prepare("INSERT INTO academy_tickets VALUES('ticket','u','cancellation','Cancelamento','Solicitação de cancelamento','open',NULL,1100,1100)").run();
 assert.equal((await check()).ready,false);
 await env.DB.prepare("UPDATE academy_tickets SET status='resolved' WHERE id='ticket'").run();
 assert.equal((await check()).ready,true);
 assert.equal((await paidCertificateWindow(env,'other','sgi-integrado','edition','sgi',2000000)).ready,false);
 assert.equal((await paidCertificateWindow(env,'u','sgi-integrado','other','sgi',2000000)).ready,false);
 await env.DB.prepare("UPDATE academy_entitlements SET active=0").run();
 assert.equal((await check()).ready,false);
});
test('missing or invalid financial/access dates and database failure keep issuance unavailable',async()=>{
 assert.equal(releaseTimestamp(0,1000,1000),null);
 assert.equal(releaseTimestamp(1000000,1000,undefined),null);
 assert.equal((await paidCertificateWindow({},'u','sgi-integrado','edition')).ready,false);
 const env=await fixture();await env.DB.prepare("UPDATE academy_provider_payments SET terminal=1").run();
 assert.equal((await paidCertificateWindow(env,'u','sgi-integrado','edition','sgi',2000000)).ready,false);
});
