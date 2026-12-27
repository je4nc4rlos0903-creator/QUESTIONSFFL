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
    page.select_option('#rev-block [name=subject]','Direito Constitucional')
    assert page.locator('#rev-topics option[value="Art. 144"]').count()
    page.select_option('#rev-block [name=topic]','Art. 5')
    page.check('#rev-block [name=clock]')
    page.click('#rev-block button')
    page.wait_for_selector('#rev-guess')
    assert page.evaluate('S.session.qids.length===10 && !!document.querySelector("#timer")')
    assert not page.locator('.feedback').count()
    def action(a): page.locator('[data-action="'+a+'"]').first.click()
    def answer(guess=False,wrong=False):
        if guess: page.check('#rev-guess')
        k=page.evaluate('activeQ().alternatives.find(a=>a.label!==activeQ().answer).label' if wrong else 'activeQ().answer')
        page.click('[data-action=select-alt][data-label='+k+']')
        action('confirm-answer')
    answer(True)
    assert 'Acerto no Chute' in page.inner_text('.feedback')
    page.fill('#rev-note','Minha anotação <teste>')
    action('rev-save')
    assert page.evaluate("errorRows({reason:'guess',period:'today'}).length===1 && S.reviews[activeQ().id].days===1")
    page.evaluate('navigator.serviceWorker.ready')
    page.wait_for_function('navigator.serviceWorker.controller!==null')
    page.evaluate('persist')
    ctx.set_offline(True)
    page.reload(wait_until='domcontentloaded')
    action('resume')
    assert page.input_value('#rev-note')=='Minha anotação <teste>'
    action('q-next');answer()
    assert 'Acerto Seguro' in page.inner_text('.feedback') and not page.locator('#rev-note').count()
    action('finish')
    assert '50%' in page.inner_text('.page') and '15 minutos' not in page.inner_text('.page')
    action('rev-retry');page.wait_for_selector('#rev-guess')
    assert page.evaluate('S.session.qids.length===1')
    answer(wrong=True)
    assert 'Erro' in page.inner_text('.feedback')
    action('finish')
    assert '15 minutos' in page.inner_text('.page')
    assert page.evaluate('S.attempts.length===3')
    page.evaluate("""const r=S.attempts[1];r.at=learningDateAdd(day(),-31)+'T12:00:00';go('dashboard')""")
    action('nav-recall')
    page.select_option('[data-recall=age]','30')
    assert '31 dia' in page.inner_text('.page')
    action('rev-show');action('rev-remember')
    page.wait_for_function('S.reviews[S.attempts[1].qid]!==undefined')
    assert page.evaluate('S.attempts.length===3')
    page.evaluate("S.reviews[S.attempts[0].qid].due=day();go('reverse')")
    action('rev-due');page.wait_for_selector('#rev-guess')
    answer()
    assert page.evaluate('S.reviews[activeQ().id].days===7 && errorRows().length===0')
    action('finish')
    for route in ['reviews','reverse','flashcards','recall','errors']:
        page.evaluate(f"go('{route}')")
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),route
    assert page.evaluate('''[14,30,30].every(n=>reverseSchedule(S.attempts[0].qid).days===n)''')
    assert page.evaluate('''(()=>{const x=initState();for(const [i,difficulty] of ['Difícil','Média','Fácil'].entries()){
        const q={...S.questions[i],difficulty};x.questions.push(q);x.attempts.push({qid:q.id,at:'2026-12-21T12:00:00',correct:true})}
        return recallList(x,'2026-12-28').map(x=>x.late).join(',')==='4,0,-7'})()''')
    page.evaluate("go('recall')")
    page.select_option('[data-recall=age]','0')
    level=page.evaluate("S.questions[1].difficulty")
    page.select_option('[data-recall=level]',level)
    assert page.evaluate('recallView.ids.every(id=>qBy(id).difficulty===recallView.level)')
    page.evaluate("startSession(S.questions.slice(0,3).map(q=>q.id),'Teste','sim',0)")
    action('rev-check')
    assert 'Em branco (3)' in page.inner_text('#modal-root')
    page.locator('[data-action=rev-jump]').nth(1).click()
    assert page.evaluate('S.session.index===1 && S.attempts.length===4')
    assert not errs,errs
    b.close()
print('PASS reverse: topic, guess, note, offline, 50%, retry, time, schedule and phone.')
