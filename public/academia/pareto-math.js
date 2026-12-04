export function calculatePareto(rows,threshold=80){
 if(!Array.isArray(rows)||!rows.length||rows.length>30)throw new Error('Informe de 1 a 30 categorias.');
 if(!Number.isFinite(threshold)||threshold<=0||threshold>100)throw new Error('Limiar deve ser maior que zero e até 100.');
 const seen=new Set();const ordered=rows.map((row,index)=>{const label=String(row.label??'').trim(),value=row.value;if(!label||label.length>100||seen.has(label.toLocaleLowerCase('pt-BR')))throw new Error('Categorias precisam de nomes distintos, com até 100 caracteres.');seen.add(label.toLocaleLowerCase('pt-BR'));if(!Number.isSafeInteger(value)||value<0||value>1e9)throw new Error('Use contagens inteiras entre zero e um bilhão.');return {label,value,index};}).sort((a,b)=>b.value-a.value||a.index-b.index);
 const total=ordered.reduce((sum,row)=>sum+row.value,0);if(!total)throw new Error('Total zero: Participação e acumulado indefinidos.');
 let cumulative=0,cut=null;const table=ordered.map((row,index)=>{cumulative+=row.value;if(cut===null&&cumulative*100>=threshold*total)cut=index+1;return {...row,percent:row.value*100/total,cumulative:cumulative*100/total};});return {total,table,threshold,cut};
}
