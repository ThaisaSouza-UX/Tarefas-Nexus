# Benchmark básico: escolher e ver pipelines

- **Data:** 07/12/2026
- **Para:** o seletor de pipeline da tela de Tarefas (ver `pipelines-de-tarefas.md`)
- **Método:** leitura rápida de resultados de busca (documentação oficial e fóruns das próprias ferramentas). Nenhuma ferramenta foi testada. "Não confirmei" quer dizer que não apareceu na busca, e não que a ferramenta não tem. O que vem de fórum está marcado, porque pode estar desatualizado.

## O que está no canvas do NestCRM

- **Seletor:** botão ghost roxo com borda, ao lado do título. Mostra só os pipelines em que a pessoa está alocada.
- **Vários juntos:** Resumo, Lista, Calendário e Movimentação aceitam mais de um pipeline. A Lista ganha a coluna Pipeline; Calendário e Movimentação mostram uma etiqueta.
- **Quadro:** sempre um pipeline, porque as colunas mudam de um para outro.
- **Anotações:** não são separadas por pipeline; as tarefas vinculadas mostram a etiqueta.
- **Criar tarefa:** quando o responsável está em mais de um pipeline, o campo Pipeline é obrigatório. Ele vem preenchido se houver um só na tela ou se a criação partir do Quadro.

## Comparação

| Ferramenta | Quadro com vários processos | Visão que junta vários | Pipeline ao criar |
|---|---|---|---|
| NestCRM (canvas) | Não: um por vez | Sim, com indicativo do pipeline | Escolha obrigatória quando há mais de um |
| Pipedrive | Não: um por vez, trocado por um menu no topo, mesmo que as etapas tenham os mesmos nomes | Não confirmei fora do quadro | Campo no formulário do negócio; não confirmei se vem preenchido |
| HubSpot | Não: um por vez (fórum) | Sim, na tabela, com "todos os pipelines" (fórum) | Há pedido de usuários por um pipeline padrão, com o campo vindo vazio (fórum, 2022) |
| Jira | Sim: o filtro do quadro pode incluir vários projetos | O próprio quadro | A criação rápida não sabe em qual projeto criar (fórum) |
| ClickUp | Sim: o quadro da pasta junta as listas por status, e os status podem diferir entre elas (pedidos de usuários) | Lista da pasta, separada por lista | Não confirmei |
| Asana | Não confirmei | "Minhas tarefas" junta os projetos e mostra o nome do projeto, mas não a etapa de cada um (fórum) | Não confirmei |
| Azure DevOps | Não: cada equipe tem o seu quadro | Recurso separado (Delivery Plans) | Não confirmei |

## Leitura da Sally (UX)

- **Um pipeline por vez no Quadro** segue Pipedrive, HubSpot e Azure DevOps. Quem já usou um CRM não estranha.
- **Juntar na Lista, e não no Quadro,** é o mesmo corte que aparece no HubSpot.
- **Ponto de atenção no nosso desenho:** o seletor muda de comportamento conforme a aba (marca vários na Lista, um só no Quadro). Os exemplos acima separam isso por visão, mas não vi nenhum caso que explique como avisar a troca. Vale testar com pessoas: ao ir para o Quadro, elas entendem por que um pipeline "sumiu"?
- **Indicativo por tarefa:** o Asana mostra o projeto ao lado da tarefa na visão que junta tudo. A queixa no fórum é não ver a etapa. A nossa Lista mostra o pipeline e a coluna.

## Leitura da Mary (Analista)

- **Colunas diferentes é o que impede juntar os quadros.** ClickUp junta por status e os usuários reclamam quando os status das listas não batem. No NestCRM, cada setor tem colunas próprias, então o mesmo problema apareceria.
- **Criação é onde há atrito.** Jira e HubSpot têm reclamações sobre não saber, ou ter de escolher entre muitos, onde o item é criado. Preencher pelo contexto e exigir a escolha só quando há dúvida responde a isso.
- **Quantidade de pipelines:** o desenho foi pensado para duas alocações. Com quatro ou cinco, a Lista continua legível, mas o texto do botão passa a "N pipelines" e deixa de dizer quais são.
- **Medida que falta:** não sabemos quantas pessoas da Mamba estarão em mais de um pipeline. Se forem poucas, não vale investir em mais recursos para a visão combinada.

## Sugestões (não são decisões)

1. Testar a troca entre Lista e Quadro com duas ou três pessoas alocadas em dois pipelines.
2. Lembrar o último pipeline aberto no Quadro e a última marcação das outras abas. Hoje o canvas não guarda isso ao reabrir a tela.
3. Levantar com os gestores quantas pessoas ficam em mais de um pipeline.
4. Manter o Quadro com um pipeline só.

## Fontes

- Pipedrive: https://support.pipedrive.com/en/article/how-can-i-see-deals-in-a-different-pipeline e https://support.pipedrive.com/en/article/how-can-i-have-multiple-pipelines
- HubSpot: https://knowledge.hubspot.com/records/manage-records-in-board-view
- HubSpot, fórum: https://community.hubspot.com/t5/HubSpot-Ideas/Ability-to-view-quot-All-Pipelines-quot-in-Board-mode-in-quot/idc-p/646459/highlight/true e https://community.hubspot.com/t/set-a-default-pipeline-by-user/69044
- Jira: https://confluence.atlassian.com/display/AGILE/How+do+I+get+a+board+to+point+to+multiple+projects
- Jira, fórum: https://community.atlassian.com/forums/Jira-questions/Quick-Create-Issue-with-multiple-projects-board-filter/qaq-p/2926962
- ClickUp: https://help.clickup.com/hc/en-us/articles/6310314670359-List-view-vs-Board-view
- ClickUp, pedidos de usuários: https://feedback.clickup.com/feature-requests/p/board-view-group-columns-by-list-not-only-by-status e https://feedback.clickup.com/feature-requests/p/when-grouping-by-status-dont-group-by-list-foldersspaces
- Asana, fórum: https://forum.asana.com/t/show-section-of-projects-in-my-tasks-column/154304 e https://community.asana.com/t/hide-project-names-tag/7569
- Azure DevOps: https://learn.microsoft.com/en-us/azure/devops/boards/plans/visibility-across-teams
