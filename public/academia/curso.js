// Exercício aberto de prática. Não usar este fluxo para prova protegida.
const quiz=document.querySelector('#quiz');
const feedback=document.querySelector('#feedback');
quiz.addEventListener('submit',event=>{
 event.preventDefault();
 const values=new FormData(quiz);
 const first=values.get('q1')==='b';
 const second=values.get('q2')==='a';
 feedback.textContent=`${Number(first)+Number(second)} de 2 respostas adequadas.\n1. Compare o requisito acordado com execução, teste e liberação. A entrega isolada não comprova atendimento.\n2. Busque o critério e outras evidências. Ausência de registro apresentado não prova automaticamente ausência de execução.\nEsta prática não registra nota oficial nem permite emissão de certificado.`;
});
quiz.addEventListener('reset',()=>{feedback.textContent='';});
