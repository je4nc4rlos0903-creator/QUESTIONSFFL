"""Convert an official Câmara consolidated HTML export into a static study asset.
Usage: python scripts/prepare_cf_text.py INPUT_HTML OUTPUT_JS YYYY-MM-DD
Review the snapshot and device identifiers before publishing any replacement."""
import re, sys, json, hashlib
from html import unescape
from pathlib import Path
source='https://www2.camara.leg.br/legin/fed/consti/1988/constituicao-1988-5-outubro-1988-322142-normaatualizada-pl.html'
raw=Path(sys.argv[1]).read_bytes()
html=raw.decode('utf-8')
paragraphs=[' '.join(unescape(re.sub('<[^>]+>','',x)).split()) for x in re.findall(r'<(?:p|h[1-6])\b[^>]*>(.*?)</(?:p|h[1-6])>',html,re.S|re.I)]
rows=[]; title=chapter=section=subsection=''; article=None; par=inc=letter=''; pending=None; extra=[]
for txt in paragraphs:
    if not txt: continue
    if txt.startswith('Brasília, 5 de outubro de 1988'):break
    if re.fullmatch(r'TÍTULO [IVXLCDM]+',txt):
        title=txt;chapter=section=subsection='';article=None;pending='title';continue
    if not title:continue
    if re.match(r'^CAPÍTULO [IVXLCDM]+(?:-[A-Z])?$',txt):
        chapter=txt;section=subsection='';article=None;pending='chapter';continue
    if re.match(r'^Seção [IVXLCDM]+(?:-[A-Z])?$',txt,re.I):
        section=txt;subsection='';article=None;pending='section';continue
    if re.match(r'^Subseção [IVXLCDM]+(?:-[A-Z])?$',txt,re.I):
        subsection=txt;article=None;pending='subsection';continue
    m=re.match(r'^Art\.\s*(\d+)[º°]?(?:\s?[-–]\s?([A-Z]+))?\s*\.?\s+(.+)',txt)
    if m:
        a=m[1]+('-'+m[2] if m[2] else '')
        article=[a,title,chapter,section,subsection,[]]
        rows.append(article); par=inc=letter=''; pending=None
        article[-1].append(['caput',m[3]]);continue
    if pending:
        if pending=='title':title+=' — '+txt
        elif pending=='chapter':chapter+=' — '+txt
        elif pending=='section':section+=' — '+txt
        else:subsection+=' — '+txt
        pending=None;continue
    if not article:
        if txt=='Distrito Federal e Municípios': section+=' '+txt
        else: extra.append(txt)
        continue
    m=re.match(r'^(§\s*\d+[º°]?(?:\s?[-–]\s?[A-Z]+)?|Parágrafo único)\s*\.?\s+(.+)',txt,re.I)
    if m:
        par=m[1].replace('°','º');inc=letter=''
        article[-1].append([par,m[2]]);continue
    m=re.match(r'^([IVXLCDM]+(?:-[A-Z])?)\s*[-–—]\s*(.+)',txt)
    if m:
        inc=m[1];letter=''
        article[-1].append([', '.join(filter(None,[par,inc])),m[2]]);continue
    m=re.match(r'^([a-z])\)\s*(.+)',txt)
    if m:
        letter=m[1]+')'
        article[-1].append([', '.join(filter(None,[par,inc,letter])),m[2]]);continue
    # A few unnumbered notes and numbered itens (1., 2.) remain explicit.
    # Append continuation paragraphs to the preceding source unit. Log them for review.
    if re.match(r'^\d+[.)]\s+',txt):
        m=re.match(r'^(\d+[.)])\s+(.+)',txt)
        article[-1].append([', '.join(filter(None,[par,inc,letter,m[1]])),m[2]]); continue
    extra.append(txt)
    # Headings without a numbered section (e.g., on an amended chapter) do not belong in legal text.
    if txt.startswith('(') and txt.endswith(')'):
        article[-1][-1][1]+=' '+txt
    elif len(txt)>130 or txt.startswith('precípuo de zelar'): article[-1][-1][1]+=' '+txt
assert rows[0][0]=='1' and rows[-1][0]=='250'
assert len({r[0] for r in rows})==len(rows)
assert set(str(i) for i in range(1,251))<=set(r[0] for r in rows)
for a,*_,units in rows:
    ids={}
    for unit in units:
        k=unit[0]
        ids[k]=ids.get(k,0)+1
        if ids[k]>1:unit[0]+=' · '+str(ids[k])
out={'source':source,'date':sys.argv[3],'sha256':hashlib.sha256(raw).hexdigest(),'articles':rows}
Path(sys.argv[2]).write_text('// Texto constitucional de fonte oficial, sem ADCT. Consulte a fonte para vigência e notas.\nconst CF_TEXT='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(rows),sum(len(r[-1]) for r in rows),'unparsed notes/headings:',len(extra))
for x in extra: print(x[:180])
