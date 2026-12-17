# PRD: Tarefas (tarefa avulsa)

- **Módulo:** Tarefas. `v0.10.0`
- **Status:** proposta para aprovação. O PRD principal (`NestCRM-Prototype/00-nestcrm-prd.md`) não foi alterado. Ver `00-mudancas-no-prd-principal.md`.
- **Data:** 10/12/2026
- **Documentos irmãos:** `01-prd-pipelines.md` (configuração dos pipelines) e `03-prd-automacoes.md` (tarefas criadas por automação).
- **Protótipo:** canvas de Tarefas no Claude (Resumo, Lista, Quadro, Calendário, Anotações, Movimentação, Gaveta e Nova tarefa). A base é a tela Tarefas (`NvTarefas`) do protótipo do time.
- **Fontes de origem:** `features/tarefas/propostas/tarefas-tela.md` e as decisões de 04/12 a 10/12/2026.

## 1. Contexto e problema

A operação tem três necessidades que hoje se misturam: afazeres pessoais, pedidos entre pessoas e setores (hoje feitos como Tickets no NestOps) e o acompanhamento do trabalho por conta e por evento. Sem um módulo próprio, cada setor controla isso à parte e quem pediu não acompanha o andamento.

## 2. Objetivo

Oferecer uma tela única de **tarefas avulsas**, organizadas por **pipeline**, em que a pessoa:
- vê e conduz as tarefas de que é responsável;
- pede tarefas a outras pessoas e acompanha;
- agrupa o trabalho por conta ou por evento;
- guarda anotações em pastas por conta.

Escopo desta versão: **só a tarefa avulsa**. A tela To do (espelho do Calendário do NestOps) fica fora; a tarefa avulsa deve permanecer compatível com um espelhamento futuro.

## 3. Usuários

| Perfil | Necessidade |
|---|---|
| Responsável pela tarefa | Ver, conduzir e concluir as tarefas que recebeu |
| Quem pede | Pedir uma tarefa a outra pessoa e acompanhá-la (Solicitações) |
| Quem programa automações | Tarefas criadas por automação chegam como tarefas avulsas com origem "automação" |
| Quem configura pipelines | Define os pipelines que separam a tela (ver `01-prd-pipelines.md`) |

## 4. Escopo

**Dentro:** Resumo, Lista, Quadro, Calendário, Anotações, Movimentação, detalhe da tarefa (Gaveta), Nova tarefa, filtros e a visão Solicitações.

**Fora:**
- prioridade (saiu em 10/12/2026);
- transferência de tarefa entre pipelines;
- botão Encaminhar e a seção "Encaminhamentos" no detalhe (saíram em 10/12/2026; o desenho antigo está em `features/tarefas/propostas/encaminhamento-com-registros.md`);
- exportar a Lista em CSV;
- subtarefas de sugestões (ADS) e vínculo real entre pasta e conta: não estão nesta versão;
- a tela To do.

## 5. Conceitos

- **Tarefa avulsa:** tarefa com título, responsável, pipeline, coluna (status), prazo, vínculo opcional (conta ou evento), tags, subtarefas, discussão e histórico.
- **Vínculo:** **Nenhum** (só o responsável vê), **Conta** ou **Evento**. "Cliente" passou a se chamar **conta** nos textos.
- **Responsável:** a pessoa responsável pela tarefa. A equipe do projeto continua chamada de "usuários do projeto".
- **Minhas tarefas:** as tarefas de que a pessoa é responsável.
- **Solicitações:** as tarefas que a pessoa pediu para outra pessoa e acompanha. Existe só para tarefas feitas para outra pessoa. Antes se chamava "Encaminhados".
- **Status:** o nome da coluna do pipeline, ou Cancelada.

## 6. Requisitos funcionais

### 6.1 Pipeline na tela
- **RF-01.** O pipeline separa todas as abas: Resumo, Lista, Quadro, Calendário e Movimentação, mais a contagem de Minhas tarefas. Tudo conta só as tarefas dos pipelines escolhidos. **Anotações não são separadas**, porque são pessoais.
- **RF-02.** Um **seletor de pipeline** (botão em roxo, com borda, ao lado do título) abre um menu que vale para todas as abas. Cada opção mostra quantas tarefas estão em aberto e quantas estão atrasadas.
- **RF-03.** Em **Minhas tarefas**, o menu lista só os pipelines em que a pessoa está alocada:
  - em mais de um: dá para marcar vários e ver as tarefas juntas, com o pipeline de cada uma na Lista. Todos vêm marcados e pelo menos um fica marcado;
  - no **Quadro**: sempre um pipeline só;
  - em um só: o menu tem só essa opção e avisa que a pessoa está alocada apenas nele;
  - em nenhum: não há seletor e aparece o estado vazio "Você não está em nenhum pipeline. As tarefas aparecem só nos pipelines em que você está alocado. Peça a quem configura o pipeline do seu setor para incluir você."
