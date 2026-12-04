export function calculateIndividuals(values) {
 if(!Array.isArray(values)||values.length<3||values.length>1000)throw Error('Informe de 3 a 1000 valores em ordem de coleta.');
 if(values.some(v=>typeof v!=='number'||!Number.isFinite(v)||Math.abs(v)>1e12))throw Error('Use valores completos e finitos, até 10¹² em módulo.');
 const data=[...values];
 let mean=0;data.forEach((v,i)=>{mean+=(v-mean)/(i+1);});
 const movingRanges=data.slice(1).map((v,i)=>Math.abs(v-data[i]));
 const mrMean=movingRanges.reduce((a,b)=>a+b,0)/movingRanges.length;
 if(mrMean===0)throw Error('Amplitude móvel média zero. Investigue resolução e coleta; limites degenerados.');
 const sigma=mrMean/1.128,lcl=mean-3*sigma,ucl=mean+3*sigma;
 if(![mean,mrMean,sigma,lcl,ucl].every(Number.isFinite))throw Error('Precisão insuficiente para estes valores.');
 return {values:data,n:data.length,movingRanges,mrMean,mean,sigma,lcl,ucl,signals:data.flatMap((v,i)=>v<lcl||v>ucl?[i+1]:[]),rule:'Estritamente além dos limites; sem regras suplementares',baseline:'Estimativa inicial didática; não validada para monitoramento'};
}
