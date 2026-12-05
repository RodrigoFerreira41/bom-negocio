import test from 'node:test';
import assert from 'node:assert/strict';
import {checkPublicSite} from '../scripts/cloudflare-health.mjs';
const origin='https://bomnegocioia.com.br';
const status={version:'0.3.0',authEnabled:true,registrationEnabled:false,providers:[],paymentsEnabled:false};
test('public health validates status and requires authentication for private state',async()=>{
 const calls=[];const result=await checkPublicSite(origin,async(url,options)=>{calls.push({url,options});return url.endsWith('/status')?Response.json(status):new Response('{}',{status:401});});
 assert.equal(result.privateDataProtected,true);assert.equal(calls.length,2);assert(calls.every(c=>!c.options.headers.Authorization&&!c.options.headers.Cookie));
});
test('public health rejects unconfigured auth or exposed private state',async()=>{
 await assert.rejects(checkPublicSite(origin,async()=>Response.json({...status,authEnabled:false})),/aguardando/);
 await assert.rejects(checkPublicSite(origin,async(url)=>url.endsWith('/status')?Response.json(status):Response.json({state:{}})),/proteção/);
});
test('public health refuses unexpected origins and unplanned paid features',async()=>{
 await assert.rejects(checkPublicSite('https://example.invalid'),/Origem/);
 await assert.rejects(checkPublicSite(origin,async()=>Response.json({...status,providers:[{id:'paid'}]})),/recursos/);
});
test('reviewed free registration is healthy without enabling commerce',async()=>{const {TERMS,PRIVACY}=await import('../public/academia/legal.js');const free={...status,registrationEnabled:true,academyTermsVersion:TERMS,academyPrivacyVersion:PRIVACY,operator:{name:'Operador fictício',contact:'test@example.invalid'}};const result=await checkPublicSite(origin,async url=>url.endsWith('/status')?Response.json(free):new Response('{}',{status:401}));assert.equal(result.registrationEnabled,true);await assert.rejects(checkPublicSite(origin,async()=>Response.json({...free,academyPrivacyVersion:'obsolete'})),/recursos/);});
