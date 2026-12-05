import test from 'node:test';
import assert from 'node:assert/strict';
import {academyPolicy} from '../public/academia/catalog-data.js';
import {purchaseContent} from '../public/academia/catalog-view.js';
import {normativeReferences,academyDecisions} from '../public/academia/policy.js';
test('monthly allowance excludes Auditor while six/twelve months include it without reopening sales',()=>{
 const [monthly,six,year]=academyPolicy.plans;
 assert.equal(monthly.courseLimit,30);assert.equal(monthly.certificateAllowance,30);assert.equal(monthly.auditorIncluded,false);
 assert.equal(six.auditorIncluded,true);assert.equal(year.auditorIncluded,true);
 assert.deepEqual(academyPolicy.plans.map(p=>p.totalPriceCents),[14999,77994,119988]);
 assert.deepEqual([six.maxInstallments,year.maxInstallments],[6,12]);
 assert(academyPolicy.plans.every(p=>p.blocked&&!p.purchaseEnabled));
});
test('all pending products remain unavailable even when old payment readiness flag is true',()=>{
 const view=purchaseContent([],true,true);
 assert(!view.includes('data-action="buy-auditor"'));
 assert(view.includes('R$ 30,00'));assert(view.includes('8º dia'));assert(view.includes('7,0'));
 assert.equal(academyDecisions.commercialRelease,false);
});
test('national SST adoption stays separate from international auditing guidelines',()=>{
 assert.equal(normativeReferences.length,4);
 assert(normativeReferences.some(n=>n.name==='ABNT NBR ISO 45001:2024 com Emenda 1:2025'));
 const audit=normativeReferences.find(n=>n.name==='ISO 19011:2026');
 assert(audit.note.includes('não confirmada'));
});
