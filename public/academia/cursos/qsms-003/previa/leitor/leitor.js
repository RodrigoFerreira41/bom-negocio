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
 if(response.status===404){study.hidden=true;return;}
 study.hidden=false;
 login.hidden=response.status!==401;
 enroll.hidden=!response.ok||data.enrolled;
 mark.hidden=resume.hidden=!response.ok||!data.enrolled;
 if(!response.ok){state=null;status.textContent=data.error||'O registro acadêmico está indisponível. A leitura pública continua disponível.';return;}
 state=data;read.clear();for(const p of data.pages)read.add(p);
 status.textContent=data.enrolled?read.size+' de '+pages.length+' leituras registradas. Avaliação oficial e certificado ainda indisponíveis.':'A leitura pública é livre. A matrícula no piloto permite registrar progresso.';
 updateStudy();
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
refreshStudy().catch(()=>{study.hidden=true;});

hash();
