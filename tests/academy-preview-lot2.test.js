import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {firstReadings,formativeCases} from '../public/academia/portal/first-readings.js';
import {secondReadings,secondQuizzes} from '../public/academia/portal/second-readings.js';
import {newCourses} from '../public/academia/portal/new-courses.js';
import {environmentalCourses} from '../public/academia/meio-ambiente/data.js';
import {scheduledCourses} from '../public/academia/catalog-data.js';
test('Lote 002: 100 novas leituras específicas, dez casos e cinquenta questões formativas',()=>{
 const all=[...environmentalCourses,...Object.values(newCourses).flat()];const bodies=new Set();const questions=new Set();
 for(const [id,c] of Object.entries({...firstReadings,...secondReadings})){
  assert.ok(all.some(a=>a.id===id));assert.equal(c.modules.length,5);assert.ok(c.sources.length>=1);assert.equal(c.case.length,4);
  for(const [module,lessons] of c.modules){assert.ok(module);assert.equal(lessons.length,2);for(const [title,text,task] of lessons){assert.ok(title&&task&&text.length>220,id+' '+title);assert.ok(!bodies.has(text));bodies.add(text);}}
  const q=secondQuizzes[id]||[formativeCases[id]];assert.equal(q.length,secondReadings[id]?5:1);
  for(const item of q){assert.ok(item.question&&item.feedback);assert.equal(item.options.length,3);assert.equal(new Set(item.options).size,3);assert.ok([0,1,2].includes(item.correct));assert.ok(!questions.has(item.question));questions.add(item.question);}
 }
 assert.equal(Object.keys(secondReadings).length,10);assert.equal(bodies.size,140);assert.equal(questions.size,54);
});
test('Inventário de 600 IDs distingue roteiros, prévias e estado acadêmico',()=>{
 const records=JSON.parse(readFileSync(new URL('../docs/academy/inventario-editorial-600.json',import.meta.url),'utf8')).courses;
 assert.equal(records.length,600);assert.equal(new Set(records.map(r=>r.id)).size,600);
 assert.deepEqual(new Set(records.map(r=>r.id)),new Set([...scheduledCourses,...environmentalCourses,...Object.values(newCourses).flat()].map(c=>c.id)));
 const authored=records.filter(r=>r.readingsVerified===10);
 assert.equal(authored.length,14);assert.equal(authored.reduce((sum,r)=>sum+r.readingsVerified,0),140);
 assert.ok(records.every(r=>r.enrollmentEnabled===false&&r.officialReleaseVerified===false));
 assert.equal(records.filter(r=>r.editorial==='Ficha introdutória publicada — conteúdo integral em produção').length,486);
});
