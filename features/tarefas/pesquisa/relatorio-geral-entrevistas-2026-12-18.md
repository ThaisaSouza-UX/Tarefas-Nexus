---
title: "Tarefas — relatório geral das entrevistas"
status: draft
created: "2026-12-18"
sources:
  - "features/tarefas/_privado/entrevistas/ (sete transcrições, privadas)"
substitui_parcialmente: "sintese-entrevistas-2026-12-15.md (que cobria só duas conversas)"
---

# Tarefas — relatório geral das entrevistas

## Como ler

Sete conversas, com dez pessoas. Os nomes não aparecem porque o repositório é público.

| Código | Quem (papel) | Formato |
|---|---|---|
| E1 | Dois gestores de performance (Santos) | Dupla. Uso de hoje + demonstração |
| E2 | Líder de operação (acompanha a produtividade da equipe) | Uso de hoje + demonstração |
| E3 | Líder em São Paulo (usa muito o gerenciador de tarefas e os tickets) | Pedidos dele + demonstração |
| E4 | Liderança e analista do Listing | Uso de hoje + demonstração |
| E5 | Líder de squad (reunião semanal com gestores, Performance Score) | Uso de hoje + demonstração |
| E6 | Assessor (cerca de 45 contas), também com atividades de gestor | Dores de hoje + demonstração |
| E7 | Assessora da linha de frente, ex-gestora (cerca de 60 contas; organiza os pedidos ao gestor no Trello) | Uso de hoje + demonstração |

**Limites:** as transcrições são automáticas e têm muitos erros. Algumas citações foram reconstruídas pelo sentido. Todas as conversas terminaram mostrando a proposta, e isso puxa para a concordância. A amostra é quase toda de liderança. Há **dois assessores** (E6 e E7, esta indicada por E2), e os dois têm experiência como gestores. Ainda é pouco para representar os assessores.

---

## 1. Resumo

1. **A dor número um é o cronômetro de 1min30 e a janelinha do timer.** Apareceu nas sete conversas. Ele trava quem faz tarefas rápidas, a janela não fecha e volta, e o pessoal acaba juntando os Brians para enviar no fim do dia. Com isso, a métrica de tempo que o cronômetro deveria gerar sai falsa (E2).
2. **Os 100% semanais são inflados pelo "dono interno".** Quando a tarefa não se aplica (seller sem Full, com PriceBot ou que pediu para não mexer), ela fica na lista e alguém precisa dar "dono interno" para fechar o percentual. Tirar a tarefa da recorrência é difícil. O resultado são métricas imprecisas e tempo perdido (E1, E2, E5).
3. **A priorização acontece fora do Nest.** Contas em queda ou platô, risco de churn, vencimento e reunião do assessor, tempo sem atendimento (no Listing): tudo isso vai para planilhas (uma por dia, a fila do Listing, uma planilha gerada por IA). Todos os perfis pediram ver isso **dentro** de Tarefas.
4. **O contexto da conta está espalhado.** Para saber o que fazer, a pessoa consulta o log da semana anterior, o painel da conta, o Obsidian ou o Notion. A tela de Estratégia existe, mas está "escondida" e quase ninguém usa (E1, E2).
5. **A liderança quer uma visão de equipe sem montar filtros.** Comparar pessoas, ver por tipo de tarefa, por dia e por período, e ter o histórico do Performance Score (E2, E4, E5).
6. **O ticket é útil, mas mal construído.** Prazo só em "urgente / 1 / 5 dias", obrigação de ter uma conta, sem multiconta, e o formulário perde tudo se a pessoa clica fora (E1, E3, E5).
7. **A reação à proposta foi positiva em todas as conversas.** Os pontos mais elogiados: o ticket virar tarefa, prazo por data, pausar ou tirar a tarefa da recorrência, o Resumo levar direto ao "hoje" filtrado, as anotações vinculadas e as sugestões de Ads dentro da tarefa. Também vieram ajustes concretos (seção 6).

---

## 2. Necessidades (o que as pessoas precisam conseguir fazer)

