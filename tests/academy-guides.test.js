import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {environmentalCourses} from '../public/academia/meio-ambiente/data.js';
import {newCourses} from '../public/academia/portal/new-courses.js';
import {guides,qualityMaterials} from '../public/academia/portal/guides/index.js';
test('500 fichas introdutórias com conceitos e atividades distintos por ID e referências',()=>{
 const ids=[...environmentalCourses,...Object.values(newCourses).flat()].map(c=>c.id);
 assert.equal(Object.keys(guides).length,500);assert.deepEqual(new Set(Object.keys(guides)),new Set(ids));
 const concepts=new Set(),activities=new Set();
 for(const id of ids){const g=guides[id];assert.ok(g.concept.length>=70,id);assert.ok(g.activity.length>=35,id);assert.ok(g.context.length>=100,id);assert.ok(g.sources.length>=2,id);assert.ok(g.sources.every(([name,url])=>name&&url.startsWith('https://')));concepts.add(g.concept);activities.add(g.activity);}
 assert.equal(concepts.size,500);assert.equal(activities.size,500);
});
test('23 PDFs existentes e controle de material dos 600 IDs, sem liberação indevida',()=>{
 const local=existsSync(new URL('../public/academia/cursos/qsms-001/material.pdf',import.meta.url));
 assert.equal(Object.keys(qualityMaterials).length,23);
 if(local)for(const path of Object.values(qualityMaterials))assert.ok(existsSync(new URL('../public'+path,import.meta.url)),path);
 const data=JSON.parse(readFileSync(new URL('../docs/academy/inventario-editorial-600.json',import.meta.url),'utf8')).courses;
 assert.equal(data.length,600);assert.equal(data.filter(x=>x.introductoryGuide===true).length,500);
 assert.equal(data.filter(x=>x.existingPDF).length,23);assert.equal(data.filter(x=>x.legacyReader).length,100);
 assert.ok(data.every(x=>x.officialReleaseVerified===false&&x.enrollmentEnabled===false));
});
