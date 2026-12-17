# Módulo de Tarefas: estrutura atual no NestOps

**Situação:** retrato do que existe hoje (AS-IS), base para desenhar o módulo de Tarefas do NestCRM (`v0.10.0`).
**Fontes:** capturas de tela do NestOps em 01/12/2026 (semana 49) e a descrição do time. **Cópia pública:** os nomes e números de clientes foram trocados por exemplos fictícios, e as capturas ficam fora do repositório.
**Convenção:** o que veio das telas está afirmado; o que é interpretação está marcado **(a confirmar)**.

> **Atualização (01/12/2026):** a leitura do código do NestOps corrigiu dois pontos deste documento. "Aguardando aprovação" não existe mais para tarefas: a aprovação passou para os tickets. E a Estratégia da Conta é um relatório consolidado com editor de texto rico e exportação em PDF. Os detalhes estão em [01-investigacao-codigo-nestops.md](01-investigacao-codigo-nestops.md).

---

## 1. Visão geral

O módulo organiza o trabalho recorrente que os assessores fazem nas contas (clientes) da Mamba. Ele tem quatro telas:

| Tela | Para que serve | Visão |
|---|---|---|
| **Gerenciador de Tarefas** | Planejar as tarefas de uma conta: o pacote recorrente, o plano do mês e as regras da conta | Uma conta por vez |
| **Kanban de Tarefas** | Acompanhar a execução da semana por situação, juntando NestOps e Nexus | Uma conta por vez, uma semana |
| **Calendário de Tarefas** | Acompanhar a carteira inteira: progresso por conta, por tarefa e por pessoa | Todas as contas |
| **Central de Tickets** | Abrir pedidos pontuais para destinatários, com status | Pedidos, fora do ciclo recorrente |

As três primeiras telas compartilham o mesmo cabeçalho de contexto:
- **Conta:** "Empresa: Loja Exemplo · Lead: 1234 · ORG: 5678".
- **Busca global:** "Buscar por empresa, lead ou conta…".
- **Seletor da conta do marketplace:** "Loja Exemplo (#100000001)".

### Ciclo de vida de uma tarefa

```mermaid
flowchart LR
  P[Pacote padrão<br/>ou personalizado] -->|gera toda semana| S[Plano da semana<br/>Planejamento Mensal]
  A[Tarefa avulsa<br/>Adicionar tarefa] --> S
  S --> K[Execução<br/>Kanban]
  K --> PE[Pendentes] --> EA[Em andamento] --> AA[Aguardando aprovação] --> C[Concluídas]
  K -.-> CAL[Calendário<br/>visão da carteira e Performance Score]
```

"Aguardando aprovação" vale só para tarefas de **otimização de anúncios**. A imagem e a descrição criadas vão para o **cliente aprovar**, então quem aprova é o cliente, não alguém da Mamba. As outras tarefas vão de "Em andamento" direto para "Concluídas".

---

## 2. Conceitos e vocabulário

| Termo no NestOps | O que é | Equivalente provável no NestCRM |
|---|---|---|
| Conta / Empresa | O cliente atendido | `company`, ou `project` como unidade de atendimento **(a confirmar)** |
| Lead | Número da lead no Nutshell (ex.: 1234) | `project_external_ids.external_number` |
| ORG | Organização (ex.: 5678) | `organization` |
| Conta do marketplace | A loja no canal (ex.: "Loja Exemplo #100000001") | Não existe no NestCRM hoje |
| Pacote padrão de tarefas | O conjunto de tarefas recorrentes que vale para todas as contas | Modelo de tarefas |
| Pacote personalizado | Um pacote adaptado para uma conta | Modelo por projeto |
| Semana A, B, C, D | O ciclo de quatro semanas do pacote | Recorrência em ciclo de 4 semanas |
| Semana 49 (S49) | A semana do ano em que a tarefa cai | Período da tarefa |
| Prioridade | Alto, Médio, Baixo e Indefinido | Prioridade |
| Canal | Mercado Livre (tag amarela) | Canal ou marketplace |
| Tipo de tarefa (tag) | Performance (barra vermelha no Calendário). A tag também diz **quem faz** a tarefa | Categoria ligada à área ou função |
| Ticket | Pedido pontual com destinatário | Tarefa avulsa atribuída **(a confirmar)** |
| Performance Score | Nota por conta (ex.: 6,4%) e média da carteira (14,0%). A regra da média está na seção 5.5 | Indicador; o cálculo da nota da conta ainda está aberto |
| Vencimento e Grupo | "Venc. 25 · Grupo C": o dia de vencimento do contrato mensal, e o grupo (A a D) que agrupa as contas por esse dia | Dia de vencimento do contrato (`contracts`) e um grupo derivado dele |
| Gestão | Selo verde na conta | Tipo ou situação da conta **(a confirmar)** |

