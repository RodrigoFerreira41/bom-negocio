export function inspectMatrix(rows,cols,cells){
 if(!Array.isArray(rows)||!Array.isArray(cols)||!Array.isArray(cells)||!rows.length||!cols.length||rows.length*cols.length>400)throw Error('Dimensões incompatíveis.');
 const unique=list=>{const s=new Set();for(const x of list){if(typeof x.id!=='string'||!x.id||s.has(x.id))throw Error('IDs de eixo devem ser únicos.');s.add(x.id);}return s;};
 const rs=unique(rows),cs=unique(cols),seen=new Set(),counts={P:0,A:0,'?':0},missing=[];
 for(const c of cells){if(!rs.has(c.row)||!cs.has(c.col))throw Error('Célula fora dos eixos.');const key=JSON.stringify([c.row,c.col]);if(seen.has(key))throw Error('Célula duplicada.');seen.add(key);
  if(!Object.hasOwn(counts,c.state))throw Error('Estado desconhecido.');counts[c.state]++;
  if(c.state!=='?'&&(!c.reason?.trim()||!c.source?.trim()))missing.push([c.row,c.col]);
 }
 if(seen.size!==rows.length*cols.length)throw Error('Existem cruzamentos ausentes.');
 return {total:seen.size,counts,missing,causalConfirmation:false,priorityCalculated:false};
}
