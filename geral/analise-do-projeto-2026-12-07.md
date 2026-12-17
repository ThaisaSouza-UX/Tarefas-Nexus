---
title: "NestCRM v0.10.0 — análise do projeto pelo olhar do stakeholder principal"
author: "Sofia (Product Owner, análise gerada por IA)"
status: draft
created: "2026-12-07"
sources:
  - "NestCRM-Prototype/00-nestcrm-prd.md (§1 a §8, §15 a §18 e trechos de churn da §9; as demais regras da §9 não foram relidas)"
  - "propostas/ (todas)"
  - "features/tarefas/_privado/nestops/00 e 01"
  - "_bmad-output/ux-audit-* (Tarefas, Eventos, Automações, acessibilidade)"
  - "Canvas Tarefas (testado só em parte, em 07/12/2026)"
---

# NestCRM v0.10.0 — análise do projeto

## 1. Veredito

**O desenho avançou muito; o produto ainda não está decidido. Eu não liberaria o desenvolvimento hoje.**

- **O PRD não descreve nada do que foi desenhado.** A §6 diz que a `v0.10.0` tem "escopo a definir neste PRD". Tarefas, encaminhamento, pipelines, automações e eventos com edições existem só em propostas e no canvas.
- **O escopo cresceu sem um corte.** Começou na tarefa avulsa e hoje tem cinco frentes, mais de 30 campos de condição e a tela de Pipelines.
- **Não está decidido o que substitui a rotina do NestOps.** Sem isso, não dá para desligar o sistema antigo.
- **Ninguém é avisado de nada.** Encaminhamentos, menções e tarefas criadas sozinhas dependem de a pessoa abrir a tela.
- **Não há medida de sucesso nem teste com usuários.**

**Para liberar a primeira fatia, preciso de:** as decisões D1 a D4 (seção 8), o texto do PRD aprovado e um teste com pessoas do fluxo principal.

## 2. O que o produto promete e onde a v0.10.0 entra

O NestCRM é o CRM interno que junta cliente, carteira, contrato, cobrança e permissões. O `project` é o centro. A `v0.10.0` são os "módulos operacionais: tarefas, eventos, onboarding e offboarding". Depois vêm a integração (`v0.11.0`) e a migração do sistema antigo; o PRD só permite produção com a integração pronta.

**Valor esperado da v0.10.0** (declarado nas decisões de 02/12):

1. A Operação guarda os afazeres no mesmo lugar em que consulta o cliente.
2. A Central de Tickets do NestOps deixa de ser necessária.
3. A conversa sobre o trabalho fica na tarefa.

## 3. Escopo: o que está dentro, fora e sem decisão

"Desenhado" quer dizer que há proposta e tela no canvas. Não quer dizer aprovado no PRD.

| Frente | Situação | No PRD? | Maior pendência |
|---|---|---|---|
| Tarefa avulsa (lista, quadro, calendário, detalhe, anotações, movimentação) | Desenhado | Só o nome | Regras de situação diferentes entre Lista, Quadro e detalhe |
| Encaminhamento com registro por etapa | Decidido em 03/12 | Não; texto proposto | Modelo de dados com o desenvolvimento |
| Pipelines por setor | Desenhado | Não | Quem aloca, qual é a permissão, o que vê quem não está em nenhum |
| Automações, pacotes e tarefas padrão | Desenhado | Não; a §8 cita "Automações" fora do primeiro ciclo | Versão-alvo |
| Eventos com edições e participantes | Desenhado | Não | Evento ou categoria; dados pessoais; migração |
| **Onboarding** | **Sem desenho** | Só o nome e o registro de acessos a ferramentas | Todo o escopo |
| **Offboarding** | **Sem desenho** | Checklist de três itens (§9, Churn); tela "sem versão" | Se o pacote de automação substitui o checklist |
| To do | Fora do escopo atual | — | Manter compatível |

**Atenção:** onboarding e offboarding estão no nome da versão e não têm desenho. Ou entram no plano, ou saem da §6 por decisão.

## 4. Cobertura do NestOps

A pergunta que importa para o negócio: **depois do corte, o time consegue trabalhar sem o NestOps?**

