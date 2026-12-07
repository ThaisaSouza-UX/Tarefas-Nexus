# Proposta: pipelines de tarefas por setor

- **Módulo:** Tarefas (tarefa avulsa) e Automações, `v0.10.0` (a confirmar)
- **Situação:** em discussão. O PRD não tem pipelines de tarefas; a mudança aguarda aprovação.
- **Data:** 04/12/2026 (pipeline em todas as abas desde a mesma data)
- **Protótipo:** canvas de Tarefas no Claude, todos os artboards da tela Tarefas (Resumo, Lista, Quadro, Calendário, Movimentação) e a tela de Automações (campo "Aplicar no pipeline").
- **Relacionada:** `automacoes.md` (seção "Pipelines de tarefas por setor").

## Resumo

Cada setor passa a ter o seu **pipeline** de tarefas: um quadro com colunas próprias, que os gestores definem. A tela de Tarefas é separada por pipeline em **todas as abas** (Resumo, Lista, Quadro, Calendário e Movimentação), e a pessoa só escolhe entre **os pipelines em que está alocada**. O **nome da coluna é a situação** da tarefa. A posição define o papel da coluna (entrada, em andamento ou conclusão), para que o Resumo, os prazos e o To do saibam o que está em aberto e o que foi concluído.

## Decisões

Decididas em 04/12/2026:

1. **Um pipeline por setor**, com colunas diferentes em cada um.
2. **Quem edita:** os pipelines e as colunas são editados pelos **gestores**.
3. **Quem vê:** a pessoa só pode escolher os pipelines em que está **alocada**.
4. **Em todas as visualizações:** o pipeline separa todas as abas da tela de Tarefas, e não só o Quadro (decisão de 04/12/2026).
5. **Tarefa pessoal:** também entra num pipeline.
6. **Sem transferência entre setores:** não é recomendado que uma tarefa mude de pipeline depois de criada.
7. **Automações:** o pipeline é escolhido no **Então** da automação, no campo obrigatório "Aplicar no pipeline". Vale para todas as tarefas que ela cria (ver `automacoes.md`).
8. **Tela de Pipelines só para configurar:** a tela de Pipelines é exclusiva para criar e editar pipelines. Ela não mostra quadro nem lista de registros: as tarefas dos pipelines são acessadas pelo módulo de Tarefas (decisão de 04/12/2026).
9. **Gatilho de etapa:** a situação das Automações passa a ser "Projeto muda de etapa no pipeline X", para qualquer pipeline de projetos, e não só o do onboarding (decisão de 04/12/2026).
10. **Termo:** "o pipeline", no masculino, em todas as telas e textos (decisão de 04/12/2026).

Provisórias, usadas no protótipo:

11. **Os nomes das colunas são as situações** (decisão de 04/12/2026, substitui o mapeamento de cada coluna para A fazer, Em andamento ou Concluída): o cadastro do pipeline só tem os nomes. A posição define o papel: a primeira coluna é a entrada, a última conclui a tarefa, e as do meio contam como em andamento. Cancelada continua fixa no fim. Na Lista (coluna Situação, troca rápida e filtro), no Resumo ("Por situação", uma barra por coluna) e no histórico da tarefa aparece o nome da coluna (04/12/2026). A tarefa atrasada continua marcada pelo prazo em destaque. O To do está em aberto (item 9).
12. **Cancelada é fixa:** todo pipeline termina na coluna Cancelada, que o gestor não edita. Cancelar continua pedindo o motivo.
13. **Coluna de entrada:** a tarefa nova entra na **primeira coluna** do pipeline.
14. **Tarefa sem pipeline gravado** (as que já existem): aparece no primeiro pipeline do **responsável**.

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

- **Colunas:** as do pipeline escolhido, com a cor do papel de cada uma (entrada, em andamento ou conclusão), mais Cancelada no fim.
- **Arrastar:**
  - para uma coluna de **outro papel** (ex.: da entrada para o meio, ou para a última): o histórico registra a mudança de situação, com desfazer;
  - para uma coluna do **mesmo papel** (entre colunas do meio): o histórico registra "moveu a tarefa para …".
- **Seletor de situação do card:** lista as colunas do pipeline e Cancelada.
- **Nova tarefa:** o atalho fica na primeira coluna e cria a tarefa no pipeline aberto.
- **Agrupar por projeto:** continua valendo, com as colunas do pipeline em cada grupo.

### Outras abas

- **Lista, Calendário e Resumo:** mostram só as tarefas do pipeline, com o nome da coluna como situação (decisão 11).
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

## Tela de Pipelines (configuração)

Hoje o protótipo do time tem uma tela de Pipelines (Área de Trabalho > Pipelines) que mistura duas coisas: configurar o pipeline e ver os registros em quadro ou lista. Pela decisão 8, ela passa a ser **só de configuração**. Análise de 04/12/2026 (UX e negócio) sobre o que muda:

- **O que sai da tela:** o quadro, a lista, a faixa de resumo (registros, ganho, perda, taxa), os filtros que definem os registros e a gaveta do registro. Ver e mover registros fica na tela de cada um: tarefas na tela de Tarefas; os funis de Projetos (ex.: "Onboarding de seller", "Funil comercial") precisam de um lugar próprio, a definir.
- **O que fica:** a lista de pipelines e o formulário de cada um. Ganha **editar** e **excluir**, que hoje não existem.
- **Pipeline de Tarefas** (entidade nova na lista de entidades):
  - nome (o do setor; não há um campo de setor separado);
  - **gestores** (quem edita) e **pessoas alocadas** (quem vê na tela de Tarefas);
  - colunas em ordem, só com o nome, no lugar de Etapa, Ganho ou Perda; a posição define o papel (decisão 11), e a coluna **Cancelada** vem fixa no fim;
  - sem filtros de entrada: a tarefa entra ao ser criada ou pela automação.
