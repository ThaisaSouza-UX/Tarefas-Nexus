# PRD: Automações de tarefas

- **Módulo:** Automações, junto com Tarefas. `v0.10.0` (versão a confirmar)
- **Status:** proposta para aprovação. O PRD principal (`NestCRM-Prototype/00-nestcrm-prd.md`) ainda lista "Automações" fora do escopo inicial (§8). Ver `00-mudancas-no-prd-principal.md`.
- **Data:** 10/12/2026 (regra sem "Quando" desde 09/12/2026)
- **Documentos irmãos:** `01-prd-pipelines.md` e `02-prd-tarefas.md`.
- **Protótipo:** canvas de Tarefas no Claude (artboards Automações, Nova automação, Pacotes e Editar pacote). A base é a tela Automações (`NvAutomacoes`) do protótipo do time.
- **Fontes de origem:** `features/automacoes/propostas/automacoes.md`, `features/automacoes/propostas/condicoes-de-automacao.md` e `features/automacoes/propostas/automacoes-campos-condicoes.md`.

## 1. Contexto e problema

No NestOps, a equipe cria à mão as mesmas tarefas para cada conta nova ou em risco. Isso gera esquecimentos e trabalho repetido, e o modelo de tarefa do NestOps não diz quem deve fazê-la.

## 2. Objetivo

Permitir que a equipe programe **o que o sistema faz sozinho**: fazer **tarefas aparecerem para as contas que atendem a certas condições**, em pacote ou uma só, cada uma já atribuída à função certa do projeto, no pipeline do setor certo.

As ações de rotina do sistema (criar OS, exportar listas, recomendar inativações) **saíram** da tela em 07/12/2026.

## 3. Usuários e permissão

| Perfil | O que faz |
|---|---|
| Quem tem `automations:manage` ("Gerenciar automações") | Cria, edita, pausa, simula e exclui automações, pacotes e tarefas cadastradas |
| Responsável pela tarefa criada | Recebe a tarefa na tela de Tarefas, pela função |

- **Execução:** cada automação roda **em nome de quem a programou**, com as permissões e a leitura dessa pessoa.
- Sem a permissão, o item não aparece no menu, e a página mostra o aviso de acesso.

## 4. Escopo

**Dentro:**
- automações com Se, Então, Frequência e Contas;
- duas ações: **aplicar um pacote** e **criar uma tarefa**;
- pacotes e tarefas cadastradas;
- prévia, simulação e detalhe da automação.

**Fora:**
- gatilhos e eventos ("Quando"): saíram em 09/12/2026;
- ações de rotina do sistema (criar OS, exportar listas, recomendar inativações);
- grupos de condições ligados por OU;
- escolher outra coluna de entrada (a tarefa entra na primeira);
- campos que só existiam no momento do evento: motivo do churn, produto anterior e novo status do projeto; e os movimentos upgrade, downgrade, mudança de produto, retorno do cliente e contrato pausado.

## 5. Conceitos

- **Automação:** regra no formato **Se** (condições) → **Então** (ação) → **Frequência** → **Contas**.
- **Pacote:** modelo reutilizável de tarefas, montado na aba Pacotes.
- **Tarefa cadastrada:** modelo de uma tarefa, com **título**, **descrição** (opcional) e **função**. A função vem do cadastro, e o pacote não a repete.
- **Verificação diária:** o sistema avalia as contas **uma vez por dia**. O horário é do sistema e não aparece na tela.
- **Função:** papel da pessoa no projeto (por exemplo Assessor ou Designer). A tarefa vai para quem tem a função no projeto da conta.

Em voz alta: "Se a conta tem Platinum e está em risco, então aplicar o pacote Plano de retenção, a cada 2 semanas, para todas as contas."

## 6. Requisitos funcionais

