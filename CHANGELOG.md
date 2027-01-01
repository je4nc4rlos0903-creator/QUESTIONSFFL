# Histórico de versões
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


## 1.0.0 — plataforma de estudo

- Plano adaptativo, rotina diária/semanal, edital verticalizado com indicadores por tema e escopo pessoal.
- Simulado semanal sob demanda, priorização de temas fracos, preservação das cotas.
- Revisão automática opcional, flashcards de erros, motivos pessoais, comparação semanal.
- Triagem não destrutiva de qualidade, sinalizações, biblioteca de 14 diplomas e 350 paráfrases, textos legais e notas pessoais offline.
- Busca por lei e artigo, PDF de cadernos filtrados, diagnóstico de importação, melhorias conservadoras de leitura, OCR com recuperação.
- PWA, verificação de backup, otimizações de banco e sincronização, compatibilidade com 6.240 questões e dados existentes. Sem alteração SQL/RLS; sem nova dependência externa, validação jurídica automática ou promessa de OCR infalível.

## 0.17.0 — Bancos jurídicos por diploma

- 4.200 exercícios autorais novos: 14 diplomas, 100 por cada dificuldade; 6.240 questões prontas ao todo.
- Seleção individual de lei e nível, cadernos estáveis, fundamentação e classificação por dispositivo; não sobrescreve questões ou notas existentes.
- Gerador PMPE inclui o novo catálogo por nível e usa IDs dos objetivos para diversidade.
- Sem alteração na autenticação, no banco de nuvem, na importação de PDFs ou em dados pessoais.


## 0.16.0 — simulados PMPE / AOCP, níveis e exportação local

- Gerador de 60 objetivas no padrão dos seis grupos do edital (10 por grupo), quantidades ajustáveis, fácil/média/difícil/mista, proporção configurável, cronômetro, variedade de temas e perfil aproximado do caderno de 2024. Cotas de dificuldade estritas; desvios temáticos explicitados. Gerar não altera dados pessoais.
- 540 novos exercícios autorais, 30 por dificuldade e grupo (90/grupo), gabarito e comentário, classificação por matéria/assunto e subassunto. Total: 2.040 questões prontas. As antigas mantêm conteúdo e dificuldade original. Níveis pedagógicos, sem calibração psicométrica nem revisão jurídica profissional; exercícios sobre conjuntos de objetivos recorrentes com formatos variados, não itens oficiais.
- PDF A4 direto do navegador, capa, duas colunas, cartão-resposta, gabarito comentado separado; mesmos itens/ordem no caderno salvo e resolução. Letras/símbolos por fonte local, anexos PNG/JPEG; erro explícito se caractere não suportado. Recursos versionados no shell, exportação offline após cache. Não envia questões ao exterior.
- Testes: 540 enunciados únicos, 30 itens/nível/grupo, distribuição de letras, 96 simulações, cotas personalizadas, insuficiência/deduplicação e ausência de mutação; geração e extração de três PDFs; navegador desktop/mobile, ordem, persistência, cartão sem correção prévia e exportação offline. Regresso dos 18 PDFs privados (5.109 registros, 5.104 gabaritos identificados, pendências antigas preservadas), importação, histórico, nuvem simulada, classificação e shell.
- Sem alteração de credenciais, banco, autenticação, RLS, OCR ou parser. Nenhum PDF privado no Git. Reverter PR e manter registros existentes; o cache volta à versão anterior no reload.

## 0.15.0 — gabaritos comentados e classificação de legislação

- Corrige a leitura de linhas de tabela com número, letra e resumo juntos; mantém formatos com número/letra centralizados, identifica comentário completo pelo alinhamento e separa fontes de gabarito, inclusive arquivos separados. Conflitos, múltiplas respostas e OCR de baixa confiança permanecem pendentes.
- Sete títulos legais reconhecidos pela capa ou nome exato do PDF, classificados em Legislação Específica e assunto correspondente. Metadados manuais preservados.
- Contagem de gabaritos por PDF/lote e atalho para a página do gabarito integrado na revisão. Nenhuma alteração silenciosa de registros já publicados.
- Lote novo: 7 PDFs, 322 páginas, 700 questões, 3.500 alternativas, 700 letras e 700 comentários conferidos de forma independente com Poppler, nenhuma pendência estrutural/classificação/gabarito. Gabarito separado testado também com as páginas de revisão dos sete PDFs. Publicação simulada e Chromium offline (390×844) de 7 cadernos, 698 questões únicas após reaproveitamento de duas idênticas; link da página original e persistência na recarga verificados. Regressão anterior: 11 PDFs, 4.409 registros, 4.408 completos, 4.404 gabaritos inequívocos.
- Sem mudança de schema, autenticação, RLS, OCR ou Storage. Nenhum PDF privado no Git; reverter o PR restaura v0.14 sem apagar dados.

