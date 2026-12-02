import QRCode from 'qrcode/lib/core/qrcode.js';
// PDF vetorial com QR local. Não envia nome ou código a terceiros.
const latin=value=>String(value).normalize('NFC').replace(/[^\x20-\xff]/g,'-');
const literal=value=>'('+latin(value).replace(/[\\()]/g,'\\$&')+')';
export function certificatePDF(snapshot,verificationURL) {
  const qr=QRCode.create(verificationURL,{errorCorrectionLevel:'M'}),size=qr.modules.size;
  const lines=[['CERTIFICADO DE CONCLUSAO',24],['Bom Negocio IA - Academia SGI',14],[snapshot.studentName,22],['Concluiu: '+snapshot.title,13],['Edicao: '+snapshot.edition+' | Carga validada: '+snapshot.hours+' horas',12],['Emissao: '+snapshot.date,12],['Emissor: '+snapshot.issuer,12],['Responsavel: '+snapshot.signatory,12],['Codigo: '+snapshot.code,10],['Curso livre. Nao constitui acreditacao de pessoa ou sistema.',10],['Documento verificavel. Sem assinatura criptografica nesta versao.',10]];
  let content='0.15 0.22 0.35 RG 2 w 28 28 786 539 re S\n';let y=515;
  for(const [text,font] of lines){
    const width=Math.floor(600/(font*.62));let rest=latin(text);
    while(rest){let end=Math.min(width,rest.length);if(end<rest.length){const space=rest.lastIndexOf(' ',end);if(space>width/2)end=space;}const line=rest.slice(0,end);rest=rest.slice(end).trimStart();content+=`BT /F1 ${font} Tf 54 ${y} Td ${literal(line)} Tj ET\n`;y-=font+17;}
  }
  const cell=100/(size+8),x=675,y0=66;
  content+='0 g\n';for(let row=0;row<size;row++)for(let col=0;col<size;col++)if(qr.modules.get(row,col))content+=`${(x+(col+4)*cell).toFixed(3)} ${(y0+(size-row+3)*cell).toFixed(3)} ${cell.toFixed(3)} ${cell.toFixed(3)} re f\n`;
  const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R /Annots [6 0 R] >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',`<< /Length ${content.length} >>\nstream\n${content}endstream`,`<< /Type /Annot /Subtype /Link /Rect [665 55 795 180] /Border [0 0 0] /A << /S /URI /URI ${literal(verificationURL)} >> >>`];
  let pdf='%PDF-1.4\n',offsets=[0];for(let i=0;i<objects.length;i++){offsets.push(pdf.length);pdf+=`${i+1} 0 obj\n${objects[i]}\nendobj\n`;}
  const xref=pdf.length;pdf+=`xref\n0 ${objects.length+1}\n0000000000 65535 f \n`+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${objects.length+1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Uint8Array.from(pdf,c=>c.charCodeAt(0));
}
