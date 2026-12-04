import QRCode from 'qrcode/lib/core/qrcode.js';
const latin=value=>String(value??'').normalize('NFC').replace(/[^\x20-\xff]/g,'-');
const literal=value=>'('+latin(value).replace(/[\\()]/g,'\\$&')+')';
const color={navy:'0.055 0.18 0.23',teal:'0.08 0.37 0.40',gold:'0.68 0.51 0.27',ink:'0.08 0.20 0.25',pale:'0.97 0.97 0.94'};
function wrap(value,max){const words=latin(value).split(/\s+/),lines=[];let line='';for(const word of words){if((line+' '+word).trim().length>max&&line){lines.push(line);line=word;}else line=(line+' '+word).trim();}if(line)lines.push(line);return lines;}
function text(x,y,value,size=12,font='F1',fill=color.ink){return `${fill} rg BT /${font} ${size} Tf 1 0 0 1 ${x} ${y} Tm ${literal(value)} Tj ET\n`;}
function paragraph(x,y,value,width=495,size=12,font='F1',leading=size*1.4,fill=color.ink){let out='';const lines=wrap(value,Math.floor(width/(size*.54)));for(const line of lines){out+=text(x,y,line,size,font,fill);y-=leading;}return {out,y,lines:lines.length};}
function rect(x,y,w,h,fill){return `${fill} rg ${x} ${y} ${w} ${h} re f\n`;}
function line(x,y,x2,y2,fill=color.gold,width=.8){return `${fill} RG ${width} w ${x} ${y} m ${x2} ${y2} l S\n`;}
function circle(x,y,r,fill,stroke){const k=.55228475*r;return `${fill} rg ${stroke||fill} RG 1 w ${x+r} ${y} m ${x+r} ${y+k} ${x+k} ${y+r} ${x} ${y+r} c ${x-k} ${y+r} ${x-r} ${y+k} ${x-r} ${y} c ${x-r} ${y-k} ${x-k} ${y-r} ${x} ${y-r} c ${x+k} ${y-r} ${x+r} ${y-k} ${x+r} ${y} c B\n`;}
function brand(x,y,white=false){const main=white?'1 1 1':color.navy;let out=rect(x,y-15,5,26,main)+rect(x,y+7,22,5,main)+rect(x+16,y-12,5,18,'0.20 0.33 0.82')+rect(x+16,y-12,14,5,'0.20 0.33 0.82')+rect(x+25,y-12,5,22,'0.20 0.33 0.82');out+=text(x+42,y-2,'bom negócio',25,'F3',main)+text(x+224,y+4,'ia',15,'F3',color.gold);return out;}
function basePage(title,page){let s=rect(0,0,842,595,color.pale)+rect(0,568,842,27,color.navy)+line(35,548,807,548)+line(35,42,807,42);s+=brand(42,519);s+=text(42,476,title,27,'F2');s+=text(42,27,'Bomnegocioia | Formação e desenvolvimento profissional',9);s+=text(772,27,String(page),9);return s;}
export function certificatePDF(snapshot,verificationURL){
 const code=String(snapshot.code||''),model=code.startsWith('modelo'),qr=QRCode.create(verificationURL,{errorCorrectionLevel:'M'}),size=qr.modules.size;
 let s=rect(0,0,842,595,color.pale)+rect(0,0,218,595,color.navy)+rect(218,0,5,595,color.gold);
 // Ornamental geometric work is decorative; it is not an accreditation or digital seal.
 for(let i=0;i<8;i++)s+=line(15+i*22,595,218,390-i*18,'0.12 0.29 0.34',1);
 s+=line(242,563,812,563)+line(242,558,812,558,color.gold,.35)+line(242,28,812,28);
 s+=text(38,538,'ACADEMIA',12,'F3','0.88 0.80 0.62')+text(38,514,'QSMS',27,'F2','1 1 1');
 s+=circle(109,407,49,color.navy,color.gold)+circle(109,407,43,color.navy,'0.33 0.43 0.43')+text(68,420,'FORMAÇÃO',11,'F3','0.88 0.80 0.62')+text(snapshot.badgeLabel?.length>5?64:snapshot.badgeLabel==='HAZID'?62:78,391,snapshot.badgeLabel||'SGI',snapshot.badgeLabel?.length>5?16:28,'F2','1 1 1');
 s+=(snapshot.disciplines||['Qualidade','Meio ambiente','Saúde e segurança','Auditoria']).slice(0,4).map((label,i)=>text(snapshot.disciplines?28:36,312-i*27,label,snapshot.disciplines?13:17,'F2','1 1 1')).join('');
 s+=brand(260,518)+text(258,461,'CERTIFICADO',34,'F2')+text(260,436,'D E   C O N C L U S Ã O',11,'F3',color.teal)+text(260,396,'Certificamos que',12);
 let nameSize=25;while(nameSize>14&&wrap(snapshot.studentName,Math.floor(525/(nameSize*.54))).length>2)nameSize--;
 const name=paragraph(258,363,snapshot.studentName,525,nameSize,'F2',nameSize*1.15);s+=name.out;
 const cpfY=Math.min(311,name.y-5);s+=text(260,cpfY,'CPF: '+(snapshot.cpf||'Identificação registrada na emissão'),11);
 s+=text(260,278,'concluiu o treinamento on-line',12);
 let titleSize=19;while(titleSize>11&&wrap(snapshot.title,Math.floor(525/(titleSize*.54))).length>3)titleSize--;const training=paragraph(258,250,snapshot.title,525,titleSize,'F4',titleSize*1.25);s+=training.out;
 const detailY=Math.min(190,training.y-12);s+=line(260,detailY+14,785,detailY+14,'0.74 0.78 0.77',.5);
 s+=text(260,detailY,'Carga horária: '+snapshot.hours+' horas',12,'F3')+text(260,detailY-22,'Conclusão: '+(snapshot.completionDate||snapshot.date)+'  |  Modalidade: On-line',11);
 s+=line(260,115,506,115,color.ink,.6)+line(535,115,783,115,color.ink,.6)+text(260,98,latin(snapshot.issuer).slice(0,48),11,'F3')+text(260,83,'Instituição emissora',9)+text(535,98,latin(snapshot.signatory).slice(0,48),11,'F3')+text(535,83,'Responsável pela emissão',9);
 const cell=89/(size+8),x=64,y0=68;s+=rect(x-5,y0-5,99,99,'1 1 1');for(let row=0;row<size;row++)for(let col=0;col<size;col++)if(qr.modules.get(row,col))s+=rect((x+(col+4)*cell).toFixed(3),(y0+(size-row+3)*cell).toFixed(3),cell.toFixed(3),cell.toFixed(3),'0 0 0');
 s+=text(38,48,'Verifique a autenticidade',10,'F1','1 1 1')+text(260,53,'Registro: '+code,8,'F1')+text(260,39,'Curso livre. Não constitui acreditação de pessoa ou certificação de sistema.',8,'F1');
 if(model)s+=text(530,540,'MODELO - SEM VALIDADE',10,'F3',color.gold);
 const contents=[s];let page=2,current=basePage('Conteúdo programático completo',page),column=0,y=436;
 current+=paragraph(42,454,'Treinamento on-line | '+snapshot.title,765,9,'F1',11,color.teal).out;
 const entries=snapshot.syllabusDetails||((snapshot.syllabus||[]).map(title=>({title,lessons:[]})));
 for(let i=0;i<entries.length;i++){
  const entry=entries[i],heading=typeof entry==='string'?entry:entry.title,lessons=typeof entry==='string'?[]:entry.lessons||[];
  const lines=wrap(lessons.join(' / '),57),heads=wrap(String(i+1).padStart(2,'0')+'  '+heading,48),height=heads.length*15+(lines.length?lines.length*12+7:0)+16;
  if(y-height<62){if(column===0){column=1;y=436;}else{contents.push(current);page++;column=0;y=436;current=basePage('Conteúdo programático | Continuação',page);}}
  const x=42+column*391;current+=line(x,y+10,x+349,y+10,'0.73 0.77 0.75',.5);for(const h of heads){current+=text(x,y-7,h,11,'F3');y-=15;}y-=6;for(const l of lines){current+=text(x,y-7,l,10,'F1','0.22 0.32 0.35');y-=12;}y-=16;
 }
 contents.push(current);
 const objects=[],add=v=>(objects.push(v),objects.length);const catalog=add(''),pages=add(''),fonts=[add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'),add('<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman /Encoding /WinAnsiEncoding >>'),add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'),add('<< /Type /Font /Subtype /Type1 /BaseFont /Times-Italic /Encoding /WinAnsiEncoding >>')];const kids=[];
 const annotation=add(`<< /Type /Annot /Subtype /Link /Rect [54 58 169 172] /Border [0 0 0] /A << /S /URI /URI ${literal(verificationURL)} >> >>`);
 for(let i=0;i<contents.length;i++){const stream=contents[i],streamId=add(`<< /Length ${stream.length} >>\nstream\n${stream}endstream`);kids.push(add(`<< /Type /Page /Parent ${pages} 0 R /MediaBox [0 0 842 595] /Resources << /Font << ${fonts.map((id,i)=>'/F'+(i+1)+' '+id+' 0 R').join(' ')} >> >> /Contents ${streamId} 0 R ${i===0?'/Annots ['+annotation+' 0 R]':''} >>`));}
 objects[catalog-1]=`<< /Type /Catalog /Pages ${pages} 0 R >>`;objects[pages-1]=`<< /Type /Pages /Kids [${kids.map(id=>id+' 0 R').join(' ')}] /Count ${kids.length} >>`;
 let pdf='%PDF-1.4\n',offsets=[0];for(let i=0;i<objects.length;i++){offsets.push(pdf.length);pdf+=`${i+1} 0 obj\n${objects[i]}\nendobj\n`;}const xref=pdf.length;pdf+=`xref\n0 ${objects.length+1}\n0000000000 65535 f \n`+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${objects.length+1} /Root ${catalog} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;return Uint8Array.from(pdf,c=>c.charCodeAt(0));
}
