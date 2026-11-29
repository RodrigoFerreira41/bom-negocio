let preference='light';
try{preference=localStorage.getItem('bn-theme')||'light';}catch{}
document.documentElement.dataset.theme=preference==='dark'?'dark':'light';
function update(){document.querySelectorAll('[data-action="toggle-theme"]').forEach(button=>{const dark=document.documentElement.dataset.theme==='dark';button.setAttribute('aria-pressed',String(dark));button.setAttribute('aria-label',dark?'Ativar tema claro':'Ativar tema escuro');});}
document.addEventListener('DOMContentLoaded',update);
document.addEventListener('click',event=>{if(!event.target.closest('[data-action="toggle-theme"]'))return;const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('bn-theme',next);}catch{}update();});
