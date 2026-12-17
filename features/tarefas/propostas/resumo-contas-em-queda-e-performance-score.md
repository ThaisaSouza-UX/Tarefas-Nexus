# Resumo: contas em queda e Performance Score (análise de possibilidade)

Análise da Sally (UX), de 14/12/2026. **Não é decisão e não altera tela nem PRD.** Responde a uma pergunta: dá para mostrar, na aba Resumo da tela de Tarefas, as contas em queda e o Performance Score, por projeto ou geral da carteira?

**Resposta curta:** dá para desenhar, mas **hoje não dá para entregar o que foi pedido**, porque faltam três coisas que nenhum documento define: como se calcula o Performance Score de uma conta, o que é "queda" e de onde vêm os dados. Dá para entregar agora uma versão que **não depende de nenhuma dessas definições** (veja a Opção C) e deixar o resto para depois delas.

## O que já existe

| Assunto | O que os documentos e o protótipo dizem | Onde |
|---|---|---|
| Resumo hoje | Três cartões: Progresso (concluídas, em dia, atrasadas), Por situação e Prazos dos próximos dias. Tudo conta **tarefas** da visão escolhida e do pipeline escolhido. Nenhum número é sobre conta. | Canvas (`Main`), PRD de Tarefas RF-01 |
| Performance Score no NestOps | Nota por conta (ex.: 6,4%) e **média da carteira** no Calendário. A média usa só as contas que aparecem na tela (muda com semana e filtros); conta sem nota fica de fora. Há filtro por faixa (mínimo e máximo). | `features/tarefas/nestops/00-estrutura-atual-nestops.md` §5.3 e §5.5 |
| Cálculo do score | **Em aberto**: a dica explica a média, não a nota de cada conta; o cálculo roda no back-end e não é visível. | mesmo documento, perguntas abertas; `01-investigacao-codigo-nestops.md` |
| No NestCRM | Performance Score **ainda não existe**. | `01-investigacao-codigo-nestops.md` |
| Calendário da carteira com score | Marcado como **não coberto** no canvas. | `geral/analise-do-projeto-2026-12-07.md` |
| Risco e pontuação | O PRD diz: "Não existe pontuação nem nível de risco". O Health Score ficou **no canvas** como condição de automação, por decisão de 07/12, mas o PRD ainda não foi alterado. | PRD principal; `features/automacoes/propostas/condicoes-de-automacao.md` |
| Queda | "Queda de faturamento acima de X%" aparece como pedido provável, **depende da integração com os marketplaces, que não tem versão no PRD**. Não há série histórica de nota ou de faturamento no protótipo. | `features/automacoes/propostas/automacoes-campos-condicoes.md` |
| NestOps: risco | A conta tem a marca de "em risco" (`is_at_risk`), vinda do churn. | `01-investigacao-codigo-nestops.md` |

Duas notas escritas parecidas **não são a mesma coisa**: o Performance Score do NestOps (por conta, em %), o Health Score das automações (0 a 5) e o HealthScore da ficha do participante em Eventos (0 a 100). Hoje há três escalas para ideias vizinhas.

## O que falta para entregar

1. **Definição do Performance Score:** fontes, período, pesos, escala (% ou 0 a 10).
2. **Definição de "queda":** queda de quantos pontos, comparada com qual período (semana anterior? mês?), e o que acontece com conta nova ou sem nota.
3. **Dado e histórico:** sem histórico de nota não há "queda", só "nota baixa". O histórico depende do back-end e, se vier de faturamento, da integração com os marketplaces.
4. **Decisão sobre o PRD:** o PRD diz que não há pontuação. Mostrar score no Resumo reabre essa decisão; a mudança tem de ser listada e aprovada antes (seção, texto atual e texto proposto).
5. **Escopo da tela:** o Resumo é por pipeline (um setor por vez) e fala de tarefas; score e queda são da **conta** e atravessam setores. Falta decidir se o Resumo passa a falar de conta.

## Riscos de UX