| No NestOps hoje | No que foi desenhado | Cobertura |
|---|---|---|
| Central de Tickets (pedido com destinatário e prazo) | Tarefa para outra pessoa, com encaminhamento | Boa. Faltam decidir o prazo em dias úteis por prioridade, a quantidade aprovada e o envio ao cliente |
| Pacote semanal recorrente (ciclo A a D, personalizado por conta) | Automação por data com pacote | Parcial. Sem ciclo de quatro semanas, sem pacote por conta e a tarefa nasce sem prazo |
| Calendário da carteira inteira, com progresso e Performance Score | Calendário por pipeline | **Não coberto** |
| Tarefas que o cliente vê no Nexus | — | **Não coberto** |
| Aprovação do cliente antes de concluir | Coluna de pipeline, marcada à mão | Parcial |
| Estratégia da Conta (relatório com PDF) | — | **Não coberto** |
| Tempo de execução e uma tarefa em andamento por pessoa | — | Não coberto; pode ser descarte, mas precisa ser dito |
| Painel de Eventos | Tela de Eventos | Boa. Faltam filtros, busca por empresa, convite, importação e dois itens a esclarecer ("Encantos" e "Tags") |

O levantamento do NestOps registra mais de mil contas e cerca de 5 mil tarefas numa semana. Nesse volume, o item "pacote semanal" é o maior risco do corte.

## 5. Contradições entre as fontes

Nenhuma foi resolvida por mim.

| # | Uma fonte diz | Outra diz | O que fazer |
|---|---|---|---|
| C1 | PRD §8: "Automações" e "Notificações" ficam fora do **primeiro ciclo** | A proposta põe Automações na `v0.10.0`, e as propostas tratam notificações como proibidas também nela | Dizer na §6 e na §8 se o "primeiro ciclo" alcança a `v0.10.0` |
| C2 | PRD §9: o offboarding é um checklist fixo, por área, que "não é motor de workflow" | O canvas tem um pacote "Offboarding" disparado pelo churn | Escolher um, ou definir o papel de cada um |
| C3 | PRD: não há pontuação de risco; o churn de 13 passos foi substituído | O canvas usa Health Score e fluxo de churn como condição (mantidos por decisão de 07/12) | Registrar a decisão no PRD antes do desenvolvimento |
| C4 | PRD §9: um campo de tempo de casa esconderia os intervalos sem contrato | A automação tem a condição "Tempo de casa" | Dizer se conta de "Cliente desde" ou de "Tempo com contrato" |
| C5 | Decisão de 07/12: encaminhar para outro setor **move** a tarefa de pipeline | A tela de Automações ainda diz que as tarefas "não mudam de setor depois"; a proposta de pipelines não foi atualizada | Corrigir o texto da tela e a proposta |
| C6 | Decisões de 02/12: há situações para esperar o cliente, e o prazo para de contar | Com pipelines, a situação é o nome livre da coluna, e a proposta não fala em parar o prazo | Confirmar se a regra do prazo caiu |
| C7 | Decisão de 02/12: o afazer pessoal é privado | Decisão de 04/12: a tarefa pessoal entra num pipeline | Escrever que o pipeline organiza, mas não dá acesso |
| C8 | `AGENTS.md`: o escopo atual é só a tarefa avulsa | Há automações, pipelines e eventos desenhados | Atualizar o `AGENTS.md` |

## 6. Riscos

| Risco | Por que importa | O que reduz | Peso |
|---|---|---|---|
| **R1. Informação interna em lugar público.** O repositório e o canvas são públicos e trazem o catálogo de serviços, tags, stages e modelos de tarefa lidos no NestOps. | Não são nomes de clientes, mas mostram como a empresa vende e opera. | Confirmar a autorização; se não houver, restringir o acesso ou trocar por exemplos fictícios, lembrando que o histórico do git também guarda. | Alto, e vale agora |
| **R2. Corte sem a rotina semanal.** | O time mantém dois sistemas. | Decidir D2 antes de desenhar mais. | Alto |
| **R3. Trabalho parado sem aviso.** | Substituir tickets sem avisar o destinatário pode derrubar a adoção. | Decidir D3 e testar a "Movimentação" com pessoas. | Alto |
| **R4. Automação gerando volume sem dono.** Sem ninguém com a função, a tarefa vai para quem programou; ela nasce sem prazo. | Uma pessoa acumula tarefas; nada vence nem aparece como atrasado. | Hoje há confirmação antes de executar. Faltam limite, "não criar se a anterior está aberta" e a regra de dono. | Alto |
| **R5. Dados pessoais em Eventos.** CPF, telefone e e-mail, com regra de quem vê ainda provisória. | É obrigação legal, não escolha de tela. | Validar a regra antes de desenvolver e definir a exportação. | Alto |
| **R6. Telas só no canvas.** O protótipo do time não foi atualizado e não há especificação de estados e permissões. | O desenvolvimento pode interpretar errado. | Gerar a especificação por fatia, depois do PRD. | Médio |
| **R7. Nada validado com usuários.** As revisões foram feitas por IA, em boa parte lendo o código. As leituras "Sally" e "Mary" não são pesquisa. | Decisões de fluxo seguem como hipótese. | Teste com 4 ou 5 pessoas da Operação. | Médio |
| **R8. Campos sem fonte.** Várias condições não têm onde buscar o dado no NestCRM. | A regra nunca dispara. | Marcar no PRD a origem de cada campo. | Médio |

