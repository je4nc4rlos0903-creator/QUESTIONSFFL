"""Regressão do exemplo enviado, em perfil local descartável."""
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
    page.evaluate("""async () => {
      const old=priorSeries('pt10',1).slice(0,20);
      S.questions=old.map(q=>qBase({...q,sourceKind:'catalog'}));
      S.notes[old[8].id]='Nota que precisa permanecer';
      S.attempts.push({qid:old[8].id,correct:false});
      const oldId=old[8].id;
      await seriesStart('pt10-1-0');
      if(S.session.qids[8]!==oldId || activeQ().statement===old[0].statement)throw Error('Revisão não aplicada');
      S.session.index=8;
      await save();
      render();
    }""")
    page.wait_for_selector('#rev-guess')
    assert page.evaluate("activeQ().statement===variedSeries('pt10',1)[8].statement")
    assert page.evaluate("S.notes[activeQ().id]==='Nota que precisa permanecer' && S.attempts.length===1")
    assert 'Precisa-se de atendentes' not in page.inner_text('body')
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    assert not page.locator('.cf-comments').count()
    page.locator('[data-action=select-alt][data-label='+page.evaluate('activeQ().answer')+']').click()
    page.locator('[data-action=confirm-answer]').first.click()
    page.wait_for_selector('.feedback > details > summary')
    page.locator('.feedback > details > summary').click()
    assert 'Gabarito' in page.inner_text('.cf-comments')
    assert 'Item 1' in page.inner_text('.reverse-guide') and 'Item 2' in page.inner_text('.reverse-guide')
    page.evaluate("navigator.serviceWorker.ready")
    ctx.set_offline(True)
    page.reload()
    page.wait_for_function('dbOK')
    assert page.evaluate("activeQ().statement===variedSeries('pt10',1)[8].statement")
    assert not errs,errs
    # Screenshot regression. A saved authorial exercise still has its old text.
    second=b.new_page(viewport={'width':1366,'height':768})
    second.goto(base)
    second.wait_for_function('dbOK')
    second.evaluate("""async()=>{
      const items=variedSeries('dh01',0).slice(0,20);
      const prior=items.map(q=>oldWordings.get(q));
      if(!prior[1].statement.includes('correspondências'))throw Error(prior[1].statement);
      S.questions=prior.map(q=>qBase({...q,sourceKind:'catalog'}));
      S.notes[prior[1].id]='Nota anterior';
      S.attempts.push({qid:prior[1].id,correct:false});
      await seriesStart('dh01-0-0');
      S.session.index=1;
      await save();render();
    }""")
    second.wait_for_selector('#rev-guess')
    assert second.evaluate("S.session.qids.length===20 && S.notes[activeQ().id]==='Nota anterior' && S.attempts.length===1")
    assert 'transferência definitiva' in second.inner_text('.question-statement')
    assert second.locator('.option-main').count()==5
    assert 'Gabarito' not in second.inner_text('.question-card')
    second.set_viewport_size({'width':390,'height':844})
    assert second.evaluate('document.documentElement.scrollWidth<=innerWidth')
    second.locator('[data-action=select-alt]').filter(has_text='indivisibilidade.').first.click()
    second.locator('[data-action=confirm-answer]').first.click()
    second.wait_for_selector('.cf-comments')
    assert 'inalienabilidade' in second.inner_text('.cf-comments').lower()
    assert 'irrenunciabilidade' in second.inner_text('.cf-comments').lower()
    second.evaluate("navigator.serviceWorker.ready")
    second.context.set_offline(True)
    second.reload()
    second.wait_for_function("dbOK")
    if second.locator('[data-action=resume]').count():
        second.locator('[data-action=resume]').first.click()
    second.wait_for_selector('.cf-comments')
    assert second.evaluate("activeQ().statement.includes('transferência definitiva') && S.attempts.length===2")
    third=b.new_page(viewport={'width':390,'height':844})
    third.goto(base)
    third.wait_for_function('dbOK')
    third.evaluate("""async()=>{
      const item=variedSeries('in04',0)[0],prior=oldWordings.get(item);
      S.questions=[qBase({...prior,sourceKind:'catalog'})];
      S.notes[item.id]='Nota de informática';
      await seriesStart('in04-0-0');
      if(activeQ().answer!==prior.answer||activeQ().id!==prior.id)throw Error(item.id);
    }""")
    assert 'backup completo' in third.inner_text('.question-statement')
    assert third.evaluate('document.documentElement.scrollWidth<=innerWidth')
    third.locator('[data-action=select-alt]').filter(has_text='Domingo e quarta.').first.click()
    third.locator('[data-action=confirm-answer]').first.click()
    third.wait_for_selector('.cf-comments',timeout=5000)
    assert 'diferencial' in third.inner_text('.cf-comments')
    assert third.evaluate("S.notes[activeQ().id]==='Nota de informática'")
    b.close()
server.shutdown()
print('PASS pt10, bloco antigo, questão 9, histórico, nota pessoal, correção, celular e offline')
