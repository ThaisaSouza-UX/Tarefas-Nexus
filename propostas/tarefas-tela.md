# Proposta: regras da tela de Tarefas

- **Módulo:** Tarefas (tarefa avulsa), `v0.10.0`
- **Situação:** em discussão. O PRD não foi alterado; a mudança aguarda aprovação.
- **Data:** 10/12/2026. Reúne as regras da tela de Tarefas que estavam em `pipelines-de-tarefas.md`, mais as decisões de 10/12/2026 aplicadas no canvas.
- **Protótipo:** canvas de Tarefas no Claude (Resumo, Lista, Quadro, Calendário, Anotações, Movimentação, Gaveta e Nova tarefa).
- **Relacionadas:** `pipelines-de-tarefas.md` (a tela de Pipelines, onde os gestores configuram os pipelines), `automacoes.md` e `encaminhamento-com-registros.md` (desenho antigo de encaminhar, hoje sem botão na tela).

## Resumo

A tela de Tarefas mostra as tarefas por **pipeline**. A pessoa vê **Minhas tarefas** (de que é responsável) e **Solicitações** (as que pediu para outra pessoa). A **Lista** e o **Quadro** agrupam por **conta** ou por **evento**, em acordeões. O **nome da coluna do pipeline é o status** da tarefa. Não há prioridade.

## Pipeline na tela

1. **O pipeline separa todas as abas:** Resumo, Lista, Quadro, Calendário e Movimentação, mais a contagem de Minhas tarefas. Tudo conta só as tarefas dos pipelines escolhidos. **Anotações** não separa, porque são pessoais.
2. **Seletor de pipeline:** um botão ao lado do título, em roxo e com borda, que abre um menu e vale para todas as abas. Cada opção mostra quantas tarefas estão em aberto e quantas estão atrasadas.
3. **Quem vê o quê:** em Minhas tarefas, a pessoa só escolhe pipelines em que está **alocada**.
   - em **mais de um**: dá para marcar vários e ver as tarefas juntas, com o pipeline de cada uma na Lista. Todos vêm marcados (provisório) e pelo menos um fica marcado;
   - no **Quadro**: sempre um pipeline só;
   - em **um**: o menu tem só essa opção e avisa que a pessoa está alocada apenas nele;
   - em **nenhum**: não há seletor, e aparece o estado vazio "Você não está em nenhum pipeline. As tarefas aparecem só nos pipelines em que você está alocado. Peça ao gestor do seu setor para incluir você."
4. **Em Solicitações,** a escolha é de uma opção por vez: "Todos os pipelines" ou um dos pipelines com pedidos da pessoa, mesmo que ela não esteja alocada nele.
5. **A tarefa nunca muda de pipeline** depois de criada. Passar a tarefa para outra pessoa não troca o pipeline.
6. **Tarefa pessoal** também entra num pipeline. A tarefa nova entra na **primeira coluna**.
7. **Tarefa sem pipeline gravado** (as que já existem): aparece no primeiro pipeline do responsável.
8. **O nome da coluna é o status:** a posição define o papel (a primeira é a entrada, a última conclui a tarefa, as do meio contam como em andamento), e **Cancelada** é fixa no fim e pede o motivo. O nome da coluna aparece na Lista, no Resumo, nos filtros e no histórico da tarefa.
9. **Cores do status:** Em andamento é azul e **Aguardando aprovação é laranja**, na Lista, no Quadro, no Calendário e na Gaveta.

## Solicitações

- É a visão das tarefas que a pessoa **pediu para outra pessoa** e acompanha. Antes se chamava "Encaminhados". Não há encaminhados: só tarefas feitas para outra pessoa.
- Quem pediu pode acompanhar a tarefa em qualquer pipeline, mesmo sem estar alocado nele.
- No detalhe da tarefa **não há** botão Encaminhar, nem "Participantes", nem a seção "Encaminhamentos" (10/12/2026). A linha "Pedida por" voltou (11/12/2026), com o criador original (seção abaixo).

## Remetente e destinatário (decisão de 11/12/2026)

- **Toda tarefa avulsa tem um remetente e um destinatário.** O **remetente** é quem pediu: o **criador original**, que não muda se a tarefa for reatribuída. O **destinatário** é quem faz. Na tarefa pessoal, os dois são a mesma pessoa.
- **Na tela, o destinatário continua se chamando "Responsável"** (decisão de 11/12/2026). "Destinatário" e "remetente" são só termos da análise; a tela usa "Responsável" e "Pedida por".
- **A separação continua por abas, sem filtro de origem:**
  - **Minhas tarefas:** eu sou o destinatário. Nas tarefas pedidas por outra pessoa, o cartão e a linha da Lista mostram o remetente ("Pedida por [pessoa]"); na pessoal não há marcador.
  - **Solicitações:** eu sou o remetente e o destinatário é outra pessoa. O cartão mostra "Para [pessoa]".
