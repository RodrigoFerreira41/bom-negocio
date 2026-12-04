import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calculateScatter as calc} from '../public/academia/scatter-math.js';
test('scatter: positive and negative alignment retain pairs',()=>{
 const p=[[1,3],[2,5],[3,7]];assert.ok(Math.abs(calc(p).r-1)<1e-12);assert.equal(p[0][1],3);
 assert.ok(Math.abs(calc([[1,7],[2,5],[3,3]]).r+1)<1e-12);
});
test('scatter: nonlinear association may have zero Pearson',()=>assert.ok(Math.abs(calc([[-2,4],[-1,1],[0,0],[1,1],[2,4]]).r)<1e-12));
test('scatter: constant coordinate has undefined correlation',()=>assert.equal(calc([[1,0],[2,0],[3,0]]).r,null));
test('scatter: reject missing, nonfinite and incompatible pairs',()=>{
 for(const p of [[[1,2],[2,3]],[[1,2],[2,null],[3,4]],[[1,2],[2,Infinity],[3,4]],[[1,2],[2],[3,4]]])assert.throws(()=>calc(p));
});
test('scatter: preserve repeated records and handle large offsets',()=>{
 assert.equal(calc([[1,2],[1,2],[2,3]]).n,3);
 assert.ok(Math.abs(calc([[1e10,1],[1e10+1,2],[1e10+2,3]]).r-1)<1e-6);
});
