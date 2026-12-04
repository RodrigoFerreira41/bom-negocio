// Generates a private decryption key inside the existing deployment account.
// Only the public encryption key is returned. No exam answers enter this job.
import {generateKeyPairSync} from 'node:crypto';
import {appendFile} from 'node:fs/promises';
const account='674ea8423e96cfd337cf4c242263789c',database='6db37485-7144-4e5a-98a0-b99b4b659b5b',script='bom-negocio';
const secretName='ACADEMY_ISHIKAWA_QSMS_BANK_PRIVATE_KEY',token=process.env.CLOUDFLARE_API_TOKEN;
async function cf(path,method='GET',body){const r=await fetch('https://api.cloudflare.com/client/v4/'+path,{method,headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(30000)});if(!r.ok)throw Error('Provisionamento não confirmado: HTTP '+r.status);const d=await r.json();if(!d.success)throw Error('Provisionamento não confirmado pela infraestrutura.');return d.result;}
const query=(sql,params=[])=>cf(`accounts/${account}/d1/database/${database}/query`,'POST',{sql,params});
try{
 if(!token)throw Error('Credencial de implantação ausente.');
 const settings=await cf(`accounts/${account}/workers/scripts/${script}/settings`);
 if(!settings.bindings?.some(b=>b.type==='d1'&&b.name==='DB'&&b.id===database))throw Error('Banco de destino não corresponde ao projeto.');
 await query('CREATE TABLE IF NOT EXISTS academy_bank_keys(course_id TEXT PRIMARY KEY, public_key TEXT NOT NULL, created_at INTEGER NOT NULL)');
 const existing=(await query('SELECT public_key FROM academy_bank_keys WHERE course_id=?',['qsms-012']))[0].results[0];
 const hasSecret=settings.bindings.some(b=>b.name===secretName&&b.type==='secret_text');
 let publicKey;
 if(hasSecret&&existing)publicKey=existing.public_key;
 else if(hasSecret||existing)throw Error('Chave parcial detectada. Preservada para recuperação; nenhuma rotação automática.');
 else{
  const keys=generateKeyPairSync('rsa',{modulusLength:3072,publicKeyEncoding:{type:'spki',format:'der'},privateKeyEncoding:{type:'pkcs8',format:'der'}});
  publicKey=keys.publicKey.toString('base64');
  await cf(`accounts/${account}/workers/scripts/${script}/secrets`,'PUT',{name:secretName,text:keys.privateKey.toString('base64'),type:'secret_text'});
  await query('INSERT INTO academy_bank_keys(course_id,public_key,created_at) VALUES(?,?,unixepoch())',['qsms-012',publicKey]);
 }
 const report='ISHIKAWA_QSMS_BANK_PUBLIC_KEY='+publicKey+'\nChave privada preservada no ambiente protegido. Banco oficial ainda não instalado por esta etapa.\n';
 console.log(report);if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,report);
}catch{console.error('Provisionamento ISHIKAWA_QSMS não confirmado. Nenhuma chave privada ou resposta foi exibida.');process.exitCode=1;}
