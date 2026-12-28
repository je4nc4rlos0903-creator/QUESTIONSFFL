"""StudyQuest 1.0 flows on fictitious local data, with no external requests."""
from pathlib import Path
from threading import Thread
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
import tempfile, os, subprocess
root=Path(__file__).resolve().parent.parent
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
    ctx=b.new_context(viewport={'width':1366,'height':768},accept_downloads=True)
    ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base) else r.abort())
    page=ctx.new_page();errs=[]
    page.on('pageerror',lambda e:errs.append(str(e)))
    page.on('dialog',lambda d:d.accept())
    page.goto(base);page.wait_for_function('dbOK')
    page.evaluate("go('syllabus')")
    page.get_by_role('heading',name='Edital verticalizado — PMPE').wait_for()
    page.locator('[data-action=learn-studied]').first.click()
    page.wait_for_function('Object.keys(learningPrefs().studied).length===1')
    page.evaluate("go('plan')")
    page.get_by_role('heading',name='Plano de estudo').wait_for()
    page.locator('[data-action=learn-week]').click()
    page.wait_for_function("S.notebooks.length===1 && S.questions.length===60 && route==='notebooks'")
    assert page.evaluate("new Set(S.questions.map(q=>q.id)).size===60")
    page.evaluate("go('plan')")
    page.locator('#learning-prefs select[name=scope]').select_option('personal')
    page.locator('#learning-prefs input[name=minutes]').fill('30')
    for d in range(7): page.locator(f'#learning-prefs input[name=d{d}]').check()
    page.locator('#learning-prefs button[type=submit]').click()
    page.wait_for_function("learningPrefs().scope==='personal' && learningPrefs().minutes===30")
    page.evaluate("""const q=S.questions[0];S.attempts.push({id:id(),qid:q.id,selected:q.alternatives.find(a=>a.label!==q.answer).label,correct:false,at:now(),time:60});schedule(q.id,true);save();go('flashcards')""")
    page.locator('[data-action=learn-flash-reveal]').click()
    page.locator('[data-action=learn-error-reason]').click()
    page.locator('#learning-reason select[name=reason]').select_option('attention')
    page.locator('#learning-reason textarea[name=note]').fill('Ler com calma')
    page.locator('#learning-reason button[type=submit]').click()
    page.wait_for_function("S.flags[S.questions[0].id]?.errorReason?.type==='attention'")
    page.locator('[data-action=learn-flash-grade][data-id=good]').click()
    page.wait_for_function("S.reviews[S.questions[0].id].index===1")
    assert page.evaluate('S.attempts.length')==1
    page.evaluate("go('bank');learningReportModal(S.questions[0].id)")
    page.locator('#learning-report textarea[name=reason]').fill('Verificar fonte')
    page.locator('#learning-report button[type=submit]').click()
    page.wait_for_function("S.flags[S.questions[0].id]?.qualityReport?.open")
    page.evaluate("go('quality')")
    page.get_by_text('Verificar fonte',exact=True).first.wait_for()
    page.locator('[data-action=learn-report-close]').first.click()
    page.wait_for_function("!S.flags[S.questions[0].id].qualityReport.open")
    page.evaluate("go('laws')")
    page.get_by_role('heading',name='Biblioteca de legislação').wait_for()
    page.locator('[data-action=learn-law-mark]').first.click()
    page.wait_for_function("learningPrefs().laws.cf?.marks?.length===1")
    # State updates optimistically; wait until the mark is saved and the form is rendered again.
    page.locator(".law-marked").first.wait_for()
    page.locator('#learning-law-text textarea[name=text]').fill('Teste privado de texto offline.')
    page.locator('#learning-law-text button[type=submit]').click()
    page.wait_for_function("learningPrefs().laws.cf.text==='Teste privado de texto offline.'")
    page.locator('[data-action=learn-law-note]').first.click()
    page.locator('#learning-law-note textarea[name=note]').fill('Nota de teste')
    page.locator('#learning-law-note button[type=submit]').click()
    page.wait_for_function("learningPrefs().laws.cf.notes['0']==='Nota de teste'")
    page.locator("#learning-law-note").wait_for(state="detached")
    # Generic PDF, not just the original AOCP generator.
    page.evaluate("go('notebooks');learningPdfModal(S.notebooks[0].id)")
    page.locator('#learning-pdf input[name=count]').fill('8')
    with page.expect_download(timeout=60000) as dl: page.locator('#learning-pdf button[type=submit]').click()
    f=Path(tempfile.mkdtemp())/'caderno.pdf';dl.value.save_as(str(f))
    txt=subprocess.check_output(['pdftotext','-layout',str(f),'-'],text=True)
    assert 'QUESTÃO 08' in txt and 'GABARITO COMENTADO' not in txt,txt[:300]
    page.evaluate('navigator.serviceWorker.ready')
    page.wait_for_function('navigator.serviceWorker.controller!==null')
    page.wait_for_function("Object.keys(learningPrefs().laws.cf.notes).length===1")
    page.evaluate("persist")
    ctx.set_offline(True)
    page.reload(wait_until='domcontentloaded');page.wait_for_function('dbOK')
    page.evaluate("go('laws')")
    assert page.locator('#learning-law-text textarea').input_value()=='Teste privado de texto offline.'
    page.set_viewport_size({'width':390,'height':844})
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    for route in ['plan','syllabus','quality','flashcards','stats','settings']:
        page.evaluate(f"go('{route}')")
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),route
    assert not errs,errs
    b.close()
print('PASS navegador 1.0: plano e edital, semanal, flashcards sem alterar acertos, motivos, sinalização, anotações privadas, PDF genérico, persistência offline e mobile.')
