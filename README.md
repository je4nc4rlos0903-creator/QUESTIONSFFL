# StudyQuest — QUESTIONSFFL
## 1.4.17 — Importação de História de Pernambuco

Nos cadernos com folha de respostas e gabarito comentado, o título espaçado de História de Pernambuco identifica a seção seguinte. A alternativa anterior e os textos de apoio ficam separados. O classificador mantém o tema do cabeçalho quando o texto só permite inferir uma categoria mais genérica.

A correção vale para novas importações. Cadernos salvos não são reescritos. Para verificar, rode `node test-card-workbook.mjs`. Para reverter, restaure o deploy 1.4.16 sem limpar o armazenamento.

## 1.4.16 — Estudo Reverso em formato de prova

Os treinos autorais de História de Pernambuco, Informática, Constitucional, legislação especial e jurisprudência passam a incluir casos, assertivas e sequências V/F. Português, lógica e as trilhas constitucionais também recebem novos comandos. Mantidos textos contextualizados, problemas matemáticos com resolução, os cinco temas de Direitos Humanos já revisados e as 193 adaptações identificadas.

Há 33 novas perguntas de aplicação e variações que recombinam afirmações por tema e dificuldade. A referência de formato é a [prova de Soldado PMPE de 2024](https://arquivos.qconcursos.com/prova/arquivo_prova/155091/instituto-aocp-2024-pm-pe-soldado-da-policia-militar-prova.pdf). A dificuldade é estimada. A verificação automática compara gabaritos e comentários, sem substituir a revisão de conteúdo.

Inicie um novo bloco para ver as mudanças. IDs, letras, notas e histórico são preservados. Questões editadas, documentos pessoais e simulados salvos ficam protegidos. Para reverter a publicação, restaure o deploy 1.4.15 ou reverta o merge e publique o build anterior, sem limpar dados locais.

## 1.4.15 — Direitos Humanos no Estudo Reverso

Em **Estudo Reverso → Teoria geral dos direitos humanos → Fácil → 1–20**, o primeiro bloco traz casos e perguntas diretas com cinco alternativas. Os cinco temas de Direitos Humanos (dh01 a dh05) deixam de usar a permutação de correspondências. São 50 questões de redação individual e outras 2.219 variações de assertivas e de verdadeiro ou falso entre séries e catálogo. As variações reutilizam conceitos e afirmações. A correção indica os itens que diferem da resposta marcada.

Referências de formato do Instituto AOCP: Soldado PMPE 2024 (Declaração Universal, questão 56) e Polícia Penal MG 2026 (tipo 01, questões 28 a 30). As novas questões são autorais, com dificuldade estimada. Os itens já identificados como adaptações mantêm suas fontes.

Para ver a nova versão, inicie um bloco após concluir a sessão aberta. Tentativas, anotações, questões editadas, PDFs e simulados já salvos são preservados. Sem migração. A versão anterior do site pode ser restaurada pelo deploy 1.4.14, mantendo os registros locais.

## 1.4.14 — Classificação de cadernos e numeração em fotos (31/12/2026)

O importador de cadernos com folha de respostas e revisão separa o cabeçalho de Direitos Humanos das alternativas. Usa títulos de introdução e da Convenção Americana para sugerir disciplina, assunto e subassunto. Quando não encontra informação específica, usa o tema geral da capa. Confira as sugestões. Expressões como “imagem e semelhança” já não geram aviso de figura ausente por si só.

Em gabaritos por OCR, uma letra O inicial seguida de algarismos no número de uma questão pode representar zero. A correção só vale em linhas com uma alternativa explícita e preserva a resposta. O teste offline exige três letras corretas sem intervenção. Não altera questões já salvas nem exige migração. Para reverter, restaure o deploy 1.4.13 sem apagar dados.

## 1.4.13 — Digitalizações e gabaritos em imagem (31/12/2026)

O OCR ajusta a resolução até 300 dpi conforme o tamanho da página e os limites de memória. Na segunda tentativa, remove faixas escuras nas bordas, estima inclinações de até cinco graus, suaviza ruído e reserva margem branca. O PDF original permanece intacto.

Quando o leitor encontra mais linhas numeradas que respostas no gabarito, tenta uma nova leitura e só a aceita se preservar os pares já identificados. Confira letras ausentes na revisão. A resolução maior pode aumentar o tempo de processamento. Os testes de navegador incluem borda preta, inclinação de três graus e reconhecimento offline. Sem alterações de banco, custo ou configuração. Para reverter, restaure o deploy 1.4.12 sem apagar dados.

## 1.4.12 — Identificação de questões em PDF (31/12/2026)

A leitura separa colunas por região, preserva títulos transversais e usa numeração, estilo, espaçamento e alternativas para reconhecer inícios ambíguos. Em páginas híbridas ou com texto corrompido, o OCR automático pode consultar a imagem. A segunda tentativa usa contraste local e pode recortar colunas. A análise ocorre no dispositivo.

Em **Somente pendentes**, confira saltos de numeração, possíveis figuras ausentes e questões muito semelhantes. O índice de semelhança usa amostras dos menores hashes e confirma Jaccard de pelo menos 90% em sequências de cinco caracteres. Não funde aproximações. Textos curtos e imagens ficam fora dessa comparação. O reaproveitamento exato segue as regras anteriores.

Comparação com PDFs sintéticos no Chromium, contando questões com cinco alternativas e letras corretas extraídas.

| Caso | 1.4.11 | 1.4.12 |
|---|---|---|
| Digital | 4/4 e 4 letras | 4/4 e 4 letras |
| Duas colunas com título transversal | 2/4 e 2 letras | 4/4 e 4 letras, apoio nas questões 3 e 4 |
| Cabeçalho digital sobre imagem | 0/1 | 1/1 |
| Digitalização simples | 1/1 | 1/1 |

Os dois últimos casos não contêm gabarito. Execute `node tests/test-detection.mjs` e `SQ_STRESS=1 python tests/test-layout-browser.py` para incluir 21 páginas digitalizadas. O teste de navegador usa Playwright, Pillow, ReportLab e Chromium. A amostra não mede a precisão em provas privadas. Imagens, fórmulas e respostas incertas exigem conferência. Sem migração ou reprocessamento do acervo. Para reverter, restaure o deploy 1.4.11 mantendo os dados locais.

## 1.4.11 — Gabarito do Estudo Reverso (30/12/2026)

Depois de confirmar uma resposta, confira o raciocínio. Em acertos seguros, abra **Ver gabarito comentado**. Nos erros e chutes, a explicação aparece com a correção. O resultado permite rever também as questões acertadas. Em sequências, compare cada posição e expanda as alternativas descartadas. As séries de conjuntos e contagem mostram as operações com os valores da questão.

As 193 adaptações AOCP ativas têm pistas de leitura próprias. Os demais complementos combinam regras por assunto com os dados e comentários de cada exercício. Em materiais pessoais, o leitor destaca o trecho da opção marcada quando encontra o padrão “A) ...” em linha separada. A cobertura de conteúdo externo varia. A checagem automática de cobertura não certifica a exatidão pedagógica de cada explicação.

