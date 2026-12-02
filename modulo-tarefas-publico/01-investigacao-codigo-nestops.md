# Módulo de Tarefas: investigação no código do NestOps

**O que é:** o que o front do NestOps revela sobre as telas de tarefas, lido direto do código publicado em 01/12/2026. Completa o [00-estrutura-atual-nestops.md](00-estrutura-atual-nestops.md).

**Como foi feito:** só leitura. Baixei a página e os arquivos JavaScript públicos das telas (requisições GET, as mesmas que o navegador faz ao abrir o site) e li textos, campos, regras e endereços de API. **Nenhuma API foi chamada, nenhum login foi feito e nada foi alterado.**

**Limite:** sem login, não vi dados reais nem a tela renderizada. O que está aqui é o que o código **permite** fazer. O que cada perfil vê na prática depende das permissões do back-end.

**Cópia pública:** o domínio e os endereços de API do NestOps foram omitidos.

---

## 1. Correções ao documento anterior

| Ponto | O que dizia | O que o código mostra |
|---|---|---|
| "Aguardando aprovação" | Uma situação de tarefa, para otimização de anúncios | Para **tarefas**, essa situação foi **desativada**. O Kanban recusa o movimento com a mensagem *"'Aguardando aprovação' não existe mais para tarefas."* A aprovação agora acontece por **ticket**: a tarefa tem a ação "Solicitar aprovação", que gera um ticket ligado a ela (campo `generated_from`), e a coluna "Aguardando aprovação" do Kanban recebe esses tickets (`waiting_feedback`). |
| Estratégia da Conta | Um campo de texto livre | É um **relatório consolidado da conta** com um editor de **texto rico** ("Plano de Ação e Prioridades"), que pode ser salvo e **exportado em PDF**. Detalhes na seção 3. |

---

## 2. Gerenciador de Tarefas (`/gerenciador-tarefas`)

Abas internas: `task-pack` (Fluxo Recorrente), `monthly-planning` (Planejamento Estratégico Mensal) e `account-strategy` (Estratégia da Conta). O contexto é escolhido em "Buscar por empresa, lead ou conta..." e depois em "Selecione uma conta..." (a conta do marketplace).

### 2.1 Fluxo Recorrente: o pack de tarefas
- **Tipo do pack:** `default` (padrão do sistema) ou personalizado (por conta).
- **Estrutura:** `week1` a `week4`, exibidas como **Semana A, B, C e D**.
- **Item do pack:**
  - modelo de tarefa (`fk_id_performance_task_model`), obrigatório;
  - descrição customizada (ex.: "Revisar GMV de marketplaces...");
  - impacto;
  - dia da semana (Segunda a Domingo, ou "Sem dia definido");
  - semana.
- **Sem pack configurado:** "Pacote Não Configurado: Nenhum pacote de tarefas foi definido para esta conta. As tarefas padrão serão geradas automaticamente."
- **Criar o pack personalizado:**
  1. A pessoa escolhe as tarefas base ("Elas serão distribuídas em todas as semanas do fluxo") numa grade de modelos com busca ("Buscar modelo de tarefa por nome...").
  2. Ajusta por semana: exclui, adiciona, arrasta entre colunas e duplica.
  3. Regra: **cada semana precisa ter pelo menos 1 tarefa**.
- **Efeito ao salvar, criar ou excluir o pack:** *"todas as tarefas pendentes da semana atual para frente serão apagadas e recriadas"* de acordo com o pack. Ao excluir o personalizado, a conta volta ao pack padrão. A tela pede confirmação nos três casos.
- **Resumos gráficos:** distribuição semanal, por dia da semana e por impacto.
- **Escopo do pack personalizado:** "As alterações feitas aqui afetam apenas esta conta e não modificam o pack padrão."

### 2.2 Planejamento Estratégico Mensal
- **Grade:** "O gerenciador mensal mostra as semanas reais do mês e permite criar tarefas pontuais exatamente na semana escolhida." Navega até o "Próximo Mês".
- **Nova Tarefa Personalizada** (tarefa pontual):
  - modelo de tarefa;
  - **tipo de tarefa** (o escopo, `scope`: Performance e outros);
  - impacto;
  - **data-chave** (só dias da semana a partir de hoje);
  - descrição customizada, com limite de cerca de 60 caracteres na exibição.
