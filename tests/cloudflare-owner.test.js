import test from 'node:test';
import assert from 'node:assert/strict';
import {bootstrapOwner} from '../scripts/cloudflare-owner.mjs';
const userId='12345678-1234-1234-1234-123456789abc';
test('owner workflow refuses missing or weak site password before network access',async()=>{
 let calls=0;
 for(const password of [undefined,'short','contains-newline\n'])await assert.rejects(bootstrapOwner('token',password,async()=>{calls++;}),/BOM_NEGOCIO_ADMIN_PASSWORD/);
 assert.equal(calls,0);
});
test('owner workflow verifies existing account and closes test session without changing credentials',async()=>{
 const calls=[];let loggedOut=false;
 const result=await bootstrapOwner('private-cloudflare-token','private-site-password-123',async(url,options)=>{
  calls.push({url,options});
  if(url.endsWith('/setup/status'))return Response.json({supported:true,initialized:true,available:false});
  if(url.endsWith('/auth/login'))return Response.json({user:{id:userId,username:'rodrigo'}},{headers:{'Set-Cookie':'__Host-bnia-session='+'b'.repeat(64)+'; Path=/; HttpOnly; Secure'}});
  if(url.endsWith('/me'))return Response.json({user:loggedOut?null:{id:userId,username:'rodrigo',admin:true}});
  if(url.endsWith('/state'))return Response.json({state:{version:2},revision:0});
  if(url.endsWith('/admin/users'))return Response.json({users:[{id:userId}]});
  if(url.endsWith('/auth/logout')){loggedOut=true;return Response.json({ok:true});}
  throw new Error('Unexpected request');
 });
 assert.equal(result.adminConfigured,true);assert.equal(result.logoutVerified,true);
 assert(!calls.some(call=>call.url.includes('api.cloudflare.com')));
 assert(!JSON.stringify(result).includes('password'));
 assert(!JSON.stringify(result).includes('private-cloudflare-token'));
});
