# StudyQuest — QUESTIONSFFL

## 1.2.0 — Constituição por título no Estudo Reverso

- Em **Estudo Reverso → CF/88**, escolha um dos nove títulos e um nível. Cada série de 100 pode ser feita inteira ou em cinco etapas de 20. Apenas os exercícios iniciados entram no banco pessoal. O painel mostra o progresso por série e permite reabrir o último gabarito.
- São 2.700 variações autorais a partir de 225 pontos de comparação e 45 casos. Os níveis são pedagógicos. O fácil prioriza reconhecimento e lacunas, o médio combina três ou quatro itens e o difícil combina cinco com alternativas próximas. A correção comenta cada afirmação e indica o dispositivo. Os títulos VI a IX são complementares. A seleção não esgota todos os artigos e exclui o ADCT.
- Referência consultada em 27/12/2026 — [CF/88 no Planalto](https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm). Referências de formato do Instituto AOCP — Soldado PMPE 2024 (questões 41 e 42, classificação de princípios e aplicação prática) e Soldado PMGO 2022 (situações concretas e comando negativo). O conteúdo é local, sem atualização legislativa automática ou reprodução de questões oficiais.
- Para validar, execute `python build.py --check`, `node tests/test-cf.mjs` e `python tests/test-cf-browser.py` com Playwright e Chromium. Os testes conferem a montagem e o gabarito segundo a matriz de regras. A revisão jurídica das regras é separada.
- Sem migração de banco. Para reverter, finalize blocos abertos, exporte o backup e restaure o deploy 1.1 ou reverta o PR. Os registros anteriores permanecem e a tela específica depende da versão 1.2.

## 1.1.0 — Estudo Reverso e memória

- No menu **Estudo Reverso**, selecione matéria, tópico e 10, 15 ou 20 questões. O cronômetro é opcional e mede tempo corrido desde a abertura, inclusive pausas. O banco pessoal e o catálogo fornecem itens válidos. O bloco pode ser menor quando faltam itens distintos. Confira o tópico ou artigo escolhido antes de iniciar.
- Marque **Acertei no chute / Sem certeza** antes de confirmar. O acerto real do bloco divide acertos seguros pelas respostas corrigidas. Abaixo de 50%, o boletim recomenda 15 minutos de teoria. Itens em branco aparecem à parte. A estatística geral preserva o acerto objetivo. O caderno trata o chute como pendência até um acerto seguro, sem apagar dúvidas manuais.
- Erros e chutes geram revisão em 1 dia. Ao acertar com segurança na data de revisão, os próximos intervalos são 7, 14 e 30 dias, mantendo 30 no último nível. Errar ou chutar reinicia a sequência. A nota curta fica na tentativa. O painel mostra a explicação e a referência cadastradas, com destaques de termos de atenção. Confira a fonte se houver dúvida ou faltar explicação.
- **Flashcards → Questões acertadas** oferece filtros por dificuldade, tempo desde o último acerto e assunto. O painel inicial indica o assunto prioritário. Sem agendamento explícito, o primeiro prazo sugerido é de 3 dias para difíceis, 7 para médias ou sem classificação e 14 para fáceis. A autoavaliação agenda uma nova revisão e não acrescenta respostas ao histórico.
- **Caderno de erros** permite filtrar por motivo e abrir os flashcards da seleção. **Revisões** mostra os agendamentos dos próximos sete dias. **Conferir pendências** permite voltar a questões em branco ou com dúvida antes da entrega do simulado, sem revelar respostas.
- Sem alteração de SQL ou autenticação. Novos campos opcionais na sessão, tentativas, revisões e resultados. Teste local com Playwright e Chromium em `tests/test-reverse.py`. Para reverter, restaure o deploy 1.0 ou reverta o PR sem apagar o armazenamento. Finalize blocos ativos antes de voltar à versão anterior.


Plataforma pessoal de resolução de questões, importação de PDFs e materiais, simulados, revisão e estatísticas. Funciona em modo local e sincroniza dados privados com uma conta Supabase quando conectado.

