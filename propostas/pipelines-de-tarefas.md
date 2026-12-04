# Proposta: pipelines de tarefas por setor

- **Módulo:** Tarefas (tarefa avulsa) e Automações, `v0.10.0` (a confirmar)
- **Situação:** em discussão. O PRD não tem pipelines de tarefas; a mudança aguarda aprovação.
- **Data:** 04/12/2026 (pipeline em todas as abas desde a mesma data)
- **Protótipo:** canvas de Tarefas no Claude, todos os artboards da tela Tarefas (Resumo, Lista, Quadro, Calendário, Movimentação) e a tela de Automações (campo "Aplicar no pipeline").
- **Relacionada:** `automacoes.md` (seção "Pipelines de tarefas por setor").

## Resumo

Cada setor passa a ter o seu **pipeline** de tarefas: um quadro com colunas próprias, que os gestores definem. A tela de Tarefas é separada por pipeline em **todas as abas** (Resumo, Lista, Quadro, Calendário e Movimentação), e a pessoa só escolhe entre **os pipelines em que está alocada**. Cada coluna conta como uma **situação** da tarefa (A fazer, Em andamento ou Concluída), para que a Lista, o Resumo, os prazos e o To do continuem funcionando como hoje.

## Decisões

Decididas em 04/12/2026:

1. **Um pipeline por setor**, com colunas diferentes em cada um.
2. **Quem edita:** os pipelines e as colunas são editados pelos **gestores**.
3. **Quem vê:** a pessoa só pode escolher os pipelines em que está **alocada**.
4. **Em todas as visualizações:** o pipeline separa todas as abas da tela de Tarefas, e não só o Quadro (decisão de 04/12/2026).
5. **Tarefa pessoal:** também entra num pipeline.
6. **Sem transferência entre setores:** não é recomendado que uma tarefa mude de pipeline depois de criada.
7. **Automações:** o pipeline é escolhido no **Então** da automação, no campo obrigatório "Aplicar no pipeline". Vale para todas as tarefas que ela cria (ver `automacoes.md`).

Provisórias, usadas no protótipo:

8. **Coluna = situação:** cada coluna do pipeline pertence a uma situação. Várias colunas podem ter a mesma situação (ex.: "Em contato" e "Aguardando o cliente" contam como Em andamento).
9. **Cancelada é fixa:** todo pipeline termina na coluna Cancelada, que o gestor não edita. Cancelar continua pedindo o motivo.
10. **Coluna de entrada:** a tarefa nova entra na **primeira coluna** do pipeline.
11. **Tarefa sem pipeline gravado** (as que já existem): aparece no primeiro pipeline do **responsável**.

## Como funciona na tela de Tarefas

```
Operação / Tarefas
Tarefas                         [Atribuídas a mim | …]   [+ Nova tarefa]
Pipeline  [ Customer Success | Listing ]   Todas as abas mostram só as tarefas deste pipeline.
[ Resumo ] [ Lista ] [ Quadro ] [ Calendário ] [ Anotações ] [ Movimentação ]
```

- **Seletor de pipeline:** fica no topo da tela, acima das abas, e vale para todas elas.
  - alocada em **um** pipeline: o nome aparece fixo, sem seletor;
  - em **mais de um**: botões segmentados só com os pipelines dela;
  - em **nenhum**: estado vazio "Você não está em nenhum pipeline. As tarefas aparecem só nos pipelines em que você está alocado. Peça ao gestor do seu setor para incluir você."
- **O que o pipeline separa:** Resumo (cards, progresso e prazos), Lista, Quadro, Calendário, Movimentação e as contagens das visões (Atribuídas a mim e outras). Tudo conta só as tarefas do pipeline escolhido.
- **O que não separa:** Anotações, que são pessoais. As tarefas vinculadas a uma anotação continuam aparecendo nela.

### Quadro

```
┌ A fazer ─────┐ ┌ Em contato ──┐ ┌ Aguardando o cliente ┐ ┌ Concluída ──┐ ┌ Cancelada ──┐
│ #3012 …      │ │ #3020 …      │ │ #3007 …              │ │ #2998 …     │ │             │
│ + Nova tarefa│ │              │ │                      │ │             │ │             │
└──────────────┘ └──────────────┘ └──────────────────────┘ └─────────────┘ └─────────────┘
```