- **RF-04.** Em **Solicitações**, a escolha é de uma opção por vez: "Todos os pipelines" ou um dos pipelines com pedidos da pessoa, mesmo que ela não esteja alocada nele.
- **RF-05.** A tarefa nova entra na **primeira coluna** do pipeline. Tarefa sem pipeline gravado (as que já existem) aparece no primeiro pipeline do responsável.
- **RF-06.** Tarefa pessoal também entra num pipeline.

### 6.2 Lista
- **RF-07.** A Lista agrupa **só por Conta (padrão) ou por Evento**. Não existe "Sem agrupar". Tarefa sem o vínculo vai para "Sem conta" ou "Sem evento", no fim.
- **RF-08.** Cada grupo é um **acordeão separado**, com borda e espaço entre eles. O cabeçalho aberto fica em roxo claro.
- **RF-09.** Colunas: Tarefa, Pipeline (só se há mais de um), Responsável, Status, Prazo e Comentários.
- **RF-10.** O cabeçalho do grupo tem um botão de pasta que abre a aba Anotações na pasta com o nome da conta ou do evento. Se a pasta não existe, é criada.
- **RF-11.** O prazo atrasado fica em destaque na própria data. Não há tag "Atrasada".
- **RF-12.** Não há Exportar CSV, coluna "Relacionado a" nem prioridade.

### 6.3 Quadro
- **RF-13.** As colunas são as do pipeline escolhido, com a cor do papel de cada uma, mais Cancelada no fim.
- **RF-14.** O Quadro agrupa por Conta ou por Evento em acordeões. **Só um fica aberto por vez**: abrir um fecha os outros, e o primeiro começa aberto. O cabeçalho aberto fica em roxo claro.
- **RF-15.** Arrastar um card:
  - para uma coluna de **outro papel**: o histórico registra a mudança de status, com desfazer;
  - para uma coluna do **mesmo papel**: o histórico registra "moveu a tarefa para …".
- **RF-16.** O seletor de status do card lista as colunas do pipeline e Cancelada. Cancelar pede o motivo. A tarefa recorrente não tem a opção Cancelada; arrastá-la para essa coluna só mostra um aviso.
- **RF-17.** O atalho "Nova tarefa" fica na primeira coluna e cria a tarefa no pipeline aberto.
- **RF-18.** Os cards não mostram prioridade nem a tag "Atrasada".

### 6.4 Filtros
- **RF-19.** Os filtros ficam num **painel lateral** de 360px, à direita, que **empurra o conteúdo** (abaixo de 900px, fica por cima). Fecha pelo X ou pelo botão Filtros.
- **RF-20.** Seções: **Status** (o nome da coluna), **Prazo**, **Tags** e **Conta ou evento**. Não há filtro de prioridade.
- **RF-21.** **Tags** e **Conta ou evento** são multiselects: campo com chips e lista suspensa com caixas de seleção. A lista de contas e eventos tem busca.
- **RF-22.** O filtro de pessoas ("Ver tarefas de um colaborador") é outro painel lateral igual. **Abrir um fecha o outro.**

### 6.5 Detalhe da tarefa (Gaveta)
- **RF-23.** Gaveta de **560px**, com: status, vínculo (**Conta** ou Evento), tags, responsável, prazo, anotações, descrição, subtarefas, discussão e histórico.
- **RF-24.** O selo de status mostra o nome da coluna. **Aguardando aprovação** aparece em laranja.
- **RF-25.** O detalhe não tem prioridade, Encaminhar, "Pedida por", "Participantes", "Encaminhamentos" nem a tag "Atrasada".
- **RF-26.** Os campos de título, descrição, vínculo e prazo são editáveis. Na tarefa recorrente, o prazo não é editável.

### 6.6 Nova tarefa
- **RF-27.** Campos: título, responsável, vínculo (**Nenhum**, **Conta** ou **Evento**), prazo, tags, descrição e pipeline.
- **RF-28.** Quando o responsável está em mais de um pipeline, o formulário pede o pipeline.
- **RF-29.** Para **pedir a outra pessoa**, a tarefa precisa de conta ou evento, e só quem está ligado a ele pode ser responsável.
- **RF-30.** Há um só "Prazo sugerido". Não há prioridade.
- **RF-31.** Só tarefas ligadas a conta ou evento podem ser pai de uma subtarefa.
- **RF-32.** Se faltar campo, a mensagem diz o que falta ("Para criar, preencha o título, a conta ou o evento…").

### 6.7 Anotações
- **RF-33.** As anotações são organizadas em **pastas**; a regra é que fiquem dentro de cada **conta**.
- **RF-34.** O botão de pasta do cabeçalho do grupo da Lista leva à pasta da conta ou do evento. No canvas, a pasta é só um nome igual ao da conta; ainda não há vínculo real.
- **RF-35.** As anotações podem ter tarefas vinculadas, que continuam aparecendo nelas mesmo fora do pipeline escolhido.

