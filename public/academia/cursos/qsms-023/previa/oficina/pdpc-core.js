export const edition='pdpc-preview-2026-01';
export const baseline={objective:'Planejar o envio de um kit de inspeção para a unidade fictícia Horizonte.',scope:'Exercício de planejamento logístico. Sem autorização de embarque ou mudança operacional.',rows:[
 {id:'P01',activity:'Preparar o kit',task:'Conferir identificação e conteúdo',problem:'Um item pode estar sem identificação legível.',basis:'Hipótese do exercício, sem inspeção real.',response:'Revisar a identificação e conferir o kit antes de propor expedição.',kind:'prevention',feasibility:'undetermined',justification:'',owner:'',trigger:'',verification:''},
 {id:'P02',activity:'Planejar a expedição',task:'Confirmar a janela logística',problem:'A janela prevista pode ficar indisponível.',basis:'Dependência externa prevista no cenário fictício.',response:'Consultar a logística e reprogramar dentro das condições autorizadas.',kind:'contingency',feasibility:'undetermined',justification:'',owner:'',trigger:'',verification:''},
 {id:'P03',activity:'Preparar o recebimento',task:'Confirmar a interface de recebimento',problem:'O responsável pela interface pode mudar de turno.',basis:'Hipótese de passagem de informação no exercício.',response:'Definir confirmação de recebimento da informação entre as funções envolvidas.',kind:'prevention',feasibility:'undetermined',justification:'',owner:'',trigger:'',verification:''}
]};
export function reviewPDPC(plan){
 const labels={objective:'objetivo',scope:'escopo',id:'ID',activity:'atividade',task:'tarefa',problem:'problema possível',basis:'base da hipótese',response:'resposta proposta',owner:'função responsável',verification:'critério de verificação'};
 const issues=[]; const stats={rows:0,practicalProposals:0,impracticalProposals:0,undetermined:0};
 if(!plan||typeof plan!=='object')return {issues:['Plano ausente.'],stats,officialApproval:false};
 for(const key of ['objective','scope'])if(typeof plan[key]!=='string'||!plan[key].trim())issues.push('Preencher '+labels[key]+'.');
 if(!Array.isArray(plan.rows)||plan.rows.length<1||plan.rows.length>50)return {issues:[...issues,'Usar de 1 a 50 cenários.'],stats,officialApproval:false};
 const seen=new Set();
 for(const [index,row] of plan.rows.entries()){
  const prefix='Cenário '+(index+1)+': ';stats.rows++;
  if(!row||typeof row!=='object'){issues.push(prefix+'Registro inválido.');continue;}
  for(const key of ['id','activity','task','problem','basis','response'])if(typeof row[key]!=='string'||!row[key].trim())issues.push(prefix+'Preencher '+labels[key]+'.');
  if(typeof row.id==='string'&&row.id.trim()){const id=row.id.trim();if(seen.has(id))issues.push(prefix+'ID repetido.');seen.add(id);}
  if(!['prevention','contingency'].includes(row.kind))issues.push(prefix+'Tipo de resposta inválido.');
  if(!['practical','impractical','undetermined'].includes(row.feasibility))issues.push(prefix+'Viabilidade inválida.');
  else if(row.feasibility==='undetermined')stats.undetermined++;
  else {
   if(typeof row.justification!=='string'||!row.justification.trim())issues.push(prefix+'Justificar a viabilidade com tempo, recursos e limites.');
   if(row.feasibility==='practical'){
    stats.practicalProposals++;
    for(const key of ['owner','verification'])if(typeof row[key]!=='string'||!row[key].trim())issues.push(prefix+'Preencher '+labels[key]+' para a proposta praticável.');
    if(row.kind==='contingency'&&(typeof row.trigger!=='string'||!row.trigger.trim()))issues.push(prefix+'Definir gatilho de acionamento da contingência.');
   }else stats.impracticalProposals++;
  }
 }
 return {issues,stats,officialApproval:false};
}
