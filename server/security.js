const encoder = new TextEncoder();
export const now = () => Math.floor(Date.now()/1000);
export const businessDay = () => new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
export const token = () => Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join('');
export const hex = bytes => Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('');
export const sha256 = async value => hex(await crypto.subtle.digest('SHA-256',encoder.encode(value)));
export async function passwordHash(password,salt,pepper) {
  const secret = await crypto.subtle.importKey('raw',encoder.encode(pepper),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  const material = await crypto.subtle.sign('HMAC',secret,encoder.encode(password));
  const key = await crypto.subtle.importKey('raw',material,'PBKDF2',false,['deriveBits']);
  return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:encoder.encode(salt),iterations:100000},key,256));
}
export function same(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let diff=0;for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);return diff===0;}
export function sessionCookie(value,clear=false){return `__Host-bnia-session=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${clear?0:43200}`;}
export function secureHeaders(headers=new Headers(),api=false) {
  headers.set('X-Content-Type-Options','nosniff');headers.set('Referrer-Policy','strict-origin-when-cross-origin');
  headers.set('X-Frame-Options','DENY');headers.set('Permissions-Policy','camera=(), microphone=(), geolocation=()');
  headers.set('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'");
  if(!api)headers.set('Content-Security-Policy',headers.get('Content-Security-Policy')+"; frame-src https://www.youtube-nocookie.com");
  if(api){headers.set('Cache-Control','no-store');headers.set('X-Robots-Tag','noindex, nofollow');}
  return headers;
}
export class ApiError extends Error{constructor(status,message){super(message);this.status=status;}}
export const fail=(status,message)=>{throw new ApiError(status,message);};
export async function readJSON(request,max=2*1024*1024){
  if(!/^application\/json(?:;|$)/i.test(request.headers.get('content-type')||''))fail(415,'Envie JSON válido.');
  if(Number(request.headers.get('content-length'))>max)fail(413,'Solicitação muito grande.');
  const reader=request.body?.getReader();if(!reader)fail(400,'Corpo da solicitação ausente.');
  let length=0;const chunks=[];
  while(true){const {done,value}=await reader.read();if(done)break;length+=value.byteLength;if(length>max){await reader.cancel();fail(413,'Solicitação muito grande.');}chunks.push(value);}
  const bytes=new Uint8Array(length);let offset=0;for(const c of chunks){bytes.set(c,offset);offset+=c.byteLength;}
  try {const value=JSON.parse(new TextDecoder().decode(bytes));if(!value||typeof value!=='object'||Array.isArray(value))fail(400,'Objeto JSON obrigatório.');return value;}catch(error){if(error instanceof ApiError)throw error;fail(400,'JSON inválido.');}
}
export function validatePassword(password){if(typeof password!=='string'||password.length<12||password.length>256)fail(400,'Use uma senha com 12 a 256 caracteres.');return password;}
export function username(value){if(typeof value!=='string'||!/^[a-zA-Z0-9_.-]{3,40}$/.test(value))fail(400,'Usuário: 3 a 40 letras, números, ponto, hífen ou sublinhado.');return value.toLowerCase();}