## 0.14.0 — OCR local e cartão-resposta

- OCR local em português para páginas escaneadas e fotos, automático/reforçado/desligado; contraste, deskew, retry limitado, carregamento sob demanda, cancelamento e cache offline dos recursos versionados. Preserva o leitor digital e fluxo de revisão de PDFs anteriores. Gabaritos de baixa confiança não são aprovados automaticamente; OCR em texto/fórmulas/imagens complexas continua exigindo conferência.
- Cartão-resposta A–E/Certo-Errado em sessão ou na configuração inicial, navegação em páginas de 50, marcação/limpeza, atalhos, retorno às questões e retomada. Correção só na entrega, erros filtrados no boletim e registrados no caderno de erros. Tentativas corrigidas no Modo Estudo antes da mudança são preservadas e não duplicadas.
- Regressão digital local com 11 PDFs: 4.409 registros, 4.408 completos, 4.404 gabaritos inequívocos conferidos. Validação do parser, importação em lote, caderno de erros, catálogo, sincronização simulada e shell.
- Teste Chromium real (390 × 844): três enunciados e 15 alternativas extraídos de PDF escaneado, repetidos a partir de foto inclinada offline após cache. Dois dos três gabaritos explícitos foram associados corretamente em ambas as importações; a terceira letra ficou pendente e foi confirmada manualmente antes da publicação local. Matriz horizontal esparsa de três letras testada separadamente não forneceu pares seguros. Cartão após resposta no Modo Estudo, salvar/retomar offline e entrega com três tentativas (sem duplicação) e um erro confirmado. Não foram testados dispositivos físicos ou contas de produção.
- Sem nova tabela ou mudança de login, RLS, cobrança ou Storage. Sem APIs de OCR externas. Reverter o PR restaura os recursos anteriores; dados publicados permanecem compatíveis. Nenhuma prova particular incluída.

## 0.13.0 — reconhecimento reforçado de questões e gabaritos

- Detecção de questões numeradas com ou sem pontuação, números isolados, alternativas simples, entre parênteses ou circuladas, itens de julgamento C/E sem alternativas impressas, textos-base e provas em colunas. Preserva os leitores de apostilas extensas e cartões comentados.
- Gabaritos em pares compactos, listas, CSV, matrizes horizontais/verticais, faixas de números, tabelas em várias colunas, V/F, C/E e anulações. Leitura geométrica de gabarito separado, seleção de versão identificada e prioridade para definitivo sobre preliminar. Respostas divergentes, subitens, alternativas incompatíveis e conflitos entre gabarito separado e integrado são encaminhados à revisão.
- Recuperação conservadora de opções órfãs no fim de apostila quando há número correspondente no gabarito; item sem enunciado fica incompleto e impede publicação até revisão. Sem inventar texto ou resposta.
- 26 casos sintéticos de gabarito e integração com PDF.js em PDFs gerados localmente. Amostras tabulares públicas de FGV e AOCP também verificadas no parser textual. Referências e formas de reprodução no README; os PDFs públicos não foram baixados diretamente no ambiente de teste.
- Lote dos 11 PDFs particulares: 4.409 registros, 4.408 estruturalmente completos, 4.404 gabaritos inequívocos conferidos independentemente com Poppler, inclusive 2 anulações. Uma questão sem enunciado e cinco gabaritos com múltiplas respostas/subitens, preservados para revisão. A publicação incompleta foi bloqueada no teste. Outros motivos de revisão continuam disponíveis (classificação/confiança).
- Sem OCR novo ou reconhecimento automático de imagens/fórmulas sem texto. Cache 0.13.0, sem mudança de schema, autenticação ou RLS. Reverter o PR restaura a versão anterior; nenhum PDF privado incluído.


