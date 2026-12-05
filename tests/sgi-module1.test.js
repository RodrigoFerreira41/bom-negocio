import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root=new URL('../public/academia/sgi-2026/',import.meta.url);
test('Módulo 1 preserva oito páginas, limite de palavras e imagens exclusivas',async()=>{const data=JSON.parse(await readFile(new URL('modulo1.json',root),'utf8'));assert.equal(data.pages.length,8);assert.equal(data.plannedPages,300);assert.equal(data.preview,true);const images=[];for(const p of data.pages){assert.ok(p.title&&p.tip&&p.visual&&p.alt);assert.ok((p.body+' '+p.tip+' '+p.visual+' '+p.reference).split(/\s+/).filter(Boolean).length<=120);images.push(createHash('sha256').update(await readFile(new URL('assets/'+p.image,root))).digest('hex'));if(p.body.includes('ISO/DIS 45001:2026'))assert.ok(p.body.includes('[RASCUNHO DIS – pode mudar]'));}assert.equal(new Set(images).size,8);});
test('A nova leitura entra pela vitrine sem substituir a trilha anterior',async()=>{const source=await readFile(new URL('../public/academia/landing.js',import.meta.url),'utf8');assert.ok(source.includes('href="/academia/sgi-2026/"'));assert.ok(source.includes('#aula/m1-a01'));const reader=await readFile(new URL('reader.js',root),'utf8');assert.ok(reader.includes("href=\"modulo1.pdf\""));assert.ok(reader.includes('Rascunho salvo somente neste navegador'));});
