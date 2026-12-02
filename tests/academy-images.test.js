import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {scheduledCourses} from '../public/academia/catalog-data.js';
import {courseImage} from '../public/academia/course-images.js';

test('Each scheduled course has a distinct, valid WebP asset',()=>{
  const paths=new Set(), hashes=new Set();
  for(const course of scheduledCourses){
    const file=courseImage(course.id);
    assert.equal(file,`${course.id}.webp`);
    paths.add(file);
    const bytes=readFileSync(new URL(`../public/academia/imagens/${file}`,import.meta.url));
    assert.equal(bytes.subarray(0,4).toString(),'RIFF');
    assert.equal(bytes.subarray(8,12).toString(),'WEBP');
    assert.ok(bytes.length>10000 && bytes.length<500000,'Optimized banner size');
    hashes.add(createHash('sha256').update(bytes).digest('hex'));
  }
  assert.equal(paths.size,45);
  assert.equal(hashes.size,45);
});
