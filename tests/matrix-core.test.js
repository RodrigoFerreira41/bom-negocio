import {test} from 'node:test';import assert from 'node:assert/strict';import {inspectMatrix as inspect} from '../public/academia/matrix-core.js';
const rows=[{id:'R1'},{id:'R2'}],cols=[{id:'C1'}];const cells=()=>[{row:'R1',col:'C1',state:'P',reason:'Proposta',source:'Fonte a consultar'},{row:'R2',col:'C1',state:'?'}];
test('matrix: unknown differs from declared absence and proposed relation',()=>{const r=inspect(rows,cols,cells());assert.deepEqual(r.counts,{P:1,A:0,'?':1});assert.equal(r.total,2);assert.equal(r.priorityCalculated,false);});
test('matrix: missing crossing and duplicate crossing are rejected',()=>{assert.throws(()=>inspect(rows,cols,cells().slice(0,1)));assert.throws(()=>inspect(rows,cols,[cells()[0],cells()[0]]));});
test('matrix: invalid state and outside axis rejected',()=>{for(const change of [{state:'9'},{col:'C2'}]){const c=cells();Object.assign(c[0],change);assert.throws(()=>inspect(rows,cols,c));}});
test('matrix: examined cells require rationale and source',()=>{const c=cells();c[0].source='';assert.deepEqual(inspect(rows,cols,c).missing,[['R1','C1']]);});
test('matrix: reordering axes retains cell identity',()=>assert.deepEqual(inspect([...rows].reverse(),cols,cells()).counts,inspect(rows,cols,cells()).counts));
