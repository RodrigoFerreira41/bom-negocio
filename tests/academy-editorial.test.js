import test from 'node:test';
import assert from 'node:assert/strict';
import {capitalizeAfterColon} from '../public/academia/editorial.js';
import {course} from '../public/academia/course-data.js';
test('editorial capitalization preserves ISO editions, clocks, URLs and Portuguese accents',()=>{
  assert.equal(capitalizeAfterColon('Objetivo: avaliar eficácia. Evidência: óleo identificado.'),'Objetivo: Avaliar eficácia. Evidência: Óleo identificado.');
  assert.equal(capitalizeAfterColon('ISO 9001:2026 · 08:00'),'ISO 9001:2026 · 08:00');
  assert.equal(capitalizeAfterColon('https://exemplo.invalid/curso:auditoria'),'https://exemplo.invalid/curso:auditoria');
});
test('demonstration lessons use individual examples and activities',()=>{
  const lessons=course.modules.flatMap(module=>module.lessons);
  assert.equal(new Set(lessons.map(lesson=>lesson.example)).size,lessons.length);
  assert.equal(new Set(lessons.map(lesson=>lesson.question)).size,lessons.length);
  assert.ok(lessons.every(lesson=>lesson.example.startsWith('Caso fictício: ')));
});
