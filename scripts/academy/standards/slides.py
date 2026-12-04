from pathlib import Path
import re,html,json,textwrap
R=Path(__file__).resolve().parents[3];P=R/'public/academia';reg=json.loads((P/'course-standards.json').read_text())['courses'];count=0
for file in (P/'cursos').rglob('*.html'):
 id=next((x for x in reg if x in str(file)),None)
 if not id:continue
 seq={'qsms-001':['Objetivo e entrega','Responsavel e metodo','Prazo e eficacia'],'qsms-002':['Tarefa e contexto','Perigos e exposicao','Controles e verificacao'],'qsms-003':['No e intencao','Desvio e cenario','Causas e barreiras']}.get(id,['Contexto do caso','Analise por evidencias','Decisao e limites'])
 def patch(m):
  global count
  article=m.group(0)
  if re.search(r'<(?:img|svg|table)\b',article):return article
  number=re.search(r'id="([^"]+)"',article);slug=number.group(1) if number else str(count)
  title=re.search(r'<h[12][^>]*>(.*?)</h[12]>',article,re.S);title=html.unescape(re.sub('<[^>]+>','',title.group(1))) if title else reg[id]['title']
  asset=file.parent/'assets'/('premium-'+slug+'.svg');asset.parent.mkdir(exist_ok=True)
  svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 220" role="img" aria-label="Roteiro visual de revisão"><rect width="900" height="220" rx="12" fill="#edf5f5"/>'
  for j,line in enumerate(textwrap.wrap(title,84)[:2]):svg+=f'<text x="24" y="{30+j*22}" font-family="sans-serif" font-size="17" fill="#173c48">{html.escape(line)}</text>'
  for i,label in enumerate(seq):
   x=24+i*294;svg+=f'<rect x="{x}" y="94" width="264" height="65" rx="7" fill="#123d49"/><text x="{x+132}" y="132" text-anchor="middle" font-family="sans-serif" font-size="16" fill="white">{html.escape(label)}</text>'
   if i<2:svg+=f'<path d="M{x+267} 126 h22 m-6 -6 l6 6 -6 6" fill="none" stroke="#b48b4b" stroke-width="2"/>'
  svg+='<text x="24" y="198" font-family="sans-serif" font-size="13" fill="#173c48">Sequência de revisão do método. Não representa evidência nem comprovação causal.</text></svg>';asset.write_text(svg)
  image='<figure><img src="assets/'+asset.name+'" alt="'+html.escape(title,quote=True)+' - Roteiro visual de revisão"><figcaption>Roteiro de apoio relacionado ao estudo. Verifique os dados e limites antes de concluir.</figcaption></figure>';count+=1
  return article.replace('</article>',image+'</article>')
 s=file.read_text();new=re.sub(r'<article\b[^>]*>.*?</article>',patch,s,flags=re.S)
 if s!=new:file.write_text(new)
print('Recursos visuais adicionados a',count,'artigos didáticos')