### 6.1 Tela e cartões
- **RF-01.** A página **Automações** fica no grupo Operação, junto de Tarefas. O cabeçalho tem título, descrição, aviso da permissão e o botão principal ("Nova automação"; "Novo pacote" na aba Pacotes).
- **RF-02.** Há três listas: **Automações**, **Pacotes** e **Tarefas cadastradas**.
- **RF-03.** Na aba Automações: filtro Todas / Ativas / Pausadas, com contagem, e busca por condição, pacote ou tarefa.
- **RF-04.** O **cartão da automação** tem:
  - **Cabeçalho:** botão ativar ou pausar, título, tag "Pausada" quando for o caso, e as ações Simular, editar e excluir.
  - **Título:** o nome da automação. Sem nome, mostra o que a ação produz (o nome do pacote ou o título da tarefa cadastrada).
  - **Regra em etapas:** **Se → Então**. No Se, até duas condições em chips ligados por "e" e um "+N" para as outras; sem condição, "Sem condição: vale para todas as contas". No Então, a ação, o pacote com a quantidade de tarefas, e o chip do pipeline.
  - **Rodapé:** frequência, contas, em nome de quem roda e a última verificação com as tarefas criadas.
  - Pausada: regra e rodapé esmaecidos.
- **RF-05.** Clicar no cartão abre o **detalhe** (gaveta de 560px, só leitura) com a regra, as tarefas, o pipeline, a execução (última verificação, quantas contas já receberam, quantas receberiam hoje) e os botões Excluir, Simular e Editar.
- **RF-06.** Os cartões de pacote mostram nome, descrição, tarefas numeradas, e onde é usado ("Usado em N automações", com até duas pelo nome e "+N").

### 6.2 Formulário (gaveta de 560px, expansível até 1040px)
- **RF-07.** Passos: **1. Se, 2. Então, 3. Frequência, 4. Contas**, mais um resumo da regra em frase. Expandida, o resumo vira uma coluna fixa à direita.
- **RF-08.** **Nome da automação:** campo opcional no topo. Aparece como título na lista, na busca e na descrição das tarefas criadas ("Criada pela automação …").
- **RF-09.** Cada condição aparece como frase legível e abre para edição uma de cada vez, com campo agrupado por tema, operador em botões segmentados, valores em chips e botão "Pronto". "Adicionar condição" lista os campos por grupo, com o tipo e a marca "em uso".
- **RF-10.** Uma condição incompleta abre sozinha com o erro ao tentar salvar.
- **RF-11.** O passo Então oferece as duas ações (ver 6.3). As duas pedem o campo obrigatório **Aplicar no pipeline**, com a ajuda "As tarefas entram na primeira coluna do pipeline e não mudam de setor depois. Os pipelines e as colunas são editados por quem configura o pipeline."
- **RF-12.** Salvar exige: condição completa, ação escolhida, pipeline escolhido e, em "Somente as selecionadas", pelo menos uma conta.

### 6.3 Ações
- **RF-13.** **Aplicar um pacote:** cria uma tarefa para cada tarefa cadastrada do pacote.
- **RF-14.** **Criar uma tarefa:** escolhe uma tarefa cadastrada e cria uma tarefa.
- **RF-15.** São as **únicas duas ações**.

### 6.4 Pacotes e tarefas cadastradas
- **RF-16.** **Pacote:** nome, para que serve e tarefas (adicionar e tirar). Cada linha escolhe uma tarefa cadastrada.
- **RF-17.** **Tarefa cadastrada:** lista com busca; título, descrição opcional e função, com a contagem de pacotes e automações em que é usada.
- **RF-18.** Mudar um pacote ou uma tarefa cadastrada vale **só para as próximas tarefas criadas**. As tarefas já criadas não mudam.
- **RF-19.** Um pacote em uso não pode ser excluído, e uma tarefa cadastrada em uso também não. Antes, troca-se o pacote nas automações ou excluem-se as automações.

### 6.5 Prévia e simulação
- **RF-20.** A gaveta mostra ao vivo **"Atendem hoje: N de M contas"**, com os nomes, e diz:
  - quantas contas receberiam na próxima verificação;
  - quantas ficam de fora **pela frequência** (já receberam);
  - quantas ficam de fora **por falta de dado**, e em qual campo.
- **RF-21.** **Simular** mostra quem atende hoje, sem criar tarefas.
- **RF-22.** Se nenhuma conta atende hoje, a prévia avisa, mas deixa salvar.
- **RF-23.** **Efeito retroativo:** ao salvar, toda conta que já atende recebe as tarefas na primeira verificação. Quando N é grande, a prévia destaca o aviso antes de salvar ("120 contas receberão o pacote amanhã").