## StudyQuest 1.0.0

- **Plano de estudo:** configure minutos, dias e data de prova. O planejamento diário prioriza revisões vencidas, erros, questões não resolvidas e temas com menor taxa de acerto; evita repetir a mesma regra quando há alternativas. A meta é indicativa, calculada pelo tempo disponível e pelo histórico recente. Escolha PMPE ou somente seu banco pessoal. Salve ou inicie o caderno sem importar todo o catálogo.
- **Edital verticalizado:** 60 tópicos da configuração PMPE já existente, com marcação manual de estudo, cobertura, última tentativa corrigida por questão, amostra e pendências. Use o modo pessoal para outros concursos. A taxa não mede domínio absoluto nem probabilidade de aprovação.
- **Simulados:** seleção semanal sob demanda, com perfil histórico PMPE/AOCP (60 itens) ou banco pessoal; preserva cotas por disciplina, permite priorizar pontos fracos, níveis e evita repetir semanas anteriores quando possível. Os simulados recombinam o banco existente, não criam questões inéditas. O cronômetro, cartão-resposta e boletim anteriores continuam disponíveis.
- **Revisões, flashcards e estatísticas:** opção de agendar erros automaticamente a partir dos intervalos existentes; flashcards dos erros e dúvidas com gabarito válido, autoavaliação para agendar sem criar tentativas; motivo do erro informado manualmente; comparação da semana atual e anterior, tentativas, dias e tempo registrado.
- **Controle de qualidade:** verifica estrutura, gabarito, opções repetidas, duplicidade exata, similaridade aproximada, sinais de extração/classificação e divergência entre dificuldade e histórico individual. Inclui catálogo sob demanda. Sinalizações pessoais suspendem a seleção automática sem apagar a questão. Não confirma o mérito jurídico, não corrige gabaritos silenciosamente e não faz fusão automática. A reclassificação periódica anterior continua funcionando com o app aberto.
- **Biblioteca jurídica:** 14 diplomas e 350 referências didáticas (paráfrases), links oficiais já utilizados no catálogo, busca, artigos marcados, notas, data manual de conferência e prática por dispositivo. O aluno pode colar trechos de lei seca para consulta offline; não há texto integral pré-carregado nem atualização legislativa automática. O material requer verificação na fonte vigente.
- **Importação:** conserva as heurísticas anteriores, acrescenta detecção conservadora de colunas desiguais quando a detecção antiga não encontra duas colunas, suporte a rótulo “Nº da questão”, diagnóstico de cobertura/ OCR e novas tentativas após falha transitória do OCR. A revisão de alternativas e gabaritos permanece obrigatória para itens incompletos; nenhum extrator garante fidelidade total.
- **Exportação:** em banco e cadernos, exportação de até 300 questões por arquivo (prova, cartão ou gabarito comentado), sem dados de histórico/notas. O layout PMPE anterior continua disponível. Imagens já anexadas ao registro são usadas; figuras ausentes devem ser conferidas no PDF original.
- **Instalação e dados:** PWA com ícones PNG, instruções de instalação, verificador estrutural de backup sem restauração, registro da última solicitação de backup e otimizações locais de busca e comparação incremental da nuvem. A autenticação, RLS, SQL e IDs existentes não mudam. Os novos dados ficam em campos opcionais do perfil e das flags, usando o mesmo mecanismo de sincronização; os 6.240 itens prontos continuam disponíveis.

Testes: `node tests/test-learning-v1.mjs` e `python tests/test-learning-browser.py` (Playwright + Chromium; use `CHROMIUM_PATH` se necessário). Teste de nuvem simulado; não é preciso login de produção. Para PDF, use a versão do leitor incorporado (PDF.js 5.6.205), informe `PDFJS_DIR` e use apenas arquivos autorizados. A instalação e a preparação offline dependem do navegador e de espaço local; o site não executa rotinas quando está fechado.

