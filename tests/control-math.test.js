import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calculateIndividuals as calc} from '../public/academia/control-math.js';
test('individuals: published NIST worked example matches limits',()=>{
 const r=calc([49.6,47.6,49.9,51.3,47.8,51.2,52.6,52.4,53.6,52.1]);
 assert.ok(Math.abs(r.mean-50.81)<1e-10);assert.ok(Math.abs(r.mrMean-1.87777777777778)<1e-10);
 assert.ok(Math.abs(r.ucl-55.8041)<.0001);assert.ok(Math.abs(r.lcl-45.8159)<.0001);assert.deepEqual(r.signals,[]);
});
test('individuals: preserves order and computes n-1 moving ranges',()=>{
 const a=[1,3,2,6];const r=calc(a);assert.deepEqual(a,[1,3,2,6]);assert.deepEqual(r.movingRanges,[2,1,4]);
 assert.notEqual(r.mrMean,calc([1,2,3,6]).mrMean);
});
test('individuals: isolated extreme creates an investigation signal',()=>{
 const data=Array(20).fill(10);data[10]=30;assert.deepEqual(calc(data).signals,[11]);
});
test('individuals: reject missing, nonfinite, too few and constant data',()=>{
 for(const a of [[1,2],[1,null,3],[1,Infinity,3],[2,2,2],[1,'2',3]])assert.throws(()=>calc(a));
});
test('individuals: negative observations retain untruncated limits',()=>{
 const r=calc([-2,-1,-3,-2]);assert.ok(r.lcl<0);assert.equal(r.n,4);
});
