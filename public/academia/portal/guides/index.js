import {ma} from './ma.js';
import {st} from './st.js';
import {so} from './so.js';
import {co} from './co.js';
import {rs} from './rs.js';
export const guideEdition='2026-12-20 · Introdução';
const source={
 iso:['ISO – catálogo oficial','https://www.iso.org/standards.html'],
 sga:['ISO 14001 – gestão ambiental','https://www.iso.org/standard/14001'],
 audit:['ISO 19011 – diretrizes de auditoria','https://www.iso.org/standard/19011'],
 ibama:['IBAMA – portal oficial','https://www.gov.br/ibama/pt-br'],
 imo:['IMO – MARPOL','https://www.imo.org/en/about/conventions/p.s/international-convention-for-the-prevention-of-pollution-from-ships-%28marpol%29.aspx'],
 ghg:['GHG Protocol – padrão corporativo','https://ghgprotocol.org/corporate-standard'],
 gri:['GRI – padrões de relato','https://www.globalreporting.org/standards/'],
 mt:['MTE – Normas Regulamentadoras','https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras/'],
 offshore:['MTE – NR 37','https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/inspecao-do-trabalho/seguranca-e-saude-no-trabalho/ctpp-nrs/norma-regulamentadora-no-37-nr-37'],
 nr7:['MTE – NR 07','https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/norma-regulamentadora-no-7-nr-7'],
 nr17:['MTE – NR 17','https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/norma-regulamentadora-no-17-nr-17'],
 cgu:['CGU – portal oficial','https://www.gov.br/cgu/pt-br'],
 anpd:['ANPD – informações ao titular','https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados'],
 iso37301:['ISO/TC 309 – sistema de compliance','https://committee.iso.org/sites/tc309/home/projects/published/iso-37301-compliance-management.html'],
 anp:['ANP – portal oficial','https://www.gov.br/anp/pt-br'],
 iso26000:['ISO 26000 – orientação de responsabilidade social','https://www.iso.org/standard/42546.html'],
 ilo:['OIT – princípios e direitos fundamentais no trabalho','https://www.ilo.org/ilo-declaration-fundamental-principles-and-rights-work'],
 oecd:['OCDE – conduta empresarial responsável','https://www.oecd.org/content/dam/oecd/en/publications/reports/2023/06/oecd-guidelines-for-multinational-enterprises-on-responsible-business-conduct_a0b49990/81f92357-en.pdf']
};
const refs=(p,n)=>{
 if(p==='ma')return n<=42?[source.sga,source.audit]:n<=50?[source.iso,source.sga,source.ghg]:n>=95?[source.ghg,source.gri]:n>=67&&n<=83?[source.ibama,source.imo]:[source.ibama,source.sga];
 if(p==='st')return [source.mt,source.offshore];
 if(p==='so')return n>=41&&n<=60?[source.mt,source.nr17]:[source.mt,source.nr7,source.offshore];
 if(p==='co')return n>=41&&n<=50?[source.anpd,source.iso37301]:n>=71&&n<=80?[source.anp,source.mt,source.ibama]:[source.iso37301,source.cgu];
 return n>=11&&n<=40?[source.ilo,source.iso26000]:n>=81&&n<=90?[source.gri,source.iso26000]:[source.iso26000,source.oecd];
};
const groupContext={
 ma:'Aplique o tema a uma instalação marítima fictícia. Considere o limite da organização, a condição ambiental, as interfaces com a base e as evidências disponíveis. Declare quais requisitos e dados precisam de análise técnica antes de afirmar conformidade.',
 st:'Considere uma atividade industrial fictícia. Delimite a tarefa, as pessoas e interfaces, os critérios aplicáveis e as informações disponíveis. O exercício é exclusivamente de gestão e análise documental, não autoriza execução, substituição de treinamento ou decisão operacional.',
 so:'Considere uma organização fictícia e as interfaces de prevenção. Use somente informações agregadas ou simuladas. Diferencie responsabilidades administrativas, avaliações técnicas e julgamentos clínicos; não recomende exames, condutas ou conclusões médicas.',
 co:'Analise um processo de uma organização fictícia. Diferencie critérios internos, contratuais e legais, evidências e lacunas. Não conclua irregularidade, responsabilidade jurídica ou culpa sem avaliação competente.',
 rs:'Considere uma operação industrial fictícia e públicos potencialmente afetados. Respeite privacidade, escuta e critérios transparentes. Diferencie entregas de resultados e não faça alegações de certificação ou impacto sem evidências.'
};
export const guides=Object.fromEntries(Object.entries({ma,st,so,co,rs}).flatMap(([prefix,raw])=>{
 const lines=raw.split('\n');if(lines.length!==100)throw Error('Fichas incompletas: '+prefix);
 return lines.map((line,i)=>{const [concept,activity]=line.split('|');if(!concept||!activity)throw Error(prefix+' '+(i+1));return [prefix+'-'+String(i+1).padStart(3,'0'),{concept,activity,context:groupContext[prefix],sources:refs(prefix,i+1)}]});
}));
export const qualityMaterials=Object.fromEntries(Array.from({length:23},(_,i)=>{
 const n=i+1,id='qsms-'+String(n).padStart(3,'0');
 const path=n<=2?'material.pdf':n===23?'previa/guia-introdutorio.pdf':'previa/leitor/apostila.pdf';
 return [id,'/academia/cursos/'+id+'/'+path];
}));
