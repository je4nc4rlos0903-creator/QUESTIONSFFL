# StudyQuest — QUESTIONSFFL

Plataforma pessoal de resolução de questões, importação de PDFs e materiais, simulados, revisão e estatísticas. Funciona em modo local e sincroniza dados privados com uma conta Supabase quando conectado.

## Uso

Abra o site publicado na Vercel ou GitHub Pages. O primeiro acesso precisa de internet; depois que os recursos e os dados necessários estiverem no dispositivo, o modo local permite estudar offline. O login e a sincronização exigem conexão. Use sempre o mesmo endereço e perfil do navegador.

No banco, aplique os filtros e escolha **Simulado misto** (modo simulado e distribuição equilibrada) ou **Resolver filtradas** (fluxo tradicional). Na configuração, escolha quantidade, tempo, embaralhamento, distribuição e prioridade. "Equilibrar por disciplina" alterna matérias disponíveis, redistribui sobras e não inventa questões de matérias insuficientes. Questões sem disciplina formam um grupo separado; a prioridade funciona dentro de cada grupo. No boletim, veja acertos, erros, questões sem correção e em branco por disciplina. Refazer erros da sessão inicia uma nova sessão sem apagar tentativas anteriores.

## Desenvolvimento e publicação

Leia [AGENTS.md](AGENTS.md) antes de modificar o projeto. A raiz do repositório continua sendo o site estático — não mude o diretório de publicação na Vercel/GitHub Pages.

- `src/`: módulos JavaScript, CSS, HTML e template do service worker.
- `assets/`: arquivos gerados e a versão incorporada e fixa de PDF.js, com a licença. Os arquivos v05/v06 já utilizados por clientes antigos são preservados.
- `build.py`: gera HTML, CSS/JS da versão atual, configuração pública e service worker na raiz. Nenhum npm ou serviço externo é necessário para gerar o site.
- `tests/` e `test-*.mjs`: testes sintéticos e testes locais de regressão; os PDFs particulares não estão no Git.
- `sql/`: referência do schema existente. **Não execute novamente nem altere a instância existente por causa desta versão.**

```bash
python build.py
python build.py --check
node tests/test-smart-import.mjs
node tests/test-study-plan.mjs
node tests/test-shell.mjs
node tests/test-cloud.mjs
node --check assets/sq-app-v07.js
node --check sw.js
python -m http.server 8000
```

Abra http://localhost:8000/ para validar antes do deploy. O teste de nuvem acima usa um backend simulado.
Para testes de PDF no Node, instale `pdfjs-dist` em ambiente de desenvolvimento ou indique seu caminho absoluto via `PDFJS_DIR`. Rode `node test-core.mjs` e, quando tiver autorização e os PDFs reais à disposição, os comandos em AGENTS.md. O PDF de demonstração incluído é sintético. Opcional: `python tests/test-browser.py` com Playwright e Chromium instalados (use `CHROMIUM_PATH` se necessário). Não requer credenciais de produção.

Não inclua documentos de estudo, dados pessoais ou segredos no Git. A chave publishable é configuração pública; service_role e tokens privados nunca entram no frontend.

## Versões

Veja [CHANGELOG.md](CHANGELOG.md) para alterações, testes, limites e reversão.