## 0.12.0 — importação de vários PDFs e revisão de pendências

- Seleção/arraste de até 40 PDFs, extração sequencial local e revisão por arquivo, com gabarito e classificação independentes. Apenas o PDF em revisão é mantido aberto; publicação de todos os cadernos em sequência, mantendo progresso após falha de gravação.
- Filtro de pendências com motivo indicado, navegação restrita ao filtro, gabarito separado por documento e filtro de questões agendadas com erro na revisão espaçada.
- Teste dos oito PDFs de Informática: 800 questões, 4.000 alternativas, 800 gabaritos comparados com Poppler, 800 comentários e oito temas; publicação em armazenamento simulado de 8 cadernos de 100 questões. Testes de falha, reuso, seleção e revisão sintéticos.
- Shell 0.12.0, sem mudanças de banco, autenticação ou RLS. Nenhum PDF privado incorporado. Reverter o PR restaura a versão anterior; cadernos publicados continuam compatíveis.

## 0.11.0 — cobertura completa inicial do edital PMPE

- 1.200 novas questões autorais A–E, 20 por cada um dos 60 tópicos distintos do Edital 001/2026, com 10 conceitos/casos por tópico testados nas duas direções. Preserva as 300 anteriores, total de 1.500. Inclui questões sobre jurisprudência, RAID e temas antes sem cobertura. Referências de legislação e jurisprudência no conteúdo; exercícios didáticos simplificados, não questões oficiais, sem validação jurídica individual especializada.
- Banco pronto selecionável por disciplina, assunto, lote complementar ou total. IDs estáveis, reutilização de questões existentes e proteção de gabaritos, notas e tentativas. Não importa automaticamente para contas privadas.
- Classificador local: sinais específicos de temas, títulos exatos no PDF, análise de enunciado e evidência do gabarito/comentário. A reanálise dos campos vazios ou divergentes mantém a política de revisão de 48h; sem IA externa, sem OCR novo. Alterações manuais preservadas.
- Testes de cobertura estrutural, respostas e alternativas, reimportação, amostras independentes das disciplinas, oito PDFs de Informática com 800 questões e regressão de caderno de erros, importação, simulado, nuvem simulada e shell.
- Shell 0.11.0. Sem mudanças no esquema, login ou RLS. Reverter este PR restaura o código anterior; questões já importadas continuam como registros normais no banco do usuário.

## 0.10.0 — cadernos de erros inteligentes

- Histórico de erros, pendentes, recuperadas e dúvidas, com filtros combinados, agrupamentos, paginação e ordenação por recorrência. Cadernos dinâmicos ou fixos salvos sem duplicar questões.
- Índice de tentativas em memória para contagens, agrupamentos e estatísticas; nenhum dado histórico apagado. Datas locais e distinção entre erro e resposta sem correção.
- Testes automatizados de estudo, simulado, refazer, recuperação, dúvidas, data, filtros, cadernos, sincronização simulada e carga de 10.000 questões / 30.000 tentativas.
- Shell 0.10.0, sem migração, alterações de autenticação ou RLS. Reverter o PR restaura o código anterior; os cadernos dinâmicos possuem IDs de referência para versões anteriores.

## 0.9.0 — importação de cadernos comentados de Informática

- Leitura de cabeçalhos numerados de questões adaptadas e autorais, preservação das referências impressas e extração do gabarito e comentários em tabela usando coordenadas do PDF. Ignora a folha de respostas e os resumos finais.
- Detecção dos oito assuntos pelos títulos, e reconhecimento de RAID em enunciados/comentários, sem modificar classificações já preenchidas na reanálise.
- Testes locais com oito PDFs privados: 800 questões, 4.000 alternativas, 800 gabaritos conferidos com Poppler e 800 comentários. Regresso com as apostilas anteriores. Nenhum material privado incluído.
- Shell 0.9.0, sem migração ou mudanças de autenticação, RLS ou histórico. Reverter este PR restaura o código anterior sem apagar os dados.

## 0.8.0 — catálogo PMPE e reanálise a cada 48h

