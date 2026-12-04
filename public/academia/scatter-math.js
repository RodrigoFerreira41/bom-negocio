export function calculateScatter(pairs) {
  if (!Array.isArray(pairs) || pairs.length < 3 || pairs.length > 1000) throw new Error('Informe entre 3 e 1000 pares.');
  const data = pairs.map(p => {
    if (!Array.isArray(p) || p.length !== 2 || p.some(v => typeof v !== 'number' || !Number.isFinite(v) || Math.abs(v) > 1e12)) throw new Error('Use pares numéricos completos e finitos, até 10¹² em módulo.');
    return [...p];
  });
  // Scaling limits overflow; centered accumulation preserves the pairing.
  const sx = Math.max(1, ...data.map(p => Math.abs(p[0]))), sy = Math.max(1, ...data.map(p => Math.abs(p[1])));
  let mx=0,my=0,xx=0,yy=0,xy=0,n=0;
  for (const [a,b] of data) {
    const x=a/sx,y=b/sy; n++;
    const dx=x-mx,dy=y-my; mx+=dx/n;my+=dy/n;
    xx+=dx*(x-mx); yy+=dy*(y-my); xy+=dx*(y-my);
  }
  const constantX=data.every(p=>p[0]===data[0][0]), constantY=data.every(p=>p[1]===data[0][1]);
  if (!constantX && !(xx>0) || !constantY && !(yy>0)) throw new Error('Precisão insuficiente para resumir estes valores.');
  const raw=constantX||constantY ? null : xy/Math.sqrt(xx*yy);
  if (raw!==null && !Number.isFinite(raw)) throw new Error('Precisão insuficiente para calcular a associação.');
  return {n,pairs:data,meanX:mx*sx,meanY:my*sy,r:raw===null?null:Math.max(-1,Math.min(1,raw))};
}
