export const sixmPracticeRubric=[["effect", 20], ["classification", 20], ["interfaces", 20], ["evidence", 20], ["actions", 20]];
import {newThematicPilot} from '../../public/academia/thematic-pilot-data.js';
import {fail,readJSON,now} from '../security.js';
const sql=(env,query,...args)=>env.DB.prepare(query).bind(...args);
export const practiceRubric=[['scope',20],['scenarios',20],['barriers',20],['priorities',20],['recommendations',20]];
export const ishikawaPracticeRubric=[['problem',20],['diagram',20],['hypotheses',20],['verification',20],['actions',20]];
export const porquesPracticeRubric=[['event',20],['chain',20],['evidence',20],['branches',20],['actions',20]];
export const eightdPracticeRubric=[['problem',20],['containment',20],['causes',20],['actions',20],['prevention',20]];
export const processmapPracticeRubric=[['scope',20],['interfaces',20],['flow',20],['measures',20],['improvement',20]];
export const flowchartPracticeRubric=[['scope',20],['notation',20],['decisions',20],['exceptions',20],['tests',20]];
export const checksheetPracticeRubric=[['definition',20],['design',20],['data',20],['calculation',20],['interpretation',20]];
export const ishikawaQsmsPracticeRubric=[['effect',20],['integration',20],['hypotheses',20],['evidence',20],['actions',20]];
export function gradeThematicPractice(rubric,critical,courseId='qsms-004'){
 if(!rubric||typeof critical!=='boolean')fail(400,'Rubrica e indicação de falha crítica obrigatórias.');
 let grade=0;
 for(const [key,max] of (newThematicPilot(courseId)?newThematicPilot(courseId).criteria.map(([key])=>[key,20]):courseId==='qsms-013'?sixmPracticeRubric:courseId==='qsms-012'?ishikawaQsmsPracticeRubric:courseId==='qsms-011'?checksheetPracticeRubric:courseId==='qsms-009'?processmapPracticeRubric:courseId==='qsms-010'?flowchartPracticeRubric:courseId==='qsms-007'?eightdPracticeRubric:courseId==='qsms-006'?porquesPracticeRubric:courseId==='qsms-005'?ishikawaPracticeRubric:practiceRubric)){const item=rubric[key];if(!item||![0,max/2,max].includes(item.score)||typeof item.reason!=='string'||item.reason.trim().length<15||item.reason.length>2000)fail(400,'Preencha nota e justificativa dos cinco critérios desta edição.');grade+=item.score;}
 return critical?Math.min(grade,69):grade;
}
export async function thematicPractice(request,env,user,id,edition,action,rate,authorize){
 if(!await sql(env,"SELECT version FROM academy_schema WHERE version='0008_thematic_practice'").first())fail(503,'Prática aguarda atualização do banco.');
 const method=request.method;
 if(action==='review-practice'){
  if(!authorize)fail(403,'Acesso administrativo negado.');
  const role=await authorize(request,env,user);
  if(!['admin','instructor'].includes(role))fail(403,'Avaliação restrita a instrutor ou administrador.');
  if(method==='GET')return {practices:(await sql(env,'SELECT id,user_id,response,created_at,grade,feedback,reviewed_at FROM academy_thematic_practices WHERE course_id=? AND edition=? ORDER BY created_at DESC LIMIT 100',id,edition).all()).results};
  if(method!=='POST')fail(405,'Método indisponível.');
  await rate(env,'thematic-review:'+user.id,30,3600);
  const b=(await readJSON(request,16000))??{},grade=gradeThematicPractice(b.rubric,b.criticalFailure,id);
  if(typeof b.feedback!=='string'||b.feedback.trim().length<30||b.feedback.length>4000)fail(400,'Informe feedback entre 30 e 4000 caracteres.');
  const row=await sql(env,'SELECT user_id FROM academy_thematic_practices WHERE id=? AND course_id=? AND edition=?',b.id,id,edition).first();
  if(!row)fail(404,'Entrega não localizada.');
  if(row.user_id===user.id)fail(403,'O avaliador não pode aprovar a própria entrega.');
  const updated=await sql(env,'UPDATE academy_thematic_practices SET grade=?,rubric_json=?,feedback=?,critical_failure=?,reviewer_id=?,reviewed_at=? WHERE id=? AND course_id=? AND edition=? AND reviewed_at IS NULL RETURNING id',grade,JSON.stringify(b.rubric),b.feedback.trim(),b.criticalFailure?1:0,user.id,now(),b.id,id,edition).first();
  if(!updated)fail(409,'Entrega já avaliada. Reavaliação exige nova entrega.');
  return {id:updated.id,grade,approved:grade>=70&&!b.criticalFailure};
 }
 if(!await sql(env,'SELECT enrolled_at FROM academy_thematic_enrollments WHERE user_id=? AND course_id=? AND edition=?',user.id,id,edition).first())fail(403,'Matricule-se nesta edição antes da prática.');
 if(method==='GET')return {practices:(await sql(env,'SELECT id,response,created_at,grade,feedback,rubric_json,critical_failure,reviewed_at FROM academy_thematic_practices WHERE user_id=? AND course_id=? AND edition=? ORDER BY created_at DESC,id DESC LIMIT 20',user.id,id,edition).all()).results};
 if(method!=='POST')fail(405,'Método indisponível.');
 await rate(env,'thematic-practice:'+user.id,3,3600);
 const b=await readJSON(request,60000);
 if(typeof b?.response!=='string'||b.response.trim().length<400||b.response.length>48000)fail(400,'A prática deve conter entre 400 e 48000 caracteres.');
 const reads=await sql(env,'SELECT COUNT(*) AS total FROM academy_thematic_pages WHERE user_id=? AND course_id=? AND edition=?',user.id,id,edition).first();
 if(reads.total!==150)fail(403,'Conclua as 150 leituras antes de enviar a prática final.');
 const pid=crypto.randomUUID();
 const row=await sql(env,`INSERT INTO academy_thematic_practices(id,user_id,course_id,edition,response,created_at) VALUES(?,?,?,?,?,?) ON CONFLICT DO NOTHING RETURNING id`,pid,user.id,id,edition,b.response.trim(),now()).first();
 if(!row)fail(409,'Há uma entrega aguardando avaliação. Consulte o retorno antes de reenviar.');
 return {id:row.id,status:'Aguardando avaliação do instrutor',certificateAvailable:false};
}
