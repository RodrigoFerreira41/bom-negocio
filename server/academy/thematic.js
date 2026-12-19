import {newThematicPilots,newThematicPilot} from '../../public/academia/thematic-pilot-data.js';
import {seal,unseal} from '../identity.js';
import sixmEnvelope from './sixm-bank.encrypted.js';
import ishikawaQsmsEnvelope from './ishikawa-qsms-bank.encrypted.js';
import checksheetEnvelope from './checksheet-bank.encrypted.js';
import processmapEnvelope from './processmap-bank.encrypted.js';
import flowchartEnvelope from './flowchart-bank.encrypted.js';
import eightdEnvelope from './eightd-bank.encrypted.js';
import {eightd} from './eightd-config.js';
import porquesEnvelope from './porques-bank.encrypted.js';
import {porques} from './porques-config.js';
import ishikawaEnvelope from './ishikawa-bank.encrypted.js';
import {ishikawa} from './ishikawa-config.js';
import {thematicEligibility,thematicCheckout,thematicCertificate} from './thematic-completion.js';
import hazidEnvelope from './hazid-bank.encrypted.js';
import {loadEncryptedBank} from './private-bank.js';
import {thematicPractice} from './thematic-practice.js';
import {fail,readJSON,now,secureHeaders} from '../security.js';

const editions={
  ...Object.fromEntries(newThematicPilots.map(c=>[c.id,c])),
  'qsms-013':{edition:'sixm-2026-01',prefix:'ACADEMY_SIXM',rate:'sixm'},
  'qsms-012':{edition:'ishikawa-qsms-2026-01',prefix:'ACADEMY_ISHIKAWA_QSMS',rate:'ishikawa-qsms'},
  'qsms-011':{edition:'checksheet-2026-01',prefix:'ACADEMY_CHECKSHEET',rate:'checksheet'},
  'qsms-009':{edition:'mapa-processos-2026-01',prefix:'ACADEMY_PROCESSMAP',rate:'processmap'},
  'qsms-010':{edition:'fluxograma-2026-01',prefix:'ACADEMY_FLOWCHART',rate:'flowchart'},
  'qsms-003':{edition:'hazop-2026-01',prefix:'ACADEMY_HAZOP',rate:'hazop'},
  'qsms-004':{edition:'hazid-2026-01',prefix:'ACADEMY_HAZID',rate:'hazid'},
  'qsms-005':{edition:'ishikawa-fundamentos-2026-01',prefix:'ACADEMY_ISHIKAWA',rate:'ishikawa'},
  'qsms-007':{edition:'8d-2026-01',prefix:'ACADEMY_EIGHTD',rate:'eightd'},
  'qsms-006':{edition:'porques-2026-01',prefix:'ACADEMY_PORQUES',rate:'porques'}
};
const pageCount=150;
const enabled=(env,config,mode)=>newThematicPilot(config.id)?env.ACADEMY_NEW_THEMATIC_PILOTS_ENABLED==='true':env[config.prefix+'_'+mode+'_ENABLED']==='true';
const json=data=>new Response(JSON.stringify(data),{headers:secureHeaders(new Headers({'Content-Type':'application/json'}),true)});
const sql=(env,query,...args)=>env.DB.prepare(query).bind(...args);

export function validateThematicPilotBank(bank){
 if(!Array.isArray(bank)||bank.length!==10||!bank.every(m=>Array.isArray(m)&&m.length===5&&m.every(q=>typeof q?.prompt==='string'&&q.prompt.trim().length>=10&&q.prompt.length<=2000&&Array.isArray(q.options)&&q.options.length===3&&new Set(q.options).size===3&&q.options.every(x=>typeof x==='string'&&x.trim().length>0&&x.length<=2000)&&Number.isInteger(q.correct)&&q.correct>=0&&q.correct<3)))fail(400,'Banco exige 10 módulos, cinco questões por módulo, três alternativas distintas e gabarito válido.');
 if(new Set(bank.flat().map(q=>q.prompt.trim())).size!==50)fail(400,'Cada questão deve ter enunciado distinto.');
 const normalized=bank.map(m=>m.map(({prompt,options,correct})=>({prompt:prompt.trim(),options:options.map(x=>x.trim()),correct})));if(normalized.flat().some(q=>new Set(q.options).size!==3)||new TextEncoder().encode(JSON.stringify(normalized)).length>65000)fail(400,'Banco excede limite seguro ou contém alternativas repetidas.');return normalized;
}

