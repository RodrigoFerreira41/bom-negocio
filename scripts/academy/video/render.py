#!/usr/bin/env python3
"""Render preliminary SGI lessons from existing audio at natural speed.
Usage: python render.py LESSON_ID MEDIA_ROOT REPOSITORY_ROOT
No generation, network access, paid service or duration retiming.
"""
import json,math,re,sys,subprocess,unicodedata
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont,ImageOps
W,H,FPS=1920,1080,24
NAVY='#092f39';INK='#123842';PAPER='#f7f5ef';GREEN='#17765f';GOLD='#dab55f';MUTED='#566b70'
FONT=Path('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf');BOLD=FONT.with_name('DejaVuSans-Bold.ttf')
fonts={n:ImageFont.truetype(str(BOLD if bold else FONT),n) for n,bold in [(42,False),(48,False),(52,False),(56,True),(64,True),(76,True)]}
def f(n):return fonts[n]
def norm(s):return re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower())
def wrap(text,font,max_width):
 lines=[];line=''
 for w in text.split():
  attempt=(line+' '+w).strip()
  if font.getlength(attempt)>max_width and line:lines.append(line);line=w
  else:line=attempt
 if line:lines.append(line)
 return lines

def text(d,xy,copy,size=56,color=INK,width=1600,center=False):
 x,y=xy;lines=wrap(copy,f(size),width)
 for l in lines:
  xx=x-f(size).getlength(l)/2 if center else x
  d.text((xx,y),l,font=f(size),fill=color);y+=size*1.3
 return y

def arrow(d,a,b,color=GREEN):
 d.line((a,b),fill=color,width=8);theta=math.atan2(b[1]-a[1],b[0]-a[0]);p1=(b[0]-26*math.cos(theta-.5),b[1]-26*math.sin(theta-.5));p2=(b[0]-26*math.cos(theta+.5),b[1]-26*math.sin(theta+.5));d.polygon([b,p1,p2],fill=color)

def anchor(words,phrase,start=0,occ=0):
 targets=[norm(w) for w in phrase.split()];tokens=[norm(w['text']) for w in words]
 for i in range(start,len(tokens)-len(targets)+1):
  if tokens[i:i+len(targets)]==targets:
   if occ==0:return words[i]['start_time']
   occ-=1
 raise ValueError('Missing spoken anchor: '+phrase)

def states(lesson,words,duration):
 if lesson=='m1-a01':
  beats=[(0,'photo','Quem autoriza a liberação?',[]),(anchor(words,'O objetivo desta aula'),'flow','Do pedido à entrega',['Pedido','Planejamento','Manutenção','Inspeção','Liberação']),
  (anchor(words,'Um sistema de gestão'),'triple','O sistema organiza o trabalho',['Responsabilidade','Decisão','Resultado']),
  (anchor(words,'Na nossa oficina'),'flow','Uma decisão sustentada em cada etapa',['Pedido','Planejamento','Manutenção','Inspeção','Liberação']),
  (anchor(words,'Agora vamos mudar'),'records','Duas ordens, uma lacuna a investigar',['Inspeção prevista','Autorização não identificada','Outro registro citado']),
  (anchor(words,'Organize o raciocínio'),'triple','O que sustenta a conclusão?',['Critério','Fatos verificáveis','Limite da amostra']),
  (anchor(words,'A integração amplia'),'triple','Mesmo processo, critérios próprios',['Qualidade','Meio ambiente','SST']),
  (anchor(words,'No mapa da oficina'),'flow','Relacione processo e evidência',['Pedido aceito','Execução registrada','Resultado do teste','Decisão autorizada']),
  (anchor(words,'Faça uma pausa'),'question','Quais duas evidências você pediria?',['O que cada fonte esclarece?']),
  (anchor(words,'Este exemplo é didático'),'limit','Exemplo fictício',['Consulta normativa e revisão técnica pendentes'])]
 elif lesson=='m1-a02':
  beats=[(0,'photo','Como avaliar o prazo da oficina?',[]),(anchor(words,'Escolha um processo'),'flow','Represente o processo',['Entrada','Atividade','Responsável','Saída']),
  (anchor(words,'No planejamento'),'cycle','PDCA na oficina',['Planejar','Executar','Verificar','Ajustar']),
  (anchor(words,'No planejamento',occ=1),'cycle','A comparação orienta o ajuste',['Resultado esperado','Controle aplicado','Resultado observado','Mudança avaliada']),
  (anchor(words,'Volte ao caso'),'triple','Acompanhe a mesma situação',['Atrasos observados','Abastecimento alterado','Prazos comparados']),
  (anchor(words,'Desenhe o fluxo'),'question','Desenhe uma ordem de manutenção',['Como você mediria o resultado?']),
  (anchor(words,'Este exemplo é didático'),'limit','Exemplo fictício',['Consulta normativa e revisão técnica pendentes'])]
 else:
  beats=[(0,'photo','Uma peça atrasou. O que muda?',[]),(anchor(words,'Analise condições'),'triple','Condições que afetam o resultado',['Logística','Disponibilidade de peças','Compromissos assumidos']),
  (anchor(words,'Identifique partes interessadas'),'triple','Verifique a aplicabilidade',['Parte interessada','Necessidade pertinente','Requisito aplicável']),
  (anchor(words,'Atraso de transporte'),'flow','Da condição à decisão',['Atraso logístico','Efeito na capacidade','Prazo a verificar','Decisão registrada']),
  (anchor(words,'Volte ao caso'),'triple','Não complete a lacuna com suposição',['Fato informado','Critério a confirmar','Limite da conclusão']),
  (anchor(words,'Quais informações'),'question','Risco logístico ou requisito contratual?',['Quais fontes permitem distinguir?']),
  (anchor(words,'Este exemplo é didático'),'limit','Exemplo fictício',['Consulta normativa e revisão técnica pendentes'])]
 for i,b in enumerate(beats):assert 0<=b[0]<duration and (i==0 or b[0]>beats[i-1][0]),(lesson,b)
 return beats

