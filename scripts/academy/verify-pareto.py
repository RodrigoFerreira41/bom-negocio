"""QA de leitura Diagrama de Pareto. Não cria contas, notas, pagamentos ou certificados."""
from pathlib import Path
import json,hashlib,threading,http.server,functools,shutil,urllib.request,io,os
from playwright.sync_api import sync_playwright
from pypdf import PdfReader
R=Path(__file__).resolve().parents[2];O=R/'public/academia/cursos/qsms-014/previa/leitor';OUT=R/'qa-pareto';OUT.mkdir(exist_ok=True)
report={'edition':'pareto-2026-01','officialAcademicTest':False,'financialTest':False}
raw=(O/'apostila.pdf').read_bytes();reader=PdfReader(io.BytesIO(raw));assert len(reader.pages)==153
assert 'Encerramento rastreável' in reader.pages[151].extract_text();assert sum(bool(page.images) for page in reader.pages[2:152])==10;report['pdfStudiesWithOffshoreImages']=10;report['pdfPages']=153;report['pdfSHA256']=hashlib.sha256(raw).hexdigest()
class Handler(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def do_GET(self):
  if self.path.startswith('/api/'):
   self.send_response(404);self.send_header('Content-Type','application/json');self.end_headers();self.wfile.write(b'{"error":"Preview"}');return
  super().do_GET()
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(R/'public')));threading.Thread(target=server.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{server.server_port}/academia/cursos/qsms-014/previa/leitor/'
try:
 with sync_playwright() as p:
  executable=shutil.which('google-chrome') or shutil.which('google-chrome-stable')
  browser=p.chromium.launch(headless=True,**({'executable_path':executable} if executable else {}));page=browser.new_page(viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(base);assert page.locator('article[id^="a"]:not([hidden])').count()==1
  visuals=page.locator('article[id^="a"] img[src$=".svg"]').evaluate_all('(images)=>images.map(i=>i.getAttribute("src"))');assert len(visuals)==150 and len(set(visuals))==150
  assert page.locator('article[id^="a"] img[src$=".jpg"]').count()==10
  report['uniqueStudyVisuals']=150;report['studyPhotos']=10;report['studyDiagrams']=150
  page.locator('a[href="#a150"]').first.click();assert page.locator('article[id^="a"]:not([hidden])').get_attribute('id')=='a150';assert not page.locator('#next').is_enabled()
  page.locator('#previous').click();assert page.locator('article[id^="a"]:not([hidden])').get_attribute('id')=='a149'
  page.locator('#draft').fill('Rascunho fictício QA');page.locator('#save').click();page.reload();assert page.locator('#draft').input_value()=='Rascunho fictício QA';assert page.locator('#page-number').input_value()=='149'
  page.locator('#local-mark').click();assert '1/150' in page.locator('#local-status').inner_text()
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),'overflow mobile';page.screenshot(path=str(OUT/'mobile.png'),full_page=True)
  with page.expect_download() as result:page.get_by_role('link',name='Baixar apostila integral - 153 páginas').click()
  download=result.value;download.save_as(OUT/'download-integral.pdf');assert len(PdfReader(OUT/'download-integral.pdf').pages)==153
  page.locator('#finish').click();page.wait_for_function("document.getElementById('notice').textContent.includes('não há conclusão')")
  page.goto(base+'pratica.html');page.locator('#event').fill('Efeito fictício com oportunidade e comparação');page.locator('#save').click();page.reload();assert page.locator('#event').input_value()=='Efeito fictício com oportunidade e comparação'
  page.locator('#calculate-pareto').click();assert 'Total: 28' in page.locator('#pareto-status').inner_text();assert 'Primeiras 3' in page.locator('#pareto-status').inner_text();assert page.locator('#pareto-chart svg').count()==1
  page.locator('#pareto-input').fill('A;0\nB;0');page.locator('#calculate-pareto').click();assert 'Total zero' in page.locator('#pareto-status').inner_text();assert page.locator('#pareto-table table').count()==0
  page.locator('#pareto-input').fill('A;1\nB;-1');page.locator('#calculate-pareto').click();assert 'Formato:' in page.locator('#pareto-status').inner_text();report['calculatorFeedback']={'total28Threshold80Cut3':True,'zeroTotalBlocked':True,'negativeBlocked':True,'noOfficialGrade':True}
  page.goto(base);page.set_viewport_size({'width':1440,'height':1000});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');page.screenshot(path=str(OUT/'desktop.png'));assert not errors,errors
  browser.close();report['localUI']={'mobile':'390x844','desktop':'1440x1000','lastPage':150,'downloadPages':153,'draftResume':True,'practiceDraftResume':True,'officialConclusionBlocked':True,'pageErrors':[]}
finally:server.shutdown()
# Confirma o artefato público sem autenticação e sem contornar controles de acesso.
assets=[]
for name in ['index.html','leitor.js','apostila.pdf','edicao.json']:
 url='https://www.bomnegocioia.com.br/academia/cursos/qsms-014/previa/leitor/'+name
 try:
  with urllib.request.urlopen(url,timeout=30) as res:
   data=res.read();assert hashlib.sha256(data).digest()==hashlib.sha256((O/name).read_bytes()).digest(),'hash divergente';assets.append({'asset':name,'http':res.status,'matchesCommit':True})
 except Exception as e:assets.append({'asset':name,'error':str(e)})
report['publicAssets']=assets;(OUT/'report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(json.dumps(report,ensure_ascii=False,indent=2))
if os.getenv('GITHUB_STEP_SUMMARY'):
 with open(os.environ['GITHUB_STEP_SUMMARY'],'a') as f:f.write('## Diagrama de Pareto - verificação da edição\n```json\n'+json.dumps(report,ensure_ascii=False,indent=2)+'\n```\n')
assert all(a.get('matchesCommit') for a in assets),'Artefatos públicos não confirmados; detalhes no relatório.'
