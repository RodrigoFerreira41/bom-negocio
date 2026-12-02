import {fail} from '../security.js';
export const RUBRIC=[['plan',20],['questions',15],['evidence',20],['findings',25],['report',20]];
export function validateBank(questions) {
  if(!Array.isArray(questions)||questions.length<60||questions.length>200)fail(400,'O banco deve ter de 60 a 200 questões.');
  const ids=new Set(),modules=new Set();
  return questions.map(q=>{
    if(!q||typeof q.id!=='string'||!/^[a-zA-Z0-9-]{1,60}$/.test(q.id)||ids.has(q.id))fail(400,'ID de questão inválido ou duplicado.');
    ids.add(q.id);if(!/^m[1-7]$/.test(q.moduleId||''))fail(400,'Módulo de questão inválido.');modules.add(q.moduleId);
    if(typeof q.prompt!=='string'||q.prompt.length<15||q.prompt.length>1200||!Array.isArray(q.options)||q.options.length<3||q.options.length>5||q.options.some(o=>typeof o!=='string'||!o.trim()||o.length>800))fail(400,'Enunciado ou alternativas inválidos.');
    if(!Number.isInteger(q.correctIndex)||q.correctIndex<0||q.correctIndex>=q.options.length||!Array.isArray(q.explanations)||q.explanations.length!==q.options.length||q.explanations.some(e=>typeof e!=='string'||e.length<8||e.length>1500))fail(400,'Gabarito e justificativas por alternativa são obrigatórios.');
    return {id:q.id,moduleId:q.moduleId,prompt:q.prompt,options:q.options,correctIndex:q.correctIndex,explanations:q.explanations};
  }).map((q,i,array)=>{if(modules.size!==7)fail(400,'O banco deve cobrir os sete módulos.');return q;});
}
export function shuffle(items) {
  const result=[...items];
  for(let i=result.length-1;i>0;i--){const limit=Math.floor(0x100000000/(i+1))*(i+1);let v;do{v=crypto.getRandomValues(new Uint32Array(1))[0];}while(v>=limit);const j=v%(i+1);[result[i],result[j]]=[result[j],result[i]];}
  return result;
}
export function selectQuestions(bank) {
  const selected=[];
  for(let i=1;i<=7;i++)selected.push(...shuffle(bank.filter(q=>q.moduleId==='m'+i)).slice(0,2));
  selected.push(...shuffle(bank.filter(q=>!selected.includes(q))).slice(0,20-selected.length));
  return shuffle(selected).map(q=>{const options=shuffle(q.options.map((text,index)=>({text,index})));return {...q,options:options.map(o=>o.text),correctIndex:options.findIndex(o=>o.index===q.correctIndex),explanations:options.map(o=>q.explanations[o.index])};});
}
export const publicQuestions=questions=>questions.map(({id,moduleId,prompt,options})=>({id,moduleId,prompt,options}));
export function gradeExam(questions,answers) {
  if(!Array.isArray(answers)||answers.length!==questions.length||answers.some((a,i)=>!Number.isInteger(a)||a<0||a>=questions[i].options.length))fail(400,'Responda todas as questões com alternativas válidas.');
  return Math.round(questions.filter((q,i)=>q.correctIndex===answers[i]).length/questions.length*10000)/100;
}
export function gradePractice(rubric,critical) {
  if(!rubric||typeof critical!=='boolean')fail(400,'Rubrica e indicação de falha crítica obrigatórias.');
  let grade=0;
  for(const [key,max] of RUBRIC){const value=rubric[key];if(!value||![0,max/2,max].includes(value.score)||typeof value.reason!=='string'||value.reason.trim().length<15||value.reason.length>2000)fail(400,'Preencha nota e justificativa de cada dimensão da rubrica.');grade+=value.score;}
  return critical?Math.min(grade,69):grade;
}
