'use strict';
const $=id=>document.getElementById(id),pages=[...document.querySelectorAll('article')],key='qsms-009:mapa-processos-2026-01:study',root='/api/academy/thematic/qsms-009/mapa-processos-2026-01/';
let local={page:1,read:[],drafts:{}},page=1,dirty=false,state=null,busy=false,examModule=null;
try{const value=JSON.parse(localStorage.getItem(key));if(value&&typeof value==='object'&&Array.isArray(value.read)&&value.drafts&&typeof value.drafts==='object')local=value;}catch{}
function notice(text){$('notice').textContent=text;}
function store(){try{localStorage.setItem(key,JSON.stringify(local));return true;}catch{notice('Armazenamento local indisponível. Exporte sua atividade ou copie as anotações.');return false;}}
function keepDraft(){if(!dirty)return true;return confirm('Há rascunho não salvo. Deseja sair desta página e descartar essas alterações?');}
function show(n,ask=true){if(ask&&!keepDraft())return;page=Math.max(1,Math.min(150,Number.isInteger(n)?n:1));pages.forEach((p,i)=>p.hidden=i+1!==page);$('page-number').value=page;$('position').textContent='Estudo '+page+'/150 · Módulo '+Math.ceil(page/15);$('draft').value=local.drafts[page]||'';dirty=false;local.page=page;store();$('previous').disabled=page===1;$('next').disabled=page===150;history.replaceState(null,'','#a'+page);renderProgress();if(ask)pages[page-1].focus();}
function renderProgress(){const read=new Set(local.read.filter(n=>Number.isInteger(n)&&n>=1&&n<=150));$('progress').value=read.size;$('local-status').textContent=read.size+'/150 marcados neste dispositivo. Marcação local sem efeito acadêmico.';$('local-mark').textContent=read.has(page)?'Estudo já marcado localmente':'Marcar estudo neste dispositivo';}
$('draft').oninput=()=>{dirty=true;};$('save').onclick=()=>{local.drafts[page]=$('draft').value;if(store()){dirty=false;notice('Rascunho salvo neste dispositivo.');}};$('local-mark').onclick=()=>{local.read=[...new Set([...local.read,page])];store();renderProgress();};
$('navigation').onsubmit=e=>{e.preventDefault();show(Number($('page-number').value));};$('previous').onclick=()=>show(page-1);$('next').onclick=()=>show(page+1);
for(const a of document.querySelectorAll('a[href^="#a"]'))a.onclick=e=>{e.preventDefault();show(Number(a.hash.slice(2)));};
$('cancel').onclick=()=>{if(keepDraft())location.href='/academia/';};
addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue='';}});
addEventListener('hashchange',()=>show(Number(location.hash.slice(2))||1));
$('screen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else{document.body.classList.toggle('full');notice('Visualização ampliada ativada.');}}catch{document.body.classList.toggle('full');notice('Visualização ampliada disponível neste navegador.');}};
$('load-video').onclick=()=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/IWzDlKSfN00';f.title='Mapa de Processos - Lucidchart';f.allowFullscreen=true;f.allow='encrypted-media; picture-in-picture';$('video').replaceChildren(f);$('load-video').hidden=true;};
$('finish').onclick=()=>{if(keepDraft())notice('Prévia de leitura: não há conclusão acadêmica habilitada. Revise os estudos e a prática formativa.');};
show(Number(location.hash.slice(2))||Number(local.page)||1,false);

document.getElementById('load-video-1').onclick=()=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/llRcKfSa3N0';f.title='Swimlane diagram tutorial: How to build your own with Lucidchart';f.allowFullscreen=true;f.allow='encrypted-media; picture-in-picture';document.getElementById('video-1').replaceChildren(f);document.getElementById('load-video-1').hidden=true;};

document.getElementById('load-video-2').onclick=()=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/O--ZVqQvaA8';f.title='Introduction to Value Stream Mapping';f.allowFullscreen=true;f.allow='encrypted-media; picture-in-picture';document.getElementById('video-2').replaceChildren(f);document.getElementById('load-video-2').hidden=true;};
