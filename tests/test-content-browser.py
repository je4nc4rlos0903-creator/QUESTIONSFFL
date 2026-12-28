"""Constitution series, private local session only."""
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
    page.set_default_timeout(5500)
    page.on('pageerror',lambda e:print('JS',e,flush=True))
    page.set_viewport_size({'width':390,'height':844})
    page.evaluate("go('reverse')")
    def action(name,ident=None):
        page.locator('[data-action="'+name+'"]'+('' if ident is None else '[data-id="'+ident+'"]')).first.click()
    page.evaluate("go('vertical')")
    page.wait_for_selector('#vertical-study')
    assert page.evaluate("CF_ARTS.size===283 && CONTENT_CARDS.length===3546")
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert 'Art. 5' in page.inner_text('#vertical-study')
    assert page.locator('select[name="vertical-title"] option').count()==5
    assert page.locator('select[name="vertical-scope"]').input_value()=='pmpe'
    page.locator('select[name="vertical-scope"]').select_option('all')
    assert page.locator('select[name="vertical-title"] option').count()==9
    page.locator('select[name="vertical-title"]').select_option(label=page.evaluate("CF_ARTS.get('145')[1]"))
    assert 'Consulta complementar' in page.inner_text('main')
    page.locator('select[name="vertical-scope"]').select_option('pmpe')
    assert page.evaluate("verticalView.article==='5'")
    assert page.locator('select[name="vertical-title"] option').count()==5
    page.screenshot(path='/tmp/sq14-mobile.png')
    action('vertical-read-block')
    page.wait_for_function("Object.keys(contentReads()).length===4")
    action('vertical-cards')
    page.wait_for_selector('#content-active')
    assert page.evaluate("contentView.article==='5' && contentView.queue.length===4 && contentView.scope==='pmpe'")
    assert not page.locator('.content-active .feedback').count()
    action('content-reveal')
    assert page.locator('.content-active .feedback').count()==1
    action('content-grade','good')
    page.wait_for_function("Object.keys(contentRecords()).length===1")
    assert page.evaluate('S.attempts.length===0 && S.questions.length===0')
    page.evaluate("go('guide')")
    assert '60 minutos' in page.inner_text('.page-head + .panel')
    page.set_viewport_size({'width':1366,'height':768})
    page.screenshot(path='/tmp/sq14-guide.png')
    page.set_viewport_size({'width':390,'height':844})
    assert 'Raciocínio Lógico' in page.locator('.method-table').first.inner_text()
    page.evaluate("go('mastery')")
    assert 'Retenção dos flashcards' in page.inner_text('main')
    page.evaluate("go('vertical')")
    action('vertical-article','144')
    assert page.evaluate("verticalView.article==='144'")
    assert 'alteração constitucional' in page.inner_text('main')
    action('vertical-questions','article')
    page.wait_for_selector('#rev-guess')
    assert page.evaluate("S.session.qids.length>0 && S.session.qids.every(k=>contentQuestionRefs(qBy(k)).includes('144'))")
    action('finish')
    page.evaluate("navigator.serviceWorker.ready")
    page.wait_for_function('navigator.serviceWorker.controller!==null')
    ctx.set_offline(True)
    page.reload(wait_until='domcontentloaded')
    page.wait_for_function('dbOK')
    page.set_viewport_size({'width':1366,'height':768})
    page.evaluate("go('vertical')")
    assert page.evaluate("Object.keys(contentReads()).length===4 && Object.keys(contentRecords()).length===1")
    page.evaluate("contentOpen('Informática','in04')")
    action('content-start','new')
    page.wait_for_selector('#content-active')
    assert page.evaluate("CONTENT_BY_ID.get(contentView.queue[0]).topicId==='in04'")
    action('content-reveal')
    action('content-grade','again')
    page.wait_for_function("Object.keys(contentRecords()).length===2")
    assert page.evaluate("S.attempts.length===0")
    # The complementary card remains accessible offline, but cannot enter the PMPE queue.
    page.evaluate("contentOpen('Direito Constitucional')")
    assert page.locator('select[name="content-topic"] option[value="cf-extra"]').count()==0
    page.locator('select[name="content-scope"]').select_option('all')
    page.locator('select[name="content-topic"]').select_option('cf-extra')
    page.locator('select[name="content-article"]').select_option('145')
    action('content-start','new')
    page.wait_for_selector('#content-active')
    assert page.evaluate("CONTENT_BY_ID.get(contentView.queue[0]).article==='145'")
    action('content-reveal')
    action('content-grade','again')
    page.wait_for_function("Object.keys(contentRecords()).length===3")
    page.locator('select[name="content-scope"]').select_option('pmpe')
    assert page.evaluate("contentFiltered().every(c=>!c.article||pmpeCfArticle(c.article))")
    assert page.locator('select[name="content-article"] option[value="145"]').count()==0
    assert page.evaluate("Object.keys(contentRecords()).length===3 && contentStatus(PMPE_CONTENT_CARDS).studied===2")
    assert not errs,errs
    b.close()
    print('PASS conteúdo, artigo, leitura, guia, revisão, questões por artigo, mobile e offline')