def make_base(kind,title,labels,photo,reveal=99):
 im=Image.new('RGB',(W,H),PAPER);d=ImageDraw.Draw(im)
 if kind=='photo':
  im=photo.copy();shade=Image.new('RGBA',(W,H),(4,30,38,110));im=Image.alpha_composite(im.convert('RGBA'),shade).convert('RGB');d=ImageDraw.Draw(im)
  text(d,(125,180),'Academia QSMS · Auditoria interna',42,'#ffffff',1500)
  text(d,(125,310),title,76,'#ffffff',1100)
  text(d,(125,650),'Cena offshore ilustrativa · Caso fictício',42,'#ffffff',1500)
  return im
 text(d,(105,90),title,64,INK,1700)
 if kind in ['flow','triple','records']:
  n=len(labels);gap=35;cw=(1700-gap*(n-1))/n;top=390
  if kind=='records':cw=510;gap=65
  for j,label in enumerate(labels[:reveal]):
   x=110+j*(cw+gap);d.line((x,top,x+cw,top),fill=GOLD if kind=='records' and j==1 else GREEN,width=9)
   text(d,(x,top+45),label,48,INK,cw-10)
   if kind=='flow' and j+1<min(n,reveal):arrow(d,(x+cw-5,top+230),(x+cw+gap-5,top+230))
  if kind=='records':text(d,(120,740),'A lacuna documental não prova ausência da execução.',42,MUTED,1660)
 elif kind=='cycle':
  coords=[(490,330),(1210,330),(1210,640),(490,640)]
  for j,label in enumerate(labels[:reveal]):
   x,y=coords[j];d.ellipse((x-30,y-25,x+480,y+125),outline=GREEN,width=6);text(d,(x+225,y+15),label,42,INK,440,True)
   if j>0:
    connections=[((1010,380),(1160,380)),((1430,500),(1430,590)),((1180,690),(1030,690))];a,b=connections[j-1];arrow(d,a,b)
  if reveal>=4:arrow(d,(715,600),(715,505));text(d,(720,820),'Comparar resultados e reavaliar a decisão',42,MUTED,1100)
 elif kind in ['question','limit']:
  text(d,(115,350),labels[0],56,INK,1600)
  if kind=='question':text(d,(115,590),'Pause o vídeo e registre sua resposta.',48,GREEN,1550)
  else:text(d,(115,590),'Material preliminar para revisão.',48,GREEN,1550)
 return im

def captions(words,script):
 # Preserve punctuation from the approved script where tokens match sequentially.
 original=script.split();cursor=0;fixed=[]
 for word in words:
  w=dict(word);target=norm(w['text']);match=next((i for i in range(cursor,min(cursor+4,len(original))) if norm(original[i])==target),None)
  if match is not None:w['text']=original[match];cursor=match+1
  fixed.append(w)
 out=[];group=[]
 for w in fixed:
  if group and (len(' '.join(x['text'] for x in group+[w]))>74 or w['end_time']-group[0]['start_time']>5):
   out.append(group);group=[]
  group.append(w)
  if re.search(r'[.!?]$',w['text']) and len(group)>=4:out.append(group);group=[]
 if group:out.append(group)
 return [{'start':g[0]['start_time'],'end':g[-1]['end_time'],'text':' '.join(x['text'] for x in g)} for g in out]

