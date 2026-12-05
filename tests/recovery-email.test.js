import test from 'node:test';import assert from 'node:assert/strict';
import {activateRecoveryEmail} from '../scripts/academy/activate-recovery-email.mjs';
const options={cloudflareToken:'fixture-cloudflare-secret',resendKey:'fixture-resend-secret',runId:'test-1'};
function mock({domain='verified',event='delivered',deny=false}={}){
 const calls=[];const fetcher=async(url,request)=>{calls.push({url,method:request.method,body:request.body});
  if(deny)return new Response('fixture-resend-secret',{status:403});
  if(url.endsWith('/settings'))return Response.json({success:true,result:{bindings:[{type:'d1',name:'DB',id:'6db37485-7144-4e5a-98a0-b99b4b659b5b'},{type:'plain_text',name:'MAIL_FROM',text:'acesso@bomnegocioia.com.br'}]}});
  if(url.endsWith('/domains'))return Response.json({data:[{name:'bomnegocioia.com.br',status:domain}]});
  if(url.endsWith('/emails')){assert.deepEqual(JSON.parse(request.body).to,['academiadosgi@gmail.com']);return Response.json({id:'test-email-id'});}
  if(url.includes('/emails/'))return Response.json({last_event:event});
  if(url.endsWith('/secrets'))return Response.json({success:true});throw Error('Unexpected request');};return {fetcher,calls};
}
test('missing credentials do not send email or alter configuration',async()=>{let called=false;const result=await activateRecoveryEmail({},async()=>{called=true;});assert.equal(result.activated,false);assert.equal(called,false);});
test('unverified sender and pending or bounced delivery never enable recovery',async()=>{for(const config of [{domain:'pending'},{event:'sent'},{event:'bounced'}]){const m=mock(config);assert.equal((await activateRecoveryEmail(options,m.fetcher,async()=>{})).activated,false);assert(!m.calls.some(c=>c.method==='PUT'));}});
test('only verified delivery to the operator activates runtime secrets',async()=>{const m=mock();const result=await activateRecoveryEmail(options,m.fetcher,async()=>{});assert.equal(result.activated,true);assert(!JSON.stringify(result).includes('fixture-'));const writes=m.calls.filter(c=>c.method==='PUT');assert.deepEqual(writes.map(c=>JSON.parse(c.body).name),['RESEND_API_KEY','EMAIL_DELIVERY_APPROVED']);assert(m.calls.every(c=>!c.url.includes('/dns')&&!c.url.includes('/email/routing')));});
test('provider error cannot echo credentials',async()=>{const m=mock({deny:true});await assert.rejects(()=>activateRecoveryEmail(options,m.fetcher),e=>e.message.includes('403')&&!e.message.includes('fixture'));});
