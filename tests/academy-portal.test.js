import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {scheduledCourses} from '../public/academia/catalog-data.js';
import {environmentalCourses,plannedStudies,studyMethods} from '../public/academia/meio-ambiente/data.js';
import {newCourses} from '../public/academia/portal/new-courses.js';
import {availableCourseImages} from '../public/academia/course-images.js';
const keys=['qualidade','meio-ambiente','seguranca-do-trabalho','saude-ocupacional','compliance','responsabilidade-social'];
test('sete áreas, seis catálogos de 100 temas e identificadores únicos',()=>{
  const sets=[scheduledCourses,environmentalCourses,...Object.values(newCourses)];
  assert.equal(sets.length,6);
  for(const courses of sets){assert.equal(courses.length,100);assert.equal(new Set(courses.map(c=>c.id)).size,100);assert.equal(new Set(courses.map(c=>c.title)).size,100);}
  assert.equal(new Set(sets.flat().map(c=>c.id)).size,600);
  for(const file of ['public/index.html',...keys.map(k=>'public/academia/'+k+'/index.html')]){
    const html=readFileSync(new URL('../'+file,import.meta.url),'utf8');
    const nav=html.match(/<nav id="tabs"[^>]*>(.*?)<\/nav>/s)[1];
    assert.equal((nav.match(/<a /g)||[]).length,7);
    for(const key of keys)assert.ok(nav.includes('/academia/'+key+'/'));
    assert.ok(html.includes('/academia/portal/portal.js'));
    assert.ok(!html.includes('/app.js'));
  }
});
test('400 propostas transparentes e 150 etapas planejadas, sem matrícula ou horas validadas',()=>{
  assert.equal(studyMethods.length,6);
  for(const course of Object.values(newCourses).flat()){
    assert.equal(course.status,'Em produção');assert.equal(course.hoursValidated,false);
    assert.equal(course.topics.length,5);assert.ok(course.deliverable);
    assert.ok(availableCourseImages.includes(course.image));assert.equal(plannedStudies(course).length,150);
    assert.notEqual(course.enrollmentEnabled,true);
  }
});
