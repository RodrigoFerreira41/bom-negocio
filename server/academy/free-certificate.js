// Somente cursos temáticos com fluxo oficial de conclusão usam esta gratuidade.
export async function freeCertificateRight(env,user,courseId,edition){
 if(env.ACADEMY_FREE_CERTIFICATE_ENABLED!=='true'||!/^qsms-\d{3}$/.test(courseId))return null;
 try{
  const profile=await env.DB.prepare('SELECT cpf_hash FROM user_profiles WHERE user_id=?').bind(user.id).first();
  if(!profile)return null;
  const grant=await env.DB.prepare('SELECT course_id,edition FROM academy_free_certificates WHERE cpf_hash=? OR user_id=?').bind(profile.cpf_hash,user.id).first();
  return !grant||(grant.course_id===courseId&&grant.edition===edition)?{cpfHash:profile.cpf_hash}:null;
 }catch{return null;} // Migração pendente mantém emissão bloqueada.
}
