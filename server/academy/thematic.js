import {fail,readJSON,now,secureHeaders} from '../security.js';

const courseId='qsms-003',edition='hazop-2026-01',pageCount=150;
const json=data=>new Response(JSON.stringify(data),{headers:secureHeaders(new Headers({'Content-Type':'application/json'}),true)});
const sql=(env,query,...args)=>env.DB.prepare(query).bind(...args);

export async function thematicAPI(request,env,user,rate){
  const [,api,academy,group,id,version,action,...rest]=new URL(request.url).pathname.split('/');
  if(api!=='api'||academy!=='academy'||group!=='thematic'||id!==courseId||version!==edition||rest.length
    ||env.ACADEMY_HAZOP_PILOT_ENABLED!=='true')fail(404,'Edição acadêmica indisponível.');
  if(!user)fail(401,'Entre na sua conta.');
  const schema=await sql(env,"SELECT version FROM academy_schema WHERE version='0006_thematic'").first();
  if(!schema)fail(503,'Edição acadêmica aguarda atualização do banco.');
  const profile=await sql(env,'SELECT user_id FROM user_profiles WHERE user_id=?',user.id).first();
  if(!profile)fail(403,'Complete o cadastro acadêmico com CPF para participar.');
  const enrollment=()=>sql(env,'SELECT enrolled_at FROM academy_thematic_enrollments WHERE user_id=? AND course_id=? AND edition=?',user.id,id,version).first();
  const method=request.method;
  if(action==='enroll'&&method==='POST'){
    await rate(env,'hazop-enroll:'+user.id,12,3600);
    // A única instrução de escrita inclui a contagem para impedir corrida entre pedidos.
    await sql(env,`INSERT OR IGNORE INTO academy_thematic_enrollments(user_id,course_id,edition,enrolled_at)
      SELECT ?,?,?,? WHERE EXISTS (
        SELECT 1 FROM academy_thematic_enrollments WHERE user_id=? AND course_id=?
      ) OR (SELECT COUNT(*) FROM (
        SELECT course_id FROM academy_thematic_enrollments WHERE user_id=?
        UNION SELECT course_id FROM academy_daily_progress WHERE user_id=? AND course_id IN ('qsms-001','qsms-002')
      )) < 2`,user.id,id,version,now(),user.id,id,user.id,user.id).run();
    if(!await enrollment())fail(409,'Limite de dois cursos temáticos gratuitos.');
    return json({enrolled:true,courseId:id,edition:version});
  }
  if(action==='state'&&method==='GET'){
    const enrolled=Boolean(await enrollment());
    const {results}=enrolled?await sql(env,'SELECT page FROM academy_thematic_pages WHERE user_id=? AND course_id=? AND edition=? ORDER BY page',user.id,id,version).all():{results:[]};
    return json({enrolled,courseId:id,edition:version,pages:results.map(x=>x.page),pageCount,assessmentAvailable:false,certificateAvailable:false});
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