| # | Necessidade | Quem | Hoje é feito em |
|---|---|---|---|
| N1 | Saber **o que fazer hoje e nesta semana, e em que ordem** | E1, E2, E4, E5, E6 | Planilha por dia, fila do Listing, planilha gerada por IA a partir da agenda do assessor |
| N2 | Ver o **contexto da conta** ao lado da tarefa: estratégia, PriceBot, Full, ROAS, o que foi feito na semana passada e o motivo de cada "dono interno" | E1, E2, E4 | Log de atividades, painel da conta, Obsidian/Notion, texto livre no registro interno |
| N3 | **Acompanhar a equipe**: % por pessoa, comparativo, por tipo (Full, Promoção, Ads), por dia, por período | E2, E4, E5 | Filtrar pessoa por pessoa, tirar o Listing na mão, documento paralelo (E4) |
| N4 | **Pedir trabalho** a outra pessoa com prazo e acompanhar o pedido | E1, E3, E4, E5 | Ticket, Slack, conversa ao vivo |
| N5 | **Separar as tarefas por função** (assessor, gestor, Listing/designer) | E3, E4, E2 | Filtro por tag, e as tarefas "sem tipo" ficam sem dono |
| N6 | **Registrar e encontrar a comunicação** entre gestor, assessor e Listing | E2, E3, E4 | Slack (pesado, informação se perde), mesa ao lado |
| N7 | **Montar o Brian rápido** com padrão e anotações feitas durante a tarefa | E1, E4, E6 | Bloco de notas, Word, copiar e colar |
| N8 | **Ajustar a recorrência por conta** (sem Full, Full mensal, seller que pausou) | E1, E5, E3 | Gerenciador de tarefas, pouco intuitivo, ou "dono interno" toda semana |

---

## 3. Dores e reclamações

Ordenadas por quantas conversas trouxeram cada uma.

### 3.1 Cronômetro de 1min30 e janela do timer (7 de 7)
- A espera de 1min30 trava tarefas que levam segundos: só avisar o seller, Full já feito, tirar banners de 700 contas (E1, E4).
- Durante a espera a pessoa abre outra conta, se dispersa, e o "1min30 vira 15 minutos" (E1).
- A janelinha "não fecha no X", volta quando a pessoa sai e entra na tela e às vezes prende o Alt+Tab (E1, E3, E6).
- **Efeito colateral:** muitos guardam os Brians e enviam todos no fim do dia. O tempo registrado sai de ~1 min e não serve como métrica (E2). E4 diz que o ideal é "fazer a tarefa, mandar o Brian".
- Quem trabalha com o bloco de notas termina a promoção e já segue para Ads; o cronômetro quebra esse ritmo e "a métrica veio poluída" (E7).
- Ideias que surgiram: só medir a partir de X minutos (E1), botão "não mostrar mais" (E3), descartar os extremos na média (isso já é feito hoje, E1).

### 3.2 Tarefa que não se aplica precisa de "dono interno" (3 de 6, forte)
- Seller sem Full, com PriceBot ou que pediu para não mexer: a tarefa volta toda semana (E1, E5).
- Isso "atrapalha a precisão" de quantas tarefas são reais (E1) e pesa no indicador de qualidade de tarefas (E5).
- Tirar a tarefa da recorrência no gerenciador é "meio complicado de enxergar" (E5) e muitos "só dão done para não ter que ir lá" (relato em E2).
- Para guardar o motivo, o gestor escreve um texto padrão no registro interno ("não tem Full", "combinado com o assessor") (E1).

### 3.3 Priorização manual e fora do sistema (5 de 6)
- Na segunda-feira, a "correção de rota" é cruzada à mão com a planilha da semana (E1, E2).
- A planilha da IA não considera queda, faturamento nem a reunião do assessor. Quando a reunião é na quinta, a conta cai na segunda seguinte e não dá 7 dias para otimizar (E1).
- A tag "prioridade operacional" existe, mas ninguém a usa. A prioridade fica em células amarelas no Sheets (E5).
- O Listing prioriza pelo tempo sem atendimento e pelo risco, e a líder entrega uma fila numerada fora do sistema (E4).
- Para ver o risco de churn, é preciso ir ao fluxo de churn e depois voltar ao calendário (E2).