**Rollback:** em caso de regressão, fixe o último deploy estável 0.17 ou reverta o merge de 1.0 via novo PR, sem reset/force push, sem restaurar banco de dados e sem apagar dados locais. Os campos novos são opcionais. Exporte backup antes de uma restauração manual; a versão antiga pode não exibir as novas informações.

## Uso

Abra o site publicado na Vercel ou GitHub Pages. O primeiro acesso precisa de internet; depois que os recursos e os dados necessários estiverem no dispositivo, o modo local permite estudar offline. O login e a sincronização exigem conexão. Use sempre o mesmo endereço e perfil do navegador.

No banco, aplique os filtros e escolha **Simulado misto** (modo simulado e distribuição equilibrada) ou **Resolver filtradas** (fluxo tradicional). Na configuração, escolha quantidade, tempo, embaralhamento, distribuição e prioridade. "Equilibrar por disciplina" alterna matérias disponíveis, redistribui sobras e não inventa questões de matérias insuficientes. Questões sem disciplina formam um grupo separado; a prioridade funciona dentro de cada grupo. No boletim, veja acertos, erros, questões sem correção e em branco por disciplina. Refazer erros da sessão inicia uma nova sessão sem apagar tentativas anteriores.

### Gabaritos comentados e classificação de apostilas (0.15)

- Reconhece tabelas de revisão nas quais a letra está na mesma linha do resumo da resposta ou centralizada entre linhas do comentário. Identifica número e letra pelas linhas e alinhamento, preserva o comentário completo na coluna de texto e ignora folhas de respostas em branco e páginas de resumo sem título de gabarito. Mantém leitura dos formatos anteriores, inclusive gabaritos simples e matrizes. Também usa a nova leitura quando a tabela de revisão está em um PDF de gabarito separado.
- Em **Importar questões**, descompacte o ZIP no dispositivo e selecione todos os PDFs. Durante a revisão, veja a contagem de questões com gabarito por PDF e no lote. Quando uma página do gabarito integrado for identificada, use **Ver gabarito** e **Voltar ao enunciado** para conferir a fonte. A letra ainda deve ser confirmada quando houver dúvida; respostas múltiplas/conflitantes continuam pendentes.
- Reconhece os títulos específicos de cadernos de Legislação Específica e os classifica automaticamente em Lei de Drogas, Estatuto do Desarmamento, Lei Maria da Penha, Lei de Tortura, Estatuto da Criança e do Adolescente, Crimes hediondos e Abuso de autoridade; títulos exatos na capa prevalecem sobre o nome do arquivo e alternativas distratoras. Não altera classificações que o usuário preencheu.
- Teste: `node tests/test-review-table.mjs` para cenários sintéticos; `PDFJS_DIR=/caminho/pdfjs-dist node tests/test-review-table.mjs /private/legislacao/*.pdf` para os sete cadernos autorizados, com conferência independente por Poppler dos 700 gabaritos e comentários, segunda leitura como gabarito separado e publicação simulada. O teste real no Chromium offline verificou 698 registros únicos salvos (duas questões idênticas reaproveitadas pela regra existente), sete cadernos e abertura da página original do gabarito. Teste opcional de navegador: `SQ_PRIVATE_LEGAL_DIR=/private/legislacao python tests/test-review-browser.py`.
- Não atualiza silenciosamente questões já publicadas. Uma reimportação com gabarito novo e questão previamente cadastrada sem gabarito pode gerar uma divergência/repetição para revisão: confira antes de publicar para preservar o histórico e evitar duplicação. Nenhum documento privado é incluído no repositório.

### Cartão-resposta e OCR local (0.14)

