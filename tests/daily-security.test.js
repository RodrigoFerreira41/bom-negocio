import test from 'node:test';import assert from 'node:assert/strict';import worker from '../server/worker.js';import {TestD1} from './sqlite-adapter.js';
const origin='https://bomnegocioia.com.br',password='test-only-password-123456';
async function setup(){const e={DB:new TestD1(),AUTH_PEPPER:'test-only-pepper-not-production'.repeat(2),AUTH_REGISTRATION_ENABLED:'true',LEGAL_READY:'true',OPERATOR_NAME:'Fictício',OPERATOR_CONTACT:'example.invalid',ASSETS:{fetch:async()=>new Response('asset')}};let i=0;async function person(){const r=await worker.fetch(new Request(origin+'/api/auth/register',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({username:'aluno'+(++i),password,acceptTerms:true})}),e,{});return {cookie:r.headers.get('set-cookie').split(';')[0],user:(await r.json()).user};}return {e,person};}
function request(path,p,method='GET',body){return new Request(origin+path,{method,headers:{Origin:origin,'Content-Type':'application/json',Cookie:p?.cookie||''},...(body?{body:JSON.stringify(body)}:{})});}
test('daily exam is private, enforces complete reading and keeps grades separated by account',async()=>{const {e,person}=await setup(),a=await person(),b=await person();const root='/api/academy/daily/qsms-001/';assert.equal((await worker.fetch(request(root+'exam'),e,{})).status,401);const q=await worker.fetch(request(root+'exam',a),e,{});const text=await q.text();assert(!text.includes('correctIndex'));assert(!text.includes('"answer"'));assert.equal((await worker.fetch(request(root+'exam',a,'POST',{answers:[1,2,0,0,1]}),e,{})).status,403);for(let page=1;page<=16;page++)assert.equal((await worker.fetch(request(root+'progress',a,'PUT',{page}),e,{})).status,200);const grade=await worker.fetch(request(root+'exam',a,'POST',{answers:[1,2,0,0,1]}),e,{});assert.equal((await grade.json()).grade,100);const other=await worker.fetch(request(root+'state',b),e,{});assert.equal((await other.json()).bestGrade,null);assert.equal((await worker.fetch(request(root+'certificate-request',b,'POST',{}),e,{})).status,403);const own=await worker.fetch(request(root+'certificate-request',a,'POST',{}),e,{});assert.equal((await own.json()).feeCents,3000);});
test('subscriber simulator and complete SGI manuscripts cannot be read anonymously or through encoded names',async()=>{const {e,person}=await setup(),a=await person();for(const path of ['/academia/simulator.js','/academia//simulator.js','/academia/sgi-2026/course.json','/academia/sgi-2026/modulo10-revisao.pdf','/academia//sgi-2026/course.json'])assert.equal((await worker.fetch(request(path),e,{})).status,401);assert.equal((await worker.fetch(request('/academia/sgi-2026/course%2ejson'),e,{})).status,400);assert.equal((await worker.fetch(request('/academia/simulator.js',a),e,{})).status,403);assert.equal((await worker.fetch(request('/academia/sgi-2026/course.json',a),e,{})).status,403);await e.DB.prepare('INSERT INTO academy_subscriptions(user_id,active_until,source) VALUES(?,?,?)').bind(a.user.id,Math.floor(Date.now()/1000)+3600,'test-only').run();assert.equal((await worker.fetch(request('/academia/simulator.js',a),e,{})).status,200);assert.equal((await worker.fetch(request('/academia/sgi-2026/course.json',a),e,{})).status,403);e.ADMIN_USER_ID=a.user.id;assert.equal((await worker.fetch(request('/academia/sgi-2026/course.json',a),e,{})).status,200);});

