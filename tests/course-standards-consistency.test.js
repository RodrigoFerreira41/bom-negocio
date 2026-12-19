import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {scheduledCourses} from '../public/academia/catalog-data.js';
import {course} from '../public/academia/course-data.js';
import {renderSchedule} from '../public/academia/catalog-view.js';
const standards=JSON.parse(readFileSync(new URL('../public/academia/course-standards.json',import.meta.url))).courses;
test('all catalog courses share official titles and workloads with reader identification',()=>{
 for(const item of scheduledCourses){
  assert.equal(standards[item.id]?.title,item.title,item.id);
  assert.equal(standards[item.id].hours,item.hours,item.id);
  if(Number(item.id.slice(-3))>=46)assert.equal(standards[item.id].hoursValidated,false,item.id);
  const path=item.readerURL||`/academia/cursos/${item.id}/previa/`;
  assert(existsSync(new URL('../public'+path+'index.html',import.meta.url)),path);
 }
 assert.equal(standards['sgi-integrado'].title,course.title);
 assert.equal(standards['sgi-integrado'].hours,40);
});
test('preview readers are labeled as previews throughout the catalog',()=>{
 const nodes={}; const main={innerHTML:'',querySelector(selector){return nodes[selector]??=( {value:selector==='#schedule-month'?'all':'',innerHTML:'',addEventListener(){}} );}};
 renderSchedule(main);
 const html=nodes['#schedule-rows'].innerHTML;
 for(const item of scheduledCourses.filter(c=>c.readerURL&&c.status!=='published')){
  assert(html.includes(`href="${item.readerURL}">${item.title.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')} · Ver prévia de leitura`),item.id);
 }
 assert(main.innerHTML.includes(`${scheduledCourses.length} temas`));
});
