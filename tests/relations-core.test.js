import {test} from 'node:test';import assert from 'node:assert/strict';
import {summarizeRelations as summarize} from '../public/academia/relations-core.js';
const nodes=['A','B','C'].map(id=>({id}));
test('relations: reconcile direction, counts and isolated factor',()=>{
 const r=summarize(nodes,[{from:'A',to:'B'}]);assert.deepEqual(r.counts,[{id:'A',incoming:0,outgoing:1},{id:'B',incoming:1,outgoing:0},{id:'C',incoming:0,outgoing:0}]);assert.equal(r.totalIn,r.totalOut);assert.equal(r.causalConfirmation,false);
});
test('relations: reject duplicates without double counting',()=>assert.throws(()=>summarize(nodes,[{from:'A',to:'B'},{from:'A',to:'B'}])));
test('relations: reject self links and absent factors',()=>{for(const e of [{from:'A',to:'A'},{from:'A',to:'D'}])assert.throws(()=>summarize(nodes,[e]));});
test('relations: preserve two directions without claiming a cause',()=>{const r=summarize(nodes,[{from:'A',to:'B'},{from:'B',to:'A'}]);assert.equal(r.relations,2);assert.equal(r.counts[0].incoming,1);assert.equal(r.counts[0].outgoing,1);});
test('relations: reject ambiguous node identity',()=>assert.throws(()=>summarize([{id:'A'},{id:'A'}],[])));
