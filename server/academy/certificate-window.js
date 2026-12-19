import {now} from '../security.js';
export const CERTIFICATE_WAIT_SECONDS=7*24*60*60;
const families={
 'new-thematic':['academy_new_thematic_entitlements','academy_new_thematic_provider_payments','academy_new_thematic_payment_intents'],
 sgi:['academy_entitlements','academy_provider_payments','academy_payment_intents'],
 hazid:['academy_thematic_entitlements','academy_thematic_provider_payments','academy_thematic_payment_intents'],
 ishikawa:['academy_ishikawa_entitlements','academy_ishikawa_provider_payments','academy_ishikawa_payment_intents'],
 porques:['academy_porques_entitlements','academy_porques_provider_payments','academy_porques_payment_intents'],
 eightd:['academy_eightd_entitlements','academy_eightd_provider_payments','academy_eightd_payment_intents']
};
// Dates come only from authenticated provider records and server-side access records.
// Reconciliation may extend the wait conservatively; it must never shorten it.
export function releaseTimestamp(paymentUpdatedAt,orderCreatedAt,accessGrantedAt){
 if(![paymentUpdatedAt,orderCreatedAt,accessGrantedAt].every(x=>Number.isSafeInteger(x)&&x>0))return null;
 return Math.max(Math.ceil(paymentUpdatedAt/1000),orderCreatedAt,accessGrantedAt)+CERTIFICATE_WAIT_SECONDS;
}
export async function paidCertificateWindow(env,userId,courseId,edition,kind='sgi',time=now()){
 const names=families[kind];if(!names)throw new Error('Família financeira inválida.');
 const [rights,payments,intents]=names;
 try{
 const enrollment=await env.DB.prepare(kind==='sgi'?'SELECT created_at AS started FROM academy_enrollments WHERE user_id=? AND course_id=? AND edition=?':'SELECT enrolled_at AS started FROM academy_thematic_enrollments WHERE user_id=? AND course_id=? AND edition=?').bind(userId,courseId,edition).first();
 const {results}=await env.DB.prepare(`SELECT p.provider_updated_at,i.created_at FROM ${rights} e JOIN ${payments} p ON p.id=e.payment_id JOIN ${intents} i ON i.id=p.intent_id WHERE e.user_id=? AND e.course_id=? AND e.edition=? AND e.active=1 AND p.active=1 AND p.terminal=0 AND p.status='approved' AND i.live_mode=1`).bind(userId,courseId,edition).all();
 const dates=results.map(p=>releaseTimestamp(p.provider_updated_at,p.created_at,enrollment?.started)).filter(Number.isSafeInteger);
 if(!dates.length)return {ready:false,releaseAt:null,reason:'Data de liberação do certificado aguarda confirmação financeira e de acesso.'};
 const releaseAt=Math.min(...dates);
 const cancellation=await env.DB.prepare("SELECT id FROM academy_tickets WHERE user_id=? AND category='cancellation' AND status IN ('open','in_progress') LIMIT 1").bind(userId).first();
 if(cancellation)return {ready:false,releaseAt,reason:'Pedido de cancelamento pendente de análise; emissão suspensa.'};
 return {ready:time>=releaseAt,releaseAt,reason:time>=releaseAt?null:'Certificado pago disponível após o prazo de arrependimento, a partir de '+new Date(releaseAt*1000).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'})+' (Brasília).'};
 }catch{return {ready:false,releaseAt:null,reason:'Verificação segura do prazo de emissão indisponível. Tente novamente ou contate o SAC.'};}
}
