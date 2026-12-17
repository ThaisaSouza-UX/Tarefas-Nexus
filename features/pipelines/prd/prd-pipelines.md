# PRD: Pipelines de tarefas

- **Módulo:** Tarefas, tela de Pipelines (configuração). `v0.10.0` (a confirmar)
- **Status:** proposta para aprovação. O PRD principal (`NestCRM-Prototype/00-nestcrm-prd.md`) não foi alterado. Ver `00-mudancas-no-prd-principal.md`.
- **Data:** 10/12/2026
- **Documentos irmãos:** `02-prd-tarefas.md` (a tela de Tarefas, onde os pipelines são usados) e `03-prd-automacoes.md` (o campo "Aplicar no pipeline").
- **Protótipo:** canvas de Tarefas no Claude, página **Pipelines**.
- **Fontes de origem:** `features/pipelines/propostas/pipelines-de-tarefas.md` e as decisões de 04/12 a 10/12/2026.

## 1. Contexto e problema

Cada setor da operação (por exemplo Performance, Listing, Design, Customer Success e Financeiro) trabalha com etapas diferentes. Uma lista única de status (A fazer, Em andamento, Concluída) não conta o que acontece em cada setor: o Design passa por Briefing, Criação e Revisão; o Listing, por Otimizando e Publicada. Sem pipelines, não há como cada setor enxergar a sua fila nem como as automações direcionarem tarefas ao setor certo.

## 2. Objetivo

Permitir que cada setor tenha o seu **pipeline** de tarefas, com colunas próprias, configurado numa tela exclusiva. A tela de Tarefas e as Automações passam a usar esses pipelines.

**Resultado esperado:** toda tarefa nasce num pipeline, anda pelas colunas dele e termina em Concluída ou Cancelada, sem sair do setor.

## 3. Usuários

| Perfil | O que faz nesta tela |
|---|---|
| Quem configura os pipelines | Cria, edita e exclui os pipelines que gerencia. A permissão que dá esse acesso vem de um cadastro a definir (ver §10) |
| Pessoa alocada | Não usa esta tela. Vê as tarefas do pipeline na tela de Tarefas |
| Quem programa automações | Escolhe um pipeline já existente no campo "Aplicar no pipeline" |

## 4. Escopo

**Dentro:**
- criar, editar e excluir pipelines de tarefas;
- definir colunas, gestores e pessoas alocadas;
- bloquear exclusões que deixariam tarefas ou automações sem destino.

**Fora:**
- ver ou mover tarefas (fica na tela de Tarefas);
- funis de projetos (por exemplo o de onboarding de seller): não ficam nesta página;
- transferir tarefas entre pipelines (não existe, ver RN-09);
- papéis configuráveis por coluna (o papel vem da posição).

## 5. Conceitos

- **Pipeline:** definição de um conjunto ordenado de colunas, mais quem gerencia e quem está alocado. Não guarda tarefas: ele só diz por onde elas andam.
- **Coluna:** nome e posição. O nome da coluna **é o status** da tarefa.
- **Papel da coluna:** vem da posição. A primeira é a **entrada**, a última **conclui** a tarefa, e as do meio contam como **em andamento**.
- **Cancelada:** coluna fixa no fim de todo pipeline. Não é editável nem removível.
- **Gestor:** pessoa que edita o pipeline.
- **Pessoa alocada:** pessoa que vê as tarefas do pipeline na tela de Tarefas. A alocação é **por pessoa**.

## 6. Requisitos funcionais

### Lista de pipelines
- **RF-01.** A página **Pipelines** fica no menu, no grupo Operação, depois de Tarefas e Automações.
- **RF-02.** O item só aparece para quem gerencia algum pipeline. Quem não gerencia e abre a página direto vê um aviso e um link para Tarefas.
- **RF-03.** Cada pipeline aparece em um cartão com:
  - as colunas lado a lado, na ordem, com a primeira marcada "Entrada" e a última (antes da Cancelada) marcada "Conclui a tarefa";
  - a coluna Cancelada fixa no fim, com borda tracejada;
  - os gestores, as pessoas alocadas e quantas automações usam o pipeline.
- **RF-04.** Editar e excluir ficam disponíveis só para os gestores daquele pipeline.
- **RF-05.** A tela não mostra quadro, lista de tarefas, resumo de registros nem filtros de registros.

### Criar e editar
- **RF-06.** Criar e editar acontecem numa **gaveta de 560px**, com:
  - nome;
  - gestores (pelo menos um);
  - pessoas alocadas;
  - colunas, só com o nome.
- **RF-07.** As colunas se reordenam arrastando ou pelas setas do teclado, e se removem por um botão em cada linha.
- **RF-08.** A coluna Cancelada aparece no fim da gaveta, fixa, sem edição.
- **RF-09.** A criação inicia com as colunas mínimas exigidas (ver RN-05).