---

## 3. Gerenciador de Tarefas

Planejamento de **uma conta**. O título é "Gerenciador de Tarefas", com o cabeçalho de contexto e o seletor da conta do marketplace. Há três abas.

### 3.1 Aba "Fluxo Recorrente de Tarefas"

Define o **pacote** de tarefas que se repete a cada ciclo de quatro semanas.

- **Bloco "Pacote Padrão de Tarefas":** o texto avisa que "Este cliente está utilizando o pacote padrão de tarefas. Para adaptar o planejamento e definir tarefas específicas para esta conta, clique em 'Personalizar Pacote'."
- **Ação primária:** "Criar Pacote Personalizado", no topo à direita. O texto diz "Personalizar Pacote" e o botão diz "Criar Pacote Personalizado", então o rótulo não é o mesmo nos dois lugares.
- **Quatro colunas: Semana A, B, C e D**, cada uma com a contagem de tarefas (3). Os cards de cada semana mostram:
  - a tag de prioridade (ALTO);
  - o título ("ADS de Produto", "Promoções", …);
  - a descrição cortada, com "Ver mais";
  - o rodapé com o dia ("Sem dia", com ícone de calendário);
  - um canto dobrado no card, cujo significado está **(a confirmar)**.
- No pacote padrão, as quatro semanas mostram as mesmas tarefas.

**Como o pacote é montado**
- **Toda conta** começa com as **3 tarefas principais**: ADS de Produto, Promoções e Planejamento Envio Fulfillment.
- **As outras tarefas** entram conforme o **serviço contratado** e as **atividades especiais** em dias de eventos e de maior venda (datas sazonais do marketplace).
- Como as semanas A–D se alinham às semanas do ano, e se têm relação com os grupos A–D de vencimento, continua **(a confirmar)**.

**Exemplos de tarefas do pacote**

| Tarefa | Descrição |
|---|---|
| ADS de Produto | Criação e otimização de campanhas de anúncios patrocinados de produtos no marketplace: orçamento, lances (CPC automático ou manual), palavras-chave, negativação e otimização por ACOS/ROAS, CTR e conversão. |
| Promoções | Planejamento e cadastro de promoções no marketplace: descontos, seleção de SKUs, vigência, regras de elegibilidade e adesão a campanhas da plataforma. |
| Planejamento Envio Fulfillment | Análise de demanda, curva ABC, sazonalidade e lead time para planejar o envio ao Fulfillment: mix de produtos e quantidades por SKU. |

### 3.2 Aba "Planejamento Estratégico Mensal"

As tarefas concretas do **mês**, semana a semana.

- **Cabeçalho do mês:** "Dezembro De 2026 · Mês Atual". A capitalização "De" está errada.
- **Um bloco por semana:** "Semana 49 · 30 nov – 06 dez", com o botão "**+ Adicionar tarefa**".
- **Dois tipos de card:**
  - **Tarefa do mês** (borda sólida): mostra prioridade, título, descrição completa, canal (Mercado Livre), dia ("Sem dia") e as ações **Duplicar** e **Remover** (×).
  - **Tarefa vinda do pacote** (borda tracejada, fundo listrado, selo "🔒 PACOTE"): é só leitura no mês e se edita no Fluxo Recorrente.
- As tarefas de pacote e as adicionadas convivem na mesma semana.

### 3.3 Aba "Estratégia da Conta (Relatório)"

É **um campo de texto livre** que se salva. Nele os assessores escrevem as regras que devem ser aplicadas na conta. Não tem estrutura nem status. Se existe histórico de versões continua **(a confirmar)**.

---

## 4. Kanban de Tarefas

A execução da **semana** de uma conta, por situação.

- **Abas de origem:** **NestOps** (as tarefas planejadas no Nest) e **Nexus** (o sistema em que o cliente acompanha a própria operação e o faturamento).
- **Nexus e NestOps sincronizam.** O assessor pode criar a tarefa no Nest para que o cliente a veja no Nexus. A tarefa é, portanto, também algo que o **cliente vê**.
- **Filtros:**
  - conta do marketplace;
  - semana ("Sem. 49 · 29 novembro – 5 dezembro");
  - interruptor **Tickets**, que inclui ou não os tickets no quadro **(a confirmar)**.

  A semana aqui começa em 29/11, enquanto o Gerenciador usa 30/11 a 06/12: são **dois cálculos de semana diferentes**.
- **Quatro colunas, com cor e contagem:**

| Coluna | Cor | Exemplo (S49) |
|---|---|---|
| Pendentes | Amarelo | 0 |
| Em andamento | Azul | 0 |
| Concluídas | Verde | 8 |
| Aguardando aprovação | Laranja | 0 |