Teste com `node tests/test-reverse-guide.mjs`. Funciona offline sem API de IA, alteração de respostas ou migração de dados. Para reverter, restaure o deploy 1.4.10 sem limpar os dados.
## 1.4.10 — Importação de cadernos comentados (30/12/2026)

Em **Importar questões**, selecione os PDFs originais e clique em **Extrair questões**. O leitor reconhece cadernos com números e letras sem pontuação, folha de respostas, tabela de gabaritos e comentários numerados por alternativa. A revisão conserva o texto fornecido pelo PDF e sinaliza divergências entre a tabela e a resposta comentada. Confira as imagens e a classificação antes de salvar.

A correção vale para novas extrações. Cadernos salvos não são reprocessados. Sem alteração no banco ou na autenticação. Teste com `node tests/test-pdf-formats.mjs`. Para reverter, restaure a versão 1.4.9 sem limpar o armazenamento.

## 1.4.9 — Acervo AOCP com conferência de gabarito (29/12/2026)

- **193 adaptações ativas de 9 cadernos**: 127 novas e 66 anteriores mantidas. Todas têm enunciado próprio, cinco alternativas, comentário e referência de prova, cargo, tipo e número. Não são cópias das provas.
- Foram localizados 24 cadernos e seus documentos de gabarito. Para PMES 2018/2022, PMGO 2022, Polícia Penal DF 2022, João Pessoa 2021, IDEMA 2025, Joinville 2025 e UNIRIO 2026 foram registrados os gabaritos definitivos do tipo citado; duas respostas de UNIRIO não puderam ser lidas com segurança e permanecem bloqueadas. Para PMPE 2024, conferiu-se a lista publicada de anulações (11, 16, 19, 37, 40, 53), sem afirmar transcrição completa do gabarito em imagem. Os links para os documentos estão em Estudo Reverso → AOCP.
- 57 adaptações anteriores estão arquivadas para novos treinos, por falta de confirmação do tipo/versão final da fonte. Os 15 cadernos pendentes têm links e motivo da pendência; não se somam às 193 ativas. Foram bloqueadas referências com X (anuladas), sem resposta confirmada e questões antigas de segurança pública incompatíveis com a EC 142/2026 (PMES 2018 Q73 e Polícia Penal DF 2022 Q70). Não se presume que todo o acervo histórico da banca tenha sido encontrado nem que a conferência seja uma certificação jurídica exaustiva.
- Cobertura: Português 76, História de Pernambuco 10, Raciocínio Lógico 29, Informática 34, Direito Constitucional 28, Direitos Humanos e Legislação Extravagante 16. Níveis estimados: 32 fáceis, 106 médias e 55 difíceis. Simulados exclusivamente AOCP continuam exigindo quotas reais; quando não houver cobertura, o sistema informa a insuficiência (não inclui questões autorais silenciosamente).
- O filtro de adaptações aceita até 100 questões ou todas do recorte. Fontes retiradas não entram em sessões novas, revisões recomendadas ou sorteios de simulados. IDs, alternativas e letras das 123 adaptações anteriores permanecem iguais; tentativas, notas, sincronização e simulados salvos não são apagados. Cadernos de simulado já salvos podem manter a ordem/chave histórica após aviso.
- 24.733 itens de treino no recorte PMPE, incluindo as adaptações, catálogo e séries; 25.933 com séries constitucionais opcionais. Sem migração de banco ou novas dependências. Validação estrutural, unicidade de enunciados, teste de chaves e testes de navegação/offline.