async function privateBank(env,config){
  try{
    const stored=config.id?await sql(env,'SELECT questions_json FROM academy_banks WHERE course_id=? AND edition=? ORDER BY created_at DESC,id DESC LIMIT 1',config.id,config.edition).first():null;
    const bank=stored?.questions_json?.startsWith('sealed:')?JSON.parse(await unseal(env,stored.questions_json.slice(7))):JSON.parse(env[config.prefix+'_BANK']||'null')||(config.prefix==='ACADEMY_SIXM'?await loadEncryptedBank(env,sixmEnvelope,'ACADEMY_SIXM_BANK_PRIVATE_KEY','qsms-013:sixm-2026-01'):config.prefix==='ACADEMY_ISHIKAWA_QSMS'?await loadEncryptedBank(env,ishikawaQsmsEnvelope,'ACADEMY_ISHIKAWA_QSMS_BANK_PRIVATE_KEY','qsms-012:ishikawa-qsms-2026-01'):config.prefix==='ACADEMY_CHECKSHEET'?await loadEncryptedBank(env,checksheetEnvelope,'ACADEMY_CHECKSHEET_BANK_PRIVATE_KEY','qsms-011:checksheet-2026-01'):config.prefix==='ACADEMY_PROCESSMAP'?await loadEncryptedBank(env,processmapEnvelope,'ACADEMY_PROCESSMAP_BANK_PRIVATE_KEY','qsms-009:mapa-processos-2026-01'):config.prefix==='ACADEMY_FLOWCHART'?await loadEncryptedBank(env,flowchartEnvelope,'ACADEMY_FLOWCHART_BANK_PRIVATE_KEY','qsms-010:fluxograma-2026-01'):config.prefix==='ACADEMY_HAZID'?await loadEncryptedBank(env,hazidEnvelope):config.prefix==='ACADEMY_ISHIKAWA'?await loadEncryptedBank(env,ishikawaEnvelope,'ACADEMY_ISHIKAWA_BANK_PRIVATE_KEY','qsms-005:ishikawa-fundamentos-2026-01'):config.prefix==='ACADEMY_PORQUES'?await loadEncryptedBank(env,porquesEnvelope,'ACADEMY_PORQUES_BANK_PRIVATE_KEY','qsms-006:porques-2026-01'):config.prefix==='ACADEMY_EIGHTD'?await loadEncryptedBank(env,eightdEnvelope,'ACADEMY_EIGHTD_BANK_PRIVATE_KEY','qsms-007:8d-2026-01'):null);
    if(Array.isArray(bank)&&bank.length===10&&bank.every(m=>Array.isArray(m)&&m.length===5&&m.every(q=>
      typeof q?.prompt==='string'&&q.prompt.length>0&&Array.isArray(q.options)&&q.options.length===3
      &&q.options.every(x=>typeof x==='string'&&x.length>0)&&Number.isInteger(q.correct)&&q.correct>=0&&q.correct<3)))return bank;
  }catch{}
  return null;
}