- **Ações na tarefa do mês:** duplicar, remover, editar a descrição e **arrastar para outra semana** (reagenda).
- **Tarefas do pack:** aparecem no mês travadas, com o selo PACOTE.


---

## 3. Estratégia da Conta (Relatório)

O título é "Estratégia da Conta". Sem conta escolhida, a tela mostra "Selecione uma conta para começar o planejamento."

**Seções do relatório**
1. **Cabeçalho:** conta, número da conta, janela de planejamento e marketplace.
2. **Visão consolidada do ciclo:** tarefas planejadas, tarefas estratégicas, tarefas recorrentes e tarefas de maior impacto.
3. **Estratégia consolidada da conta.**
4. **Fluxo semanal do pacote ativo.** Vazio: "Nenhuma atividade recorrente configurada para esta semana."
5. **Planejamento mensal consolidado.** Vazio: "Nenhuma entrega planejada para esta semana."
6. **Plano de Ação e Prioridades:** o editor de texto rico.
   - Recursos: títulos 1 a 3, negrito, itálico, sublinhado, tachado, listas, citação, alinhamento, desfazer e refazer.
   - Placeholder: "Escreva o planejamento da conta, próximos passos, decisões e links importantes..."
   - Ações: salvar e "Descartar alterações". Vazio: "Ainda não há um direcionamento estratégico formalizado para este ciclo de planejamento."
7. **PDF:** pré-visualização e exportação do relatório.

---

## 4. Kanban de Tarefas

### 4.1 Aba NestOps
- **Colunas:** `pending` Pendentes (amarelo), `in_progress` Em andamento (azul), `completed` Concluídas (verde) e `waiting_feedback` Aguardando aprovação (laranja, só para tickets).
- **Movimentos permitidos para tarefas:**

| De | Para |
|---|---|
| Pendente | Em andamento |
| Em andamento | Concluída |
| Concluída | Em andamento ou Pendente (reabrir) |

  Os bloqueios têm mensagem própria: "A tarefa precisa passar por 'Em andamento' antes de ser concluída." e "Uma tarefa em andamento não volta para pendente. Conclua a tarefa para reabri-la."
- **Interruptor Tickets:** mostra no quadro os tickets da conta.
- **Card:** impacto, título, descrição ("…Ver mais"), canal (Mercado Livre, Shopee, Amazon, Magalu, TikTok Shop) e dia.
- **Detalhe:** impacto, título, descrição, modelo, status e "Informações Técnicas" (ID da tarefa e ID da conta).
- **Concluir:** abre o fluxo de conclusão (seção 5.3).

### 4.2 Aba Nexus
- **Abertura:** "Abra o kanban através da carteira de CS para vincular o lead automaticamente." O quadro depende do lead.
- **Tarefa do Nexus:**
  - título e descrição;
  - status (Pendente, Em andamento, Concluído);
  - **prioridade** (Baixa, Média, Alta e Urgente);
  - **etiquetas** coloridas (Blue, Green, Red, Orange, Pink, Purple, Yellow, Neutral), que podem ser criadas na hora;
  - **responsáveis** (vários, com "+N responsáveis");
  - **anexos** (visualizar, baixar, excluir);
  - **comentários**;
  - **atividades** (o histórico);
  - "Origem da Tarefa";
  - datas.
- **Templates do Nexus:** cada um tem nome (ex.: "Onboarding inicial, Revisão mensal..."), descrição, prioridade, **início (dias após hoje)** e **duração (dias após o início)**, com "Preview hoje". "Criar a partir de template" aplica **vários templates em lote**.
- **Excluir:** pede confirmação ("Esta ação não pode ser desfeita.").

As **tarefas do Nexus são outro modelo**, mais próximo de um gerenciador de tarefas comum: prioridade, etiquetas, responsáveis, comentários e templates com prazo. As tarefas de performance do NestOps funcionam por pack e semana, com impacto e modelo.

---

## 5. Calendário de Tarefas