## 1.4.8 — Exemplos diferentes no treino autoral

- Cada questão de funções de **que** e **se** destaca o termo na frase. O comentário explica o uso de cada exemplo após a resposta.
- Nos demais assuntos, os exercícios combinam leitura, problemas de cálculo, argumentos e associações. O treino pode retomar conceitos e comandos. O teste distingue a repetição da mesma frase da revisão de uma mesma regra.
- Ao iniciar um novo bloco, as cópias reconhecidas de exercícios de fábrica recebem o texto atualizado sem trocar o identificador. São preservados materiais pessoais, edições reconhecidas, sessões abertas, simulados salvos e as 123 adaptações com referência AOCP. Não há migração de banco.
- Para verificar a versão, execute `node tests/test-fresh.mjs` e `python tests/test-fresh-browser.py`. O primeiro verifica 24.663 itens PMPE mais 1.200 complementares, exemplos entre aspas do treino autoral de Português e conjuntos de referências. O segundo usa um perfil local de teste, reabre o bloco de Português e confere a questão 9 em tela de celular e offline. A auditoria automática não substitui revisão pedagógica individual.

## 1.4.7 — Treino com referência AOCP

- Em **Estudo Reverso → AOCP · Questões adaptadas**, filtre por prova, disciplina, assunto e dificuldade. Há 123 adaptações com referências distintas em 14 cadernos, cobrindo os 60 assuntos cadastrados. São 39 fáceis, 60 médias e 24 difíceis. As perguntas são novas e podem mudar dados, contexto, alternativas e gabarito em relação à inspiração. Os níveis são estimativas.
- Em **Simulado PMPE → Origem de questões**, escolha **Somente adaptações AOCP com fonte** para excluir os treinos autorais. As cotas mistas padrão permitem 60 questões, dez por grupo. Uma seleção inviável apresenta os quantitativos em falta. Consulte os PDFs originais após responder no Estudo Reverso. Links exigem internet e podem apontar para gabaritos preliminares ou arquivos com vários cargos.
- As referências ficam em `src/aocp-data.js`. O acervo é parcial. Os demais exercícios usam regras e conceitos autorais. As séries de assertivas foram reformuladas com V/F e identificação de itens corretos ou incorretos. Parte dos itens de cálculo e perguntas individuais anteriores conserva o enunciado. Há 6.363 itens de catálogo e 18.300 posições nas séries PMPE. Arquivo e conteúdo complementar ficam à parte.
- Histórico, IDs existentes, cadernos pessoais, importações e simulados gravados são preservados. As adaptações têm IDs independentes. As alternativas agora distinguem acentos. Não há mudança de banco, migração ou serviço pago. Para desfazer a publicação, restaure o deploy 1.4.6 ou reverta o merge. Isso preserva atividades já salvas.
- Verificações específicas com `node tests/test-aocp147.mjs` e `python tests/test-aocp147.py`. A verificação de unicidade compara enunciados completos. Não mede semelhança semântica nem certifica a dificuldade.

