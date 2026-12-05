import {readFileSync,readdirSync,existsSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve,dirname} from 'node:path';
import {scheduledCourses} from '../../../public/academia/catalog-data.js';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../../..');
const standards=JSON.parse(readFileSync(resolve(root,'public/academia/course-standards.json'))).courses;
const rows=scheduledCourses.map(c=>{
 const dir=resolve(root,'public/academia/cursos',c.id);
 const files=readdirSync(dir,{recursive:true});
 const reader=c.readerURL||`/academia/cursos/${c.id}/previa/`;
 const pdfs=files.filter(f=>f.endsWith('.pdf'));
 const videoCatalogs=files.filter(f=>f.endsWith('youtube.json'));
 return {id:c.id,title:c.title,titleConsistent:standards[c.id]?.title===c.title,hours:c.hours,reader,readerExists:existsSync(resolve(root,'public','.'+reader,'index.html')),pdfFiles:pdfs,videoCatalogs,catalogStatus:c.status,enrollmentEnabled:c.enrollmentEnabled===true};
});
if(rows.some(r=>!r.titleConsistent||!r.readerExists))throw Error('Título divergente ou destino de leitura ausente.');
const md=`# Conferência geral dos cursos - 05/12/2026\n\nEscopo: ${rows.length} cursos temáticos e identificação do Auditor Interno. Conferência do código, sem comprovação de implantação ou liberação acadêmica.\n\nCorreções: Títulos de Folha de Verificação, Ishikawa integrado e Dispersão alinhados ao catálogo. Gerador preserva os títulos oficiais, inclusive do Auditor. Links de leitores em produção identificados como prévia. Total e datas do catálogo derivados dos dados existentes.\n\n| Curso | Título/carga | Destino local | PDFs presentes | Catálogo YouTube específico |\n| --- | --- | --- | --- | --- |\n${rows.map(r=>`| ${r.id.toUpperCase()} | Consistentes, ${r.hours}h | Existe | ${r.pdfFiles.length} | ${r.videoCatalogs.length?'Presente':'Ausente'} |`).join('\n')}\n\nA presença de arquivo não comprova revisão integral, 150 páginas substantivas, cobertura audiovisual, aprovação, pagamento ou emissão. Vídeos gerais podem existir fora dos catálogos específicos. PDFs não foram reescritos nesta correção. Preservados conteúdo, IDs, edições, notas, históricos, datas e bloqueios financeiros.\n\nQSMS-046 e QSMS-047 aparecem no prompt mestre salvo, mas suas fontes não estão nesta revisão do repositório. Recuperação e integração pendentes. Cursos sem PDF precisam de produção/recuperação do material antes da validação editorial.\n`;
writeFileSync(resolve(root,'docs/academy/cursos/conferencia-geral-2026-12-05.md'),md);
console.log(JSON.stringify({courses:rows.length,consistentTitles:rows.filter(r=>r.titleConsistent).length,existingDestinations:rows.filter(r=>r.readerExists).length,coursesWithPDF:rows.filter(r=>r.pdfFiles.length).length,coursesWithSpecificVideoCatalog:rows.filter(r=>r.videoCatalogs.length).length}));
