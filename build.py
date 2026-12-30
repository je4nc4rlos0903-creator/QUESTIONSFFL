"""Build static StudyQuest in the repository root; no network/dependencies."""
from pathlib import Path
import argparse
import re

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
ASSETS = ROOT / "assets"
RELEASE = "v1-4-11"
VERSION = "1.4.11"
ORDER = ["data.js", "classify.js", "edital.js", "classification-review.js", "ocr.js", "pdf.js", "smart-import.js", "batch-import.js", "cloud-model.js",
         "cloud.js", "study-plan.js", "catalog-data.js", "catalog-expansion.js", "catalog-difficulty-data.js", "catalog-difficulty.js", "catalog-legal-data.js", "catalog-legal.js", "catalog.js", "exam-plan.js", "commentary.js", "reverse-guide.js", "exam-pdf.js", "exam-ui.js", "ui.js", "study.js", "learning-model.js", "quality.js", "learning-ui.js", "reverse.js", "cf-rules.js", "cf.js", "cf-rights.js", "series.js", "mastery.js", "monitor.js", "content-model.js", "content-ui.js", "powers.js", "variation.js", "aocp-data.js", "aocp-reviewed.js", "language.js", "cases.js", "fresh.js", "aocp.js", "main.js"]

def outputs():
    html = (SRC / "index.html").read_text(encoding="utf-8")
    html = html.replace('<style>/*__CSS__*/</style>',
                        f'<link rel="stylesheet" href="./assets/sq-{RELEASE}.css">\n'
                        '<link rel="manifest" href="./manifest.webmanifest">\n'
                        '<meta name="theme-color" content="#111a16">')
    html = html.replace('<script>/*__VENDOR__*/</script>',
                        '<script src="./assets/sq-pdf-v05.js"></script>\n'
                        '<script src="./assets/cloud-config.js"></script>\n'
                        '<script src="./assets/cf-text-v1.js"></script>')
    html = html.replace('<script>/*__CODE__*/</script>',
                        f'<script src="./assets/sq-app-{RELEASE}.js"></script>')
    sw = (SRC / "sw.js").read_text(encoding="utf-8")
    sw = sw.replace("__VERSION__", VERSION).replace("__RELEASE__", RELEASE)
    return {
        ROOT / "index.html": html.encode(),
        ROOT / "sw.js": sw.encode(),
        ASSETS / f"sq-app-{RELEASE}.js": "\n".join((SRC / n).read_text(encoding="utf-8") for n in ORDER).encode(),
        ASSETS / f"sq-{RELEASE}.css": (SRC / "styles.css").read_bytes(),
        ASSETS / "cloud-config.js": (SRC / "cloud-config.js").read_bytes(),
    }

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="Verify committed static output without writing")
    args = parser.parse_args()
    ASSETS.mkdir(exist_ok=True)
    # PDF.js and license are pinned, prebuilt vendor assets already in the repo.
    for name in ("sq-pdf-v05.js", "PDFJS-LICENSE.txt"):
        if not (ASSETS / name).is_file():
            parser.error(f"Missing pinned asset: {name}")
    for path, content in outputs().items():
        if args.check:
            if not path.is_file() or path.read_bytes() != content:
                parser.error(f"Stale or missing static file: {path.relative_to(ROOT)}")
        else:
            path.write_bytes(content)
    for path in re.findall(r'(?:src|href)="\./([^"]+)"', (ROOT / "index.html").read_text()):
        if not (ROOT / path).is_file():
            parser.error(f"Missing index resource: {path}")
    print("Build verificado" if args.check else "Build estático gerado na raiz")

if __name__ == "__main__":
    main()
