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
    assert page.locator('.cf-shelf .cf-card').count()==12 and page.locator('.cf-shelf .cf-level').count()==36
    assert page.locator('.cf-shelf .cf-level:visible').count()==21
    page.locator('.cf-shelf summary').filter(has_text='Biblioteca complementar').click()
    assert page.locator('.cf-shelf .cf-level:visible').count()==33
    page.locator('.cf-shelf summary').filter(has_text='Biblioteca complementar').click()
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    page.locator('[data-action=cf-jump]').click()
    page.screenshot(path='/tmp/cf-mobile.png')
    def action(name):page.locator('[data-action="'+name+'"]').first.click()
    page.locator('[data-action=cf-open][data-id="4-2"]').click()
    page.locator('[data-action=cf-start][data-id="4-2-0"]').click()
    page.wait_for_selector('#rev-guess')
    assert page.evaluate("S.questions.length===20 && S.session.qids.length===20 && activeQ().cfTitle===5 && activeQ().difficulty==='Difícil'")
    assert not page.locator('.cf-comments').count()
    page.locator('[data-action=select-alt][data-label='+page.evaluate('activeQ().answer')+']').click()
    action('confirm-answer')
    page.locator('.feedback > details > summary').click()
    assert 'Gabarito' in page.inner_text('.cf-comments')
    action('q-next')
    page.locator('[data-action=select-alt][data-label='+page.evaluate("activeQ().alternatives.find(a=>a.label!==activeQ().answer).label")+']').click()
    action('confirm-answer')
    assert 'Art. 1' in page.inner_text('.feedback')
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    page.evaluate('persist');page.evaluate('navigator.serviceWorker.ready')
    page.wait_for_function('navigator.serviceWorker.controller!==null')
    ctx.set_offline(True)
    page.reload(wait_until='domcontentloaded');action('resume')
    page.wait_for_selector('#rev-note')
    action('finish')
    assert page.locator('.cf-shelf > details').count()==20
    page.set_viewport_size({'width':1366,'height':768})
    page.evaluate("go('reverse')")
    page.locator('.cf-shelf').scroll_into_view_if_needed()
    page.screenshot(path='/tmp/cf-desktop.png')
    assert '2/100' in page.inner_text('[data-action=cf-open][data-id="4-2"]')
    action('cf-last')
    assert page.locator('.cf-shelf > details').count()==20
    page.evaluate("go('reverse')")
    page.locator('[data-action=cf-open][data-id="4-2"]').click()
    page.locator('[data-action=cf-start][data-id="4-2-5"]').click()
    page.wait_for_selector('#rev-guess')
    assert page.evaluate('S.session.qids.length===100 && S.questions.length===100 && S.attempts.length===2')
    action('finish')
    page.set_viewport_size({'width':390,'height':844})
    for track in (9,10,11):
        page.evaluate("go('reverse')")
        page.locator(f'[data-action=cf-open][data-id="{track}-1"]').click()
        page.locator(f'[data-action=cf-start][data-id="{track}-1-0"]').click()
        page.wait_for_selector('#rev-guess')
        assert page.evaluate("S.session.qids.length===20 && S.session.qids.every(k=>cfReferenceArticles(S.questions.find(q=>q.id===k).sourceRef).every(a=>"+("a==='5'" if track==9 else "a>=6&&a<=16" if track==10 else "a>=44&&a<=135")+"))")
        page.locator('[data-action=select-alt][data-label='+page.evaluate('activeQ().answer')+']').click()
        action('confirm-answer')
        page.wait_for_selector('.feedback > details > summary')
        action('finish')
        page.evaluate("go('reverse')")
        assert '1/100' in page.inner_text(f'[data-action=cf-open][data-id="{track}-1"]')
    # Reopen an old block with one unedited exercise and one user edit.
    page.evaluate("""() => {
      const legacy=cfTrack(4,2);
      Object.assign(qBy(legacy[0].id),legacy[0]);
      Object.assign(qBy(legacy[1].id),legacy[1],{statement:'Minha correção pessoal'});
      window.snapshot146=()=>JSON.stringify([S.attempts,S.reviews,S.flags,S.results,S.notebooks,S.notes,S.questions.map(q=>q.id)]);
      window.before146=snapshot146();
      go('reverse');
    }""")
    page.locator('[data-action=cf-open][data-id="4-2"]').click()
    page.locator('[data-action=cf-start][data-id="4-2-0"]').click()
    page.wait_for_selector('#rev-guess')
    assert page.evaluate("snapshot146()===before146 && activeQ().statement===variedCfTrack(4,2)[0].statement && qBy(S.session.qids[1]).statement==='Minha correção pessoal'")
    assert not errs,errs
    b.close()
print('PASS 36 séries, 20/100, feedback detalhado, revisão offline, progresso, celular e desktop.')
