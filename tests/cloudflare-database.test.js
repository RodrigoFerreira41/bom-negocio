import test from 'node:test';
import assert from 'node:assert/strict';
import {prepareDatabase} from '../scripts/cloudflare-database.mjs';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const schema=readFileSync(new URL('../migrations/0001_accounts.sql',import.meta.url),'utf8');
const uuid='12345678-1234-1234-1234-123456789abc';
const columns={
 users:['id','username','password_hash','salt','recovery_hash','credits','created_at','terms_version'],
 sessions:['token_hash','user_id','expires_at'],workspaces:['user_id','data','revision','updated_at'],
 attempts:['bucket','count','expires_at'],
 ai_requests:['id','user_id','request_hash','provider','model','created_at','day','status','result_json','input_tokens','output_tokens'],
 credit_events:['id','actor_id','user_id','amount','created_at']
};
function mock({existing=false,bound=false,unknown=false}={}){
 let hasSecret=existing;const calls=[];
 const fetcher=async(url,options)=>{
  calls.push({url,method:options.method,body:options.body});
  if(url.endsWith('/settings'))return Response.json({success:true,result:{bindings:[...(bound?[{name:'DB',type:'d1',id:unknown?'different-id':uuid}]:[]),...(hasSecret?[{name:'AUTH_PEPPER',type:'secret_text'}]:[])]}});
  if(url.includes('/query')){
   const {sql}=JSON.parse(options.body);
   let result;
   if(sql.includes('sqlite_master'))result=[{success:true,results:existing?[...Object.keys(columns),'_bnia_schema'].map(name=>({name})):[]}];
   else if(sql.includes('SELECT schema_hash'))result=[{success:true,results:[{schema_hash:createHash('sha256').update(schema).digest('hex')}]}];
   else if(sql.startsWith('PRAGMA table_info'))result=Object.values(columns).map(cols=>({success:true,results:cols.map(name=>({name}))}));
   else result=[{success:true,results:[]}];
   return Response.json({success:true,result});
  }
  if(url.includes('/secrets')){hasSecret=true;return Response.json({success:true,result:{name:'AUTH_PEPPER',type:'secret_text'}});}
  if(url.endsWith('/d1/database'))return Response.json({success:true,result:{uuid,name:'bom-negocio-ia'}});
  if(url.includes('d1/database?'))return Response.json({success:true,result:existing||bound?[{uuid,name:'bom-negocio-ia'}]:[]});
  throw new Error('Unexpected call');
 };
 return {fetcher,calls};
}
test('prepares dedicated D1 schema and secret without leaking credentials in result',async()=>{
 const m=mock();const result=await prepareDatabase('test-token',schema,m.fetcher,()=> 'private-secret-'.repeat(6));
 assert.equal(result.databaseId,uuid);assert.equal(result.databaseBound,false);
 assert(!JSON.stringify(result).includes('private-secret'));
 assert.equal(m.calls.filter(c=>c.url.endsWith('/secrets')&&c.method==='PUT').length,1);
 assert(m.calls.some(c=>c.url.endsWith('/d1/database')&&c.method==='POST'));
 assert(!m.calls.some(c=>c.method==='DELETE'));
});
test('reuses recognized database and preserves existing authentication secret',async()=>{
 const m=mock({existing:true,bound:true});
 const result=await prepareDatabase('token',schema,m.fetcher,()=>{throw new Error('Must not rotate');});
 assert.equal(result.databaseBound,true);
 assert(!m.calls.some(c=>c.url.endsWith('/secrets')&&c.method==='PUT'));
 assert(!m.calls.some(c=>c.url.endsWith('/d1/database')&&c.method==='POST'));
 assert(!m.calls.some(c=>c.body?.includes('CREATE TABLE')));
});
test('does not overwrite an unrelated DB binding',async()=>{
 const m=mock({bound:true,unknown:true});
 await assert.rejects(prepareDatabase('token',schema,m.fetcher),/outro banco/);
 assert(!m.calls.some(c=>c.method!=='GET'));
});
test('missing token or provider errors stop with safe messages',async()=>{
 let called=false;await assert.rejects(prepareDatabase('',schema,async()=>{called=true;}),/ausente/);assert.equal(called,false);
 await assert.rejects(prepareDatabase('secret-token',schema,async()=>new Response('secret-token',{status:403})),error=>error.message.includes('HTTP 403')&&!error.message.includes('secret-token'));
});
