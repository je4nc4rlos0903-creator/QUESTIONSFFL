"""PDFs sintéticos e OCR local. Use SQ_STRESS=1 para 21 páginas."""
import os, tempfile
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
from reportlab.pdfgen.canvas import Canvas
from PIL import Image, ImageDraw, ImageFont
os.chdir(Path(__file__).resolve().parents[1])
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
Thread(target=server.serve_forever,daemon=True).start()
def question(n):
    return [f'QUESTÃO {n}', 'Qual valor é maior?', 'A) Dois', 'B) Dez', 'C) Três', 'D) Um', 'E) Cinco']
def make(path,kind,count):
    c=Canvas(str(path),pagesize=(600,800))
    for i in range(count):
        if kind in ('digital','colunas'):
            for n in range(1,5):
                col=kind=='colunas'
                for j,t in enumerate(question(n)):
                    c.setFont('Helvetica' if j else 'Helvetica-Bold',12)
                    c.drawString(40+310*((n-1)%2) if col else 40,760-((n-1)//2 if col else n-1)*185-j*18,t)
            if col:
                c.setFont('Helvetica-Bold',14)
                c.drawString(38,610,'Texto para as questões 3 a 4: considere a sequência de valores abaixo.')
            c.drawString(40,78,'GABARITO')
            c.drawString(40,55,'1-B 2-B 3-B 4-B')
        else:
            im=Image.new('RGB',(1200,1600),'white')
            d=ImageDraw.Draw(im)
            font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',40)
            for j,t in enumerate(question(i+1)):
                d.text((105,160+j*82),t,font=font,fill='black')
            c.drawInlineImage(im,0,0,600,800)
            if kind=='híbrido':
                c.drawString(25,780,'Prova objetiva de conhecimentos gerais para estudantes do ensino médio')
        c.showPage()
    c.save()
with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
    p=b.new_page()
    p.goto(f'http://127.0.0.1:{server.server_port}/')
    p.evaluate("document.body.insertAdjacentHTML('beforeend','<input id=bench type=file>')")
    # Verify the actual fallback pixels, even if Tesseract's first pass succeeds.
    probe=p.evaluate("""()=>{
      const canvas=document.createElement('canvas');canvas.width=800;canvas.height=600;
      const c=canvas.getContext('2d',{willReadFrequently:true});
      c.fillStyle='white';c.fillRect(0,0,800,600);c.fillStyle='black';c.fillRect(0,0,800,8);
      c.save();c.rotate(Math.PI/60);
      for(let y=50;y<540;y+=40)for(let x=80;x<720;x+=36)c.fillRect(x,y,25,6);
      c.restore();
      const slope=()=>ocrSlope(c.getImageData(0,0,800,600).data,800,600);
      const before=slope(),corrected=ocrPrepareRetry(canvas);
      return [before,corrected,slope(),c.getImageData(400,4,1,1).data[0],ocrPageScale({width:300,height:400})*72];
    }""")
    assert abs(probe[0]-3)<=.5 and probe[1:]==[True,0,255,300],probe
    for kind in ['digital','colunas','híbrido','scan']:
        count=21 if kind=='scan' and os.getenv('SQ_STRESS') else 1
        path=Path(tmp)/'prova.pdf'
        make(path,kind,count)
        p.locator('#bench').set_input_files(path)
        result=p.evaluate("""async()=> {
          const pdf=await loadPDF(document.querySelector('#bench').files[0]);
          const e=await extractPDF(pdf),qs=parseQuestions(e.lines).questions;
          await pdf.destroy();
          return {numbers:qs.map(q=>q.number),complete:qs.filter(q=>q.alternatives.filter(a=>a.content).length===5).length,
            gaps:qs.filter((q,i)=>i&&q.number>qs[i-1].number+1).length,wrong:qs.filter(q=>q.answer&&q.answer!=="B").length,
            keys:qs.filter(q=>q.answer==='B').length,context:qs.filter(q=>q.statement.includes('sequência')).map(q=>q.number),
            bad:e.pages.filter(l=>ocrTextProfile(l).bad>0).length,ocr:e.ocrPages.length};
        }""")
        print(kind,result,flush=True)
        if os.getenv('SQ_BASELINE'): continue
        expected=4 if kind in ('digital','colunas') else count
        assert not result['bad'] and not result['wrong'] and not result['gaps']
        assert result['numbers']==list(range(1,expected+1)) and result['complete']==expected
        assert result['keys']==(4 if kind in ('digital','colunas') else 0)
        if kind=='colunas': assert result['context']==[3,4]
    b.close()
server.shutdown()
