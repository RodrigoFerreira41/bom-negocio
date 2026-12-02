import {same} from '../security.js';
const encoder=new TextEncoder();
async function encryptionKey(pepper,userId) {
  const source=await crypto.subtle.importKey('raw',encoder.encode(pepper),'HKDF',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:encoder.encode(userId),info:encoder.encode('academy-mfa-v1')},source,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
export function newSecret(){return Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'[v&31]).join('');}
export async function encryptSecret(secret,pepper,userId){const iv=crypto.getRandomValues(new Uint8Array(12)),cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:encoder.encode(userId)},await encryptionKey(pepper,userId),encoder.encode(secret));return JSON.stringify({iv:Array.from(iv),cipher:Array.from(new Uint8Array(cipher))});}
export async function decryptSecret(record,pepper,userId){const {iv,cipher}=JSON.parse(record);return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:Uint8Array.from(iv),additionalData:encoder.encode(userId)},await encryptionKey(pepper,userId),Uint8Array.from(cipher)));}
// TOTP SHA-1, janela de 30 segundos, RFC 6238. Segredo somente no ambiente do servidor.
export async function totp(secret,step,digits=6) {
  if(typeof secret!=='string'||!/^[A-Z2-7]{32,128}$/.test(secret))throw new Error('MFA não configurado.');
  let bits='';for(const c of secret)bits+='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'.indexOf(c).toString(2).padStart(5,'0');
  const bytes=Uint8Array.from(bits.match(/.{8}/g).map(b=>parseInt(b,2)));
  const key=await crypto.subtle.importKey('raw',bytes,{name:'HMAC',hash:'SHA-1'},false,['sign']);
  const counter=new Uint8Array(8);new DataView(counter.buffer).setBigUint64(0,BigInt(step));
  const hash=new Uint8Array(await crypto.subtle.sign('HMAC',key,counter)),offset=hash.at(-1)&15;
  const value=((hash[offset]&127)*16777216+(hash[offset+1]<<16)+(hash[offset+2]<<8)+hash[offset+3])%10**digits;
  return String(value).padStart(digits,'0');
}
export async function verifyTotp(secret,code,time) {
  if(typeof code!=='string'||!/^\d{6}$/.test(code))return null;
  const step=Math.floor(time/30);
  for(const delta of [0,-1,1])if(same(await totp(secret,step+delta),code))return step+delta;
  return null;
}
