from pathlib import Path
import json,sys
from content import MODULES
R=Path(__file__).resolve().parents[3];O=R/'public/academia/cursos/qsms-016/previa/leitor'
s=(O/'pratica.html').read_text().replace('Defina variável, unidade e seleção. Entregue valores, pares, eixos, associação, gráfico e interpretação limitada. Compare dois números de classes.','Defina unidade observacional, variáveis e pareamento. Entregue tabela, gráfico, interpretação, limites e diligências.').replace('Classes, fronteiras e frequências','Eixos, unidades e associação').replace('Gráfico e sensibilidade às classes','Gráfico e análise de sensibilidade')
a=s.index('<p>Revisão crítica:');b=s.index('</main>',a)
s=s[:a]+'''<p>Revise pareamento, unidades, seleção, fontes e limites. Modelo de coleta: ID | X | unidade X | Y | unidade Y | data | fonte | versão.</p><p><a href="modelo-pares.csv" download>Baixar modelo de pares CSV</a></p><section><h2>Laboratório de dispersão</h2><p>Dados fictícios. Uma linha por par, dois números separados por ponto e vírgula. Use ponto decimal. Os pontos não são unidos, e o coeficiente não prova causa.</p><label for="x-label">Variável e unidade X</label><input id="x-label" value="Duração (min)"><label for="y-label">Variável e unidade Y</label><input id="y-label" value="Itens verificados (itens)"><label for="pairs">Pares X;Y</label><textarea id="pairs">1;2
2;5
3;5
4;9
5;8</textarea><button id="calculate">Calcular e desenhar</button><p id="result" role="status"></p><div id="chart"></div><div id="table"></div><p>Pearson é indefinido quando uma coordenada é constante. Sem testes inferenciais, regressão, previsão, nota oficial ou autorização operacional.</p></section>'''+s[b:]
s=s.replace('<script src="pratica.js" defer></script>','<script src="pratica.js" defer></script><script type="module" src="scatter.js"></script>');(O/'pratica.html').write_text(s)
(O/'modelo-pares.csv').write_text('ID;X;Unidade_X;Y;Unidade_Y;Data;Fonte;Versao\nDP-01;;;;;;;\n')
source=json.loads((O/'conteudo-fonte.json').read_text())
(O/'especificacao-certificado.json').write_text(json.dumps(dict(documentType='certificate-layout-specification',notIssued=True,id='qsms-016',edition='scatter-2026-01',title=source['title'],hoursProposed=8,hoursValidated=False,issuer='Rodrigo Santos Ferreira',signatory='Rodrigo Santos Ferreira',issuanceEnabled=False,syllabus=source['modules']),ensure_ascii=False,indent=2))
# Root preview and catalog use the same official title.
(O.parent/'index.html').write_text('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Diagrama de Dispersão</title><h1>Diagrama de Dispersão (Scatter Plot)</h1><p>Prévia de leitura. Matrícula, avaliações oficiais, cobrança e certificado indisponíveis.</p><a href="leitor/">Abrir leitor</a> | <a href="leitor/apostila.pdf">PDF</a> | <a href="leitor/pratica.html">Oficina</a></html>')
p=R/'public/academia/catalog-data.js';s=p.read_text().replace('"title": "Diagrama de Dispersão",','"title": "Diagrama de Dispersão (Scatter Plot)",');p.write_text(s)