- **Colunas:** as do pipeline escolhido, com a cor da situação a que pertencem, mais Cancelada no fim.
- **Arrastar:**
  - para uma coluna de **outra situação**: muda a situação, como hoje (com desfazer);
  - para uma coluna da **mesma situação**: só muda a coluna, e o histórico registra "moveu a tarefa para …".
- **Mudar a situação pelo seletor do card:** a tarefa vai para a primeira coluna daquela situação.
- **Nova tarefa:** o atalho fica na primeira coluna e cria a tarefa no pipeline aberto.
- **Agrupar por projeto:** continua valendo, com as colunas do pipeline em cada grupo.

### Outras abas

- **Lista, Calendário e Resumo:** continuam organizados pela situação (a da coluna), só com as tarefas do pipeline.
- **Movimentação:** mostra só o que mudou nas tarefas do pipeline escolhido.

## Exemplo do protótipo (fictício)

| Pipeline | Quem está alocado | Colunas |
|---|---|---|
| Customer Success | Assessor, CS | A fazer · Em contato · Aguardando o cliente · Concluída |
| Listing | Assessor | A fazer · Otimizando · Em revisão · Publicada |
| Performance | Gestor de performance | Backlog · Em execução · Validação · Concluída |
| Design | Designer | Briefing · Criação · Revisão · Entregue |
| Financeiro | ninguém | A fazer · Em andamento · Concluída |

No protótipo, a pessoa com a função Assessor está em dois pipelines e vê o seletor; as outras veem um nome só. O tweak "Ver como" troca a pessoa logada.

## Dados

- **Pipeline:** nome, setor, gestores, pessoas alocadas e colunas em ordem.
- **Coluna:** nome, ordem e situação (A fazer, Em andamento ou Concluída).
- **Tarefa:** ganha o pipeline e a coluna. A situação continua existindo e é a da coluna.
- **Histórico:** mudança de coluna e de situação entram no histórico da tarefa.

## Em aberto

1. **Tarefa de outro setor some para quem pediu:** se a pessoa pede uma tarefa para alguém de outro setor, ela entra no pipeline desse setor. Como o pipeline separa todas as abas, quem pediu deixa de ver a tarefa em qualquer aba, a não ser que também esteja alocada nesse pipeline. É o esperado, ou quem pediu deve acompanhar a tarefa de alguma forma (ex.: uma visão "Pedidas por mim" fora dos pipelines)?
2. **Em qual pipeline a tarefa pessoal entra:** no pipeline do setor da pessoa, ou num que ela escolhe? E quando a pessoa está em mais de um?
3. **Tela dos gestores:** onde e como os pipelines são criados e editados (nome, colunas, ordem, situação de cada coluna, quem está alocado). Ainda não existe no protótipo.
4. **Mudar uma coluna em uso:** o que acontece com as tarefas quando o gestor exclui ou renomeia uma coluna, ou muda a situação dela? Sugestão: excluir pede uma coluna de destino para as tarefas.
5. **Alocação:** é por pessoa ou pela função (ex.: todo Designer entra em Design)? E quem cuida quando alguém troca de setor?
6. **Pacote com tarefas de vários setores:** um pipeline por automação leva todas as tarefas do pacote ao mesmo setor (ver `automacoes.md`, "Em aberto").
7. **Detalhe da tarefa:** mostrar o pipeline e a coluna no detalhe e no formulário Nova tarefa.
8. **Permissão:** "gestor" é uma permissão nova (ex.: `task_pipelines:manage`) ou vem de outro cadastro?
9. **To do:** o espelhamento futuro lê a situação, e não a coluna; confirmar quando o To do entrar no escopo.
10. **Mudanças no PRD:** incluir os pipelines de tarefas no modelo da tarefa avulsa (§9) e na `v0.10.0` (§6). O texto será proposto para aprovação antes de qualquer edição.
