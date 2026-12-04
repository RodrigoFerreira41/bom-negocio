'use strict';
const ids=['event','facts','links','human','actions'],key='qsms-017:control-2026-01:practice';
try{const d=JSON.parse(localStorage.getItem(key)||'{}');for(const id of ids)document.getElementById(id).value=typeof d[id]==='string'?d[id]:'';}catch{}
function data(){return Object.fromEntries(ids.map(id=>[id,document.getElementById(id).value]));}
document.getElementById('save').onclick=()=>{try{localStorage.setItem(key,JSON.stringify(data()));document.getElementById('status').textContent='Rascunho salvo neste dispositivo, sem nota oficial.';}catch{document.getElementById('status').textContent='Não foi possível salvar. Exporte sua atividade.';}};
document.getElementById('export').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({course:'qsms-017',edition:'control-2026-01',officialGrade:false,...data()},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='Minha_Atividade_Carta de Controle e Controle Estatístico de Processo (CEP).json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
