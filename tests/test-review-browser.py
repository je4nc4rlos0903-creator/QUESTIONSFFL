"""Optional local-only browser check with seven authorized PDFs.
SQ_PRIVATE_LEGAL_DIR=/private/legislacao CHROMIUM_PATH=/path/chromium python tests/test-review-browser.py
Requires Playwright and Chromium; no actual documents or credentials committed.
"""
from pathlib import Path
from threading import Thread
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
import os

root = Path(__file__).resolve().parent.parent
files = sorted(Path(os.environ["SQ_PRIVATE_LEGAL_DIR"]).glob("*.pdf"))
assert len(files) == 7
class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args): pass
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=str(root)))
Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}/"
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"), args=["--no-sandbox", "--disable-dev-shm-usage"])
    ctx = browser.new_context(viewport={"width":390,"height":844})
    ctx.route("**/*", lambda r:r.continue_() if r.request.url.startswith(base) else r.abort())
    page=ctx.new_page()
    errors=[]
    page.on("pageerror", lambda e:errors.append(str(e)))
    page.on("dialog", lambda d:d.accept())
    page.goto(base)
    page.wait_for_function("navigator.serviceWorker.controller !== null",timeout=30000)
    ctx.set_offline(True)
    page.reload(wait_until="domcontentloaded")
    page.get_by_role("button",name="Importar questões",exact=True).last.click()
    page.locator("#pdf-file").set_input_files([str(f) for f in files])
    page.get_by_role("button",name="Extrair questões",exact=True).click()
    page.wait_for_function("batchImport && !batchImport.busy && batchImport.entries.every(e=>e.status==='ready')",timeout=120000)
    assert page.evaluate("batchImport.entries.every(e=>e.draft.questions.length===100 && e.draft.questions.every(q=>q.answer && q.explanation && q.subject==='Legislação Específica' && q.topic && q._keyPage>=37))")
    assert page.evaluate("batchImport.entries.every(e=>draftPendingIndices(e.draft).length===0)")
    assert page.locator(".batch-panel").get_by_text("700 com gabarito",exact=False).count()>0
    page.locator('[data-action="preview-key-page"]').click()
    assert page.evaluate("draft.originalPage===draft.questions[draft.idx]._keyPage")
    page.locator('[data-action="preview-question-page"]').click()
    assert page.evaluate("draft.originalPage===draft.questions[draft.idx].page")
    page.locator('[data-action="batch-select"][data-index="6"]').click()
    assert page.evaluate("draft.questions[0].topic")== "Abuso de autoridade"
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.locator('[data-action="batch-publish"]').click()
    page.wait_for_function("!draft && !batchImport && S.notebooks.length===7",timeout=120000)
    assert page.evaluate("S.questions.length===698 && S.questions.every(q=>q.answer && q.explanation && !('_keyPage' in q))")
    page.reload()
    page.wait_for_function("S.questions.length===698")
    assert page.evaluate("S.notebooks.length === 7 && S.notebooks.map(n=>n.qids.length).reduce((a,b)=>a+b,0)===698")
    assert not errors, errors
    print("PASS Chromium offline: 7 PDFs, 700 questões extraídas, 698 únicas salvas, atalho para página do gabarito, publicação local e recarga.")
    ctx.close();browser.close()