### 3.4 Visão de equipe trabalhosa (3 de 6)
- Hoje: filtrar pessoa por pessoa e "corrigir os filtros para tirar as tarefas do Listing" (E2).
- Já existiu um dashboard por pessoa que fazia falta (E2).
- O Performance Score não é retroativo: ao filtrar a semana passada, ele mostra o valor atual (E5).
- O Performance Score não tem nota por item (Ads, Promoção, Full), e por isso não diz qual tarefa mais pesa (E5).
- A rodela de % é semanal, mas o Listing trabalha por mês, e isso confunde (E4).

### 3.5 Ticket (4 de 6)
- O prazo só pode ser "urgente / 1 / 5 dias". Todos pediram data em calendário: "isso já era absurdo" (E3, E5).
- Precisa de uma conta mesmo quando o pedido é de gestão, e aí a pessoa escolhe uma conta aleatória e escreve "desconsidere" (E5).
- Seller com várias contas vira 8 tickets iguais (E1).
- O formulário perde tudo ao clicar fora, e colar de baixo para cima apaga o que já estava escrito (E1).
- O ticket é só começo e fim, sem conversa nem etapas (relato de SP em E3). Para o Listing, "é só um direcionamento, não tem prazo" (E4).
- Mesmo assim, o ticket está no "top 3 ferramentas mais úteis do Nest" (E1). Ele resolve o caos de pedir pelo Slack (E3).

### 3.6 Tarefas mal modeladas (2 de 6)
- Há cinco tarefas para o mesmo trabalho de otimização de anúncio. Ninguém faz só a descrição (E3).
- A configuração do Full aparece como tarefa recorrente, mas é feita uma vez só (E3).
- Tarefas "sem tipo" não aparecem nem no filtro de performance nem no de Listing, então "ninguém está olhando para elas" (E4).
- O Listing usa uma única tarefa padrão e quer ter mais de uma a partir do ano que vem (E4).

### 3.7 Tela complexa e coisas escondidas (3 de 6)
- O calendário de tarefas "tem muita informação, mas não te leva para caminho nenhum" (E2).
- A Estratégia da conta fica escondida, e a adesão é "baixíssima" (E1, E2).
- O gerenciador confunde "semana A" com "semana atual" (E4).
- "Se ele clicar duas, três vezes, acabou. Já não usa mais" (E2).
- Um dos gestores só descobriu o botão de contexto da conta durante a entrevista (E1).

### 3.8 Brian (3 de 6)
- O padrão fica num bloco de notas e é copiado e colado (E1, E6).
- A geração por IA às vezes "foge muito" do que foi anotado, e o texto original se perde. Por isso o bloco de notas continua sendo usado (E4).
- Pedem padrões de Brian selecionáveis, com campos editáveis (E1), e autocompletar com dados que já estão no banco (E6).

### 3.9 Fluxo de imagens do Listing (3 de 6, parte fora do escopo)
- O fluxo roda no Slack e é pesado. O assessor baixa o zip e envia as imagens uma por uma ao seller (E2, E4, E5).
- Se o assessor não envia, o fluxo fica parado e o Listing não manda a próxima leva (E4, E5).
- A partir de janeiro, a criação de imagens em massa (50 por conta) deixa esse fluxo inviável (E4).
- A pré-visualização de imagens no Slack é a única coisa elogiada (E2).

### 3.10 Pedido do assessor fica sem retorno (1 de 7, E7)
- O assessor abre o ticket, o gestor não responde e o pedido fica "num limbo". O Slack também não serve: "uma mensagem em cima da outra" (E7).
- Para cobrar, E7 usa o Trello com o gestor: A fazer, Em execução, Aguardando, Em validação, Concluído, mais uma tag de prioridade.
- No Trello, a descrição pode ser apagada sem deixar rastro. Por isso E7 registra tudo em comentários, que mostram quem apagou.
- O aviso "não concluí os clientes X e Y" chega na sexta às 16h59 e se perde. E7 pede um alerta de **conta sem tarefa** há uma semana, sobretudo no "vale da morte". Tarefa atrasada não cobre esse caso.
- O sistema de semanas A, B, C "voltava para a semana A" ao atualizar. A estratégia muda por mês (11/11, Black Friday), e o combinado com o seller é "até o dia tal" (E7).