## 7. Regras de negócio

### Condições (Se)
- **RN-01.** Sem condição, a regra vale para todas as contas do alcance.
- **RN-02.** Entre condições diferentes vale **E**, sem limite de quantidade.
- **RN-03.** **Dado vazio:** a conta **não atende**, exceto em "está vazio". Nos campos de vários valores e nas funções, não ter nenhum é uma resposta válida ("não contém" atende).
- **RN-04.** Tipos de condição:

| Tipo | Operadores |
|---|---|
| Lista | igual a, diferente de (marca um ou mais valores; "igual a" basta um valer, "diferente de" não pode ser nenhum) |
| Vários valores (serviços, tags) | contém, contém todos, não contém |
| Valor em R$ e número | maior que, maior ou igual a, igual a, menor ou igual a, menor que |
| Tempo | mais de, menos de, entre (em dias, meses ou anos) |
| Sim ou não | está, não está (por exemplo inadimplente) |
| Funções no projeto | contém, não contém |
| Vazio | está vazio, está preenchido |

### Campos disponíveis (valem sempre, em qualquer automação)

| Grupo | Campos |
|---|---|
| Conta do cliente | Tempo de casa, serviços da conta, risco de churn (Sem risco, Em risco, Risco revertido), sinal do risco, etapa do pipeline de projetos |
| Contrato | Produto, categoria do produto, tipo de cobrança, forma de pagamento, valor do contrato |
| Datas do contrato | Fim da vigência (faltam menos de N dias), início (há mais de N dias), vencimento (faltam N dias, vence hoje, venceu há N dias). Contratos sem a data ficam de fora |
| Projeto | Funções no projeto, usuários no projeto, status do projeto |
| Empresa | Regime tributário |
| Churn e financeiro | Situação de churn, tempo na situação de churn, inadimplente |
| Evento | Inscrito no evento, categoria do evento |

- **RN-05.** **Tempo de casa** conta do início do primeiro contrato ("Cliente desde"), com mais de, menos de ou entre, em dias, meses ou anos. Começa em "menos de 3 meses". Para pegar só contas novas, usa-se "Tempo de casa menos de N dias".
- **RN-06.** Situações que eram "Quando" viram estado: contrato ativado vira Tempo de casa ou início do contrato; fim da vigência vira Fim da vigência; churn solicitado ou efetivado vira Situação de churn; mudança de etapa vira Etapa do pipeline; mudança de status vira Status do projeto; inscrito num evento vira Inscrito no evento; risco avaliado vira Risco de churn.

### Ação e tarefa criada
- **RN-07.** A tarefa criada é uma **tarefa avulsa** com origem "automação", **sem prioridade**, na **primeira coluna** do pipeline escolhido, e **não muda de pipeline** depois. Se a automação **repete**, o prazo vai do dia da criação até a véspera da próxima repetição (sexta, se cair no fim de semana) e não pode ser trocado. Se é **só uma vez por conta**, nasce sem data final, e o responsável a define quando for o caso.
- **RN-08.** O histórico da tarefa registra "A automação … criou a tarefa".
- **RN-09.** A função vem da tarefa cadastrada. Se ninguém no projeto tem a função, a tarefa vai para quem programou a automação.
- **RN-10.** **Aplicar no pipeline** é obrigatório e vale para todas as tarefas que a automação cria. Um pipeline usado por uma automação não pode ser excluído.

### Frequência
- **RN-11.** **Só uma vez por conta** (padrão): a conta que já recebeu não recebe de novo, mesmo que continue atendendo.
- **RN-12.** **Repetir:** a conta recebe de novo a cada N dias, semanas ou meses, enquanto atender. A repetição para quando a conta deixa de atender, depois de N vezes ou numa data. A repetição conta a partir do primeiro recebimento.
- **RN-13.** Não há "toda vez", dia da semana, dia do mês nem horário.

### Contas
- **RN-14.** **Todas as contas aplicáveis** (padrão): as que atendem às condições, inclusive as que passarem a atender depois.
- **RN-15.** **Somente as selecionadas:** só as marcadas, e só se as condições valerem. Marca-se pelo menos uma. A lista tem busca (ignora acentos), mantém as marcadas visíveis durante a busca e mostra "N de M selecionadas".

