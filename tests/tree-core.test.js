import {test} from 'node:test';import assert from 'node:assert/strict';import {inspectTree as inspect} from '../public/academia/tree-core.js';
const sample=()=>[{id:'A',parent:null,label:'Objetivo'},{id:'B',parent:'A',label:'Entrega',criterion:'Conferir fonte',owner:'Revisor'},{id:'C',parent:'A',label:'Outra entrega'}];
test('tree: levels, leaves and missing plans are structural',()=>{const r=inspect(sample());assert.equal(r.levels,2);assert.equal(r.edges,2);assert.deepEqual(r.leaves,['B','C']);assert.deepEqual(r.missingLeafPlans,['C']);assert.equal(r.operationalApproval,false);});
test('tree: reject a disconnected cycle',()=>{const n=sample();n[1].parent='C';n[2].parent='B';assert.throws(()=>inspect(n),/Ciclo/);});
test('tree: reject missing parent and self reference',()=>{for(const p of ['X','B']){const n=sample();n[1].parent=p;assert.throws(()=>inspect(n));}});
test('tree: require one root and unique identities',()=>{const n=sample();n[1].parent=null;assert.throws(()=>inspect(n));n[1].id='A';assert.throws(()=>inspect(n));});
test('tree: a valid reparent changes depth without mutating input',()=>{const n=sample();n[2].parent='B';assert.equal(inspect(n).levels,3);assert.equal(n[2].parent,'B');});
