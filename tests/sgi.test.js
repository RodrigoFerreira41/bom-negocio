import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {readiness} from '../scripts/sgi-readiness.mjs';
import worker from '../server/worker.js';
const matrix=()=>JSON.parse(readFileSync(new URL('../docs/sgi-controles-essenciais.json',import.meta.url),'utf8'));

test('SGI release stays blocked when controls are pending or merely marked complete',()=>{
  const data=matrix();assert.equal(readiness(data).pendentes,119);
  for(const item of data.controles)item.status='Concluído';
  assert.equal(readiness(data).liberacaoDocumental,false);
  for(const item of data.controles)Object.assign(item,{responsavel:'Responsável de teste',revisor:'Revisor de teste',dataValidacao:'2026-12-01',evidencias:['teste://evidencia']});
  assert.equal(readiness(data).liberacaoDocumental,true);
  data.controles[0].status='Não aplicável';assert.equal(readiness(data).pendentes,1);
  data.controles[0].justificativa='Escopo não utiliza este recurso.';assert.equal(readiness(data).pendentes,0);
});
test('SGI readiness rejects incomplete matrices and duplicate controls',()=>{
  const data=matrix();data.controles[1].id=data.controles[0].id;assert.throws(()=>readiness(data),/duplicado/);
  data.controles.pop();assert.throws(()=>readiness(data),/119/);
});
test('SGI demo uses local resources compatible with the existing CSP and has no data collection',async()=>{
  const root=new URL('../public/',import.meta.url);
  for(const path of ['academia/index.html','academia/fundamentos.html']){
    const html=readFileSync(new URL(path,root),'utf8');
    assert.match(html,/name="viewport"/);assert.doesNotMatch(html,/<style\b|<script(?![^>]*\bsrc=)[^>]*>|\son\w+\s*=|\sstyle\s*=/i);
    for(const match of html.matchAll(/(?:href|src)="(\/[^"#]*)"/g))assert(existsSync(new URL(match[1].slice(1),root)),match[1]);
    const response=await worker.fetch(new Request('https://bomnegocioia.com.br/'+path),{ASSETS:{fetch:async()=>new Response(html,{headers:{'Content-Type':'text/html'}})}},{});
    assert.equal(response.status,200);assert.match(response.headers.get('content-security-policy'),/script-src 'self'/);
  }
  const app=readFileSync(new URL('academia/academy.js',root),'utf8');assert.match(app,/ainda não estão disponíveis/);
});
