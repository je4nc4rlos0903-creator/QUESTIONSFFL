# StudyQuest Pro — Pronto para Supabase + Vercel (sem `package.json`)

Plataforma de estudos com:
- **Login / Autenticação privada** via Supabase (ou **Modo Local** para testar na hora sem configurar nada).
- **Importação Inteligente de PDFs** (client-side com `PDF.js`): extração de enunciado, alternativas (`A–E` ou `Certo/Errado`), gabarito separado ou da última página, **tela de revisão lado a lado** e tagging em lote (Banca, Ano, Órgão, Cargo).
- **Suporte a LaTeX** via `KaTeX` (`$...$` e `$$...$$`).
- **Cadernos de Questões:** por filtros combinados, caderno automático de cada PDF e **Caderno de Erros Dinâmico**.
- **Modos Estudo e Simulado:** feedback imediato ou cronômetro com boletim final.
- **UI de estudo:** tachado/eliminação, atalhos (`A–E`, `Enter`, `←` / `→`), anotações privadas, histórico na questão e botão **Explicar com IA**.
- **Métricas & Revisão Espaçada (SRS):** dashboard por disciplina/assunto e agendamento em `1, 7, 14 e 30` dias.

## Como colocar no ar (3 passos)

### 1. Supabase
1. No seu projeto Supabase, abra **SQL Editor**.
2. Cole todo o conteúdo de `supabase/schema.sql` e clique em **Run**.
3. Vá em **Settings → API** e copie:
   - `Project URL`
   - `anon public` key

### 2. Configurar chaves
Abra o arquivo `config.js` e substitua:
```js
SUPABASE_URL: "https://SEU-PROJETO.supabase.co",
SUPABASE_ANON_KEY: "SUA-ANON-KEY-AQUI",
```

### 3. Deploy na Vercel
1. Suba esta pasta para um repositório no **GitHub** e importe na **Vercel** (Framework Preset: **Other**).
2. *(Opcional — para ativar o botão "Explicar com IA")*: em **Settings → Environment Variables** na Vercel, adicione `GEMINI_API_KEY` (ou `OPENAI_API_KEY`) e faça redeploy.