### 5.1 Filtros (gaveta "Filtros")
- **Busca:** por conta ou lead, e por nome da tarefa.
- **Agrupar tarefas:** por **conta** ("Seller") ou por **modelo** ("Tarefa"). A paginação conta "contas" ou "modelos".
- **Datas:** modo **Semanas** (várias, até um limite: "Escolha um intervalo de até N semanas") ou modo **Dias**, com "Este mês" e "Próximo mês". Regra: "Tarefas com data-chave no período; Listing sem data-chave entra pela semana."
- **Mostrar leads sem vencimento** (com a contagem). Regra: "Cliente sem vencimento cadastrado: tarefa criada na primeira semana do mês."
- **Status das tarefas**, **Status da conta** (Ativa, Inativa, Pausada), **Tipo de tarefa** (escopos), **Performance Score** (mínimo e máximo), filtros por **serviços** e por **tags do projeto**, e filtro de pessoas.
- **Ordenação:** por vencimento, alfabética e outras.
- Os filtros ficam guardados no navegador.

### 5.2 Linha da conta
- Nome e número.
- **Etapa da conta** (`lead_stage`): Onboarding, **Gestão** ou Saída.
- Situação: Inativa ou Pausada.
- Selos **"S+ Nova"** (cliente novo) e **"S+ Risco"** (em risco).
- Lead, Performance Score e **"Venc. DD · Grupo X"** (`due_day` e `due_group`).
- Progresso feitas/total.

### 5.3 Ações na tarefa e conclusão
- **Ações:** Iniciar, Concluir, Cancelar andamento, Editar, e reabrir como "Em andamento" ou "Pendente".
- **Uma tarefa em andamento por pessoa.** A tela bloqueia iniciar outra ("Abrir a tarefa em andamento").
- **Tempo:** cancelar o andamento devolve a tarefa a Pendente e **zera o tempo contado**. Existe contagem de tempo.
- **Concluir tarefa:**
  - **tipo de conclusão:** interna (`internal`) ou **envio ao cliente pelo "Bryan"** (mensagem por WhatsApp). O envio exige o ID do WhatsApp do cliente: "cadastre o WhatsApp ID na tela de detalhes do Projeto".
  - **comentário de conclusão obrigatório**, com exemplos ("Redução de orçamento de R$ 10 para 5 na campanha MAMBA | MLB123456") e o botão "**Gerar comentário com a MA.IA**";
  - "Quantidade Feita";
  - anexos.
- **Concluir a tarefa de outra pessoa** exige a permissão `tasks.complete_others`.
- **Gamificação:** avisos ao atingir **50%, 75% e 100%** das tarefas da semana ("INCRÍVEL …!!! 100% das tarefas concluídas! #gotheextramile").

### 5.4 Detalhe da tarefa
- **Campos:** impacto, status, ID interno, título, descrição, conta, data-chave, modelo de tarefa e **semana de entrega**.
- **Notas de contexto da conta** (com "Fixado").
- Aba "Envio Bryan".

### 5.5 Painel lateral
"Média Performance Score" (a regra da média está no documento anterior), o anel de progresso e "Status das Tarefas".


---

## 6. Central de Tickets

- **Abas:** **Recebidos** e **Enviados**.
- **Status:**
  - Pendente;
  - Em Progresso;
  - **Aguardando Feedback** (é a "Aguardando aprovação" do Kanban);
  - Concluído;
  - e o cancelamento.
- **Prioridade com prazo em dias úteis:**

| Prioridade | Prazo |
|---|---|
| Urgente | 1 dia útil |
| Normal | 2 dias úteis |
| Baixa | 5 dias úteis |

- **Criar Ticket:**
  - marketplace (filtro);
  - **seller** (a conta: "Busque por conta, número da conta ou lead");
  - **destinatário**: uma pessoa da equipe da conta, com o cargo ao lado e a marca "[Assessor]";
  - título (até 255 caracteres, "Resumo da solicitação");
  - descrição ("Detalhe o contexto, objetivo e anexos necessários...");
  - prioridade;
  - anexos.

  O rascunho fica guardado no navegador, por conta.
- **Lista:** colunas título, nome da conta, prazo, status, remetente e destinatário, todas ordenáveis. Paginação "Exibindo página X de Y • N ticket(s)". Busca "por título ou conta".
- **Filtros:** status, prioridade, remetente, destinatário, "Somente meus" e intervalo de datas.
- **Detalhe:**
  - criado, atualizado e agendado em;
  - remetente;
  - **quantidade feita** (da tarefa de origem);
  - **etapa da conta** e **aceleração**;
  - anexo (no Google Drive);
  - informações técnicas;
  - origem (ticket gerado a partir de tarefa).