- Banco inicial de 300 questões autorais comentadas (50 por disciplina do edital de Soldado 001/2026), categorizadas por assunto; catálogo offline, adição por disciplina/assunto ou pacote e cadernos idempotentes.
- Mapa de 60 tópicos distintos do edital, com contagem de questões prontas e questões pessoais reconhecidas, sem fingir cobertura completa de 50 por tópico.
- Classificação por termos específicos do edital, cabeçalho, enunciado, alternativa correta indicada pelo gabarito e comentário; menor influência de distratores. Reanálise periódica local e aplicação opcional de campos vazios de alta confiança, preservando campos existentes e edições manuais.
- Links do edital e portal oficial da banca, sem scraping de provas ou publicação de PDFs privados.
- Rebuild do shell 0.8.0, sem mudanças na autenticação, nas políticas de acesso, no esquema do Supabase ou nos dados da conta.

## 0.7.0 — organização, simulados mistos e boletim por matéria

- Corrige a estrutura encontrada na branch principal: o HTML e o service worker procuravam os arquivos v06 em `assets/`, enquanto eles estavam na raiz. O build agora gera diretamente no diretório publicado; manteve-se a organização estática. Os assets anteriores continuam em `assets/` por compatibilidade.
- Inclui fontes modulares equivalentes à referência 0.6, script de build, testes e SQL de referência (nenhuma migração necessária). O bundle fixo PDF.js segue sem alteração.
- Novo botão **Simulado misto** no banco; preserva filtros e modos existentes. Oferece distribuição equilibrada e opção de priorizar não resolvidas ou revisões vencidas, erros/dúvidas e dificuldades. A distribuição não corresponde automaticamente a pesos de um edital.
- Boletim por disciplina, com total, acertos, erros, sem correção, em branco e taxa baseada em respostas corrigidas. Novos boletins guardam a disciplina no momento da sessão; nos antigos, se disponível, mostra a disciplina atual. Refazer erros desta sessão não apaga histórico.
- Consultas de status e IDs dos cadernos usam registros indexados em memória por operação, sem mudar o modelo dos dados.
- Atualização do cache da aplicação (v0.7.0); instalação busca recursos sem cache HTTP antigo; fallback quando a navegação falha no servidor, restrito à raiz/index do aplicativo. Não são armazenados recursos privados no cache do service worker.

### Fundamentação e decisões

- John Dunlosky, *Strengthening the Student Toolbox* (2013), revisão de estratégias de estudo: https://www.aft.org/sites/default/files/media/2014/dunlosky.pdf. Prática de recuperação e espaçamento são estratégias úteis; misturar tipos de problema pode ajudar, conforme objetivo e contexto. Por isso o equilíbrio é opcional, sem substituir resolução por assuntos.
- Carvalho & Goldstone, *When Does Interleaving Practice Improve Learning?* (2019), https://doi.org/10.1017/9781108235631.017.
- GitHub Pages, documentação sobre diretório publicado e .nojekyll: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site.

### Validação local antes da integração

- Build reproduzível, sintaxe JS, links de recursos, shell/service worker simulado, seleção em banco de 10.000 registros, resultados e filtros: aprovados.
- Parser, importação texto/JSON/CSV, deduplicação, classificação e PDF de demonstração: aprovados.
- PDFs de regressão particulares, executados localmente e não incluídos: Artigo 5º (100 questões, 100 gabaritos, 500 alternativas); apostila extensa (711 páginas, 2.499 questões/gabaritos); Português (103 páginas, 1.009 questões, 1.004 gabaritos). Mantido o baseline, sem inventar conteúdo ausente.
- Sincronização com backend simulado (2.500 registros, conflito, isolamento, offline, PDF e refresh): aprovado.
- Teste de navegador preparado, mas o executável Chromium não está disponível neste ambiente. Necessário confirmar em navegador real, inclusive offline/reload e mobile; Supabase real e produção Vercel não foram alterados nem testados. Sem OCR ou IA nesta versão.

### Reversão

Reverta o commit de integração do PR na branch principal. O banco, IDs, chaves IndexedDB, projeto Supabase e código de autenticação não foram modificados. A estrutura estática v06 corrigida está preservada em assets; se for necessário restaurar somente a versão anterior da aplicação, aponte HTML/SW para os recursos v06, use uma nova versão de cache e valide. Não limpe IndexedDB.