- Durante uma sessão, clique em **Cartão-resposta** (ou selecione o modo ao configurar uma nova sessão). Marque A–E ou Certo/Errado em uma grade, navegue por blocos de 50, altere ou limpe respostas e consulte as questões quando precisar. Também é possível usar as teclas A–E, setas e Enter. O cartão pode ser salvo e retomado. A entrega corrige de uma vez e abre o boletim filtrado pelos erros, que entram no caderno de erros pelo fluxo normal. Se mudar do Modo Estudo para o cartão, as respostas já corrigidas ficam bloqueadas e não são contabilizadas outra vez; as restantes só são corrigidas ao entregar.
- Em **Importar questões → PDF da prova**, escolha **OCR automático** (padrão; usa texto digital quando possível), **OCR reforçado** (tenta reconhecer todas as páginas, mais lento) ou **Sem OCR**. Também há seleção de fotos JPEG, PNG ou WebP, convertidas localmente em PDF para usar a mesma revisão lado a lado. Gabaritos separados aceitam PDF ou foto; em lote, associe a cada documento na revisão.
- Tesseract.js 7.0.0 e modelo português LSTM (pacote @tesseract.js-data/por 1.0.0, best_int) são servidos pelo próprio site, sem enviar imagens a um serviço OCR. Recursos versionados somam cerca de 4,4 MB, carregados sob demanda. Em **Configurações**, prepare o motor OCR offline enquanto conectado; o navegador pode limpar o cache por falta de espaço. A importação segue por página, com apenas um worker ativo por PDF, escala limitada, ajuste de contraste, rotação automática e uma tentativa adicional de segmentação. É possível cancelar.
- OCR não garante fidelidade de fórmulas, figuras, manuscritos, letras isoladas ou tabelas densas. Todas as questões provenientes de OCR ficam sinalizadas para conferência, e respostas detectadas em páginas de baixa confiança ficam sem gabarito até confirmação. Confira o PDF original e use **Somente pendentes**. O navegador conserva a fonte por PDF; não foi adicionado um sistema de reconhecimento de bolhas preenchidas. PDFs digitais continuam usando o leitor anterior.
- Teste de navegador: instale Pillow e Playwright/Chromium para gerar os próprios PDFs e fotos fictícios e executar `python tests/test-ocr-browser.py` com o servidor local iniciado (opcionalmente `SQ_TEST_URL` e `CHROMIUM_PATH`). Sem credenciais ou PDFs particulares. Licenças do motor e do core acompanham os assets; fontes dos pacotes: [Tesseract.js](https://github.com/naptha/tesseract.js), [Tesseract.js-core](https://github.com/naptha/tesseract.js-core), [tesseract.js-data](https://github.com/naptha/tesseract.js-data).

### Caderno de erros (0.10)

- **Caderno de erros** reúne automaticamente questões cujo último resultado corrigido foi erro e questões marcadas com dúvida. Acertar uma questão retira o erro pendente se não houver dúvida; o histórico continua disponível. Respostas sem gabarito não limpam erros anteriores.
- Use **Pendentes**, **Histórico de erros**, **Recuperadas** ou **Dúvidas** e combine período (hoje, ontem, últimos 7/30 dias ou datas específicas), disciplina, assunto, subassunto, dificuldade, caderno ao qual a questão pertence e número mínimo de erros. Agrupe por dia, disciplina ou assunto e ordene por erro recente ou recorrente. A questão aparece uma vez, no grupo referente à ocorrência mais recente dentro do período. Datas seguem o fuso local; dúvidas antigas sem data não entram nos períodos específicos.
- **Refazer filtradas** abre uma sessão com o conjunto atual. **Salvar caderno** permite guardar filtros dinâmicos (atualização automática) ou um conjunto fixo de questões. No dinâmico, “Hoje” e outros períodos relativos avançam com o calendário; use intervalo personalizado para um dia histórico fixo. O filtro por caderno representa associação atual, não a origem histórica da tentativa.
- Funciona offline com o banco local e utiliza a sincronização já existente; não necessita criar tabelas.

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
node tests/test-errors.mjs
node --check assets/sq-app-v1.js
node tests/test-review-table.mjs
node tests/test-answer-sheet.mjs
node tests/test-pdf-formats.mjs
node tests/test-batch-import.mjs
node test-card-workbook.mjs
node --check sw.js
python -m http.server 8000
```

Abra http://localhost:8000/ para validar antes do deploy. O teste de nuvem acima usa um backend simulado.
Para testes de PDF no Node, instale `pdfjs-dist` em ambiente de desenvolvimento ou indique seu caminho absoluto via `PDFJS_DIR`. Rode `node test-core.mjs` e, quando tiver autorização e os PDFs reais à disposição, os comandos em AGENTS.md. O PDF de demonstração incluído é sintético. Opcional: `python tests/test-browser.py` com Playwright e Chromium instalados (use `CHROMIUM_PATH` se necessário). Não requer credenciais de produção.

Não inclua documentos de estudo, dados pessoais ou segredos no Git. A chave publishable é configuração pública; service_role e tokens privados nunca entram no frontend.

## Versões

Veja [CHANGELOG.md](CHANGELOG.md) para alterações, testes, limites e reversão.


### Reconhecimento de PDF e gabarito (0.13)

- O leitor local compara estratégias de extração; identifica numeração explícita ou isolada, alternativas com marcadores diversos, julgamento de itens e textos compartilhados. Gabaritos separados são lidos por linha geométrica para preservar tabelas.
- Prefere gabarito definitivo ao preliminar quando identificados. Usa rótulos explícitos de versão ou tipo detectados na prova. Se houver respostas divergentes, subitens ou conflito entre documentos, o campo fica pendente; use **Somente pendentes** para conferir. Identificadores de cargo/idioma não são automaticamente equiparados a versões. Um item anulado não conta como acerto ou erro.
- A partir de 0.14, páginas sem texto selecionável podem usar o OCR local. Diagramas e fontes codificadas ainda podem exigir consulta ao PDF original. Não há garantia universal de reconhecimento perfeito.
- Testes: `PDFJS_DIR=/caminho/pdfjs-dist node tests/test-pdf-formats.mjs` executa casos textuais e PDFs sintéticos com o PDF.js real; sem a variável, executa apenas casos textuais. Para repetir a regressão particular, use `PDFJS_DIR=/caminho/pdfjs-dist node tests/test-all-private-pdfs.mjs PMPE.pdf Portugues.pdf Artigo5.pdf informatica/*.pdf` na ordem indicada e tenha Poppler (`pdftotext`) instalado. A conferência não persiste nada na conta do usuário.
- Formatos pesquisados em fontes oficiais: [Cebraspe (tabela e itens anulados)](https://cdn.cebraspe.org.br/concursos/SEE_PE_22/arquivos/GAB_DEFINITIVO_736_SEEPEANALISTAASSISTENTE_001_01.PDF), [FGV (tipos, faixas e anulações)](https://conhecimento.fgv.br/sites/default/files/concursos/trf12023_gabarito_definitivo.pdf), [INEP (ENEM com duas tabelas)](https://download.inep.gov.br/enem/provas_e_gabaritos/2024_GB_impresso_D2_CD5.pdf), [Instituto AOCP/UFABC (matrizes por cargo e prova)](https://www.ufabc.edu.br/images/concursos_tas/2025/ufabc2025_gabaritos_para_publicao.docx.pdf). Exemplos geométricos foram reproduzidos com dados fictícios; amostras de tabelas oficiais de FGV e AOCP foram conferidas como texto, não como PDF baixado. Nenhum conteúdo de prova oficial ou particular foi copiado para o Git.

### Importação múltipla e fila de pendências (0.12)

- Em **Importar questões → PDF da prova**, selecione ou arraste até 40 PDFs de uma vez, ou acrescente arquivos em seleções sucessivas. Cada arquivo é lido localmente, em sequência, e vira um caderno separado; o título preenchido é um prefixo para cada nome. Metadados preenchidos no formulário valem para todo o lote. O gabarito interno é associado apenas ao próprio arquivo.
- Na revisão, selecione cada PDF, confira os avisos e use **Somente pendentes** para ver questões com ausência de gabarito/classificação, baixa confiança, estrutura inválida, numeração repetida ou possível conflito. O filtro indica motivos, não garante correção do conteúdo. É possível vincular um gabarito separado por PDF nesta etapa. A revisão espaçada também permite filtrar pendentes e agendadas com erro.
- **Publicar todos os cadernos** salva o lote com a deduplicação conservadora existente. Arquivos com falha precisam ser retirados explicitamente; questões estruturalmente incompletas impedem a publicação. Se uma gravação falhar, os cadernos já publicados permanecem salvos e os restantes podem ser tentados novamente. A fila ainda não publicada existe apenas na sessão aberta.
- Teste: `node tests/test-batch-import.mjs` (sintético); para validar os oito PDFs reais localmente, `PDFJS_DIR=/caminho/pdfjs-dist node tests/test-batch-import.mjs /private/*.pdf`. São conferidos 800 gabaritos com Poppler e 8 cadernos de 100 questões, sem gravar em conta de produção. O teste opcional de navegador cobre o lote real quando fornecido `SQ_PRIVATE_PDF_DIR`. Não há migração, OCR novo ou mudança de autenticação.

### Banco pronto PMPE e atualização de classificações (0.11)

- Em **Banco de questões → Banco pronto**, selecione uma disciplina, um dos 60 assuntos, as 1.200 por assunto, as 540 por dificuldade ou todas as 6.240 questões. As 300 iniciais (50 por disciplina) mantêm os IDs e conteúdo originais. Cada assunto recebeu 20 novas questões de múltipla escolha, construídas com 10 associações conceituais/casos e duas direções de recuperação ativa; não representam 20 contextos independentes nem reproduzem o estilo exato da AOCP. O catálogo é autoral, tem gabarito, comentários e referências quando pertinentes. Não são questões oficiais da banca. Uma importação repetida reutiliza IDs/questões idênticas com mesma resposta, não substitui edições e não duplica o caderno correspondente.
- A organização corresponde ao Anexo de conteúdos do Edital PMPE 001/2026 para Soldado, com 60 tópicos distintos; Maria da Penha está repetida no edital e é contada uma vez. Há pelo menos 20 questões novas por assunto; a meta futura de 50 por assunto ainda não foi atingida. O catálogo mostra quantidade disponível e quantidade reconhecida no banco pessoal por tópico; classificações genéricas/ambíguas ficam fora dessas contagens.
- Consulte provas anteriores no [portal oficial AOCP](https://www.institutoaocp.org.br/concursos/status/finalizados) e importe os PDFs e gabaritos que estejam disponíveis para download. O site não raspa plataformas nem publica arquivos privados. [Edital integral (cópia do DOE)](https://www.agrobase.com.br/concursos/wp-content/uploads/sites/4/2026/12/PMPE-Edital.pdf).
- **Configurações → Classificação automática**: análise local a cada 48 horas, quando o aplicativo estiver aberto, ocioso e sem conflito de sincronização. Se estiver fechado, roda na próxima oportunidade. Por padrão, apenas sugere. A opção de aplicação automática preenche apenas campos vazios, não bloqueados e com confiança alta; divergências de campos preenchidos permanecem para decisão individual. A versão 0.11 reforça sinais específicos de matéria/assunto/tema (subassunto), títulos exatos do edital no PDF e termos corroborados pela alternativa correta/comentário. Dúvidas e conflitos ficam para revisão; não classifica por distratores. RAID mantém sua categoria própria, que passa a contar para cobertura de armazenamento e backup. Não usa IA, OCR ou chamadas externas. Não altera os gabaritos, notas ou histórico. Edições manuais novas ficam protegidas por campo.
- O conteúdo de treino foi elaborado com referências do edital, Constituição Federal (texto normativo da Câmara), legislação do Planalto, DUDH (UNICEF), Convenção Americana, Fundaj, Biblioteca Nacional e Iphan. A revisão automatizada valida estrutura e cálculos gerados, não certifica todos os itens como prova oficial ou revisão jurídica especializada. Confira as fontes e eventuais retificações do edital.
- Teste adicional: `node tests/test-catalog-review.mjs` (6.240 itens, 20 por tópico no banco complementar e 540 por dificuldade no banco anterior, IDs preservados, distribuição, fórmulas, 60 tópicos, deduplicação, proteção de campos, agenda de 48h e aplicação simulada). O teste opcional `python tests/test-browser.py` inclui criação do catálogo, reanálise e preferências em contexto local isolado.

Reversão: reverter o PR da 0.8 e publicar o build anterior; não apagar registros de estudo. O formato de estado permanece na versão 1 e não exige migração de banco. Campos de classificação/questões adicionados permanecem como dados do usuário.

### Importação de cadernos comentados (0.9)

- Descompacte os materiais ZIP no dispositivo e importe cada PDF em **Importar questões → PDF**. O PDF original permanece privado, e cada publicação gera um caderno revisável.
- O novo parser reconhece cartões numerados com cabeçalho de adaptação ou treino autoral, tabelas de gabarito comentado com texto desalinhado verticalmente, folhas em branco e seções finais de revisão. Preserva a referência impressa, banca, órgão e ano da adaptação; não apresenta adaptações como itens originais.
- O assunto é sugerido a partir do título do caderno (Internet e intranet; Navegação, serviços e nuvem; Segurança da informação; Armazenamento e backup; Arquivos, hardware e periféricos; Windows 11 e Prompt de Comando; Office 2019 e LibreOffice 7; RAID), e RAID também é reconhecido por termos específicos no conteúdo. A classificação existente permanece protegida.
- Teste: `node test-card-workbook.mjs` (dados sintéticos). Para os oito PDFs privados, use `PDFJS_DIR=/caminho/pdfjs-dist node test-card-workbook.mjs /private/*.pdf` (requer Poppler para conferir independentemente o gabarito, nomes dos oito arquivos numerados de 1 a 8). O teste opcional de navegador aceita `SQ_PRIVATE_PDF_DIR=/private python tests/test-browser.py`, em perfil local offline.
- Não inclui os PDFs ou as questões particulares no repositório. Não executa OCR, não modifica o Supabase nem muda o mecanismo de publicação/revisão. Gabaritos ausentes ou conflitantes permanecem sem correção automática. Reversão: reverter o PR da 0.9 e manter os registros locais/na nuvem.


### Simulados PMPE / AOCP (0.16)

- Em **Visão geral**, **Banco de questões** ou **Meus cadernos**, escolha **Simulado PMPE / AOCP**. Padrão: 60 objetivas A–E, 10 por grupo, na ordem do Edital 001/2026. O gerador permite editar as seis quantidades (até 180 no total), tempo sugerido (240 min por padrão, apenas objetivo), fonte e preferência por questões ainda não resolvidas.
- Dificuldades: fácil, média, difícil ou mista (pesos iniciais 3:5:2 por disciplina, configuráveis). As etiquetas são pedagógicas, não dados empíricos da AOCP. O catálogo novo possui 540 exercícios autorais (seis grupos × três níveis × 30), usando 30 objetivos/casos por grupo, variações de reconhecimento, aplicação, assertivas e problemas de lógica; não são 540 fontes independentes ou provas oficiais. As 1.500 anteriores ficam intactas e não recebem níveis inventados.
- O perfil **Edital** procura variedade de assuntos. O perfil **Inspirado na prova de 2024** utiliza uma distribuição aproximada por grandes temas do caderno Tipo 2, adaptada ao conteúdo do edital atual; mostra cotas temáticas planejadas/obtidas e explicita desvios por disponibilidade. Não garante frequência futura. Fontes: [Edital publicado no DOE, tabela 10.1](https://fdr.com.br/wp-content/uploads/2026/12/edital-pmpe-2026.pdf), [análise do caderno de 2024](https://blog.projetobravo.com.br/analise-prova-pmpe-soldado-2024/), [arquivo oficial AOCP](https://www.institutoaocp.org.br/concursos/status/finalizados). A duração oficial de cinco horas inclui redação e preenchimento; o gerador não inclui redação.
- São elegíveis questões com cinco alternativas distintas, resposta válida A–E, matéria/assunto mapeados e dificuldade definida, sem pendência ou imagem referenciada reconhecidamente ausente. Questões antigas sem nível continuam disponíveis nos fluxos tradicionais. Não completa uma cota com outro nível sem autorização. Preferência por conceitos diferentes, questões novas e reaproveitamento de IDs, com verificação de divergências.
- Ao gerar, a seleção é uma prévia sem gravação. Baixe **Caderno de prova**, **Cartão-resposta** e **Gabarito comentado** separadamente, ou salve/inicie a seleção exata. Ao salvar, só as questões prontas efetivamente usadas são adicionadas; o caderno mantém a ordem. O botão de cartão-resposta usa o fluxo de marcação direta e correção só na entrega. Um simulado em curso não é substituído. Em Meus cadernos, o simulado salvo oferece os mesmos modos e reexportação; se houver edição posterior, gere novamente prova e gabarito em conjunto.
- O PDF A4 tem capa, blocos de disciplinas em duas colunas, paginação, identificação e folha de marcação opcional. É gerado no dispositivo, sem servidor ou transferência de perguntas. Suporta caracteres das fontes DejaVu, símbolos lógicos e anexos PNG/JPEG. Conteúdo com caracteres não suportados gera uma mensagem de revisão em vez de substituição silenciosa; fórmulas são texto/símbolos disponíveis, não renderização LaTeX arbitrária. Sem logotipos oficiais ou pretensão de ser prova da banca.
- Dependências locais versionadas: pdf-lib 1.17.1 (MIT), @pdf-lib/fontkit 1.1.1 (MIT), DejaVu Sans regular/negrito (licença distribuída no diretório). Arquivos em `assets/exam-v1/` são armazenados no cache do shell e carregados somente quando for exportar; cerca de 2,7 MB adicionais no primeiro cache. Rebuild estático com `python build.py`; sem mudança de schema/auth/Storage/RLS.
- Testes: `node tests/test-exam.mjs` (requer Poppler/pdftotext), `CHROMIUM_PATH=/path/chromium python tests/test-exam-browser.py` (Playwright), `node tests/test-catalog-review.mjs`, `node tests/test-shell.mjs`. Reverter o PR restaura os módulos/static shell anteriores; as questões/cadernos já salvos permanecem intactos.


### Bancos jurídicos por lei (v0.17)

Em **Banco de questões → Banco pronto → Bancos por lei e diploma jurídico**, escolha todas as 4.200, um diploma (300) ou uma dificuldade daquele diploma (100). O caderno criado é independente. As 2.040 questões anteriores permanecem com os mesmos IDs, enunciados e gabaritos. O gerador PMPE seleciona o novo banco classificado automaticamente, respeitando as cotas e buscando diversidade de objetivos; não precisa importar os bancos antes de gerar o simulado.

São 14 diplomas: CF/1988, DUDH, CADH (Decreto 678/1992), ECA, abuso de autoridade, tortura, Maria da Penha, crimes de preconceito, crimes ambientais, hediondos, drogas, Estatuto dos Militares de PE, Estatuto da Pessoa Idosa e Estatuto da Juventude. A Maria da Penha é contada uma vez. Cada diploma contém 25 cartões de regras, referenciados a artigos, com quatro variações por nível (reconhecimento, aplicação a situações e análise de assertivas), somando 100 por nível. Não equivalem a 300 normas independentes nem a uma prova oficial da AOCP. Dificuldade pedagógica, gabarito comentado, classificação por assunto e subassunto protegida da reclassificação automática. Links levam à fonte legal. Para a Lei de Drogas, distinguir literalidade e interpretação do STF (Tema 506); considere a legislação e jurisprudência aplicáveis à prova. Não há revisão jurídica profissional nem garantia de cobertura integral dos diplomas.

Teste: `node tests/test-legal-catalog.mjs` verifica contagem, distribuição, respostas por formato, fonte, classificação, idempotência e seleção para simulado. O teste de navegador verifica a importação específica e repetida, mais o catálogo completo.
