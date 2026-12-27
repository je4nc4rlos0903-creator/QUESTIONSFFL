"""End-to-end PMPE generator, fixed PDF order, local card correction and offline export."""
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
    b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
    ctx=b.new_context(viewport={'width':1366,'height':768},accept_downloads=True)
    ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base) else r.abort())
    page=ctx.new_page();errs=[]
    page.on('pageerror',lambda e:errs.append(str(e)))
    page.goto(base);page.wait_for_function('dbOK')
    page.locator('[data-action=exam-open]').first.click()
    page.locator('select[name=difficulty]').select_option('Difícil')
    page.locator('select[name=profile]').select_option('historic')
    page.locator('#exam-form button[type=submit]').click()
    page.get_by_role('heading',name='Simulado pronto — 60 questões').wait_for()
    assert page.evaluate('examDraft.questions.length===60 && examDraft.questions.every(q=>q.difficulty==="Difícil") && S.questions.length===0')
    target=Path(tempfile.mkdtemp(prefix='sq-browser-exam-'))
    page.screenshot(path=str(target/'preview.png'))
    for kind in ['exam','sheet','key']:
        with page.expect_download(timeout=60000) as dl: page.locator(f'[data-action=exam-pdf][data-id={kind}]').click()
        file=target/f'{kind}.pdf';dl.value.save_as(str(file))
        assert file.stat().st_size>1000
        extracted=subprocess.check_output(['pdftotext','-layout',str(file),'-'],text=True)
        if kind=='exam':
            assert 'GABARITO COMENTADO' not in extracted and 'QUESTÃO 60' in extracted
        if kind=='key': assert 'GABARITO COMENTADO' in extracted and 'QUESTÃO 60' in extracted
    ids=page.evaluate('examDraft.questions.map(q=>q.id)')
    page.locator('[data-action=exam-sheet]').click()
    page.wait_for_function('S.session?.answerSheet===true && S.questions.length===60 && S.notebooks.length===1')
    assert page.evaluate('S.session.qids')==ids
    assert page.evaluate('S.notebooks[0].qids')==ids
    page.locator('[data-action=sheet-answer]').first.click()
    page.wait_for_function('Object.keys(S.session.entries).length>0')
    assert page.evaluate('S.attempts.length===0')
    # Reload preserves session and exam notebook.
    page.reload();page.wait_for_function('S.session?.qids.length===60 && dbOK')
    assert page.evaluate('S.session.qids')==ids
    page.evaluate('go("notebooks")')
    page.locator('[data-action=exam-nb-export]').first.click()
    # Offline cache includes pinned libraries and fonts after SW ready.
    page.evaluate('navigator.serviceWorker.ready');page.wait_for_function('!!navigator.serviceWorker.controller')
    ctx.set_offline(True)
    with page.expect_download(timeout=60000) as dl: page.locator('[data-action=exam-nb-pdf][data-kind=sheet]').click()
    dl.value.save_as(str(target/'offline.pdf'));assert (target/'offline.pdf').stat().st_size>1000
    ctx.set_offline(False)
    page.locator('[data-action=close-modal]').click()
    page.set_viewport_size({'width':390,'height':844})
    page.locator('[data-action=exam-open]').first.click()
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.screenshot(path=str(target/'mobile.png'))
    assert not errs,errs
    print('PASS navegador: níveis, 60 questões, três PDFs, ordem idêntica, cartão sem correção, persistência, exportação offline, mobile; arquivos temporários em',target)
    b.close()
server.shutdown()
