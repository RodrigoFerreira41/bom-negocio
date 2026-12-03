import QRCode from 'qrcode/lib/core/qrcode.js';
// PDF vetorial com QR local. Não envia nome ou código a terceiros.
const latin=value=>String(value).normalize('NFC').replace(/[^\x20-\xff]/g,'-');
const literal=value=>'('+latin(value).replace(/[\\()]/g,'\\$&')+')';
export function certificatePDF(snapshot,verificationURL) {
  const qr=QRCode.create(verificationURL,{errorCorrectionLevel:'M'}),size=qr.modules.size;
  const lines=[['CERTIFICADO DE CONCLUSÃO',27],['BOMNEGOCIOIA  |  ACADEMIA QSMS',15],['Certificamos que',12],[snapshot.studentName,25],['CPF: '+(snapshot.cpf||'Não informado nesta edição'),12],['concluiu o treinamento',12],[snapshot.title,17],['Carga horária: '+snapshot.hours+' horas  |  Conclusão: '+(snapshot.completionDate||snapshot.date),12],['Macaé, RJ  |  Emissão: '+snapshot.date,12],['Emissor: '+snapshot.issuer+'  |  Responsável: '+snapshot.signatory,11],['Certificado de curso livre. Não constitui acreditação de pessoa ou sistema.',9]];
  let content='0.06 0.20 0.25 rg 0 0 842 595 re f\n0.99 0.99 0.98 rg 26 26 790 543 re f\n0.72 0.52 0.18 RG 2 w 39 39 764 517 re S\n0.06 0.20 0.25 rg 42 454 12 80 re f\n';let y=522;
  for(const [text,font] of lines){
    const width=Math.floor(650/(font*.58));let rest=latin(text);
    while(rest){let end=Math.min(width,rest.length);if(end<rest.length){const space=rest.lastIndexOf(' ',end);if(space>width/2)end=space;}const line=rest.slice(0,end);rest=rest.slice(end).trimStart();content+=`BT /F1 ${font} Tf 68 ${y} Td ${literal(line)} Tj ET\n`;y-=font+10;}
  }
  content+='BT /F1 9 Tf 68 68 Td '+literal('Autenticidade: consulte o QR Code. Código: '+snapshot.code.slice(0,24)+'…')+' Tj ET\n';
  const cell=100/(size+8),x=675,y0=66;
  content+='0 g\n';for(let row=0;row<size;row++)for(let col=0;col<size;col++)if(qr.modules.get(row,col))content+=`${(x+(col+4)*cell).toFixed(3)} ${(y0+(size-row+3)*cell).toFixed(3)} ${cell.toFixed(3)} ${cell.toFixed(3)} re f\n`;
  let syllabus='0.06 0.20 0.25 rg\nBT /F1 23 Tf 55 530 Td '+literal('CONTEÚDO PROGRAMÁTICO')+' Tj ET\n';let sy=487;
  for(const entry of (snapshot.syllabus||['Conteúdo registrado na edição do curso.'])){let rest=latin(entry);while(rest){let end=Math.min(105,rest.length);if(end<rest.length){const sp=rest.lastIndexOf(' ',end);if(sp>45)end=sp;}syllabus+=`BT /F1 12 Tf 55 ${sy} Td ${literal(rest.slice(0,end))} Tj ET\n`;rest=rest.slice(end).trimStart();sy-=21;}sy-=7;}
  syllabus+='BT /F1 10 Tf 55 52 Td '+literal('Documento rastreável por QR Code. A consulta pública não revela CPF ou e-mail.')+' Tj ET\n';
  const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R 7 0 R] /Count 2 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R /Annots [6 0 R] >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',`<< /Length ${content.length} >>\nstream\n${content}endstream`,`<< /Type /Annot /Subtype /Link /Rect [665 55 795 180] /Border [0 0 0] /A << /S /URI /URI ${literal(verificationURL)} >> >>`,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 4 0 R >> >> /Contents 8 0 R >>',`<< /Length ${syllabus.length} >>\nstream\n${syllabus}endstream`];
  let pdf='%PDF-1.4\n',offsets=[0];for(let i=0;i<objects.length;i++){offsets.push(pdf.length);pdf+=`${i+1} 0 obj\n${objects[i]}\nendobj\n`;}
  const xref=pdf.length;pdf+=`xref\n0 ${objects.length+1}\n0000000000 65535 f \n`+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${objects.length+1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Uint8Array.from(pdf,c=>c.charCodeAt(0));
}