### Excluir
- **RF-10.** Excluir um pipeline pede confirmação.
- **RF-11.** Se o pipeline tem tarefas ou é usado por automação, a exclusão é **bloqueada** e a mensagem diz quantas tarefas ele tem e quantas automações o usam.
- **RF-12.** O botão de remover uma coluna fica **desabilitado** quando ela tem tarefas, e mostra quantas tarefas ela tem.

## 7. Regras de negócio

- **RN-01.** Cada setor tem um pipeline. O nome do pipeline é o do setor; não há campo de setor separado.
- **RN-02.** O nome do pipeline não pode repetir.
- **RN-03.** Todo pipeline tem pelo menos **um gestor**.
- **RN-04.** A pessoa só vê, na tela de Tarefas, os pipelines em que está alocada. A alocação é **por pessoa**. Quando uma conta entra na casa, uma pessoa é atribuída a ela.
- **RN-05.** Um pipeline tem pelo menos **duas colunas**, todas com nome.
- **RN-06.** O papel da coluna vem da posição (entrada, em andamento, conclusão). A tarefa nova entra na primeira coluna.
- **RN-07.** A coluna **Cancelada** é fixa no fim, e cancelar uma tarefa exige um motivo.
- **RN-08.** **Renomear ou reordenar** uma coluna mantém as tarefas nela. Renomear o pipeline atualiza o nome nas automações que o usam.
- **RN-09.** **Sem transferência entre boards:** a tarefa nunca muda de pipeline depois de criada. Passar a tarefa a outra pessoa não troca o pipeline.
- **RN-10.** Uma **coluna** só pode ser excluída se não tiver tarefas.
- **RN-11.** Um **pipeline** só pode ser excluído se não tiver tarefas e não for usado por nenhuma automação. Ninguém esvazia um pipeline para poder excluí-lo.
- **RN-12.** Termo: "o pipeline", no masculino, em todas as telas e textos. "Stage" não aparece.

## 8. Dados

| Entidade | Campos |
|---|---|
| Pipeline | nome, gestores, pessoas alocadas, colunas em ordem |
| Coluna | nome, ordem (o papel é derivado da posição) |
| Tarefa (campos que esta tela afeta) | pipeline, coluna. O status é o nome da coluna, ou Cancelada |

Histórico da tarefa: as mudanças de coluna e o cancelamento entram no histórico.

## 9. Interface e design system

- Ícones Solar, tokens do preset e gaveta de 560px.
- O protótipo do time usa PrimeIcons, cores fixas, diálogo modal e gaveta de 420px, e **não** serve de referência visual.
- Armazenamento do protótipo do canvas: `nestcrm-pipelines-prototipo-v1`.

### Estados
- nenhum pipeline cadastrado;
- sem permissão (aviso e link para Tarefas);
- exclusão bloqueada (com tarefas ou com automações);
- coluna com tarefas (botão de remover desabilitado);
- erro de validação: nome repetido, sem gestor, menos de duas colunas, coluna sem nome.

## 10. Dependências e premissas

- **Permissão de quem configura:** vem de um cadastro a definir. Não se cria uma permissão nova só para isso (decisão de 10/12/2026).
- **Tela de Tarefas:** lê os pipelines para separar todas as abas (ver `02-prd-tarefas.md`).
- **Automações:** o campo obrigatório "Aplicar no pipeline" lê esta lista (ver `03-prd-automacoes.md`).

## 11. Critérios de aceite

1. Um gestor cria o pipeline "Design" com as colunas Briefing, Criação, Revisão e Entregue, e o cartão mostra Briefing como Entrada, Entregue como "Conclui a tarefa" e Cancelada fixa no fim.
2. Tentar salvar com uma só coluna, com nome repetido ou sem gestor mostra o erro e não salva.
3. A coluna "Criação" com 3 tarefas tem o botão de remover desabilitado, com o aviso de 3 tarefas.
4. Renomear "Criação" para "Produção" mantém as 3 tarefas na coluna.
5. Excluir um pipeline com tarefas ou com uma automação é bloqueado, com a quantidade de cada uma na mensagem.
6. Quem não gerencia nenhum pipeline não vê o item no menu e, abrindo a página direto, vê o aviso com o link para Tarefas.
7. Depois de criada, nenhuma ação na tela de Tarefas muda o pipeline de uma tarefa.
8. Renomear o pipeline faz o nome novo aparecer nas automações que o usam.

## 12. Fora desta versão

- Escolher outra coluna de entrada nas automações (só a primeira coluna).
- Funis de projetos nesta página.
- Papel configurável por coluna.