test('APR progress, attempts and certificate requests remain separate from 5W2H',async()=>{const {e,person}=await setup(),a=await person();const base='/api/academy/daily/';for(let page=1;page<=16;page++)await worker.fetch(request(base+'qsms-002/progress',a,'PUT',{page}),e,{});const result=await worker.fetch(request(base+'qsms-002/exam',a,'POST',{answers:[1,2,0,1,2]}),e,{});assert.equal((await result.json()).grade,100);const untouched=await worker.fetch(request(base+'qsms-001/state',a),e,{});const s=await untouched.json();assert.deepEqual(s.pages,[]);assert.equal(s.bestGrade,null);assert.equal(s.attempts,0);assert.equal(s.certificateRequested,false);assert.equal((await worker.fetch(request(base+'qsms-001/certificate-request',a,'POST',{}),e,{})).status,403);});

test('HAZOP pilot preserves legacy progress, isolates progress and keeps assessment and certificate off',async()=>{
 const {e,person}=await setup(),a=await person(),b=await person();
 const root='/api/academy/thematic/qsms-003/hazop-2026-01/';
 const call=(action,p,m='GET',body)=>worker.fetch(request(root+action,p,m,body),e,{});
 assert.equal((await call('state',a)).status,404);
 e.ACADEMY_HAZOP_PILOT_ENABLED='true';
 assert.equal((await call('state')).status,401);
 assert.equal((await call('enroll',a,'POST',{})).status,403);
 for(const p of [a,b])await e.DB.prepare(`INSERT INTO user_profiles(user_id,email_hash,cpf_hash,full_name_cipher,email_cipher,cpf_cipher,terms_version,privacy_version,accepted_at)
  VALUES(?,?,?,?,?,?,?,?,?)`).bind(p.user.id,'email-'+p.user.id,'cpf-'+p.user.id,'test','test','test','test','test',1).run();
 for(const id of ['qsms-001','qsms-002'])await e.DB.prepare('INSERT INTO academy_daily_progress(user_id,course_id,updated_at) VALUES(?,?,?)').bind(b.user.id,id,1).run();
 assert.equal((await call('enroll',b,'POST',{})).status,200);
 assert.equal((await call('progress',a,'PUT',{page:1})).status,403);
 assert.equal((await call('enroll',a,'POST',{})).status,200);
 assert.equal((await call('enroll',a,'POST',{})).status,200);
 assert.equal((await call('progress',a,'PUT',{page:151})).status,400);
 for(const p of [1,150,1])assert.equal((await call('progress',a,'PUT',{page:p})).status,200);
 assert.deepEqual((await (await call('state',a)).json()).pages,[1,150]);
 assert.deepEqual((await (await call('state',b)).json()).pages,[]);
 assert.equal((await call('exam',a)).status,404);
 assert.equal((await call('certificate-request',a,'POST',{})).status,404);
});

test('thematic exam requires private configuration and completed module; saves only each student’s grades',async()=>{
 const {e,person}=await setup(),a=await person(),b=await person();
 const root='/api/academy/thematic/qsms-003/hazop-2026-01/';
 const call=(action,p,m='GET',body)=>worker.fetch(request(root+action,p,m,body),e,{});
 e.ACADEMY_HAZOP_PILOT_ENABLED=e.ACADEMY_HAZOP_ASSESSMENT_ENABLED='true';
 for(const p of [a,b]){
  await e.DB.prepare('INSERT INTO user_profiles VALUES(?,?,?,?,?,?,?,?,?)').bind(p.user.id,'e'+p.user.id,'c'+p.user.id,'test','test','test','test','test',1).run();
  assert.equal((await call('enroll',p,'POST',{})).status,200);
 }
 assert.equal((await call('exam?module=1',a)).status,503);
 e.ACADEMY_HAZOP_BANK=JSON.stringify(Array.from({length:10},(_,m)=>Array.from({length:5},(_,i)=>({prompt:'Synthetic '+m+' '+i,options:['a','b','c'],correct:1}))));
 assert.equal((await call('exam?module=1',a,'POST',{answers:[1,1,1,1,1]})).status,403);
 for(let p=1;p<=150;p++)await e.DB.prepare('INSERT INTO academy_thematic_pages VALUES(?,?,?,?,?)').bind(a.user.id,'qsms-003','hazop-2026-01',p,1).run();
 const q=await (await call('exam?module=1',a)).json();
 assert.equal(q.questions.length,5);assert(!JSON.stringify(q).includes('correct'));
 for(let module=1;module<=10;module++){
  const res=await call('exam?module='+module,a,'POST',{answers:[1,1,1,1,0]});
  assert.equal((await res.json()).grade,8);
 }
 await call('exam?module=1',a,'POST',{answers:[0,0,0,0,0]});
 const own=await (await call('results',a)).json();
 assert.equal(own.average,8);assert.equal(own.modules[0].attempts,2);assert.equal(own.theoryApproved,true);assert.equal(own.certificateAvailable,false);
 assert.deepEqual((await (await call('results',b)).json()).modules,[]);
});

