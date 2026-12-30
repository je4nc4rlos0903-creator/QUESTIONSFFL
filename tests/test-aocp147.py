"""Local reverse study and spaced recall regression."""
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
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    assert '193 adaptações ativas de 9 provas' in page.locator('#aocp-bank').text_content()
    assert page.locator('#aocp-form [name=book] option[value=e8]').count()==1
    assert page.locator('#aocp-form [name=book] option[value=tr]').count()==0
    assert page.locator('#aocp-form [name=count] option[value="100"]').count()==1
    assert page.locator('#aocp-form [name=count] option[value="Todas"]').count()==1
    page.locator('#aocp-bank details').last.locator('summary').click()
    assert page.get_by_text('Gabarito preliminar no espelho').is_visible()
    page.locator('#aocp-bank details').last.locator('summary').click()
    page.select_option('#aocp-form [name=book]','pe')
    page.select_option('#aocp-form [name=topic]','dc04')
    page.click('#aocp-form button')
    page.wait_for_selector('#rev-guess')
    assert page.evaluate("S.session.qids.length===3 && S.session.qids.every(k=>/^sq-aocp147-pe(48|49|50)$/.test(k))")
    assert not page.locator('.feedback').count()
    key=page.evaluate("activeQ().answer")
    page.click('[data-action=select-alt][data-label='+key+']')
    page.click('[data-action=confirm-answer]')
    page.wait_for_selector('.feedback')
    assert 'PMPE' in page.locator('.feedback').text_content()
    assert page.locator('.feedback a[href*=arquivo_prova]').count()==1
    page.evaluate('navigator.serviceWorker.ready')
    page.wait_for_function('navigator.serviceWorker.controller!==null')
    page.evaluate('persist')
    ctx.set_offline(True)
    page.reload(wait_until='domcontentloaded')
    page.click('[data-action=resume]')
    page.wait_for_selector('.feedback')
    page.click('[data-action=finish]')
    page.evaluate("go('reverse')")
    page.click('[data-action=cf-open][data-id="3-1"]')
    page.click('[data-action=aocp-topic]')
    page.wait_for_selector('#rev-guess')
    assert page.evaluate("activeQ().topicId==='dc04' && S.attempts.length===1")
    page.click('[data-action=finish]')
    page.evaluate("go('reverse')")
    page.select_option('#aocp-form [name=book]','e8')
    page.select_option('#aocp-form [name=count]','Todas')
    page.click('#aocp-form button')
    page.wait_for_selector('#rev-guess')
    assert page.evaluate("S.session.qids.length===27 && S.session.qids.every(k=>k.startsWith('sq-aocp147-e8'))")
    key=page.evaluate("activeQ().answer")
    page.click('[data-action=select-alt][data-label='+key+']')
    page.click('[data-action=confirm-answer]')
    page.wait_for_selector('.feedback')
    assert 'Gabarito definitivo do tipo conferido' in page.locator('.feedback').text_content()
    assert not errs,errs
    b.close()
print('PASS adaptações, filtros, links, retomada offline e atalho constitucional.')
