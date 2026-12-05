"""Verifica o PDF entregue e seus vínculos. Não é homologação normativa."""
import hashlib, json, re
from pathlib import Path
import fitz
ROOT=Path(__file__).resolve().parents[3]
DEST=ROOT/'public/academia/sgi-2026'
data=json.loads((DEST/'course.json').read_text())
doc=fitz.open(DEST/'curso-completo-revisao.pdf')
assert len(doc)==len(data['pages'])==300
assert len(data['modules'])==len(doc.get_toc())==30
normalize=lambda s:re.sub(r'\s+',' ',s).strip()
original=[]
for page,source in zip(doc,data['pages']):
    text=normalize(page.get_text())
    assert len(text.split())>=80,(page.number+1,'página sem conteúdo suficiente')
    assert normalize(source['title']) in text,(page.number+1,'título ausente')
    if source.get('originLessonId'):
        assert normalize(source['body']) in text,(source['originLessonId'],'texto original truncado')
        original.append(source['originLessonId'])
    for block in page.get_text('blocks'):
        assert block[0]>=0 and block[1]>=0 and block[2]<=page.rect.width+1 and block[3]<=page.rect.height+1,(page.number+1,'texto fora da página',block[:4])
assert len(set(original))==42
assert len({hashlib.sha256((DEST/'assets'/p['image']).read_bytes()).hexdigest() for p in data['pages']})==300
assert not any(p.get('cover') for p in data['pages'])
for module in data['modules']:
    part=fitz.open(DEST/f'modulo{module["id"]}-revisao.pdf')
    assert len(part)==module['end']-module['start']+1
report={'pages':300,'modules':30,'preservedLessons':42,'distinctVisuals':300,'blankPages':0,'coversCounted':0,'minimumWordsPerPage':min(len(p.get_text().split()) for p in doc),'sha256':hashlib.sha256((DEST/'curso-completo-revisao.pdf').read_bytes()).hexdigest(),'normativeHomologation':False,'commercialRelease':False}
print(json.dumps(report,ensure_ascii=False))
(ROOT/'docs/academy/revisoes/auditor-300-validacao.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