test('HAZID and HAZOP gates, slots, reading and grades are isolated by course and edition',async()=>{
 const {e,person}=await setup(),a=await person(),b=await person();
 const hazid='/api/academy/thematic/qsms-004/hazid-2026-01/',hazop='/api/academy/thematic/qsms-003/hazop-2026-01/';
 const call=(root,action,p=a,m='GET',body)=>worker.fetch(request(root+action,p,m,body),e,{});
 assert.equal((await call(hazid,'state')).status,404);
 e.ACADEMY_HAZOP_PILOT_ENABLED='true';assert.equal((await call(hazid,'state')).status,404);
 e.ACADEMY_HAZID_PILOT_ENABLED='true';
 for(const p of [a,b])await e.DB.prepare('INSERT INTO user_profiles VALUES(?,?,?,?,?,?,?,?,?)').bind(p.user.id,'e'+p.user.id,'c'+p.user.id,'test','test','test','test','test',1).run();
 assert.equal((await call(hazid,'state',null)).status,401);
 assert.equal((await call(hazid,'enroll',a,'POST',{})).status,200);
 assert.equal((await call(hazop,'enroll',a,'POST',{})).status,200);
 assert.equal((await call(hazid,'progress',a,'PUT',{page:1})).status,200);
 assert.deepEqual((await (await call(hazop,'state')).json()).pages,[]);
 assert.deepEqual((await (await call(hazid,'state',b)).json()).pages,[]);
 assert.equal((await call(hazid,'exam?module=1')).status,404);
 e.ACADEMY_HAZID_ASSESSMENT_ENABLED='true';
 assert.equal((await call(hazid,'exam?module=1')).status,503);
 e.ACADEMY_HAZID_BANK=JSON.stringify(Array.from({length:10},(_,m)=>Array.from({length:5},(_,i)=>({prompt:'Private HAZID '+m+' '+i,options:['x','y','z'],correct:2}))));
 assert.equal((await call(hazid,'exam?module=1')).status,403);
 for(let p=2;p<=150;p++)await e.DB.prepare('INSERT INTO academy_thematic_pages VALUES(?,?,?,?,?)').bind(a.user.id,'qsms-004','hazid-2026-01',p,1).run();
 const q=await (await call(hazid,'exam?module=1')).json();assert.equal(q.questions.length,5);assert(!JSON.stringify(q).includes('correct'));
 for(let module=1;module<=10;module++)assert.equal((await call(hazid,'exam?module='+module,a,'POST',{answers:[2,2,2,2,0]})).status,200);
 const grades=await (await call(hazid,'results')).json();assert.equal(grades.average,8);assert.equal(grades.theoryApproved,true);assert.equal(grades.certificateAvailable,false);
 assert.equal((await call(hazid,'results',b)).status,403);
 assert.equal((await call(hazid,'certificate-request',a,'POST',{})).status,404);
 assert.equal((await call('/api/academy/thematic/qsms-004/hazid-2026-02/','state')).status,404);
 for(const id of ['qsms-001','qsms-002'])await e.DB.prepare('INSERT INTO academy_daily_progress(user_id,course_id,updated_at) VALUES(?,?,?)').bind(b.user.id,id,1).run();
 assert.equal((await call(hazid,'enroll',b,'POST',{})).status,200);
});
