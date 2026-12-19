import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {scheduledCourses} from '../public/academia/catalog-data.js';
import {courseImage,availableCourseImages} from '../public/academia/course-images.js';

test('Original 45 course banners stay distinct; all 100 have a valid WebP asset',()=>{
  const paths=new Set(), hashes=new Set();
  for(const course of scheduledCourses){
    const file=courseImage(course.id);
    const dedicated=availableCourseImages.includes(course.id);
    assert.equal(file,dedicated?`${course.id}.webp`:'offshore-plataforma.webp');
    if(dedicated)paths.add(file);
    const bytes=readFileSync(new URL(`../public/academia/imagens/${file}`,import.meta.url));
    assert.equal(bytes.subarray(0,4).toString(),'RIFF');
    assert.equal(bytes.subarray(8,12).toString(),'WEBP');
    assert.ok(bytes.length>10000 && bytes.length<500000,'Optimized banner size');
    if(dedicated)hashes.add(createHash('sha256').update(bytes).digest('hex'));
  }
  assert.equal(scheduledCourses.length,100);
  assert.equal(paths.size,45);
  assert.equal(hashes.size,45);
});