### 3.11 Ferramentas paralelas usadas hoje
Obsidian (contexto por conta), Kanban no Trello para os pedidos ao gestor (E7), Notion e Trello (organização e cópia dos Brians enviados, "por segurança"), Google Sheets (carteira dividida por dia, prioridade por cor), planilha montada por IA a partir da agenda do assessor, bloco de notas (Brians do dia), canvas e links fixados no Slack, documento de produtividade diária do Listing.

---

## 4. Painpoints em comum (cruzando perfis)

| Painpoint | Gestor | Líder | Listing | Assessor/ex |
|---|:-:|:-:|:-:|:-:|
| Cronômetro e janela do timer | ● | ● | ● | ● |
| Priorizar a semana fora do Nest | ● | ● | ● | ● |
| Contexto da conta longe da tarefa | ● | ● | ● | |
| Tarefa que não se aplica, "dono interno" e recorrência difícil | ● | ● | | |
| Filtrar por função ou tirar o Listing na mão | ● | ● | ● | |
| Ticket sem data e sem flexibilidade de vínculo | ● | ● | | |
| Brian copiado e colado ou perdido | ● | | ● | ● |
| Comunicação que se perde no Slack | | ● | ● | |
| Visão de equipe trabalhosa | | ● | ● | |

**Leitura:** as três primeiras linhas atravessam todos os perfis e são a base do que a nova tela precisa resolver. As outras são fortes em dois perfis.

---

## 5. O que funciona hoje e deve ser mantido

- **Agrupar por seller** em vez de por modelo de tarefa (E1). A proposta mantém isso.
- **Tags de risco, conta nova e aviso prévio** na lista, que ajudam a decidir quais contas repassar (E1).
- **Filtros**: vencimento, grupo, risco, platô, queda, Performance Score. Os líderes os acham "essenciais" (E1, E5, E6). Ninguém usa os de grupo ABC, faixa de faturamento, tendência e stage (E1), mas talvez só por falta de treino.
- **Performance Score ao lado** e o **% semanal de conclusão**, que "funcionou" para fazer o time entregar 100% (E1, E5) e é "libertador" para o gestor (E4).
- **Visão mensal do gerenciador**, que mostra o cronograma da conta como um todo (E4).
- **Editar o Brian** (E4) e o **botão de contexto da conta** dentro da tarefa (E1).
- Para os gestores de E1, o calendário "é a tela de conforto".
- **Filtros salvos** do Nest, como um "Vale da morte" (contas que entraram há uns 4 meses) criado pela própria assessora (E7).
- **Contexto da conta** como lugar único do registro: é ali que quem cobre as férias vai olhar (E7).

---

## 6. Reação à proposta da nova tela

### Bem recebido
| Elemento | Reação |
|---|---|
| Tickets viram tarefas, com a aba "Solicitações" | "isso é bom" (E1), "praticamente unificar" (E3), "maravilha" (E5) |
| Prazo por data / intervalo | "maravilhoso" (E1), "isso já era absurdo" (E3) |
| Pausar na semana ou tirar a tarefa da recorrência pela própria lista | "Foda." (E2) |
| Resumo → clicar no "prazo de hoje" → lista já filtrada | "Resolve. Resolve." (E2) |
| Subtarefas com as sugestões de Ads | "top demais" (E1) |
| Anotações vinculadas à tarefa e à conta, visíveis para quem está na conta | "muito bom" (E1), "perfeito" (E4) |
| Comentários com o Listing e aviso no Slack | "muito bom" (E1). Para E3, o encaminhamento "é complexo, mas o de hoje é muito confuso" |
| Responsável preenchido pela função (designer da carteira) | "perfeito" (E4, E6) |
| Kanban | Pedido espontâneo do Listing (E4) |
| Anotações por conta e por tarefa (E7) | "maravilhoso", substituiria o Trello |
| Tela como um todo (E7) | "muito, muito incrível", "muito visual" |
| Visual parecido com o de hoje | "mais clean", "parecido com o ClickUp, só que sem limitação" (E5, E6) |