- **Detalhe da tarefa:** mostra "Pedida por" (o remetente) e "Responsável"; quando são a mesma pessoa, vale como tarefa pessoal. Continuam sem Encaminhar, "Participantes" e "Encaminhamentos".
- **O Quadro** segue só com as tarefas de Minhas tarefas, porque as de Solicitações estão nas colunas do pipeline de outra pessoa.

## Lista

- **Agrupa só por Conta (padrão) ou por Evento.** Não existe "Sem agrupar". Tarefa sem o vínculo vai para "Sem conta" ou "Sem evento", no fim. "Cliente" passou a se chamar **conta** nos textos.
- **Cada grupo é um acordeão separado,** com borda e espaço entre eles. O cabeçalho aberto fica em **roxo claro**.
- **Colunas:** Tarefa, Pipeline (só se há mais de um), Responsável, Status, Prazo e Comentários.
- **Sem Exportar CSV, sem "Relacionado a", sem prioridade e sem a tag "Atrasada".** O prazo atrasado continua em destaque na própria data.
- **Pasta da conta ou do evento:** o cabeçalho do grupo tem um botão de pasta que abre a aba Anotações na pasta com o nome da conta ou do evento (no canvas, é só uma pasta com o mesmo nome; ainda não há vínculo real).

## Quadro

- **Colunas:** as do pipeline escolhido, com a cor do papel de cada uma, mais Cancelada no fim.
- **Agrupa por Conta ou por Evento,** em acordeões. **Só um fica aberto por vez:** abrir um fecha os outros, e o primeiro começa aberto. O cabeçalho aberto fica em roxo claro.
- **Arrastar:**
  - para uma coluna de **outro papel**: o histórico registra a mudança de status, com desfazer;
  - para uma coluna do **mesmo papel** (entre colunas do meio): o histórico registra "moveu a tarefa para …".
- **Seletor de status do card:** lista as colunas do pipeline e Cancelada.
- **Nova tarefa:** o atalho fica na primeira coluna e cria a tarefa no pipeline aberto.
- Os cards não mostram prioridade nem a tag "Atrasada".

## Filtros

- **Painel lateral** à direita, de 360px, que **empurra o conteúdo** (abaixo de 900px fica por cima). Fecha pelo X ou pelo botão Filtros.
- **Seções:** Status, **Origem**, Prazo, Tags e Conta ou evento. **Não há filtro de prioridade.**
- **Origem (11/12/2026):** caixas de seleção com contagem, que se somam: **Tarefa de automação** (criada por uma automação), **Tarefa pessoal** (remetente e responsável são a mesma pessoa) e **Solicitada por terceiros** (outra pessoa pediu). Cada tarefa tem uma só origem; a de automação vem primeiro. A seção **não aparece em Solicitações**, onde todas as tarefas são pedidas por quem está logado. Vira o chip "Origem: …".
- **Tags e Conta ou evento são multiselects:** campo com chips e lista suspensa com caixas de seleção e contagem. A lista de contas e eventos tem busca.
- **Filtro de pessoas** (botão "Ver tarefas de um colaborador"): outro painel lateral, igual, com a lista de pessoas. **Abrir um fecha o outro.**

## Detalhe da tarefa (Gaveta)

- Gaveta de 560px, com o status, o vínculo (**Conta** ou Evento), as tags, o responsável, o prazo, as anotações, a descrição, as subtarefas, a discussão e o histórico.
- **Sem** prioridade, Encaminhar, "Pedida por", "Participantes", "Encaminhamentos" nem a tag "Atrasada".
- **"Responsável"** continua sendo a pessoa responsável pela tarefa. A equipe do projeto segue "usuários do projeto".

## Nova tarefa

- Quando o responsável está em mais de um pipeline, o formulário pede o pipeline (provisório).
- O vínculo é **Nenhum**, **Conta** ou **Evento**. Para pedir a outra pessoa, a tarefa precisa de conta ou evento, e só quem está ligado a ele pode ser responsável.
- **Sem prioridade.** O prazo sugerido é um só ("Prazo sugerido").

## Anotações

- Organizadas em **pastas**; a regra é que fiquem em pastas dentro de cada **conta**. O botão de pasta da Lista leva à pasta da conta ou do evento.
- Anotações são pessoais e não são separadas por pipeline.

## Pipeline Operações: a coluna Aguardando aprovação

Decidida em 10/12/2026. É a coluna em que a Assessor tem o material pronto e o envia ao seller para aprovar. Se o seller aprovar, a tarefa segue para Concluída. Se reprovar, **volta para Em andamento**. Pela posição, a coluna conta como em andamento. A coluna "Aguardando o seller" deixou de existir. No protótipo a volta é feita à mão, movendo a tarefa; não há botões de aprovar e reprovar nem registro de quem aprovou (a definir, se for preciso).
