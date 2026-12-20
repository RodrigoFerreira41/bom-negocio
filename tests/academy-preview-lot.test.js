import test from 'node:test';
import assert from 'node:assert/strict';
import {firstReadings,formativeCases} from '../public/academia/portal/first-readings.js';
import {newCourses} from '../public/academia/portal/new-courses.js';
test('lote editorial de quatro prévias: 40 leituras autorais, quatro oficinas e quatro interações',()=>{
 const original=Object.values(newCourses).flat();let count=0;const bodies=new Set();
 for(const [id,c] of Object.entries(firstReadings)){
  assert.ok(original.some(a=>a.id===id));assert.equal(c.modules.length,5);assert.ok(c.sources.length>=2);assert.equal(c.case.length,4);
  for(const [,lessons] of c.modules){assert.equal(lessons.length,2);for(const [title,text,task] of lessons){assert.ok(title&&task);assert.ok(text.length>240);assert.ok(!bodies.has(text));bodies.add(text);count++;}}
  assert.equal(formativeCases[id].options.length,3);assert.ok(formativeCases[id].feedback);
 }
 assert.equal(count,40);assert.equal(bodies.size,40);
});
