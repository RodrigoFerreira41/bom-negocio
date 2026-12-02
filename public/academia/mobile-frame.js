// Fixture de QA: Manter links de fragmento no documento srcdoc sem navegação de rede.
document.addEventListener('click',event=>{const link=event.target.closest('a[href]');const href=link?.getAttribute('href');if(href?.startsWith('#')){event.preventDefault();location.hash=href;}},true);
