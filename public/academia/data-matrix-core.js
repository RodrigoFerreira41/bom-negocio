export function analyzeDataMatrix(input){
 if(!Array.isArray(input)||input.length<4||input.length>500||input.some(r=>!Array.isArray(r)||r.length!==3||r.some(v=>typeof v!=='number'||!Number.isFinite(v)||Math.abs(v)>1e9)))throw Error('Use de 4 a 500 linhas completas, três números por linha e valores até 10⁹ em módulo.');
 const n=input.length,means=[0,0,0],m2=[0,0,0];
 input.forEach((row,i)=>row.forEach((v,j)=>{const delta=v-means[j];means[j]+=delta/(i+1);m2[j]+=delta*(v-means[j]);}));
 const sd=m2.map((v,j)=>{const s=Math.sqrt(v/(n-1));if(!Number.isFinite(s)||s<=1e-12*Math.max(1,Math.abs(means[j])))throw Error('Coluna constante ou precisão insuficiente. Revise a escala e os dados.');return s;});
 const z=input.map(row=>row.map((v,j)=>(v-means[j])/sd[j]));
 const corr=Array.from({length:3},(_,j)=>Array.from({length:3},(_,k)=>z.reduce((s,row)=>s+row[j]*row[k],0)/(n-1)));
 const a=corr.map(r=>[...r]),vectors=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>i===j?1:0));
 let converged=false;
 for(let iter=0;iter<100;iter++){
  let p=0,q=1;for(let j=0;j<3;j++)for(let k=j+1;k<3;k++)if(Math.abs(a[j][k])>Math.abs(a[p][q])){p=j;q=k;}
  if(Math.abs(a[p][q])<1e-12){converged=true;break;}
  const tau=(a[q][q]-a[p][p])/(2*a[p][q]),t=(tau>=0?1:-1)/(Math.abs(tau)+Math.sqrt(1+tau*tau)),c=1/Math.sqrt(1+t*t),s=t*c,apq=a[p][q];
  a[p][p]-=t*apq;a[q][q]+=t*apq;a[p][q]=a[q][p]=0;
  for(let k=0;k<3;k++)if(k!==p&&k!==q){const kp=a[k][p],kq=a[k][q];a[k][p]=a[p][k]=c*kp-s*kq;a[k][q]=a[q][k]=s*kp+c*kq;}
  for(let k=0;k<3;k++){const kp=vectors[k][p],kq=vectors[k][q];vectors[k][p]=c*kp-s*kq;vectors[k][q]=s*kp+c*kq;}
 }
 if(!converged)throw Error('O cálculo não convergiu. Revise os dados.');
 if(a.some((row,i)=>row[i]<-1e-8))throw Error('Autovalor negativo incompatível com a matriz de correlação.');
 const order=[0,1,2].sort((i,j)=>a[j][j]-a[i][i]),eigenvalues=order.map(i=>Math.max(0,a[i][i])),loadings=vectors.map(row=>order.map(j=>row[j]));
 for(let j=0;j<3;j++){let pivot=0;for(let i=1;i<3;i++)if(Math.abs(loadings[i][j])>Math.abs(loadings[pivot][j]))pivot=i;if(loadings[pivot][j]<0)for(let i=0;i<3;i++)loadings[i][j]*=-1;}
 const total=eigenvalues.reduce((a,b)=>a+b,0),explained=eigenvalues.map(v=>100*v/total),scores=z.map(row=>[0,1,2].map(j=>row.reduce((s,v,i)=>s+v*loadings[i][j],0)));
 let maxReconstructionError=0;for(let k=0;k<n;k++)for(let i=0;i<3;i++){const reconstructed=scores[k].reduce((s,v,j)=>s+v*loadings[i][j],0);maxReconstructionError=Math.max(maxReconstructionError,Math.abs(z[k][i]-reconstructed));}
 return {n,means,sd,z,corr,eigenvalues,loadings,explained,scores,maxReconstructionError,nearlyTied:eigenvalues.some((v,i)=>i<2&&Math.abs(v-eigenvalues[i+1])<1e-8),causalConfirmation:false,operationalApproval:false};
}
