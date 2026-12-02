// Somente desenvolvimento: banco em memória e nenhuma credencial ou API de IA.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative} from 'node:path';
import {randomBytes} from 'node:crypto';
import worker from '../server/worker.js';
import {TestD1} from '../tests/sqlite-adapter.js';
const root=resolve(import.meta.dirname,'../public');
const env={ACADEMY_PILOT_ENABLED:'true',DB:new TestD1(),AUTH_PEPPER:randomBytes(32).toString('hex'),AUTH_REGISTRATION_ENABLED:'true',LEGAL_READY:'true',OPERATOR_NAME:'Ambiente de desenvolvimento — dados de teste',OPERATOR_CONTACT:'Não há atendimento neste ambiente',ASSETS:{async fetch(request){const path=resolve(root,'.'+decodeURIComponent(new URL(request.url).pathname.endsWith('/')?new URL(request.url).pathname+'index.html':new URL(request.url).pathname));if(relative(root,path).startsWith('..'))return new Response('Não encontrado',{status:404});try{const data=await readFile(path);const ext=path.split('.').pop();return new Response(data,{headers:{'Content-Type':({html:'text/html',js:'text/javascript',css:'text/css',xml:'application/xml',txt:'text/plain',svg:'image/svg+xml',woff:'font/woff',json:'application/json'}[ext]||'application/octet-stream')+'; charset=utf-8'}});}catch{return new Response('Não encontrado',{status:404});}}}};
const server=createServer(async(req,res)=>{try{const host=req.headers['x-forwarded-host']||req.headers.host;const protocol=req.headers['x-forwarded-proto']||'http';const chunks=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>2*1024*1024){res.writeHead(413);res.end();return;}chunks.push(chunk);}const request=new Request(`${protocol}://${host}${req.url}`,{method:req.method,headers:req.headers,body:['GET','HEAD'].includes(req.method)?undefined:Buffer.concat(chunks)});const response=await worker.fetch(request,env,{waitUntil:promise=>promise.catch(()=>{})});res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));}catch{res.writeHead(500);res.end('Erro no ambiente de desenvolvimento');}});
const args=process.argv.slice(2),port=Number(args[args.indexOf('--port')+1])||Number(process.env.PORT)||3000;
const host=args.includes('--host')?args[args.indexOf('--host')+1]:'0.0.0.0';
server.listen(port,host,()=>console.log(`Local: http://${host}:${port} — banco de teste em memória, sem IA paga`));
