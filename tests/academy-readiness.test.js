import test from 'node:test';
import assert from 'node:assert/strict';
import {inspectAcademyReadiness} from '../scripts/academy/readiness-report.mjs';
import {academyPolicy} from '../public/academia/catalog-data.js';
test('readiness reads only metadata and never returns secret values, contacts or student data',async()=>{
 const calls=[];
 const report=await inspectAcademyReadiness('test-secret',async(url,options)=>{
  calls.push(options);
  return Response.json({success:true,result:url.endsWith('/settings')?{bindings:[{type:'d1',name:'DB',id:'6db37485-7144-4e5a-98a0-b99b4b659b5b'},{type:'plain_text',name:'OPERATOR_CONTACT',text:'private@example.invalid'},{type:'secret_text',name:'MP_ACCESS_TOKEN',text:'never-return-this'}]}:[{success:true,results:[{name:'user_profiles'},{name:'password_resets'}]}]});
 });
 assert.equal(report.accessible,true);assert.equal(report.identitySchema,true);assert.equal(report.mercadoPagoTokenPresent,true);
 assert(!JSON.stringify(report).includes('private@example.invalid'));assert(!JSON.stringify(report).includes('never-return-this'));assert(!JSON.stringify(report).includes('test-secret'));
 assert.deepEqual(calls.map(x=>x.method),['GET','POST']);assert(JSON.parse(calls[1].body).sql.startsWith('SELECT name FROM sqlite_master'));
});
test('missing permission or infrastructure failure is reported without changing configuration',async()=>{
 let calls=0;assert.equal((await inspectAcademyReadiness(null,async()=>{calls++;})).accessible,false);assert.equal(calls,0);
 const denied=await inspectAcademyReadiness('test-only',async()=>new Response('',{status:403}));assert.equal(denied.accessible,false);assert(denied.reason.includes('403'));
});
test('confirmed commercial decisions retain lifetime Auditor access and buyer-paid installments',()=>{
 assert.equal(academyPolicy.auditorLifetimeAccess,true);
 assert.equal(academyPolicy.monthlyAllowanceBasis,'completed_and_approved_during_term');
 assert.equal(academyPolicy.firstFreeCourseExcluded,true);assert.equal(academyPolicy.earnedCertificateSurvivesExpiry,true);
 assert(academyPolicy.plans.every(p=>p.installmentInterestPayer==='buyer'));
});