### Ajustes pedidos
1. **Conta como primeiro campo** ao criar uma tarefa. Ele não viu o campo (E1).
2. **Tarefa para várias contas** ou **vínculo ao seller**, com as contas embaixo (E1).
3. **Tarefa sem conta** para pedidos de gestão (E5). A regra atual do ticket exige conta.
4. **Menções separadas e em destaque**, com contador. "Movimentação" sozinha não convenceu: "o menções é muito importante para ficar fundido" (E2).
5. **Resumo por pessoa com acesso rápido** (avatares do time), comparativo do time, períodos (semana, 7, 30, 90 dias), filtro de data (E2, E4, E5).
6. **Bloco de prioridade no Resumo**: contas em risco, queda e platô. Para o Listing, contas há mais tempo sem atendimento (E2, E4, E6).
7. **Lista como fila inteligente** (ordem por prioridade). "Se essa fila for inteligente, seria excepcional" (E4).
8. **Quem é assessor, gestor e designer da conta** visível na tarefa (E4).
9. **Stages só de gestores ocultáveis** para o Listing (E4).
10. **Recorrência na tarefa extra** ("me mostre de novo daqui a 3 semanas") (E4).
11. **Tarefa em massa e sazonal** (por exemplo, banner de Black Friday em todas as contas, criação e depois retirada), de preferência em Automações (E4).
12. **Brian revisado ao lado da anotação original**, para não perder o texto (E4).
13. **Link fixado na anotação** para abrir páginas rápido em tarefas em massa (E4).
14. **Encadear tarefas por função** (criar imagem → aprovar → aplicar) como alternativa a encaminhar, com SLA por etapa (debate em E4, E3 pediu o SLA).
15. **Quadro só com os pedidos extras**: para o assessor, lista e quadro iguais é redundante. Combinado na conversa: um filtro para mostrar ou esconder as tarefas padrão (E7).
16. **Status de acompanhamento** do pedido (aguardando, em validação), para o assessor cobrar (E7).
17. **Alerta de conta sem tarefa** há uma semana ou mais (E7).
18. **Filtros salvos** e tag de fase da conta (vale da morte), com ordem de prioridade combinada entre assessor e gestor: vale da morte antes de queda (E7).
19. **Prioridade por cor** na linha da tarefa e poucas tags, idealmente uma por tarefa (E7).
20. **Tag "Alinhado em reunião"**: uma tarefa avulsa da reunião junta os pedidos, e o gestor a conclui quando terminar tudo. Os gestores preferem receber tudo num só pedido, não um por tema (E7). Conversa com `../propostas/tarefas-filhas.md`.
21. **Histórico da descrição e das anotações**: a estratégia muda, e o texto apagado precisa deixar rastro (E7).

### Preocupações
- **Migração e histórico**: o que acontece com o que está aberto no fluxo antigo. E2 sugeriu dar um prazo para os assessores zerarem o fluxo, em vez de migrar à mão.
- **Curva de adoção**: "o pessoal vai bater cabeça no começo" (E3), mas ninguém viu barreira grande (E5).
- **Esconder de novo**: menções e estratégia correm o risco de ficar escondidas como hoje (E2).
- **Confiança no sistema**: a instabilidade do NestOps faz as pessoas manterem ferramentas paralelas e pode frear a adoção (E7).

### Contradições entre as conversas
| Tema | Uma posição | Outra posição |
|---|---|---|
| Menções e comentários | Menções separadas e em destaque (E2) | Divisão confusa; prefere ver todos os comentários da conta juntos. Nem sabia que havia comentários nas tarefas (E7) |
| Brian a partir das anotações | Pedido por E1 e E4. E6 pede outra coisa: autocompletar com dados do banco | Contra gerar das anotações: o trabalho é repetitivo e o bloco de notas já é o modelo. Na conversa, ficou decidido tirar a função (E7). O autocompletar de E6 não conflita com isso |
| Onde registrar a comunicação | Comentários na tarefa (E1, E3) | Contexto da conta, lugar único (E7) |

---

## 7. A visão da nova tela, nas palavras deles

> Abrir Tarefas e, **sem montar filtro**, ver o que é meu hoje, em que ordem (risco, queda, reunião do assessor, tempo sem atendimento) e o contexto de cada conta. Fazer a tarefa **sem esperar cronômetro**, anotar no lugar e sair com o Brian quase pronto. Não ver tarefa que não se aplica àquela conta. Pedir algo a alguém com **data** e acompanhar o pedido, conversando **dentro da tarefa**. E, como líder, **comparar o time inteiro** em poucos cliques, sem planilha paralela.

