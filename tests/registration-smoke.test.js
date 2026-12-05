import test from 'node:test';import assert from 'node:assert/strict';
import {registrationSmoke} from '../scripts/academy/registration-smoke.mjs';
function fixture({duplicate=false,loginFailure=false,meFailure=false}={}){const calls=[];const fetcher=async(url,options)=>{calls.push({url,options});
 if(url.endsWith('/settings'))return Response.json({success:true,result:{bindings:[{type:'d1',name:'DB',id:'6db37485-7144-4e5a-98a0-b99b4b659b5b'}]}});
 if(url.endsWith('/query')){assert.deepEqual(JSON.parse(options.body).params,['test-id','aluno-test-id']);return Response.json({success:true,result:[{success:true,meta:{changes:2},results:[{id:'test-id'}]}]});}
 if(url.endsWith('/status'))return Response.json({registrationEnabled:true,paymentsEnabled:false,academyTermsVersion:'v',academyPrivacyVersion:'v'});
 if(url.endsWith('/signup'))return duplicate?Response.json({error:'duplicate'},{status:409}):Response.json({accountId:'test-id'},{status:201});
 if(url.endsWith('/login'))return loginFailure?Response.json({error:'login'},{status:503}):Response.json({user:{id:'test-id',admin:false}},{headers:{'set-cookie':'session=test; HttpOnly; Secure'}});
 if(url.endsWith('/me'))return Response.json({user:{id:'test-id',admin:meFailure}});
 if(url.endsWith('/certificates'))return Response.json({certificates:[]});
 if(url.endsWith('/logout'))return Response.json({ok:true});throw Error('unexpected path');};return {calls,fetcher};}
test('operational smoke cleans only its newly created account and returns no test credentials',async()=>{const f=fixture();const result=await registrationSmoke('test-token',f.fetcher);assert.equal(result.signupTested,true);assert.equal(result.certificatesIssued,false);assert(!JSON.stringify(result).includes('example.invalid'));assert.equal(f.calls.filter(c=>c.url.endsWith('/query')).length,1);});
test('duplicate CPF cannot cause deletion of an existing account',async()=>{const f=fixture({duplicate:true});const result=await registrationSmoke('test-token',f.fetcher);assert.equal(result.signupTested,false);assert(!f.calls.some(c=>c.url.endsWith('/query')));});
test('failed login or privilege check still cleans its own account',async()=>{for(const config of [{loginFailure:true},{meFailure:true}]){const f=fixture(config);await assert.rejects(()=>registrationSmoke('test-token',f.fetcher));assert.equal(f.calls.filter(c=>c.url.endsWith('/query')).length,1);}});
