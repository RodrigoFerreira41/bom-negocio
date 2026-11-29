import {fail,readJSON,username,validatePassword,passwordHash,same,sha256,token,now} from './security.js';
export const OWNER_USERNAME='rodrigo';
function validSetupKey(env){
  const key=env.OWNER_SETUP_KEY;
  if(typeof key!=='string'||!/^\d{10}\.[a-f0-9]{64}$/.test(key))return false;
  const issued=Number(key.split('.')[0]);
  return issued<=now()+30&&now()-issued<=600;
}
export async function ownerSetupStatus(env){
  const row=await env.DB.prepare('SELECT COUNT(*) AS n FROM users').first();
  return {supported:true,initialized:row.n>0,available:row.n===0&&validSetupKey(env)};
}
export async function createPrivateOwner(request,env){
  if(!validSetupKey(env)||!same(request.headers.get('X-Bnia-Owner-Setup')||'',env.OWNER_SETUP_KEY))fail(403,'Inicialização privada não autorizada.');
  const status=await ownerSetupStatus(env);
  if(status.initialized)fail(409,'A instalação já possui uma conta. Nenhuma senha foi alterada.');
  const body=await readJSON(request,4096),name=username(body.username),password=validatePassword(body.password);
  if(name!==OWNER_USERNAME)fail(400,'Usuário inicial diferente do configurado.');
  if(password.length<16)fail(400,'A senha inicial deve ter pelo menos 16 caracteres.');
  const id=crypto.randomUUID(),salt=token(),hash=await passwordHash(password,salt,env.AUTH_PEPPER);
  const recovery=await sha256(env.AUTH_PEPPER+'\0recovery\0'+token());
  const created=await env.DB.prepare("INSERT INTO users(id,username,password_hash,salt,recovery_hash,created_at,terms_version) SELECT ?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM users)=0 RETURNING id").bind(id,name,hash,salt,recovery,now(),'owner-private-2026-11-29').first();
  if(!created)fail(409,'A instalação já foi inicializada. Nenhuma senha foi alterada.');
  // O privilégio administrativo depende de ADMIN_USER_ID, definido separadamente.
  return {user:{id,username:name},recoveryCodeMustBeGeneratedAfterLogin:true};
}
