from pathlib import Path
import json
R=Path(__file__).resolve().parents[3];O=R/'public/academia/cursos/qsms-017/previa/leitor'
s=(O/'pratica.html').read_text()
for a,b in [('Variável, unidade e seleção','Variável, unidade e plano de coleta'),('Classes, fronteiras e frequências','Amplitude móvel, média e limites'),('Gráfico e sensibilidade às classes','Sinais, fontes e hipóteses'),('Defina variável, unidade e seleção. Entregue valores, pares, eixos, associação, gráfico e interpretação limitada. Compare dois números de classes.','Entregue sequência original, amplitudes móveis, média, limites, regra aplicada e diligências. Diferencie controle e especificação.')]:s=s.replace(a,b)
a=s.index('<p>Revisão crítica:');b=s.index('</main>',a)
s=s[:a]+'''<p>Modelo de coleta: ID | data | valor | unidade | método | fonte | versão | condição. Preserve a sequência e registre lacunas.</p><p><a href="modelo-sequencia.csv" download>Baixar modelo de sequência CSV</a></p><section><h2>Laboratório de individuais</h2><p>Dados fictícios. Um valor por linha em ordem de coleta, ponto decimal. A base digitada estima limites iniciais didáticos. Não há monitoramento com base congelada, carta MR completa, capacidade ou regras suplementares.</p><label for="unit">Variável e unidade</label><input id="unit" value="Duração da inspeção (min)"><label for="values">Sequência original</label><textarea id="values">30
31
29
32
30
28
31
30
29
31
32
29
30
28
31
30
31
29
32
30</textarea><button id="calculate">Calcular e desenhar</button><p id="result" role="status"></p><div id="chart"></div><div id="table"></div><p>Regra: Somente pontos estritamente além de LIC ou LSC. Nenhum sinal não prova estabilidade, conformidade ou segurança. Limites de controle não são limites de especificação. Atividade sem nota oficial.</p></section>'''+s[b:]
s=s.replace('<script src="pratica.js" defer></script>','<script src="pratica.js" defer></script><script type="module" src="control.js"></script>');(O/'pratica.html').write_text(s)
(O/'modelo-sequencia.csv').write_text('ID;Data;Valor;Unidade;Metodo;Fonte;Versao;Condicao\nCEP-01;;;;;;;\n')
source=json.loads((O/'conteudo-fonte.json').read_text())
(O/'especificacao-certificado.json').write_text(json.dumps(dict(documentType='certificate-layout-specification',notIssued=True,id='qsms-017',edition='control-2026-01',title=source['title'],hoursProposed=8,hoursValidated=False,issuer='Rodrigo Santos Ferreira',signatory='Rodrigo Santos Ferreira',issuanceEnabled=False,syllabus=source['modules']),ensure_ascii=False,indent=2))
(O.parent/'index.html').write_text('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Carta de Controle e CEP</title><h1>'+source['title']+'</h1><p>Prévia de leitura. Matrícula, avaliações oficiais, cobrança e certificado indisponíveis.</p><a href="leitor/">Abrir leitor</a> | <a href="leitor/apostila.pdf">PDF</a> | <a href="leitor/pratica.html">Oficina</a></html>')
