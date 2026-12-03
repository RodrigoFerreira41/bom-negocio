const pages=[...document.querySelectorAll('article')], input=document.querySelector('#pagina'), pos=document.querySelector('#pos'), prev=document.querySelector('#voltar'), next=document.querySelector('#avancar');let i=1;function show(n){i=Math.max(1,Math.min(pages.length,Number.isInteger(n)?n:1));pages.forEach((p,k)=>p.hidden=k+1!==i);input.value=i;pos.textContent=i+' / '+pages.length;prev.disabled=i===1;next.disabled=i===pages.length;history.replaceState(null,'','#a'+i);if(typeof updateStudy==='function')updateStudy();}document.querySelector('#nav').onsubmit=e=>{e.preventDefault();show(Number(input.value));};prev.onclick=()=>show(i-1);next.onclick=()=>show(i+1);function hash(){show(Number(location.hash.slice(2))||1);}addEventListener('hashchange',hash);
const root='/api/academy/thematic/qsms-003/hazop-2026-01/';
const study=document.querySelector('#estudo-academico'), status=document.querySelector('#estudo-situacao'), login=document.querySelector('#estudo-login'), enroll=document.querySelector('#estudo-matricula'), mark=document.querySelector('#estudo-pagina'), resume=document.querySelector('#estudo-retomar');
let state=null,busy=false;const read=new Set();
function updateStudy(){
 if(!state?.enrolled)return;
 mark.disabled=busy||read.has(i);
 mark.textContent=read.has(i)?'Leitura registrada':'Registrar leitura desta página';
 resume.disabled=busy||read.size===pages.length;
}
async function callStudy(action,method='GET',body){
 const response=await fetch(root+action,{method,credentials:'same-origin',headers:{'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});
 return {response,data:await response.json().catch(()=>({}))};
}
async function refreshStudy(){
 const {response,data}=await callStudy('state');
 if(response.status===404){study.hidden=true;state=null;updateExam();return;}
 study.hidden=false;
 login.hidden=response.status!==401;
 enroll.hidden=!response.ok||data.enrolled;
 mark.hidden=resume.hidden=!response.ok||!data.enrolled;
 if(!response.ok){state=null;updateExam();status.textContent=data.error||'O registro acadêmico está indisponível. A leitura pública continua disponível.';return;}
 state=data;read.clear();for(const p of data.pages)read.add(p);
 status.textContent=data.enrolled?read.size+' de '+pages.length+' leituras registradas. Certificado ainda indisponível.':'A leitura pública é livre. A matrícula no piloto permite registrar progresso.';
 updateStudy();updateExam();
}
async function submitStudy(action,method,body){
 if(busy)return;busy=true;enroll.disabled=true;updateStudy();
 try {
  const {response,data}=await callStudy(action,method,body);
  if(!response.ok){status.textContent=data.error||'Não foi possível salvar no servidor.';return;}
  await refreshStudy();
 }catch{status.textContent='Não foi possível confirmar o registro. Tente novamente.';}
 finally{busy=false;enroll.disabled=false;updateStudy();}
}
enroll.onclick=()=>submitStudy('enroll','POST',{});
mark.onclick=()=>submitStudy('progress','PUT',{page:i});
resume.onclick=()=>{const n=pages.findIndex((_,k)=>!read.has(k+1));if(n>=0)show(n+1);};

const examPanel=document.querySelector('#prova-oficial'), moduleSelect=document.querySelector('#prova-modulo'), openExam=document.querySelector('#prova-abrir'), grades=document.querySelector('#prova-notas'), examStatus=document.querySelector('#prova-status'), examForm=document.querySelector('#prova-form'), examItems=document.querySelector('#prova-itens'), examSend=document.querySelector('#prova-enviar'), examCancel=document.querySelector('#prova-cancelar'), examGrades=document.querySelector('#prova-resultados');
let examModule=null,examBusy=false;
const clearExam=()=>{examForm.hidden=true;examItems.replaceChildren();examModule=null;};
function updateExam(){
 const visible=Boolean(state?.enrolled&&state.assessmentAvailable);
 examPanel.hidden=!visible;
 if(!visible){clearExam();examGrades.replaceChildren();return;}
 for(const option of moduleSelect.options){
  const m=Number(option.value),count=Array.from({length:15},(_,k)=>(m-1)*15+k+1).filter(p=>read.has(p)).length;
  option.textContent='Módulo '+m+' · '+count+'/15 leituras';
  option.disabled=count!==15;
 }
 if(moduleSelect.selectedOptions[0]?.disabled){
  const next=[...moduleSelect.options].find(o=>!o.disabled);if(next)moduleSelect.value=next.value;
 }
 openExam.disabled=examBusy||!moduleSelect.selectedOptions[0]||moduleSelect.selectedOptions[0].disabled;
 grades.disabled=examBusy;examSend.disabled=examBusy;moduleSelect.disabled=examBusy;
}
async function safelyExam(work){
 if(examBusy||examPanel.hidden)return;
 examBusy=true;updateExam();
 try{await work();}catch{examStatus.textContent='Não foi possível confirmar a operação. Consulte as notas antes de reenviar.';}
 finally{examBusy=false;updateExam();}
}
openExam.onclick=()=>safelyExam(async()=>{
 clearExam();const m=Number(moduleSelect.value);
 const {response,data}=await callStudy('exam?module='+m);
 if(!response.ok){examStatus.textContent=data.error||'Avaliação indisponível.';return;}
 if(data.module!==m||!Array.isArray(data.questions)||data.questions.length!==5)return;
 for(const [i,q] of data.questions.entries()){
  const group=document.createElement('fieldset'),title=document.createElement('legend');title.textContent=(i+1)+'. '+q.prompt;group.append(title);
  for(const [j,option] of q.options.entries()){
   const label=document.createElement('label'),item=document.createElement('input'),line=document.createElement('div');
   item.type='radio';item.name='q'+i;item.value=j;item.required=true;
   label.append(item,' '+option);line.append(label);group.append(line);
  }
  examItems.append(group);
 }
 examModule=m;examForm.hidden=false;examStatus.textContent='Respondendo ao módulo '+m+'.';examItems.querySelector('input')?.focus();
});
examCancel.onclick=()=>{clearExam();examStatus.textContent='Avaliação cancelada antes do envio.';openExam.focus();};
moduleSelect.onchange=()=>{if(examModule!==null){clearExam();examStatus.textContent='Selecione Abrir avaliação para iniciar o módulo escolhido.';}};
examForm.onsubmit=event=>{
 event.preventDefault();
 return safelyExam(async()=>{
  const m=examModule;if(m===null)return;
  const data=new FormData(examForm),answers=Array.from({length:5},(_,i)=>data.get('q'+i));
  if(answers.some(v=>v===null))return;
  const result=await callStudy('exam?module='+m,'POST',{answers:answers.map(Number)});
  if(!result.response.ok){examStatus.textContent=result.data.error||'Não foi possível registrar a prova.';return;}
  clearExam();examStatus.textContent='Módulo '+m+': nota '+result.data.grade+'/10 registrada.';
 });
};
grades.onclick=()=>safelyExam(async()=>{
 const {response,data}=await callStudy('results');
 if(!response.ok){examStatus.textContent=data.error||'Notas indisponíveis.';return;}
 examGrades.replaceChildren();
 for(const row of data.modules){
  const li=document.createElement('li');li.textContent='Módulo '+row.module+': melhor nota '+row.grade+'/10 · '+row.attempts+' tentativa(s).';examGrades.append(li);
 }
 examStatus.textContent=data.average===null?data.modules.length+' de 10 módulos avaliados. Média ainda indisponível.':'Média '+data.average.toLocaleString('pt-BR',{minimumFractionDigits:1})+'/10. '+(data.theoryApproved?'Aprovação teórica.':'Abaixo da média mínima de 7.');
});

refreshStudy().catch(()=>{study.hidden=true;});

hash();