- **Ações:**
  - alterar o status;
  - **Finalizar Ticket**, com comentário de conclusão, **Quantidade Aprovada** (obrigatória) e anexos;
  - cancelar o ticket (com confirmação).

  Quando o ticket veio de uma tarefa, finalizá-lo **conclui a tarefa de origem**.
- **"Aviso Prévio":** existe um rótulo com esse nome no ticket, de uso **(a confirmar)**. Pode ser o pedido de churn do cliente.
- **Envio Bryan:** o ticket também pode disparar o envio, se houver um grupo de WhatsApp vinculado na carteira.

### O fluxo de aprovação de ponta a ponta

```mermaid
flowchart LR
  T[Tarefa em andamento] -->|Solicitar aprovação| TK[Ticket<br/>Aguardando Feedback]
  TK -->|cliente aprova| F[Finalizar ticket<br/>Quantidade Aprovada]
  F --> C[Tarefa concluída]
```

---

## 7. Modelo de dados que aparece no código

| Entidade | Campos vistos |
|---|---|
| Modelo de tarefa (`performance_task_model`) | id, title ou name, description, impact, escopo padrão |
| Escopo ou tipo (`scope_performance_task`) | id, scope_title. Pode estar desligado ("Tipo do modelo (desligado)") |
| Pack | pack_type (default ou custom), week1–week4 com itens (modelo, custom_description, impact, day_of_week) |
| Tarefa de performance | id, account_id, fk_id_performance_task_model, title_performance_task, custom_description, impact, status (pending, in_progress, completed), due_week, due_year, key_date, escopo, início do andamento, conclusion_comment, conclusion_message_type, quantity_made |
| Conta (account) | account_id, account_name, company_name, lead_id, fk_org_id, fk_marketplace_id, whatsApp_id, due_day, due_group, lead_stage, status (0 inativa, 2 pausada), is_new_client, is_at_risk, Performance Score, users (com cargo) |
| Ticket | id, title, description, priority, status, sender, recipient, account_id, scheduled_at, created_at, updated_at, generated_from e generated_from_id, google_drive_file_id, quantity_made e quantidade aprovada, conclusão |
| Tarefa Nexus | id, title, description, status, prioridade, etiquetas, responsáveis, anexos, comentários, atividades, datas, origem |
| Template Nexus | id, title, description, priority, início em dias, duração em dias |

---

## 8. O que isso muda para o desenho no NestCRM

1. **Três coisas diferentes recebem o nome "tarefa":** a tarefa de performance (pack e semana), a tarefa do Nexus (visível ao cliente, com prioridade e responsáveis) e o ticket (pedido entre pessoas, com prazo em dias úteis). O NestCRM precisa decidir se unifica ou separa as três.
2. **A aprovação já migrou para tickets.** Isso combina com tratar a aprovação como um pedido com prazo, e não como uma situação da tarefa.
3. **Recriar as tarefas pendentes ao mudar o pack é uma ação de alto impacto.** No NestCRM ela pede prévia ("N tarefas serão recriadas") e registro no histórico (`entity_changes`).
4. **A conclusão tem conteúdo de negócio:** o comentário obrigatório, a quantidade, os anexos e o envio ao cliente. Ela não é só uma mudança de status.
5. **O tempo de execução e a regra de uma tarefa em andamento por pessoa** são decisões de produto a manter ou não.
6. **Vários dados já existem no NestCRM:** o vencimento e o grupo vêm do contrato, a etapa e o risco vêm do churn (`v0.5.0`), e a equipe da conta é `project_users`. Etapa da conta, "S+ Nova", aceleração e Performance Score ainda não existem no NestCRM.
7. **Permissões:** o NestOps já tem a permissão `tasks.complete_others`. No NestCRM, isso vira uma variante de escopo (`tasks:complete` no próprio alcance e `tasks:complete_all`).

## 9. Perguntas que continuam abertas

1. Como o Performance Score de cada conta é calculado (back-end, não visível no front)?
2. O que é "Aceleração" e o que é "Aviso Prévio" no ticket?
3. Qual é o limite de semanas no filtro do Calendário?
4. As semanas A–D se alinham às semanas do mês e aos grupos de vencimento? O front fala em "semanas reais do mês", mas a regra de geração está no back-end.
5. Como a aprovação do cliente chega: alguém da Mamba muda o status do ticket, ou ela vem do Nexus?