## 7. Qualidade atual das telas

| Área | Aberto | Fonte |
|---|---|---|
| Tarefas | Situação no detalhe diferente das colunas; concluir pela Lista pula o comentário; quem pode mudar a situação; prazo em texto livre; falta o campo de pipeline na criação (conferir, porque o canvas mudou depois) | Revisão de 07/12 |
| Automações | Lista de mais de 30 campos sem busca; automação nova nasce ativa; pacote sem reordenar; tabela que corta o título | Revisão de 07/12 (os quatro graves foram corrigidos) |
| Acessibilidade e design system | Contraste, alvos pequenos, cabeçalhos de tabela; ícones fora do padrão; listas sem o componente do design system | Revisão de 07/12 (os quatro graves foram corrigidos) |
| Eventos | **Revisão não concluída** | Parada na abertura desde 02/12, antes da tela atual |

Em 07/12 apareceram erros que a leitura não tinha pego (o botão de executar automação não respondia). Antes de qualquer demonstração, vale um roteiro clicado de ponta a ponta.

## 8. Decisões que preciso, em ordem

"Quem responde" é uma sugestão; os nomes não constam nas fontes.

| # | Decisão | Quem responde | Trava |
|---|---|---|---|
| D1 | O que **entra** na `v0.10.0`: as cinco frentes ou um corte? | Produto e diretoria | Tudo |
| D2 | O pacote semanal, o calendário da carteira e o Nexus são recriados, adiados ou descartados? | Operação e produto | O corte do NestOps |
| D3 | A `v0.10.0` terá algum aviso por pessoa, ou só a "Movimentação"? | Produto e desenvolvimento | Tarefas e encaminhamento |
| D4 | Repositório e canvas podem continuar públicos com o que têm? | Diretoria | Nada trava, mas é urgente |
| D5 | Offboarding: checklist, pacote ou os dois? E o onboarding, qual é o escopo? | CS e Financeiro | Automações |
| D6 | Pipelines: quem é gestor, como se aloca e o que vê quem não está em nenhum? | Líderes de setor | Pipelines |
| D7 | Sem ninguém com a função, para quem vai a tarefa? Quem programou saiu: a automação pausa? A nova nasce ativa? | Produto | Automações |
| D8 | Eventos: nível do evento, quem vê dados pessoais e como migrar o histórico | Time de eventos | Eventos |
| D9 | Quais campos de condição têm fonte na primeira entrega? | Produto e desenvolvimento | Automações |

## 9. Ordem de entrega que proponho

A ordem é a minha sugestão; o corte é decisão sua. A primeira fatia prova o caminho de maior risco: **o time trocar o ticket pela tarefa sem receber aviso**.

| Fatia | Entrega | Pronta quando | Depende de |
|---|---|---|---|
| 1 | Tarefa avulsa com encaminhamento, comentários e "Movimentação" | Uma equipe passa duas semanas sem abrir ticket novo no NestOps | D1, D3, PRD |
| 2 | Pipelines por setor | Cada setor opera no próprio quadro, e quem pediu acompanha a tarefa | Fatia 1, D6 |
| 3 | Automações com pacotes, só com campos que têm fonte | As rotinas escolhidas em D2 rodam sem criar tarefa duplicada ou sem dono | Fatias 1 e 2, D2, D5, D7, D9 |
| 4 | Eventos | Uma edição real é conduzida do convite à presença | D8; pode correr em paralelo |
| 5 | Onboarding e offboarding | A definir | Escopo ainda não escrito |

## 10. Como saber se deu certo

Candidatos a confirmar; o PRD não tem critério para a `v0.10.0`.

- Tickets novos no NestOps: **zero** nas equipes que migraram.
- Tarefas encaminhadas vistas pelo destinatário no mesmo dia útil.
- Tarefas criadas por automação que são concluídas, e não canceladas.
- Tarefas sem prazo e sem movimento há mais de duas semanas.
- Presença marcada em até um dia depois de cada edição.

Antes de medir a melhora, registrar os números de hoje no NestOps.

## 11. O que esta análise não cobre

- Prazo, custo e capacidade do time: não há informação nas fontes.
- O código real do NestCRM e a situação das versões anteriores.
- Os documentos derivados do PRD (roadmap, requisitos, backlog), que não estão neste espaço.
- Regras da §9 do PRD fora dos trechos de churn.
- Conversa com o stakeholder real: o olhar aqui é simulado a partir dos documentos.
