"""Optional Chromium end-to-end smoke test; only fictitious records and localhost.
Run: python -m pip install playwright (if absent); install Chromium or Playwright browser.
      python tests/test-browser.py
"""
from pathlib import Path
from threading import Thread
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
import os

root = Path(__file__).resolve().parent.parent
class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args): pass
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=str(root)))
Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}/"
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH") or None, args=["--no-sandbox"])
    ctx = browser.new_context(viewport={"width": 1366, "height": 768})
    # This is a local test; do not call production Supabase or any external site.
    ctx.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base) else route.abort())
    page = ctx.new_page()
    errors=[]
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.on("dialog", lambda dialog: dialog.accept())
    page.goto(base)
    page.locator('[data-action="demo"]').first.wait_for()
    page.locator('[data-action="demo"]').first.click()
    page.wait_for_function("S.questions.length > 0")
    page.evaluate("navigator.serviceWorker.ready")
    page.wait_for_function("navigator.serviceWorker.controller !== null")
    page.evaluate("go('bank')")
    page.locator('[data-action="start-mixed"]').click()
    assert page.locator('select[name="mode"]').input_value()=="sim"
    assert page.locator('select[name="distribution"]').input_value()=="balanced"
    page.locator('input[name="count"]').fill("4")
    page.locator('#start-form button[type="submit"]').click()
    page.wait_for_function("S.session?.qids.length === 4")
    subjects=page.evaluate("S.session.qids.map(qid=>qBy(qid).subject)")
    assert len(set(subjects))>=3, subjects
    # Choose an intentionally wrong answer to the first question.
    wrong=page.evaluate("activeQ().alternatives.find(a=>a.label!==activeQ().answer).label")
    page.locator('[data-action="select-alt"][data-label="'+wrong+'"]').click()
    page.locator('[data-action="confirm-answer"]').click()
    assert page.locator(".feedback").count()==0
    page.locator('[data-action="q-next"]').click()
    correct=page.evaluate("activeQ().answer")
    page.locator('[data-action="select-alt"][data-label="'+correct+'"]').click()
    # Test offline persistence: leave the active test, turn off networking and reload.
    page.locator('[data-action="leave-session"]').click()
    page.wait_for_function("route === 'dashboard'")
    page.evaluate("persist")
    ctx.set_offline(True)
    page.reload(wait_until="domcontentloaded")
    page.locator('[data-action="resume"]').wait_for()
    page.locator('[data-action="resume"]').click()
    page.wait_for_function("route === 'study'")
    assert page.evaluate("S.session.qids.length")==4
    assert page.evaluate("S.session.entries[S.session.qids[0]].selected")==wrong
    page.locator('[data-action="finish"]').first.click()
    page.get_by_text("Resultado por disciplina",exact=True).wait_for()
    assert page.evaluate("S.results.at(-1).w")==1
    assert page.evaluate("S.results.at(-1).c")==1
    assert page.evaluate("S.results.at(-1).answers.filter(a=>!a.selected).length")==2
    assert page.evaluate("S.results.at(-1).answers.every(a=>typeof a.subject==='string')")
    page.locator('[data-action="retry-session-errors"]').click()
    assert page.locator('input[name="count"]').input_value()=="1"
    page.locator('#start-form button[type="submit"]').click()
    assert page.evaluate("S.session.qids.length")==1
    assert page.evaluate("S.session.mode")=="study"
    page.locator('[data-action="select-alt"][data-label="'+wrong+'"]').click()
    page.locator('[data-action="confirm-answer"]').click()
    page.locator(".feedback").wait_for()
    assert page.evaluate("S.attempts.length")==3
    # Existing theme and phone-size layout remain usable.
    page.set_viewport_size({"width":390,"height":844})
    page.locator('[data-action="theme"]').click()
    assert page.evaluate("document.documentElement.dataset.theme")=="light"
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    assert not errors, errors
    ctx.close()
    # Catalog and reanalysis in an isolated local account (no production data).
    ctx=browser.new_context(viewport={"width":390,"height":844})
    ctx.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base) else route.abort())
    page=ctx.new_page()
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.goto(base)
    page.locator('[data-action="demo"]').first.wait_for()
    page.evaluate("go('bank')")
    page.locator('[data-action="catalog"]').click()
    page.locator('[data-action="catalog-add"][data-id="legal:eca:2"]').click()
    page.wait_for_function("S.questions.length === 100 && S.notebooks.length === 1")
    page.wait_for_function("route === 'notebooks' && !catalogBusy")
    assert page.evaluate("S.questions.every(q=>q.legalPack==='eca' && q.difficulty==='Difícil')")
    page.evaluate("go('bank')")
    page.locator('[data-action="catalog"]').click()
    page.locator('[data-action="catalog-add"][data-id="legal:eca:2"]').click()
    page.wait_for_function("route === 'notebooks'")
    assert page.evaluate("S.questions.length === 100 && S.notebooks.length === 1")
    page.evaluate("go('bank')")
    page.locator('[data-action="catalog"]').click()
    page.locator('[data-action="catalog-add"][data-id="all"]').click()
    page.wait_for_function("S.questions.length === PMPE_CATALOG.length && S.notebooks.length === 2")
    page.wait_for_function("route === 'notebooks' && !catalogBusy")
    page.evaluate("go('bank')")
    page.locator('[data-action="catalog"]').click()
    page.locator('[data-action="catalog-add"][data-id="all"]').click()
    page.wait_for_function("route === 'notebooks'")
    assert page.evaluate("S.questions.length === PMPE_CATALOG.length && S.notebooks.length === 2")
    page.evaluate("S.questions.push(qBase({statement:'Conforme a Lei Maria da Penha, assinale a alternativa correta.',alternatives:[{label:'A',content:'Medida protetiva'},{label:'B',content:'Planilha Excel'}],answer:'A'})); save(); go('bank')")
    page.locator('[data-action="review-classification"]').click()
    page.locator('[data-action="review-apply"]').click()
    page.wait_for_function("S.questions.at(-1).subject === 'Legislação Específica'")
    page.wait_for_function("!reviewRunning")
    page.locator('[data-action="close-modal"]').click()
    page.evaluate("go('settings')")
    page.locator('#classification-prefs input[name="autoApply"]').check()
    page.locator('#classification-prefs button[type="submit"]').click()
    page.wait_for_function("S.profile.classificationReview.autoApply === true")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    assert not errors, errors
    ctx.close()
    # Separate browser context: PDF import through embedded browser PDF.js and review UI.
    ctx=browser.new_context(viewport={"width":1366,"height":768})
    ctx.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base) else route.abort())
    page=ctx.new_page()
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.on("dialog", lambda dialog: dialog.accept())
    page.goto(base)
    page.locator('[data-action="nav-import"]').last.click()
    page.locator('#pdf-file').set_input_files(str(root/'test-sample.pdf'))
    page.locator('#import-form button[type="submit"]').click()
    page.wait_for_function("draft && !draft.busy && draft.questions.length===2", timeout=30000)
    assert page.evaluate("draft.questions.every(q=>q.answer==='C')")
    page.locator('[data-action="publish"]').click()
    page.wait_for_function("S.questions.length===2 && S.notebooks.length===1", timeout=30000)
    assert not errors, errors
    # Optional: private user-supplied PDFs stay on the local test machine.
    # We check the actual embedded PDF.js and import form, then publish in a
    # fresh offline local profile (never the user's production account).
    private_dir=os.environ.get("SQ_PRIVATE_PDF_DIR")
    if private_dir:
        ctx=browser.new_context(viewport={"width":1366,"height":768})
        ctx.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base) else route.abort())
        page=ctx.new_page()
        page.on("pageerror", lambda err: errors.append(str(err)))
        page.on("dialog", lambda dialog: dialog.accept())
        page.goto(base)
        page.locator('[data-action="demo"]').first.wait_for()
        page.evaluate("navigator.serviceWorker.ready")
        page.wait_for_function("navigator.serviceWorker.controller !== null")
        ctx.set_offline(True)
        files=sorted(Path(private_dir).glob("*.pdf"))
        assert len(files)==8
        page.locator('[data-action="nav-import"]').last.click()
        page.locator('#pdf-file').set_input_files([str(f) for f in files])
        assert page.locator('#pdf-selection').locator('[data-action="pdf-selection-remove"]').count()==8
        page.locator('#import-form button[type="submit"]').click()
        page.wait_for_function("batchImport && !batchImport.busy && batchImport.entries.every(e=>e.status==='ready')",timeout=120000)
        assert page.evaluate("batchImport.entries.every(e=>e.draft.questions.length===100 && e.draft.questions.every(q=>q.answer && q.explanation && q.subject==='Informática' && q.topic && q.alternatives.filter(a=>a.content).length===5))")
        page.locator('[data-action="draft-filter-pending"]').click()
        assert page.get_by_text('Tudo em dia',exact=True).is_visible()
        page.locator('[data-action="draft-filter-all"]').click()
        # Create a genuine pending issue through the form, then fix it.
        answer=page.locator('#draft-form select[name="answer"]').input_value()
        page.locator('#draft-form select[name="answer"]').select_option("")
        page.locator('[data-action="draft-filter-pending"]').click()
        assert page.get_by_text('Sem gabarito',exact=False).count()>0
        page.locator('#draft-form select[name="answer"]').select_option(answer)
        page.locator('[data-action="draft-next"]').click()
        assert page.get_by_text('Tudo em dia',exact=True).is_visible()
        page.locator('[data-action="batch-select"][data-index="7"]').click()
        assert page.evaluate("draft.questions.every(q=>q.topic==='RAID')")
        page.locator('[data-action="batch-publish"]').click()
        page.wait_for_function("!draft && !batchImport && S.notebooks.length===8",timeout=120000)
        # Some questions may legitimately reuse identical records. Check the
        # individual cadernos rather than force duplicates into the bank.
        topics=page.evaluate("Array.from(new Set(S.questions.map(q=>q.topic)))")
        assert len(topics)==8,topics
        page.reload(wait_until="domcontentloaded")
        page.wait_for_function("S.notebooks.length===8")
        assert page.evaluate("S.notebooks.every(n=>n.qids.length===100)")
        print("PASS: 8 PDFs privados, 800 posições de caderno, 8 assuntos, revisão e publicação locais offline; persistência após reload.")
        assert not errors, errors
        ctx.close()
    browser.close()
server.shutdown()
print("PASS: navegador desktop/mobile, simulado equilibrado, gabarito oculto, offline após reload, respostas persistidas, boletim, refazer erros, tema e importação de PDF real.")