- **Card:** prioridade, título, descrição cortada com "…Ver mais", canal, dia ("Sem dia") e o menu ⋮.
- Coluna vazia mostra uma área tracejada, sem texto.
- "Aguardando aprovação" recebe só as tarefas de otimização de anúncios, enquanto o cliente aprova a imagem e a descrição.
- Se é possível arrastar entre colunas, e como a aprovação do cliente volta (pelo Nexus?), continua **(a confirmar)**.

---

## 5. Calendário de Tarefas

A visão da **carteira inteira**, com progresso e indicadores. O título é "Calendário de Tarefas", com o botão de atualizar.

### 5.1 Barra de ferramentas
- Busca: "Busque por conta ou l…".
- Botões só com ícone, de significado **(a confirmar)**: agrupamento (camadas), ranking ou score (troféu), "Filtros", limpar filtros e filtro de pessoas.
- **"Criar tarefa"** (primário).
- Ordenação por **Vencimento** (seletor à direita).

### 5.2 Chips de filtros aplicados
"Agrupando: Agrupar por Seller · Semanas: S49 · Status das Tarefas: Todos · Status da conta: Ativas · Tipo de tarefa: Todos · Performance Score: Todos · Ordenando: Alfabético".

O chip diz "Ordenando: Alfabético" enquanto o seletor mostra "Vencimento", o que é contraditório.

### 5.3 Lista agrupada (coluna da esquerda)
- **Agrupada por conta (seller)**, com a opção de agrupar por tarefa, segundo a descrição do time.
- **Linha da conta:**
  - nome e número da conta do marketplace ("Empresa Modelo #100000002");
  - selo "GESTÃO";
  - "Lead: 4321 – Empresa Modelo";
  - Performance Score (0,0%);
  - "Venc. 25 · Grupo C";
  - barra de progresso e contagem ("1/3").
- **Conta expandida:** as tarefas, cada uma com a barra do tipo (vermelha = Performance), o rótulo do tipo, a semana (S49), o título, a situação (PENDENTE, CONCLUÍDA) e a ação ▶ (iniciar) ou ✎ (editar, quando concluída).
- **Paginação:** "Página 1 de 83 • 1235 contas", com "Ir para".

### 5.4 Detalhe (coluna do meio)
Mostra "Selecione uma tarefa para ver os detalhes." até uma tarefa ser escolhida.

### 5.5 Indicadores (coluna da direita)
- **Média Performance Score:** 14,0%. A dica (ícone de ajuda) explica a regra:
  - a média usa **só as contas que aparecem na tela**;
  - muda com a semana escolhida e com todos os filtros: pessoa, status, escopo, faixa de Performance Score, busca e grupo de vencimento;
  - cada conta entra uma vez, e conta sem nota calculada fica de fora;
  - o círculo de progresso segue os mesmos filtros.

  A dica explica **a média**, não **a nota de cada conta**. O que entra no cálculo do Performance Score de uma conta continua em aberto.
- **Progresso da semana (S49):** anel com 29% (1472/5032).
- **Status das Tarefas:** Pendentes 3.554, Em Andamento 6, Concluídas 1.472.
  - A soma dá 5.032 e bate com o anel.
  - "Aguardando aprovação" não aparece aqui, mas existe no Kanban.

---

## 6. Central de Tickets

Não há captura. Pela descrição do time, é a tela em que **assessores e gestores abrem tickets específicos**, com **destinatários** e **status**. Faltam:
- os campos do ticket;
- a lista de status;
- se o destinatário é uma pessoa, uma área ou as duas;
- se há prazo, comentários, anexos e histórico;
- a relação com a conta;
- como o ticket aparece no Kanban (pelo interruptor "Tickets").

Tudo isso está **(a confirmar)**.

---

## 7. Padrões visuais do NestOps