- **Pipeline de registros** (Projetos e outras entidades): fica fora desta página (decisão de 04/12/2026). Onde os funis de projetos são configurados fica em aberto (item 11).
- **Excluir uma coluna em uso:** as tarefas vão para a coluna anterior (provisório; ver "Em aberto", item 4).
- **Ligações com Automações:** "Aplicar no pipeline" lê os pipelines de Tarefas desta tela, e a situação "Projeto muda de etapa no pipeline X" lê os pipelines de Projetos. O protótipo do time chama a etapa do onboarding de "Kickoff", e o canvas, de "Kick Off": falta confirmar o nome real.
- **Design system:** a tela do time usa PrimeIcons, cores fixas, um diálogo modal para criar e uma gaveta de 420px. No NestCRM: ícones Solar, tokens, e criar e editar numa gaveta de 560px.
- **Termos:** o protótipo do time diz "a pipeline" e, no estado vazio, "campo do tipo Stage", embora o tipo se chame "Pipeline". Fica "o pipeline" (decisão 10), e "Stage" sai dos textos da tela.

### No canvas (04/12/2026)

A página **Pipelines** está no menu, no grupo Operação, depois de Tarefas e Automações. O item só aparece para quem é gestor de algum pipeline. Quem não é gestor e abre a página vê um aviso e um link para Tarefas.

- **Só pipelines de tarefas** (decisão de 04/12/2026): os funis de projetos não ficam nesta página. Um pipeline não guarda tarefas: ele é só a definição das colunas.
- **Cartões:**
  - as colunas (ou etapas) lado a lado, como os cabeçalhos do quadro, marcadas "Entrada" (a primeira) e "Conclui a tarefa" (a última);
  - Cancelada fixa no fim, tracejada;
  - os gestores, as pessoas alocadas e quantas automações usam o pipeline;
  - editar e excluir só para os gestores daquele pipeline.
- **Gaveta de 560px (criar e editar):**
  - o nome, que não pode repetir;
  - os gestores (pelo menos um) e as pessoas alocadas;
  - as colunas, só com o nome, para arrastar (ou mover pelas setas do teclado) e tirar.
- **Validação:**
  - pelo menos duas colunas, todas com nome;
  - (a primeira coluna é a entrada e a última conclui a tarefa, pela posição).
- **Renomear:** as automações passam a usar o nome novo.
- **Provisório:**
  - um pipeline usado por automação não pode ser excluído;
  - ao excluir um pipeline de tarefas, as tarefas dele vão para o primeiro pipeline em que o responsável está alocado;
  - quando uma coluna sai, as tarefas dela vão para a coluna anterior.
- **Dados compartilhados:** o Quadro de Tarefas, o campo "Aplicar no pipeline" e o gatilho "Projeto muda de etapa no pipeline" leem os pipelines desta página. O armazenamento do protótipo é `nestcrm-pipelines-prototipo-v1`.

## Dados

- **Pipeline:** nome, gestores, pessoas alocadas e colunas em ordem.
- **Coluna:** nome e ordem. O papel (entrada, em andamento ou conclusão) vem da posição.
- **Tarefa:** ganha o pipeline e a coluna. A situação é o nome da coluna, ou Cancelada.
- **Histórico:** as mudanças de coluna e o cancelamento entram no histórico da tarefa.

## Em aberto

1. **Tarefa de outro setor some para quem pediu:** se a pessoa pede uma tarefa para alguém de outro setor, ela entra no pipeline desse setor. Como o pipeline separa todas as abas, quem pediu deixa de ver a tarefa em qualquer aba, a não ser que também esteja alocada nesse pipeline. É o esperado, ou quem pediu deve acompanhar a tarefa de alguma forma (ex.: uma visão "Pedidas por mim" fora dos pipelines)?
2. **Em qual pipeline a tarefa pessoal entra:** no pipeline do setor da pessoa, ou num que ela escolhe? E quando a pessoa está em mais de um?
3. **Tela dos gestores:** resolvido em 04/12/2026: é a tela de Pipelines, só de configuração, já no canvas (decisão 8 e seção "Tela de Pipelines").
4. **Mudar uma coluna em uso:** o provisório é mandar as tarefas da coluna excluída para a anterior. Confirmar se basta ou se o gestor escolhe o destino. Falta definir o que acontece ao renomear ou reordenar (sugestão: renomear mantém as tarefas na coluna).
5. **Alocação:** é por pessoa ou pela função (ex.: todo Designer entra em Design)? E quem cuida quando alguém troca de setor?
6. **Pacote com tarefas de vários setores:** um pipeline por automação leva todas as tarefas do pacote ao mesmo setor (ver `automacoes.md`, "Em aberto").
7. **Detalhe da tarefa:** mostrar o pipeline e a coluna no detalhe e no formulário Nova tarefa.
8. **Permissão:** "gestor" é uma permissão nova (ex.: `task_pipelines:manage`) ou vem de outro cadastro?
9. **To do:** a sugestão é o espelhamento futuro ler o papel da coluna (entrada, em andamento ou conclusão), e não o nome; confirmar quando o To do entrar no escopo.
10. **Mudanças no PRD:** incluir os pipelines de tarefas no modelo da tarefa avulsa (§9) e na `v0.10.0` (§6). O texto será proposto para aprovação antes de qualquer edição.
11. **Onde ficam os quadros de Projetos:** as tarefas são acessadas pelo módulo de Tarefas. Falta definir onde a equipe vê e move os projetos nos funis (ex.: "Onboarding de seller"), por exemplo um modo quadro na lista de Projetos.