### Execução
- **RN-16.** A verificação é diária. A tarefa pode nascer até um dia depois de a conta passar a atender.
- **RN-17.** Excluir uma automação **não apaga** as tarefas que ela já criou. Para parar por um tempo, a pessoa pausa.
- **RN-18.** A automação roda em nome de quem a programou.

## 8. Exemplos (fictícios)

- **Contas Platinum ou Enterprise recém-chegadas:** se o tempo de casa é menos de 30 dias **e** os serviços da conta contêm Platinum ou Enterprise → aplicar o pacote "Aceleração", só uma vez por conta, para todas as contas.
- **Contas em risco:** se o risco de churn é Em risco **e** o sinal é "Questionou o preço" ou "Pouco engajamento" **e** os serviços contêm Gestão de Ads ou Consultoria → aplicar o pacote "Plano de retenção", a cada 2 semanas até sair do risco.
- **Onboarding:** se a etapa do pipeline de projetos é Kickoff **e** os serviços contêm Gestão de marketplace → aplicar o pacote "Kickoff do onboarding", só uma vez por conta.
- **Renovação:** se faltam menos de 30 dias para o fim da vigência → criar a tarefa "Contato de renovação", só uma vez por conta, para as contas selecionadas.

## 9. Dados

| Entidade | Campos |
|---|---|
| Automação | nome (opcional), condições, ação, pacote ou tarefa cadastrada, pipeline, frequência, contas, estado (ativa ou pausada), em nome de quem roda, última verificação |
| Pacote | nome, descrição, tarefas cadastradas em ordem |
| Tarefa cadastrada | título, descrição (opcional), função |
| Registro por conta | automação, conta, quantas vezes recebeu, data do último recebimento |

Armazenamento do protótipo: automações em `nestcrm-automacoes-prototipo-v17`.

## 10. Interface e estados

- Ícones Solar, tokens do preset e gaveta de 560px.
- Estados: nenhuma automação, nenhum pacote, nada encontrado na busca ou no filtro, sem permissão, pacote em uso (não excluível), condição sem valor, título vazio, pipeline não escolhido, nenhuma conta atende hoje.

## 11. Dependências

- **Pipelines:** `01-prd-pipelines.md` (o campo "Aplicar no pipeline").
- **Tarefas:** `02-prd-tarefas.md` (a tarefa criada é uma tarefa avulsa).
- **Dados de contrato e churn:** contratos e churn (`v0.5.0`) e pausa (`v0.6.0`) chegam antes da `v0.10.0`, então nenhuma condição depende de versão posterior.

## 12. Critérios de aceite

1. Quem não tem `automations:manage` não vê o item no menu e, abrindo a página, vê o aviso.
2. Salvar sem pipeline, com condição incompleta ou com "Somente as selecionadas" sem nenhuma conta é bloqueado, com o erro visível.
3. A prévia mostra "Atendem hoje: N de M", quantas recebem na próxima verificação, quantas ficam de fora pela frequência e quantas por falta de dado.
4. Uma conta com o dado vazio não atende à condição, a não ser em "está vazio".
5. Com "Só uma vez por conta", a conta que já recebeu não recebe de novo; com "Repetir a cada 2 semanas", recebe de novo após 2 semanas e para quando deixa de atender.
6. A tarefa criada fica na primeira coluna do pipeline escolhido, sem prioridade, com o prazo calculado se a automação repete (sem data final se é só uma vez por conta) e com o histórico "A automação … criou a tarefa".
7. Mudar um pacote não altera as tarefas já criadas.
8. Um pacote ou uma tarefa cadastrada em uso não pode ser excluído; um pipeline usado por automação também não.
9. Excluir uma automação mantém as tarefas que ela criou.
10. Simular mostra as contas que atendem sem criar tarefas.
11. Ao salvar uma regra que já atinge 120 contas, a prévia destaca o aviso retroativo.
12. Pausar uma automação interrompe a criação de tarefas; reativar retoma na próxima verificação.

## 13. Fora desta versão

- Condições ligadas por OU.
- Dia da semana na repetição.
- Ações de rotina do sistema.
- Movimentos do contrato (upgrade, downgrade e outros), que pediriam um campo de estado novo.