Ou, de forma resumida: **uma tela só, para trabalhar, priorizar, combinar e acompanhar**, que substitua Notion, Trello, Sheets, bloco de notas e parte do Slack. A frase que guia é de E1: "a maior dor é conseguir fazer os 100% em menos tempo".

---

## 8. Solicitações consolidadas

Prioridade sugerida pela frequência e pelo impacto. **A decisão continua sendo do time de produto.**

| Prioridade | Solicitação | Origem |
|---|---|---|
| Alta | Remover ou flexibilizar o cronômetro de 1min30 e a janela do timer (fechar no X, "não mostrar mais", medir de outro jeito) | 6/6 |
| Alta | Tirar ou pausar a tarefa da recorrência da conta de forma simples, com motivo registrado | E1, E2, E5 |
| Alta | Prioridade visível: risco, queda, platô, vencimento, tempo sem atendimento; lista como fila ordenada | E1, E2, E4, E5, E6 |
| Alta | Prazo por data nas tarefas pedidas a outras pessoas (fim do "urgente / 1 / 5 dias") | E1, E3, E5 |
| Alta | Filtro e responsável por função (assessor, gestor, Listing/designer); acabar com as tarefas "sem tipo" | E2, E3, E4 |
| Média | Contexto e estratégia da conta visíveis dentro da tarefa | E1, E2, E4 |
| Média | Resumo de equipe: por pessoa, comparativo, por tipo de tarefa, por dia, períodos | E2, E4, E5 |
| Média | Menções em destaque e notificação (sino e Slack) | E2, E3 |
| Média | Brian com padrões editáveis e gerado das anotações, sem perder o original | E1, E4, E6 |
| Média | Tarefa multiconta ou por seller; tarefa sem conta | E1, E5 |
| Média | Acompanhar o pedido feito ao gestor (status, alerta de conta sem tarefa) | E7 |
| Média | Filtros salvos e fase da conta (vale da morte) na priorização | E7 |
| Média | Kanban | E4 (e o uso de Trello/Notion relatado por todos) |
| Média | Formulário que não perde o conteúdo ao clicar fora | E1 |
| Média | Revisar o catálogo de tarefas (juntar as otimizações, tirar a configuração do Full da recorrência) | E3 |
| Baixa | Recorrência em tarefa extra; tarefa em massa ou sazonal | E4 |
| Baixa | Performance Score por item e retroativo | E5 |
| Baixa | Links fixados nas anotações | E4 |
| Baixa | Prioridade por cor, limite de tags e tag "Alinhado em reunião" | E7 |
| Baixa | Histórico da descrição e das anotações | E7 |

### Fora do escopo de Tarefas (registrar para outros módulos)
- Fluxo de imagens do Listing em massa e aprovação pelo seller (E4, E5, E2).
- Indicador de promoção ativa no painel de Ads e a lista de promoções com % de desconto (E6).
- Simulação de margem para produtos sem venda (calculadora, inclusive Shopee) (E6).
- Sugestão automática de reposição do Full e conclusão automática quando o Brian já faz a análise (E6).
- Brian programado com hora e aviso em massa nos grupos (E2).
- Alerta antecipado de queda da conta e risco de churn automático (E2, E6).
- Ordenação automática por reunião do assessor (E1). Pode virar uma condição de Automações.

---

## 9. Próximos passos sugeridos

1. **Ouvir mais assessores da linha de frente.** E6 e E7 concordam nos alertas de priorização. Os pontos que só E7 trouxe (quadro só com extras, alerta de conta sem tarefa) precisam ser confirmados com outros.
2. **Resolver as contradições** (menções, Brian a partir das anotações, onde registrar a comunicação) antes de fechar a tela.
3. Decidir o que fazer com o cronômetro. É a dor universal, e qualquer solução precisa preservar alguma métrica (E4 e a gestão querem comparar).
4. Validar o bloco de prioridade no Resumo e a lista como fila com gestores e com o Listing, que têm critérios diferentes.
5. Atualizar o mapa de pain points (`mapa-pain-points-2026-12-15.md`) e o plano de ação com as cinco conversas novas, **depois da aprovação**.