## 1.4.6 — Constitucional e Organização dos Poderes

- Em **Estudo Reverso → CF/88 → Organização dos Poderes**, o primeiro bloco mantém as posições 1 a 100. O segundo adiciona 101 a 200 em cada nível, com cinco etapas de 20 e contagem independente.
- O bloco adicional usa como referência as questões 48 a 50 da [prova de Soldado PMPE de 2024](https://arquivos.qconcursos.com/prova/arquivo_prova/155091/instituto-aocp-2024-pm-pe-soldado-da-policia-militar-prova.pdf) e os arts. 49, 60, 83, 92, 98, 101 e 104 da [CF](https://www2.camara.leg.br/legin/fed/consti/1988/constituicao-1988-5-outubro-1988-322142-normaatualizada-pl.html). A seleção segue os temas do edital e não prevê incidência futura.
- São 2.100 enunciados autorais no recorte constitucional e 16.200 nas outras séries do Estudo Reverso. Os casos combinam regras reutilizáveis, lacunas, avaliações e mudanças nos fatos. Fácil prioriza aplicação direta, médio se aproxima da banca com casos e ressalvas e difícil exige analisar mais condições. Os níveis são estimativas pedagógicas.
- As séries preservam IDs e histórico. Ao abrir um novo bloco, só o texto padrão reconhecido pode ser atualizado. São protegidos os itens alterados pelo estudante e os vinculados a simulados salvos. Resultados anteriores conservam os gabaritos registrados. Novas seleções do catálogo jurídico e do catálogo por nível de Constitucional também receberam variações.
- Validação com `node tests/test-variation.mjs` e `python tests/test-cf-browser.py`. Sem SQL ou serviço adicional. Para reverter a aplicação, restaure o deploy 1.4.5 ou reverta o merge. Isso não desfaz treinos gravados no dispositivo ou na nuvem.

## 1.4.5 — Treino por nível no estilo AOCP

- Em **Estudo Reverso**, escolha **Médio** ou **Difícil** nas séries por assunto ou na Constituição. Em **Simulado PMPE**, use o catálogo para selecionar exclusivamente o banco autoral atual. O banco pessoal pode incluir exercícios de edições anteriores.
- Médio trabalha interpretação, aplicação de regras e associação de situações. Difícil combina ressalvas, comandos negativos, assertivas e alternativas próximas. Em Raciocínio Lógico, há problemas com restrições sucessivas e probabilidade condicionada.
- A referência é o [caderno de Soldado PMPE, Instituto AOCP, 2024](https://arquivos.qconcursos.com/prova/arquivo_prova/155091/instituto-aocp-2024-pm-pe-soldado-da-policia-militar-prova.pdf), em especial os formatos de reescrita, equivalência, análise de casos e exceções. A dificuldade é uma estimativa pedagógica. O nível difícil visa superar levemente a referência. Os exercícios são variações autorais de regras, casos e conceitos, sem calibração estatística da banca.
- 7.980 variações por nível no conjunto de séries e catálogo classificado. Os 15.960 itens revisados têm IDs e contagem próprios. Cadernos pessoais, notas, edições, PDFs e tentativas anteriores permanecem associados aos itens antigos. Adicionar a nova edição de um catálogo já salvo pode ampliar o caderno. Fácil e arquivo misto do Título II preservados.
- Testes em `tests/test-aocp-edition.mjs`, `test-series.mjs`, `test-cf.mjs`, `test-cf-rights.mjs`, `test-legal-catalog.mjs` e `test-exam.mjs`. Sem migração. Para reverter, desfaça o merge e republique a versão 1.4.4 sem limpar o armazenamento.

## 1.4.4 — Entenda a questão

- A correção exibe até três conceitos detectados no enunciado, na resposta ou no comentário, com exemplos e distinções. O repertório local de 116 entradas cobre termos de Direito, Português, Informática, História de Pernambuco e Raciocínio Lógico. Os complementos são material de estudo e ficam separados da explicação da fonte.
- A revisão aponta divergências em sequências compatíveis e ajuda a conferir associações, lacunas e comandos negativos. No Estudo Reverso, após acerto seguro, abra **Ver gabarito comentado**. Os flashcards de questões mostram o complemento após revelar a resposta. A exportação inclui os conceitos apenas no gabarito comentado.
- Funciona offline, inclusive para cadernos existentes. Não altera PDFs originais, notas, gabaritos, banco de dados ou sincronização. A correspondência por termos pode deixar de reconhecer sinônimos ou selecionar um sentido inadequado. O sistema não deduz gabaritos ausentes.
- Verifique com `node tests/test-commentary.mjs`, `node tests/test-exam.mjs` e os testes de navegador. Para reverter, desfaça o merge desta versão e republique a 1.4.3 sem limpar o armazenamento.

## 1.4.3 — Gabaritos rápidos e comentados

- Em **Importar questões**, selecione novamente o PDF e use **Extrair questões**. Na revisão, **Ver gabarito** abre a página do comentário quando identificada. **Somente pendentes** destaca respostas ausentes ou divergentes. O leitor não modifica cadernos já salvos.
- O leitor conserva as linhas de gabaritos rápidos em várias colunas, reconhece etiquetas de questões inéditas e adaptadas, cruza a grade com o gabarito comentado e separa a alternativa impressa da justificativa mesmo com quebras de linha. Reconhece as seções de direitos sociais, nacionalidade e direitos políticos quando indicadas no cabeçalho de Direito Constitucional.
- Testes sintéticos em `node tests/test-review-table.mjs` e `node tests/test-pdf-formats.mjs`. No caderno digital de 75 questões, a conferência independente recuperou 75 gabaritos, 375 alternativas e 75 comentários. Os testes verificam fidelidade ao PDF. O conteúdo jurídico é o da fonte importada. Layouts inéditos e imagens digitalizadas ainda podem exigir revisão.
- Sem alteração no banco, autenticação ou sincronização. Para voltar à 1.4.2, reverta o merge da versão 1.4.3 e republique sem limpar o armazenamento.

## 1.4.2 — Título II em duas séries no Estudo Reverso

- Em **Estudo Reverso → Constituição Federal de 1988**, escolha **Art. 5º** ou **Arts. 6º a 16**. Cada série oferece 100 exercícios por nível, em cinco etapas de 20 ou numa sessão de 100.
- Os 300 exercícios dos arts. 6º a 16 combinam 60 regras e casos de aplicação. Há cinco alternativas, comandos de correta e incorreta, lacunas, análise de assertivas e sequências V/F. O comentário indica o dispositivo e explica a correção. São exercícios autorais inspirados no Instituto AOCP (Soldado PMPE 2024), com dificuldade estimada e conceitos recorrentes. Consulte o [texto constitucional](https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm) para conferir atualizações.
- As questões exclusivas do art. 5º conservam seus IDs e o progresso anterior. A série mista continua disponível em **Título II · série anterior e progresso**. O treino adaptativo do tópico amplo pode alternar as duas séries. Nenhuma migração ou alteração no Supabase.
- Validação com `node tests/test-cf-rights.mjs`, `node tests/test-cf.mjs` e `python tests/test-cf-browser.py`. A reconstrução automática dos gabaritos verifica a coerência interna, sem revisão jurídica independente.
- Para reverter, faça o revert do merge da versão 1.4.2 e publique novamente o build 1.4.1. Preserve o armazenamento local e o histórico.

## 1.4.1 — Foco constitucional no edital de Soldado PMPE

- Referência: [Edital 001/2026, Anexo II — Soldado QPMG, DOE/PE de 29/09/2026](https://www.agrobase.com.br/concursos/wp-content/uploads/sites/4/2026/12/PMPE-Edital.pdf#page=13). Recorte pedagógico por assunto, não intervalo oficial de artigos. Inclui títulos I–V até o art. 144, Funções Essenciais à Justiça (127–135) e jurisprudência relacionada. Arts. 17 (partidos), 34–36 (intervenção) e 43 (regiões) não são explicitados no programa e ficam na biblioteca; arts. 144-A/B foram acrescentados pela [EC 142/2026 de 03/12/2026](https://www2.camara.leg.br/legin/fed/emecon/2026/emendaconstitucional-142-3-dezembro-2026-800376-norma-pl.html), após a abertura, e ficam como consulta sujeita a confirmação da banca. O recorte não certifica o conteúdo de provas futuras nem resolve a questão temporal das emendas.
- **Lei Seca Verticalizada e Flashcards de conteúdo** abrem no foco PMPE. São 1.565 cartões de Constitucional (1.555 lacunas + 10 de jurisprudência) e 2.300 no total das seis matérias. Os outros 1.246 cartões, os nove títulos e os 283 artigos permanecem na biblioteca completa, acessível pelo seletor de escopo. Nenhum ID ou registro de leitura/revisão é apagado.
- **Estudo Reverso** apresenta as 1.500 questões autorais dos títulos I–V; as 1.200 dos títulos VI–IX estão em uma seção complementar recolhida. Seleção PMPE verifica metadados, assunto, referências explícitas (inclusive múltiplos artigos e intervalos) e exclui itens com dispositivos complementares. A classificação é conservadora: questões mistas ficam fora da seleção automática e disponíveis no banco pessoal. Textos importados sem referência completa dependem das etiquetas existentes, que podem ser revisadas pelo usuário.
- O recorte vale para plano diário e semanal, gerador PMPE, treino adaptativo, domínio por assunto, recomendações e revisões automáticas de Constitucional. O modo pessoal no Plano diário mantém acesso às revisões gerais; cadernos, erros, tentativas, sessões, estatísticas gerais e gabaritos existentes continuam intactos. Em Revisões, “Todas do banco” mostra inclusive as complementares.
- Sem mudança de banco de dados/autenticação, sem questões novas. Novos testes: `node tests/test-pmpe-scope.mjs`; testes de navegador de conteúdo e CF ampliados. Para reverter, reverta o PR ou restaure o deploy 1.4.0. Verifique as orientações da banca antes de considerar qualquer previsão de cobrança absoluta.

## 1.4.0 — Lei Seca Verticalizada, memória e método

- **Lei Seca Verticalizada:** navegação pelos nove títulos, capítulos, seções, artigos e dispositivos. A edição consolidada da Câmara dos Deputados foi consultada em 27/12/2026 e convertida por `scripts/prepare_cf_text.py` para `assets/cf-text-v1.js`. Contém 283 artigos numerados (incluindo artigos com sufixo) e 2.830 unidades de leitura, sem preâmbulo ou ADCT. Unidades revogadas são exibidas e excluídas dos cartões. A conferência da vigência continua necessária. [Fonte oficial](https://www2.camara.leg.br/legin/fed/consti/1988/constituicao-1988-5-outubro-1988-322142-normaatualizada-pl.html) e [Planalto](https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm).
- Art. 5º em 10 blocos temáticos, arts. 37 e 144 em cinco blocos; demais artigos em partes menores quando necessário. Leitura por dispositivo ou bloco, cobertura em percentagem, sugestão de continuidade e consulta da fonte. As questões são selecionadas pelas referências cadastradas no banco e nos catálogos. Alguns dispositivos ainda não possuem questão objetiva individual e a interface informa quando faltam itens.
- **Flashcards de conteúdo:** 3.546 cartões, incluindo 2.801 lacunas constitucionais, 10 cartões de jurisprudência constitucional, 180 de Português, 80 de História de PE, 40 de Raciocínio Lógico, 70 de Informática e 365 de Direitos Humanos e Legislação. As lacunas são geradas por regras textuais; os outros cartões reutilizam os conceitos e regras autorais do catálogo. Não são novas questões de múltipla escolha. Conteúdo complementar dos títulos VI a IX permanece identificado.
- Revisão por matéria, tópico, artigo e bloco, vencidos prioritários e blocos de 20 ou até 30 vencidos. Resposta oculta até revelar, autoavaliação em três níveis, intervalos de 1, 7, 14, 30 e 60 dias com retorno em um dia ao esquecer. Indicadores separados no Mapa de domínio e na tela inicial. Não altera estatísticas de resolução, anotações ou caderno de erros.
- **Método de estudo:** tabela da sessão de 60 minutos, rotina sugerida de quatro horas líquidas de segunda a sexta, roteiro de cinco dias para Art. 5º e atalhos para a prática.
- Questões cujo campo de referência cita artigo constitucional com emenda de 2026 recebem sinalização conservadora para conferência. O resultado continua sendo corrigido com o gabarito salvo. O texto integral não comprova a correção de toda questão antiga nem incorpora jurisprudência automaticamente.
- Os novos dados são campos opcionais do perfil `learning.contentRead` e `learning.contentCards`, isolados na conta e persistidos pelos mecanismos existentes. Nenhuma migração SQL. O texto e os cartões são disponibilizados pela aplicação e armazenados no cache offline; somente progresso é salvo por conta.
- Comandos específicos: `node tests/test-content.mjs`, `python tests/test-content-browser.py` e `node tests/test-shell.mjs`. A contagem, a unicidade dos IDs e a organização do texto foram verificadas por testes; os cartões autorais não receberam uma revisão jurídica integral. Para reverter, finalize a sessão, exporte o backup e restaure o deploy 1.3.1 ou reverta o PR. Os registros anteriores e os novos campos opcionais continuam preservados.

## 1.3.1 — Fontes legislativas

O monitor federal compara os registros públicos de cada norma na [API do Senado](https://legis.senado.leg.br/dadosabertos/api-docs/swagger-ui/index.html), incluindo publicações e referências de mudanças. Uma diferença pede conferência e não equivale a uma alteração comprovada do texto. A DUDH e o estatuto estadual usam as páginas do UNICEF e do governo de Pernambuco. A comparação local de trechos continua independente. Se precisar reverter apenas o monitor, restaure o deploy 1.3.0.

## 1.3.0 — Mapa de domínio e questões por assunto

- **Estudo Reverso → Outras matérias** reúne 54 assuntos e 162 séries de 100 variações, com etapas de 20 ou bloco completo. São 5.400 de Português, 2.400 de História de Pernambuco, 1.200 de Raciocínio Lógico, 2.100 de Informática e 5.100 de Direitos Humanos e Legislação Extravagante. As séries da CF/88 continuam separadas.
- São exercícios autorais gerados no aparelho com os pares de conceitos e regras jurídicas do catálogo, além de problemas de conjuntos, contagem e probabilidade calculados. Cada exercício de associação usa de três a cinco pares do respectivo assunto. Os conceitos se repetem e o nível é estimado. Somente os itens iniciados entram no banco. Os comentários explicam relações, cálculos e regras. A validação automática reconstrói as respostas segundo a matriz, sem certificar a precisão de todos os conceitos jurídicos.
- **Mapa de domínio** mostra desempenho por matéria, assunto e dispositivo citado. A nota é uma heurística, com peso por nível, tempo e recência da última resposta por questão. Chutes valem zero no indicador. Com pelo menos três primeiras respostas e três repetições, 75% de acertos seguros nas repetições e diferença de pelo menos 30 pontos percentuais, aparece um alerta de possível memorização. O treino recalcula o nível entre blocos de até dez e prioriza exercícios ainda não respondidos. O painel leva em conta os tópicos reconhecidos do edital. Artigos compartilhados recebem o resultado da questão inteira.
- **Legislação** compara a página oficial sob demanda. A primeira consulta salva uma assinatura. Uma diferença sinaliza o diploma inteiro em Qualidade e nos flashcards vinculados. Compare a fonte antes de confirmar a mudança. Diferenças editoriais podem gerar alertas. Nenhum gabarito é substituído. Qualidade também sinaliza divergência entre letra e comentário iniciado por “Gabarito”.
- A função Vercel em `api/legislacao.js` recebe apenas a chave do diploma, consulta uma lista fixa de 14 fontes públicas e pode usar cache de uma hora. Não recebe PDFs, textos colados, tokens do Supabase ou histórico. Está sujeita às cotas da hospedagem e à disponibilidade de cada fonte. Em hospedagem estática, offline ou com erro na fonte, compare o mesmo trecho colado em duas datas. Essa referência é independente da consulta online. Somente as assinaturas e datas ficam no perfil.
- **Mapa de domínio → Armazenamento e sincronização** mostra o estado da sincronização, permite medir o JSON da conta e estima o uso local do site quando o navegador permite. Cotas do Supabase são registradas manualmente em MB a partir de Usage, com aviso em 80%. Nenhuma credencial administrativa, serviço pago novo ou migração SQL.
- Testes específicos com `node tests/test-series.mjs`, `node tests/test-monitor.mjs` e `python tests/test-series-browser.py` com Chromium e Playwright. Para reverter, finalize o bloco, exporte um backup e restaure o deploy 1.2 ou reverta o PR. O banco, a autenticação, os registros de questões e os históricos continuam no formato anterior.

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
