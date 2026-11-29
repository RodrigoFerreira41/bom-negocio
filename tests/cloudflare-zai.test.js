import test from 'node:test';
import assert from 'node:assert/strict';
import {activateZai} from '../scripts/cloudflare-zai.mjs';
test('activation requires Z.AI key before any cloud or provider request',async()=>{let calls=0;await assert.rejects(activateZai('token','','password-long-enough',async()=>{calls++;}),/ZAI_API_KEY/);assert.equal(calls,0);});
test('activation requires administrator password before any cloud or provider request',async()=>{let calls=0;await assert.rejects(activateZai('token','fake-key','',async()=>{calls++;}),/BOM_NEGOCIO_ADMIN_PASSWORD/);assert.equal(calls,0);});