| Elemento | No NestOps | No Design System do NestCRM |
|---|---|---|
| Tema | Escuro, com decoração sazonal (neve e mascote de Natal) | Claro e escuro pelos tokens, sem decoração |
| Primário | Roxo com degradê no botão | `primary` sólido (#4C10AD / #7E47EC) |
| Prioridade | Tag "ALTO" contornada em vermelho | Tag com severity; vermelho só para erro, então a prioridade pede outra cor |
| Canal | Tag amarela "Mercado Livre" | Tag neutra ou info, com o nome |
| Status no Kanban | Cor no título da coluna | Tag com texto (success, info, warn, neutral) |
| Card | Canto dobrado, "Ver mais" | Card com borda (`radius-lg`); o detalhe abre em gaveta |
| Ícones | Font Awesome | Solar Linear |
| Listas | Paginação própria, "Ir para" | EntityTable com visualizações salvas |

---

## 8. Pontos de atenção encontrados

1. **Dois cálculos de semana:** 30/11–06/12 no Gerenciador e 29/11–05/12 no Kanban, para a mesma S49.
2. **Situações diferentes entre telas:** o Kanban tem 4 e o Calendário mostra 3, sem "Aguardando aprovação". As tarefas que esperam o cliente ficam invisíveis no resumo da carteira.
3. **Rótulos que não batem:** "Personalizar Pacote" no texto e "Criar Pacote Personalizado" no botão; "Ordenando: Alfabético" no chip e "Vencimento" no seletor.
4. **"Sem dia" em todas as tarefas vistas:** o campo dia existe, mas não aparece preenchido.
5. **Escala:** 1.235 contas e 5.032 tarefas numa semana, com 70% pendentes. Os números pedem filtros fortes e foco em "o que é meu hoje".
6. **Botões só com ícone sem rótulo** no Calendário: o significado não é óbvio.
7. **Kanban com uma conta por vez:** não há visão da semana do assessor em todas as contas da carteira.
8. **Capitalização:** "Dezembro De 2026".

---

## 9. Ligação com o NestCRM (para a próxima etapa)

- **Âncora:** no NestOps a tarefa pertence à **conta**. No NestCRM o centro é o `project` e o alcance vem da carteira (`project_users`). A proposta inicial é ancorar a tarefa no `project` e herdar `tasks:read` / `tasks:read_all` pela carteira.
- **Sem notificações:** o NestCRM não terá caixa de entrada. Os substitutos já previstos no PRD são cards de métricas ("Tarefas atrasadas"), a situação derivada "Atrasada" e pendências calculadas.
- **Pacote e checklist:** o PRD já tem o módulo `checklist`, com modelos no código e sem workflow. O pacote recorrente é maior (ciclo A–D e personalização por conta) e precisa de decisão própria.
- **Nexus e tickets:** é preciso decidir se entram na `v0.10.0` ou ficam como integração futura.
- **Componentes reaproveitáveis do DS:** EntityTable, gaveta de 560px, CellAction para a situação, UserAvatarGroup, MetricCard, DateRangePicker e os toasts "Tarefa criada" e "Tarefa concluída".

## 10. Respostas do time (01/12/2026)

| Pergunta | Resposta |
|---|---|
| Níveis de prioridade | Alto, Médio, Baixo e Indefinido. |
| Performance Score | A dica do Calendário define a média (seção 5.5). O cálculo da nota de cada conta ainda não foi descrito. |
| Quem aprova | O **cliente**, nas tarefas de otimização de anúncios: imagem e descrição são enviadas para ele aprovar. |
| Regra do pacote | Toda conta tem 3 tarefas principais (ADS, Promoções e Planejamento Envio Fulfillment). As outras entram pelo serviço contratado e pelas atividades especiais em dias de evento e de maior venda. |
| Nexus | Sincroniza com o NestOps. O assessor pode criar a tarefa no Nest para o cliente ver no Nexus. |
| Grupo e Vencimento | Os grupos A a D são definidos pela data de vencimento dos contratos mensais. |
| Estratégia da Conta | Um campo de texto que se salva. |
| Atribuição | A conta é distribuída para assessores, gestores, designers e outros. Todos veem todas as tarefas da conta, e **as tags dizem quem faz cada uma**. |

### O que isso muda para o NestCRM
- **Atribuição combina com o PRD.** No NestCRM, a equipe da conta já é `project_users`, com a função no projeto. Faltava saber quem faz o quê, e a resposta é a tag por área ou função, não uma pessoa atribuída. Isso se parece com o checklist de offboarding, em que "o responsável é a área; a pessoa fica registrada ao concluir".
- **Vencimento e grupo vêm do contrato.** O dia de vencimento já existe no contrato do NestCRM (`v0.4.0`). O grupo A–D pode ser **derivado** dele, sem cadastro próprio.
- **A aprovação do cliente cria uma dependência externa.** A situação "Aguardando aprovação" depende do Nexus, então só faz sentido com a integração. Na primeira versão do NestCRM, ela pode ser marcada à mão.
- **A tarefa visível ao cliente** pede cuidado com o texto e com o que é interno. Pode valer um campo "visível ao cliente".
- **A Estratégia da Conta é simples:** um texto no projeto, com histórico pelo `entity_changes`.

## 11. Perguntas ainda abertas

1. Como se calcula o Performance Score de uma conta (fontes, período, pesos)?
2. As semanas A–D do pacote têm relação com os grupos A–D de vencimento, ou são independentes? Como o ciclo se alinha às semanas do ano?
3. Quais são os dias de vencimento de cada grupo A–D?
4. Quais tags existem e qual a relação de cada uma com as funções (assessor, gestor, designer…)?
5. Quais são os campos e status da Central de Tickets? Faltam prints.
6. Como a aprovação do cliente volta do Nexus, e o que acontece se ele recusar?
7. A sincronização com o Nexus vale nas duas direções, e quais campos o cliente vê?
8. A Estratégia da Conta guarda as versões anteriores?