## 7. Regras de negócio

- **RN-01.** A tarefa nunca muda de pipeline depois de criada. Passar a tarefa a outra pessoa não troca o pipeline.
- **RN-02.** O nome da coluna é o status. A posição define o papel (entrada, em andamento, conclusão). Cancelada é fixa.
- **RN-03.** A tarefa só aparece para quem está alocado no pipeline dela, exceto em Solicitações (quem pediu acompanha em qualquer pipeline).
- **RN-04.** A tarefa não tem prioridade.
- **RN-05.** Cancelar pede o motivo. A tarefa recorrente não é cancelada: pode ser pausada somente dessa vez ou tirada da recorrência, e nesse caso fica em Cancelada.
- **RN-06.** Tarefa criada por automação é uma tarefa avulsa com origem "automação", e o histórico registra que a automação a criou. Se a automação repete, o prazo é calculado e não muda (RN-07 de `03-prd-automacoes.md`); se é só uma vez por conta, nasce sem data final.
- **RN-07.** Cores de status: Em andamento é azul e Aguardando aprovação é laranja, na Lista, no Quadro, no Calendário e na Gaveta.

### Exemplo de pipeline: Operações (coluna Aguardando aprovação)
Colunas: A fazer, Em andamento, Aguardando aprovação, Concluída. Nesse pipeline, **Aguardando aprovação** é a coluna em que a pessoa tem o material pronto e o envia ao seller para aprovar. Se o seller aprovar, a tarefa segue para Concluída. Se reprovar, **volta para Em andamento**. Pela posição, a coluna conta como em andamento. No protótipo, a volta é feita à mão, movendo a tarefa. Não há botões de aprovar e reprovar nem registro de quem aprovou.

## 8. Dados

| Entidade | Campos principais |
|---|---|
| Tarefa | título, descrição, responsável, pipeline, coluna (status), prazo, vínculo (tipo e nome), tags, origem (manual ou automação), subtarefas, discussão, histórico |
| Anotação | título, texto, pasta, tarefas vinculadas |
| Pasta | dono, nome (igual ao da conta ou do evento no canvas) |

Armazenamento do protótipo: tarefas em `nestcrm-tarefas-prototipo-v9`.

## 9. Interface e design system

- Ícones Solar via `AppIcon`, tokens do preset e gaveta de 560px. Não copiar os padrões do protótipo do time (PrimeIcons, cores fixas, detalhe em modal).
- A tela mostra o nome da pessoa responsável com o nome "Responsável".

### Estados
- nenhum pipeline alocado (estado vazio do RF-03);
- lista, quadro ou resumo sem tarefas no pipeline;
- nada encontrado na busca ou nos filtros;
- grupo "Sem conta" e "Sem evento";
- campos obrigatórios faltando na Nova tarefa.

## 10. Dependências

- **Pipelines:** `01-prd-pipelines.md`.
- **Automações:** `03-prd-automacoes.md`.
- **Eventos:** o vínculo de evento usa a lista de eventos do módulo de Eventos.

## 11. Critérios de aceite

1. A pessoa alocada em dois pipelines marca os dois no seletor e vê as tarefas juntas na Lista, com o pipeline de cada uma; no Quadro só escolhe um.
2. A pessoa sem alocação vê o estado vazio e nenhum seletor.
3. A Lista agrupa por Conta; trocar para Evento reagrupa; tarefas sem vínculo ficam no fim, em "Sem conta" ou "Sem evento".
4. Abrir um acordeão do Quadro fecha o que estava aberto; ao entrar, só o primeiro está aberto.
5. Clicar no botão de pasta do grupo abre as Anotações na pasta daquela conta e a cria se não existir.
6. Os filtros abrem no painel lateral, empurram o conteúdo, e abrir o de pessoas fecha o de filtros.
7. Tags e Conta ou evento aceitam várias escolhas, e os chips aparecem no filtro ativo.
8. A Lista, o Quadro, o filtro e a Gaveta não têm prioridade, Exportar CSV nem a tag "Atrasada".
9. A Gaveta não tem Encaminhar, "Pedida por", "Participantes" nem "Encaminhamentos".
10. Pedir a tarefa a outra pessoa exige conta ou evento, e só quem está ligado a ele pode ser escolhido.
11. Mover um card para outra coluna do mesmo papel registra "moveu a tarefa para …"; para outro papel, registra a mudança de status com desfazer.
12. A tarefa criada por uma automação aparece na primeira coluna do pipeline escolhido, com o histórico "A automação … criou a tarefa". Se a automação repete, ela já vem com o prazo calculado; se é só uma vez por conta, vem sem data final.
13. "Aguardando aprovação" aparece em laranja em todas as visões.

## 12. Fora desta versão

- Espelhamento com a tela To do (a sugestão é ler o papel da coluna, e não o nome).
- Subtarefas de sugestões (ADS).
- Vínculo real entre pasta de anotações e conta.
- Retorno do botão Encaminhar.
