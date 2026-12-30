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
    def action(name):page.locator('[data-action="'+name+'"]').first.click()
    action('series-jump')
    assert page.locator('#series .cf-level').count()==162
    page.locator('#series summary').first.click()
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    page.locator('[data-action=series-open][data-id="pt01-1"]').click()
    action('series-start')
    page.wait_for_selector('#rev-guess')
    assert page.evaluate('S.session.qids.length===20')
    page.locator('[data-action=select-alt][data-label='+page.evaluate('activeQ().answer')+']').click()
    action('confirm-answer')
    page.locator('.feedback > details > summary').click()
    assert 'Gabarito' in page.inner_text('.cf-comments')
    action('finish')
    assert page.locator('.cf-shelf > details').count()==20
    page.evaluate("go('mastery')")
    assert page.evaluate("masteryMap().rows[0].safe===1")
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    action('measure-local')
    assert 'MB' in page.inner_text('#storage-info')
    page.locator('summary').filter(has_text='Supabase').click()
    page.fill('#usage-00','90')
    page.fill('#usage-01','100')
    action('usage-save')
    page.wait_for_function("learningPrefs().usage?.[0][0]===90")
    page.evaluate("go('laws')")
    for key in ['a','b']:
        page.route('**/api/legislacao*',lambda r:r.fulfill(json={'digest':key*64,'at':'2026-12-27T00:00:00Z'}))
        action('watch-law')
        page.wait_for_function("learningPrefs().watch?.cf.digest==='"+key*64+"'")
    assert page.evaluate("learningPrefs().watch.cf.changed")
    page.locator('summary').filter(has_text='Comparar texto').click()
    page.fill('#watch-text','Texto público de teste com conteúdo suficiente para comparação.')
    action('watch-text')
    page.wait_for_function("!!learningPrefs().watch?.['texto-cf']")
    page.locator('summary').filter(has_text='Comparar texto').click()
    page.fill('#watch-text','Texto público de teste com conteúdo suficiente para comparação e mais.')
    action('watch-text')
    page.wait_for_function("learningPrefs().watch?.['texto-cf']?.changed")
    page.evaluate("navigator.serviceWorker.ready")
    page.wait_for_function('navigator.serviceWorker.controller!==null')
    ctx.set_offline(True)
    page.reload(wait_until='domcontentloaded')
    page.wait_for_function('dbOK')
    page.set_viewport_size({'width':1366,'height':768})
    page.locator('[data-route=mastery]').first.click()
    action('adaptive')
    page.wait_for_selector('#rev-guess')
    assert page.evaluate("S.session.qids.length===10 && !S.session.qids.includes(S.attempts[0].qid)")
    page.locator('[data-action=select-alt]').first.click()
    action('confirm-answer')
    action('finish')
    action('adaptive')
    page.wait_for_selector('#rev-guess')
    assert not errs,errs
    b.close()
    print('PASS séries mobile, domínio, consumo, monitor simulado, treino offline, continuidade')
