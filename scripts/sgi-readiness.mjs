import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

// Verifica evidências registradas; não substitui testes técnicos nem revisão jurídica.
export function readiness(matrix) {
  if (!Array.isArray(matrix.controles) || matrix.controles.length !== 119) throw new Error('Matriz deve conter os 119 controles essenciais.');
  const ids = new Set(), pending = [];
  for (const item of matrix.controles) {
    if (!/^\d{2}\.\d{2}$/.test(item.id) || ids.has(item.id)) throw new Error('ID inválido ou duplicado.');
    ids.add(item.id);
    if (!['Não iniciado','Em andamento','Bloqueado','Em validação','Concluído','Não aplicável'].includes(item.status)) throw new Error('Status inválido: '+item.id);
    const text = value => typeof value === 'string' && value.trim().length > 0;
    const evidence = Array.isArray(item.evidencias) && item.evidencias.some(text);
    const reviewed = text(item.responsavel) && text(item.revisor) && /^\d{4}-\d{2}-\d{2}$/.test(item.dataValidacao || '');
    const approved = item.status === 'Concluído' && reviewed && evidence;
    const excluded = item.status === 'Não aplicável' && reviewed && evidence && text(item.justificativa);
    if (!approved && !excluded) pending.push(item.id);
  }
  return {total:ids.size,liberados:ids.size-pending.length,pendentes:pending.length,idsPendentes:pending,liberacaoDocumental:pending.length===0};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = readiness(JSON.parse(readFileSync(new URL('../docs/sgi-controles-essenciais.json',import.meta.url),'utf8')));
  console.log(JSON.stringify(result,null,2));
  if (process.argv.includes('--release') && !result.liberacaoDocumental) process.exitCode=1;
}
