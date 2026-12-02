import test from 'node:test';
import assert from 'node:assert/strict';
import {capitalizeAfterColon} from '../public/academia/editorial.js';
test('editorial capitalization preserves ISO editions, clocks, URLs and Portuguese accents',()=>{
  assert.equal(capitalizeAfterColon('Objetivo: avaliar eficácia. Evidência: óleo identificado.'),'Objetivo: Avaliar eficácia. Evidência: Óleo identificado.');
  assert.equal(capitalizeAfterColon('ISO 9001:2026 · 08:00'),'ISO 9001:2026 · 08:00');
  assert.equal(capitalizeAfterColon('https://exemplo.invalid/curso:auditoria'),'https://exemplo.invalid/curso:auditoria');
});