export async function thematicAPI(request,env,user,rate,authorize){
  const [,api,academy,group,id,version,action,...rest]=new URL(request.url).pathname.split('/');
  const config=editions[id];
  if(api!=='api'||academy!=='academy'||group!=='thematic'||!config||version!==config.edition||rest.length
    ||!enabled(env,config,'PILOT'))fail(404,'Edição acadêmica indisponível.');
  if(action==='availability'&&request.method==='GET'){
    await rate(env,config.rate+'-availability:'+(request.headers.get('cf-connecting-ip')||'public'),60,60);
    const academic=Boolean(await sql(env,"SELECT version FROM academy_schema WHERE version='0007_thematic_assessment'").first());
    const bankReady=Boolean(await privateBank(env,config));
    const practiceSchema=Boolean(await sql(env,"SELECT version FROM academy_schema WHERE version='0008_thematic_practice'").first());
    return json({courseId:id,edition:version,bankReady,assessmentAvailable:academic&&bankReady&&enabled(env,config,'ASSESSMENT'),practiceAvailable:practiceSchema&&enabled(env,config,'PRACTICE'),commercialReleaseApproved:env[config.prefix+'_RELEASE_APPROVED']==='true'});
  }
  if(!user)fail(401,'Entre na sua conta.');
  const schema=await sql(env,"SELECT version FROM academy_schema WHERE version='0006_thematic'").first();
  if(!schema)fail(503,'Edição acadêmica aguarda atualização do banco.');
  if(action==='bank'&&newThematicPilot(id)){
    if(!authorize||!['admin','instructor'].includes(await authorize(request,env,user)))fail(403,'Somente instrutor ou administrador com acesso reforçado.');
    if(request.method==='GET')return json({bankReady:Boolean(await privateBank(env,config))});
    if(request.method!=='POST')fail(405,'Método indisponível.');
    await rate(env,'thematic-bank:'+user.id,20,3600);const body=await readJSON(request,90000);
    if(body?.reviewed!==true)fail(400,'Confirme a revisão técnica e pedagógica do banco.');
    const bank=validateThematicPilotBank(body.questions),qid=crypto.randomUUID(),payload='sealed:'+await seal(env,JSON.stringify(bank));
    const inserted=await sql(env,'INSERT INTO academy_banks(id,course_id,edition,questions_json,reviewer_id,created_at) SELECT ?,?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM academy_banks WHERE course_id=? AND edition=?) AND NOT EXISTS (SELECT 1 FROM academy_thematic_attempts WHERE course_id=? AND edition=?) RETURNING id',qid,id,version,payload,user.id,now(),id,version,id,version).first();
    if(!inserted)fail(409,'Banco já registrado ou edição com tentativas. Uma revisão exige nova edição.');
    return json({bankReady:true,count:50,id:inserted.id});
  }
  if(['practice','review-practice'].includes(action)){
    if(!enabled(env,config,'PRACTICE'))fail(404,'Prática oficial ainda indisponível.');
    return json(await thematicPractice(request,env,user,id,version,action,rate,authorize));
  }
  if(newThematicPilot(id)&&['eligibility','checkout','certificate'].includes(action)){
    if(!await sql(env,"SELECT version FROM academy_schema WHERE version='0019_new_thematic_commerce'").first())return action==='eligibility'&&request.method==='GET'?json({academicEligible:false,checkoutAvailable:false,certificateEligible:false,reasons:['Migração de conclusão acadêmica e financeira pendente.']}):fail(503,'Conclusão aguarda atualização do banco.');
    if(!await privateBank(env,config))return action==='eligibility'&&request.method==='GET'?json({academicEligible:false,checkoutAvailable:false,certificateEligible:false,reasons:['Banco de avaliação aguarda importação do instrutor.']}):fail(503,'Banco oficial ainda indisponível.');
    const completion={...config,prefix:'ACADEMY_NEW_THEMATIC',badgeLabel:id.toUpperCase(),disciplines:['Fundamentos','Aplicação prática','Análise e validação','QSMS'],modules:config.modules.map(title=>({title,objective:'Aplicar os conceitos e demonstrar a compreensão com evidências e exercícios.'}))};
    const state=await thematicEligibility(env,user,completion);
    if(action==='eligibility'&&request.method==='GET')return json(state);
    if(action==='checkout'&&request.method==='POST'){await rate(env,config.rate+'-checkout:'+user.id,5,3600);return json(await thematicCheckout(request,env,user,state,fetch,completion));}
    if(action==='certificate'&&request.method==='POST'){await rate(env,config.rate+'-certificate:'+user.id,5,3600);return json(await thematicCertificate(env,user,state,completion));}
    fail(405,'Método indisponível.');
  }
  if(['qsms-009','qsms-010','qsms-011','qsms-012','qsms-013'].includes(id)&&['eligibility','checkout','certificate'].includes(action)){
    if(action!=='eligibility'||request.method!=='GET')fail(503,'Emissão e pagamento pendentes de integração e validação financeira.');
    const enrolled=Boolean(await sql(env,'SELECT enrolled_at FROM academy_thematic_enrollments WHERE user_id=? AND course_id=? AND edition=?',user.id,id,version).first());
    const read=await sql(env,'SELECT COUNT(*) AS total FROM academy_thematic_pages WHERE user_id=? AND course_id=? AND edition=?',user.id,id,version).first();
    const rows=(await sql(env,'SELECT module,MAX(grade) AS grade FROM academy_thematic_attempts WHERE user_id=? AND course_id=? AND edition=? GROUP BY module',user.id,id,version).all()).results;
    const average=rows.length===10?rows.reduce((sum,row)=>sum+row.grade,0)/10:null;
    const practice=await sql(env,'SELECT grade,critical_failure,reviewed_at FROM academy_thematic_practices WHERE user_id=? AND course_id=? AND edition=? ORDER BY created_at DESC,id DESC LIMIT 1',user.id,id,version).first();
    const reasons=[];if(!enrolled)reasons.push('Matrícula pendente.');if(read.total!==150)reasons.push('Leituras pendentes.');if(average===null||average<7)reasons.push('Aprovação teórica pendente.');if(!practice?.reviewed_at||practice.grade===null||practice.grade<70||practice.critical_failure)reasons.push('Aprovação prática pendente.');
    const academicEligible=reasons.length===0;
    reasons.push('Certificado pendente de revisão final da edição, integração e validação do Mercado Pago.');
    return json({academicEligible,checkoutAvailable:false,certificateEligible:false,reasons,theoryAverage:average,practiceGrade:practice?.grade??null,hasPaymentRight:false});
  }
  if(['qsms-004','qsms-005','qsms-006','qsms-007'].includes(id)&&['eligibility','checkout','certificate'].includes(action)){
    const course=id==='qsms-007'?eightd:id==='qsms-006'?porques:id==='qsms-005'?ishikawa:undefined,requiredSchema=id==='qsms-007'?'0012_eightd_commerce':id==='qsms-006'?'0011_porques_commerce':id==='qsms-005'?'0010_ishikawa_commerce':'0009_thematic_commerce';
    if(!await sql(env,'SELECT version FROM academy_schema WHERE version=?',requiredSchema).first())fail(503,'Conclusão temática aguarda atualização do banco.');
    const state=await thematicEligibility(env,user,course);
    if(action==='eligibility'&&request.method==='GET')return json(state);
    if(request.method==='POST'&&action==='checkout'){await rate(env,config.rate+'-checkout:'+user.id,5,3600);return json(await thematicCheckout(request,env,user,state,fetch,course));}
    if(request.method==='POST'&&action==='certificate'){await rate(env,config.rate+'-certificate:'+user.id,5,3600);return json(await thematicCertificate(env,user,state,course));}
    fail(405,'Método indisponível.');
  }
  const profile=await sql(env,'SELECT user_id FROM user_profiles WHERE user_id=?',user.id).first();
  if(!profile)fail(403,'Complete o cadastro acadêmico com CPF para participar.');
  const enrollment=()=>sql(env,'SELECT enrolled_at FROM academy_thematic_enrollments WHERE user_id=? AND course_id=? AND edition=?',user.id,id,version).first();
  const method=request.method;
  if(action==='enroll'&&method==='POST'){
    await rate(env,config.rate+'-enroll:'+user.id,12,3600);
    // Estudo gratuito não consome a gratuidade de um certificado por CPF.
    await sql(env,'INSERT OR IGNORE INTO academy_thematic_enrollments(user_id,course_id,edition,enrolled_at) VALUES(?,?,?,?)',user.id,id,version,now()).run();
    return json({enrolled:true,courseId:id,edition:version});
  }
  if(action==='state'&&method==='GET'){
    const enrolled=Boolean(await enrollment());
    const {results}=enrolled?await sql(env,'SELECT page FROM academy_thematic_pages WHERE user_id=? AND course_id=? AND edition=? ORDER BY page',user.id,id,version).all():{results:[]};
    return json({enrolled,courseId:id,edition:version,pages:results.map(x=>x.page),pageCount,assessmentAvailable:enrolled&&enabled(env,config,'ASSESSMENT')&&Boolean(await privateBank(env,config))&&Boolean(await sql(env,"SELECT version FROM academy_schema WHERE version='0007_thematic_assessment'").first()),practiceAvailable:enrolled&&enabled(env,config,'PRACTICE')&&Boolean(await sql(env,"SELECT version FROM academy_schema WHERE version='0008_thematic_practice'").first()),certificateAvailable:false});
  }
  if(['exam','results'].includes(action)&&enabled(env,config,'ASSESSMENT')){
    if(!await enrollment())fail(403,'Matricule-se nesta edição antes de realizar a avaliação.');
    const ready=await sql(env,"SELECT version FROM academy_schema WHERE version='0007_thematic_assessment'").first();
    if(!ready)fail(503,'Avaliação aguarda atualização do banco.');
    const hazopBank=await privateBank(env,config);
    if(!hazopBank)fail(503,'Banco de avaliação indisponível.');
    if(action==='results'&&method==='GET'){
      const {results}=await sql(env,'SELECT module,MAX(grade) AS grade,COUNT(*) AS attempts FROM academy_thematic_attempts WHERE user_id=? AND course_id=? AND edition=? GROUP BY module ORDER BY module',user.id,id,version).all();
      const average=results.length===hazopBank.length?results.reduce((sum,row)=>sum+row.grade,0)/hazopBank.length:null;
      return json({modules:results,average,theoryApproved:average!==null&&average>=7,certificateAvailable:false});
    }
    if(action==='exam'&&['GET','POST'].includes(method)){
      const param=new URL(request.url).searchParams.get('module')??'';
      if(!/^(?:[1-9]|10)$/.test(param))fail(400,'Módulo inválido.');
      const m=Number(param),questions=hazopBank[m-1];
      const read=await sql(env,'SELECT COUNT(*) AS total FROM academy_thematic_pages WHERE user_id=? AND course_id=? AND edition=? AND page BETWEEN ? AND ?',user.id,id,version,(m-1)*15+1,m*15).first();
      if(read.total!==15)fail(403,'Conclua as leituras deste módulo.');
      if(method==='GET')return json({module:m,questions:questions.map(({prompt,options},i)=>({id:i,prompt,options}))});
      await rate(env,config.rate+'-exam:'+user.id,30,3600);
      const {answers}=await readJSON(request,2000)??{};
      if(!Array.isArray(answers)||answers.length!==5||answers.some(x=>!Number.isInteger(x)||x<0||x>2))fail(400,'Responda às cinco questões.');
      const grade=questions.reduce((sum,q,i)=>sum+(answers[i]===q.correct?2:0),0);
      await sql(env,'INSERT INTO academy_thematic_attempts(id,user_id,course_id,edition,module,grade,submitted_at) VALUES(?,?,?,?,?,?,?)',crypto.randomUUID(),user.id,id,version,m,grade,now()).run();
      return json({module:m,grade});
    }
  }
  if(action==='progress'&&method==='PUT'){
    if(!await enrollment())fail(403,'Matricule-se nesta edição para registrar a leitura.');
    const body=await readJSON(request,2000),p=body?.page;
    if(!Number.isInteger(p)||p<1||p>pageCount)fail(400,'Página inválida.');
    await sql(env,'INSERT OR IGNORE INTO academy_thematic_pages(user_id,course_id,edition,page,recorded_at) VALUES(?,?,?,?,?)',user.id,id,version,p,now()).run();
    return json({page:p,recorded:true});
  }
  fail(404,'Função acadêmica indisponível.');
}