def stamp(t):
 ms=round(t*1000);h,ms=divmod(ms,3600000);m,ms=divmod(ms,60000);s,ms=divmod(ms,1000);return f'{h:02}:{m:02}:{s:02},{ms:03}'

def main():
 lesson=sys.argv[1];media=Path(sys.argv[2]).resolve()/lesson;repo=Path(sys.argv[3]).resolve();timing=json.loads((media/'timing.json').read_text());words=timing['words'];duration=timing['duration'];script=(repo/'docs/academy/videoaulas'/lesson/'locucao.txt').read_text()
 if not words:raise ValueError('Reliable word timing required')
 beats=states(lesson,words,duration);photo=ImageOps.fit(Image.open(repo/'public/academia/imagens/offshore-plataforma.webp').convert('RGB'),(W,H));cues=captions(words,script)
 (media/'legendas.srt').write_text('\n\n'.join(f"{i+1}\n{stamp(c['start'])} --> {stamp(c['end'])}\n{c['text']}" for i,c in enumerate(cues))+'\n')
 (media/'sequencia.json').write_text(json.dumps({'fps':FPS,'width':W,'height':H,'duration':duration,'speed':1,'style':'Swiss precision com petróleo, verde e ouro da Academia','beats':beats,'captions':cues,'listening_review':'not_performed','technical_review':'pending','audio_voice_id':'e808da2329754929803c8bd98dc36857'},ensure_ascii=False,indent=2)+'\n')
 cache={};ci=0;bi=0;output=media/f'{lesson}-video-preliminar.mp4'
 cmd=['ffmpeg','-hide_banner','-loglevel','error','-n','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',str(media/'narracao.wav'),'-map','0:v:0','-map','1:a:0','-c:v','libx264','-preset','veryfast','-crf','23','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-movflags','+faststart',str(output)]
 if output.exists():
  output=media/f'{lesson}-video-preliminar-v2.mp4';cmd[-1]=str(output)
 proc=subprocess.Popen(cmd,stdin=subprocess.PIPE)
 try:
  for frame in range(math.ceil(duration*FPS)):
   t=frame/FPS
   while bi+1<len(beats) and beats[bi+1][0]<=t:bi+=1
   start,kind,title,labels=beats[bi];end=beats[bi+1][0] if bi+1<len(beats) else duration
   # Reveal connected facts at their order of explanation, not at a decorative entrance.
   reveal=len(labels) if kind in ['question','limit','photo'] else min(len(labels),1+int((t-start)/max(1,(end-start)*.45/max(1,len(labels)))))
   key=(bi,reveal)
   if key not in cache:cache[key]=make_base(kind,title,labels,photo,reveal)
   im=cache[key].copy();d=ImageDraw.Draw(im)
   while ci+1<len(cues) and cues[ci]['end']<t:ci+=1
   cue=cues[ci]
   if cue['start']<=t<=cue['end']:
    lines=wrap(cue['text'],f(48),1660);height=len(lines)*65+25;y=H-55-height;d.rectangle((80,y-8,W-80,H-45),fill=NAVY)
    text(d,(W/2,y),cue['text'],48,'#ffffff',1660,True)
   if frame in [int(duration*FPS*.1),int(duration*FPS*.48),int(duration*FPS*.86)]:im.resize((960,540)).save(media/f'frame-{frame}.jpg',quality=85)
   proc.stdin.write(im.tobytes())
  proc.stdin.close();code=proc.wait()
  if code:raise RuntimeError('FFmpeg render failed')
 except BaseException:
  proc.kill();raise
 subprocess.run(['ffmpeg','-v','error','-i',str(output),'-f','null','-'],check=True)
 probe=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_format','-show_streams','-of','json',str(output)]))
 (media/'verificacao.json').write_text(json.dumps({'full_decode':'passed','duration':float(probe['format']['duration']),'expected_duration':duration,'dimensions':[W,H],'fps':FPS,'audio_review':'not_performed','technical_review':'pending','file':output.name,'bytes':output.stat().st_size},indent=2)+'\n')
 print(json.dumps({'file':str(output),'duration':probe['format']['duration'],'bytes':output.stat().st_size}))
if __name__=='__main__':main()
