import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {scheduledCourses} from '../public/academia/catalog-data.js';
import {environmentalCourses} from '../public/academia/meio-ambiente/data.js';
import {courseImage,availableCourseImages} from '../public/academia/course-images.js';

test('All 200 courses have distinct dedicated WebP banners',()=>{
 const all=[...scheduledCourses,...environmentalCourses];assert.equal(all.length,200);assert.equal(availableCourseImages.length,200);
 const paths=new Set(),hashes=new Set();
 for(const c of all){const file=courseImage(c.id);assert.equal(file,c.id+'.webp');paths.add(file);const bytes=readFileSync(new URL('../public/academia/imagens/'+file,import.meta.url));assert.equal(bytes.subarray(0,4).toString(),'RIFF');assert.equal(bytes.subarray(8,12).toString(),'WEBP');assert.ok(bytes.length>1000&&bytes.length<500000,c.id);hashes.add(createHash('sha256').update(bytes).digest('hex'));}
 assert.equal(paths.size,200);assert.equal(hashes.size,200);
});