- **Mistura de assuntos:** o Resumo responde "como está o meu trabalho". Score e queda respondem "como estão os meus clientes". Juntar os dois sem separar enfraquece os dois.
- **Número sem sentido:** "6,4%" e "0,0%" no NestOps não dizem se é bom ou ruim. Sem faixa e sem meta, a média da carteira vira decoração.
- **Média esconde queda:** uma média da carteira quase não se mexe quando poucas contas caem muito. Quem precisa agir precisa da **lista**, não da média.
- **Escopo trocado:** a pessoa está no pipeline Operações e vê a média da carteira inteira, ou o inverso. Rótulo e escopo precisam estar visíveis ("Carteira inteira" ou "Operações").
- **Cor sozinha:** alerta só em vermelho e verde falha para quem não distingue as cores. Precisa de texto e ícone.
- **Quem vê o quê:** a carteira de cada pessoa tem limite de acesso. O Resumo não pode mostrar contas de outros.
- **Alerta sem ação:** cada número tem de levar a uma lista (a Lista já filtra por conta). Contas em queda sem "o que fazer" só geram ansiedade.
- **Estado vazio e novo:** conta sem nota, conta nova e carteira sem queda precisam de texto próprio, não de zero.

## Opções

| Opção | O que o Resumo mostra | Precisa de | Prós | Contras |
|---|---|---|---|---|
| **A. Média do score** | Cartão "Performance Score" com a média das contas da visão, a faixa e quantas contas ficaram de fora. | Score definido e existente. | Replica o que o time já conhece do NestOps. | Média esconde a queda; reabre a decisão do PRD. |
| **B. Contas em queda** | Cartão com as 5 contas que mais caíram, a variação e o link para a Lista da conta. | Score + histórico + regra de queda. | É o que dá ação. | Depende de tudo que falta. |
| **C. Contas que pedem atenção (sem score)** | Cartão com as contas que têm mais tarefas atrasadas ou prazo vencendo, clicando abre a Lista da conta. | **Nada novo**: usa os dados de tarefas que o Resumo já tem. | Entrega valor agora, segue a visão e o pipeline, sem reabrir o PRD. | Não é "queda" nem score; o nome precisa ser honesto. |
| **D. Tela própria da carteira** | Score, queda e saúde das contas fora do Resumo (por exemplo, na Carteira de clientes ou no Calendário da carteira). | Score + histórico. | Separa trabalho de cliente. | É outro módulo; sai do escopo de Tarefas. |

**Por projeto ou geral:** o Resumo já segue o seletor de visão e o pipeline. "Geral da carteira" é a visão sem filtro; "por projeto" exige agrupar por conta, que a Lista já faz ("Por conta"). Não precisa de um seletor novo, só de rótulo claro do escopo.

## Recomendação da Sally

1. **Agora (se quiser algo no Resumo):** Opção C, com o nome **"Contas que pedem atenção"** e a regra escrita no próprio cartão ("contas com mais tarefas atrasadas nesta visão"). Não usa a palavra queda nem a palavra score.
2. **Depois das definições:** Opção B, **antes** da A. A lista de contas em queda é o que ajuda a agir. A média, se vier, vai como detalhe do cartão, não como número principal.
3. **Se o score for central para o time:** Opção D, com a conversa de produto sobre o PRD. O Resumo de Tarefas continua sendo sobre tarefas.

Cada card novo seguiria o que o Resumo já faz: contar sobre a visão escolhida, abrir a Lista filtrada ao clicar e mostrar o escopo no título.

## Perguntas para você

1. O que o time chama de "conta em queda": nota que cai, faturamento que cai ou conta "em risco" do churn?
2. O Performance Score do NestOps é o que o time quer ver aqui, ou o Health Score? Os dois têm escalas e donos diferentes.
3. A pessoa precisa ver a carteira inteira ou só a dela e as do pipeline em que está?
4. Posso listar a mudança do PRD (seção, texto atual e texto proposto) para você aprovar, se o caminho for B ou A?

## Fontes lidas

`features/tarefas/nestops/00-estrutura-atual-nestops.md`, `features/tarefas/nestops/01-investigacao-codigo-nestops.md`, `features/automacoes/propostas/automacoes-campos-condicoes.md`, `features/automacoes/propostas/condicoes-de-automacao.md`, `geral/analise-do-projeto-2026-12-07.md`, `features/tarefas/prd/prd-tarefas.md`, PRD principal (apenas a regra sobre pontuação e risco) e o código da aba Resumo do canvas. Não consultei o NestOps ao vivo, e o cálculo do score segue desconhecido.
