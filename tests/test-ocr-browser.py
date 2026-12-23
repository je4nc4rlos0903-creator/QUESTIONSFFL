from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
from playwright.sync_api import sync_playwright
import time, os
from tempfile import TemporaryDirectory
work=TemporaryDirectory()
out=Path(work.name)
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',37)
bold=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',40)
im=Image.new('RGB',(1550,2000),'white')
d=ImageDraw.Draw(im)
d.text((100,80),'SIMULADO FICTÍCIO — INFORMÁTICA',font=bold,fill='black')
questions=[('Qual alternativa representa uma unidade de armazenamento?', ['Monitor','Teclado','SSD','Webcam','Mouse']),('Qual programa permite navegar em páginas da internet?', ['Navegador','Calculadora','Editor de áudio','Antivírus','Planilha']),('Qual é uma prática de segurança digital?', ['Publicar a senha','Ignorar avisos','Desativar atualizações','Usar autenticação em dois fatores','Compartilhar credenciais'])]
y=200
for i,(question,alts) in enumerate(questions,1):
 d.text((100,y),f'QUESTÃO {i}',font=bold,fill='black');y+=65
 d.text((100,y),question,font=font,fill='black');y+=65
 for label,alt in zip('ABCDE',alts):
  d.text((130,y),f'({label}) {alt}',font=font,fill='black');y+=51
 y+=65
im.save(out/'test-scan.png')
im.rotate(2,resample=Image.Resampling.BICUBIC,fillcolor='#eeeeee').save(out/'test-skew.png')
im.save(out/'test-scan.pdf',resolution=200)
key=Image.new('RGB',(1400,850),'white');dk=ImageDraw.Draw(key);dk.text((130,100),'GABARITO DEFINITIVO',font=bold,fill='black')
for i,(n,a) in enumerate(zip(['1','2','3'],['C','A','D'])):
 dk.text((160,230+i*100),f'Questão {int(n):02d}: alternativa {a}',font=bold,fill='black')
key.save(out/'test-key.png');key.save(out/'test-key.pdf',resolution=200)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--no-zygote'])
 context=b.new_context(viewport={'width':390,'height':844})
 page=context.new_page()
 page.on('pageerror',lambda e:print('PAGEERROR',e,flush=True))
 page.on('console',lambda m: print('CONSOLE',m.type,m.text[:250],flush=True) if m.type in ['error','warning'] else None)
 page.goto(os.environ.get('SQ_TEST_URL','http://127.0.0.1:8000/'))
 page.get_by_role('button',name='Importar questões',exact=True).last.click()
 page.locator('#pdf-file').set_input_files(str(out/'test-scan.pdf'))
 page.locator('#key-file').set_input_files(str(out/'test-key.pdf'))
 page.get_by_role('button',name='Extrair questões',exact=True).click()
 page.get_by_role('heading',name='Revisar importação').wait_for(timeout=180000)
 result=page.evaluate('''()=>({qs:draft.questions.map(q=>({n:q.number,s:q.statement,a:q.answer,alts:q.alternatives.map(a=>a.content),issue:q.keyIssue,ocr:q.ocrIssue})),warning:draft.warning})''')
 print('OCR RESULT',result,flush=True)
 assert len(result['qs'])==3 and all(q['a'] in (None, a) for q,a in zip(result['qs'],'CAD')),result
 assert sum(q['a'] is not None for q in result['qs'])>=2,result
 assert all(q['ocr'] for q in result['qs']),result
 assert all(len(q['alts'])==5 for q in result['qs'])
 assert 'OCR local' in result['warning']
 # drop temporary draft, verify cached runtime, offline recognition after reload
 page.on('dialog',lambda dialog:dialog.accept())
 page.get_by_role('button',name='Cancelar',exact=True).click()
 page.wait_for_function("navigator.serviceWorker.controller !== null",timeout=30000)
 cached=page.evaluate("async()=> (await Promise.all(OCR_ASSETS.map(n=>caches.match(ocrAsset(n))))).map(Boolean)")
 assert all(cached),cached
 print('OCR CACHE',cached,flush=True)
 context.set_offline(True)
 page.reload()
 page.get_by_role('button',name='Importar questões',exact=True).last.click()
 page.locator('#ocr-photo-file').set_input_files(str(out/'test-skew.png'))
 page.wait_for_function('selectedPdfFiles.length===1')
 page.locator('#ocr-key-photo').set_input_files(str(out/'test-key.png'))
 page.wait_for_function('selectedKeyFile!==null')
 page.get_by_role('button',name='Extrair questões',exact=True).click()
 page.get_by_role('heading',name='Revisar importação').wait_for(timeout=180000)
 result2=page.evaluate('''()=>({qs:draft.questions.map(q=>({n:q.number,a:q.answer,alts:q.alternatives.map(a=>a.content)})),warning:draft.warning})''')
 print('OCR OFFLINE PHOTO',result2,flush=True)
 assert len(result2['qs'])==3 and all(q['a'] in (None, a) for q,a in zip(result2['qs'],'CAD')),result2
 assert all(len(q['alts'])==5 for q in result2['qs']),result2
 # Real review: never manufacture an uncertain letter during recognition.
 for i,(q,a) in enumerate(zip(result2['qs'],'CAD')):
  if q['a'] is None:
   page.locator(f'[data-action="draft-jump"][data-index="{i}"]').click()
   page.locator('#draft-form [name=answer]').select_option(a)
 page.get_by_role('button',name='Publicar caderno',exact=True).click()
 page.wait_for_function('S.questions.length===3')
 assert page.evaluate('S.questions.map(q=>q.answer)')==['C','A','D']
 # start in study, confirm first answer then switch to card
 page.evaluate("startSession(S.questions.map(q=>q.id),'Teste do cartão','study',0)")
 page.get_by_role('button',name='Cartão-resposta',exact=True).wait_for()
 page.evaluate("selectAlt('C');confirmAnswer()")
 assert page.evaluate('S.attempts.length')==1
 page.get_by_role('button',name='Cartão-resposta',exact=True).click()
 page.get_by_role('heading',name='Cartão-resposta').wait_for()
 page.get_by_role('button',name='Questão 2, C',exact=True).click()
 page.get_by_role('button',name='Questão 3, D',exact=True).click()
 assert page.evaluate('S.attempts.length')==1
 assert page.get_by_text('Resposta incorreta',exact=True).count()==0
 page.get_by_role('button',name='Sair e salvar',exact=True).click()
 page.reload()
 page.get_by_role('button',name='Retomar sessão',exact=True).click()
 assert page.evaluate('S.session.entries[S.session.qids[1]].selected')=='C'
 page.get_by_role('button',name='Entregar cartão',exact=True).click()
 page.get_by_role('heading',name='Sessão concluída!').wait_for()
 assert page.evaluate('S.attempts.length')==3
 assert page.evaluate('S.results.at(-1).w')==1
 assert page.get_by_text('Questão 2',exact=True).count()==1
 print('PASS OCR browser: PDF scanned, separate key, skewed photo offline, cache, answer sheet recovery and results without duplicate attempt.',flush=True)
 b.close()
