// Hybrid RSA-OAEP/SHA-256 + AES-256-GCM. Only ciphertext is versioned publicly.
const cache=new WeakMap();
const bytes=value=>Uint8Array.from(atob(value),c=>c.charCodeAt(0));
export async function decryptPrivateBank(privateKey,envelope,context){
 if(!privateKey||envelope?.algorithm!=='RSA-OAEP-256+A256GCM'||envelope.context!==context)return null;
 try{
  const key=await crypto.subtle.importKey('pkcs8',bytes(privateKey),{name:'RSA-OAEP',hash:'SHA-256'},false,['decrypt']);
  const raw=await crypto.subtle.decrypt({name:'RSA-OAEP'},key,bytes(envelope.wrappedKey));
  const aes=await crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['decrypt']);
  const clear=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(envelope.iv),additionalData:new TextEncoder().encode(context),tagLength:128},aes,bytes(envelope.ciphertext));
  return JSON.parse(new TextDecoder().decode(clear));
 }catch{return null;}
}
export function loadEncryptedBank(env,envelope,secretName='ACADEMY_HAZID_BANK_PRIVATE_KEY',context='qsms-004:hazid-2026-01'){
 const secret=env[secretName];
 const old=cache.get(env);if(old?.secret===secret&&old?.envelope===envelope)return old.promise;
 const promise=decryptPrivateBank(secret,envelope,context);cache.set(env,{secret,envelope,promise});return promise;
}
