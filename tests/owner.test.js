import test from 'node:test';
import assert from 'node:assert/strict';
import worker,{api} from '../server/worker.js';
import {now} from '../server/security.js';
import {TestD1} from './sqlite-adapter.js';
const origin='https://bomnegocioia.com.br';
const password='senha-exclusiva-do-site-123';
const environment=()=>({DB:new TestD1(),AUTH_PEPPER:'test-only-pepper-'.repeat(4),OWNER_SETUP_KEY:now()+'.'+'a'.repeat(64)});
const req=(path,{method='GET',body,key,cookie=''}={})=>new Request(origin+'/api'+path,{method,headers:{Origin:origin,'Content-Type':'application/json',...(key?{'X-Bnia-Owner-Setup':key}:{}),Cookie:cookie},body:body===undefined?undefined:JSON.stringify(body)});
async function owner(env){return (await api(req('/setup/owner',{method:'POST',key:env.OWNER_SETUP_KEY,body:{username:'rodrigo',password}}),env)).json();}
async function login(env){const response=await api(req('/auth/login',{method:'POST',body:{username:'rodrigo',password}}),env);return {data:await response.json(),cookie:response.headers.get('set-cookie').split(';')[0]};}
test('private initialization does not open public registration or automatically assign admin',async()=>{
 const env=environment();assert.equal((await (await api(req('/status'),env)).json()).registrationEnabled,false);
 const created=await owner(env);assert(created.user.id);assert(!JSON.stringify(created).includes(password));assert(!JSON.stringify(created).includes(env.OWNER_SETUP_KEY));
 const session=await login(env);assert.equal(session.data.user.admin,false);
 env.ADMIN_USER_ID=created.user.id;
 const me=await api(req('/me',{cookie:session.cookie}),env);assert.equal((await me.json()).user.admin,true);
 await assert.rejects(owner(env),error=>error.status===409);
 assert.equal((await env.DB.prepare('SELECT COUNT(*) AS n FROM users').first()).n,1);
});
test('private initialization rejects missing, wrong or expired setup credentials',async()=>{
 for(const key of [undefined,'wrong',(now()-601)+'.'+'a'.repeat(64)]){
  const env=environment();if(key?.includes('.'))env.OWNER_SETUP_KEY=key;
  const response=await worker.fetch(req('/setup/owner',{method:'POST',key,body:{username:'rodrigo',password}}),env,{});
  assert.equal(response.status,403);assert.equal((await env.DB.prepare('SELECT COUNT(*) AS n FROM users').first()).n,0);
 }
});
test('initialization requires strong site password and configured owner name',async()=>{
 for(const body of [{username:'outro',password},{username:'rodrigo',password:'only-twelve-1'}]){
  const env=environment();await assert.rejects(api(req('/setup/owner',{method:'POST',key:env.OWNER_SETUP_KEY,body}),env),error=>error.status===400);
 }
});
test('authenticated recovery regeneration requires password and rotates a usable code',async()=>{
 const env=environment();await owner(env);const session=await login(env);
 await assert.rejects(api(req('/account/recovery',{method:'POST',cookie:session.cookie,body:{password:'senha-incorreta-123'}}),env),error=>error.status===401);
 const regenerated=await api(req('/account/recovery',{method:'POST',cookie:session.cookie,body:{password}}),env);
 const {recoveryCode}=await regenerated.json();assert.match(recoveryCode,/^[a-f0-9]{64}$/);
 const recovered=await api(req('/auth/recover',{method:'POST',body:{username:'rodrigo',password:'nova-senha-exclusiva-123',recoveryCode}}),env);
 assert.equal(recovered.status,200);
 await assert.rejects(api(req('/account/recovery',{method:'POST',body:{password}}),env),error=>error.status===401);
});
