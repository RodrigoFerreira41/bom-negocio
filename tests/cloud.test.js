import test from 'node:test';
import assert from 'node:assert/strict';
import {CloudClient} from '../public/cloud.js';
test('synchronization serializes updates with the last confirmed revision',async()=>{let release;const barrier=new Promise(resolve=>{release=resolve;});const writes=[];const client=new CloudClient(()=>{},async(path,options)=>{const payload=JSON.parse(options.body);writes.push(payload);if(writes.length===1)await barrier;return Response.json({revision:payload.revision+1});});client.user={id:'one'};client.queue({value:1});const flushing=client.flush();client.queue({value:2});release();await flushing;clearTimeout(client.timer);assert.deepEqual(writes,[{state:{value:1},revision:0},{state:{value:2},revision:1}]);assert.equal(client.pending,null);assert.equal(client.revision,2);});
test('conflict preserves pending data and blocks accidental overwrites',async()=>{const client=new CloudClient(()=>{},async()=>Response.json({error:'Conflito'},{status:409}));client.user={id:'one'};client.queue({value:'preservar'});await assert.rejects(client.flush(),/Conflito/);assert.equal(client.blocked,true);assert.equal(JSON.parse(client.pending).value,'preservar');await assert.rejects(client.flush(),/bloqueada/);clearTimeout(client.timer);});
test('network failure preserves pending data without automatic repeated requests',async()=>{let calls=0;const client=new CloudClient(()=>{},async()=>{calls++;throw new Error('network');});client.user={id:'one'};client.queue({value:1});await assert.rejects(client.flush(),/Não foi possível/);assert.equal(calls,1);assert.notEqual(client.pending,null);clearTimeout(client.timer);});

test('default browser fetch keeps its global receiver',async()=>{
  const previous=globalThis.fetch;
  let calls=0;
  globalThis.fetch=async function(path,options){
    assert.equal(this,globalThis,'native browser fetch requires the global receiver');
    calls++;
    assert.equal(path,'/api/auth/login');
    assert.equal(options.credentials,'same-origin');
    return Response.json({user:{username:'fixture',admin:true}});
  };
  try{
    const client=new CloudClient();
    const result=await client.api('/auth/login',{method:'POST',body:'{}'});
    assert.equal(result.user.admin,true);
    assert.equal(calls,1);
  }finally{globalThis.fetch=previous;}
});
