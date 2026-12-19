from pathlib import Path
import json,threading,http.server,functools,shutil
from playwright.sync_api import sync_playwright
from pypdf import PdfReader
R=Path(__file__).resolve().parents[3];OUT=R/'qa-premium';OUT.mkdir(exist_ok=True);reg=json.loads((R/'public/academia/course-standards.json').read_text())['courses'];assert set(reg)=={'sgi-integrado',*(f'qsms-{n:03d}' for n in range(1,101))}
pdfs=list((R/'public/academia').rglob('*.pdf'))
for p in pdfs:
 d=PdfReader(p);assert len(d.pages)>0
class Handler(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def do_GET(self):
  if self.path.startswith('/api/'):
   self.send_response(404);self.send_header('Content-Type','application/json');self.end_headers();self.wfile.write(b'{"error":"Preview"}');return
  super().do_GET()
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(R/'public')));threading.Thread(target=s.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{s.server_port}'
paths=['/academia/cursos/qsms-001/','/academia/cursos/qsms-002/','/academia/cursos/qsms-003/previa/leitor/','/academia/cursos/qsms-004/previa/leitor/','/academia/cursos/qsms-005/previa/leitor/','/academia/cursos/qsms-006/previa/leitor/','/academia/cursos/qsms-007/previa/leitor/','/academia/cursos/qsms-043/previa/','/academia/sgi-2026/'];rows=[];failures=[]
try:
 with sync_playwright() as p:
  executable=shutil.which('google-chrome') or shutil.which('google-chrome-stable');browser=p.chromium.launch(headless=True,**({'executable_path':executable} if executable else {}))
  for path in paths:
   page=None
   try:
    print('Verificando',path,flush=True)
    page=browser.new_page(viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.goto(base+path);page.locator('.premium-course-standard strong').wait_for();title=page.locator('.premium-course-standard strong').inner_text();assert len(title)>5;assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),path;assert page.locator('a[href*="youtube.com/watch"]').count()>0,path;assert not errors,(path,errors);page.screenshot(path=str(OUT/(path.split('/')[3]+'-mobile.png')));page.set_viewport_size({'width':1440,'height':1000});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),path;rows.append({'path':path,'title':title,'mobile':True,'desktop':True,'youtubeLink':True});page.close()
   except Exception as error:
    failures.append({'path':path,'error':str(error)[:500]})
    if page:page.close()
  # New study editions are reading previews, not validated qualifications.
  # Verify each reader against the registry and count the actual rendered stages.
  page=browser.new_page(viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  for n in range(46,101):
   try:
    course_id=f'qsms-{n:03d}';path=f'/academia/cursos/{course_id}/previa/leitor/';errors.clear()
    page.set_viewport_size({'width':390,'height':844});page.goto(base+path)
    page.locator('#studies article').last.wait_for(state='attached')
    assert page.locator('#studies article').count()==150,path
    assert page.locator('#module-list li').count()==10,path
    assert page.locator('h1').inner_text()==reg[course_id]['title'],path
    assert reg[course_id]['hoursValidated'] is False,path
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),path
    page.set_viewport_size({'width':1440,'height':1000})
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),path
    assert not errors,(path,errors)
    rows.append({'path':path,'title':reg[course_id]['title'],'mobile':True,'desktop':True,'readingStages':150,'hoursValidated':False,'youtubeLink':page.locator('a[href*="youtube.com/watch"]').count()>0,'officialCertificationTested':False})
   except Exception as error:
    failures.append({'path':path,'error':str(error)[:500]})
  page.close()
  browser.close()
finally:s.shutdown()
report={'titles':len(reg),'pdfs':len(pdfs),'readers':rows,'failures':failures,'paymentsTested':False,'officialCertificationTested':False};(OUT/'report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(json.dumps(report,ensure_ascii=False));assert not failures,failures
