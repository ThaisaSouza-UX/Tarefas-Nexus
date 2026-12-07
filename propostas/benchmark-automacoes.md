# Benchmark básico: automações que criam tarefas

- **Data:** 07/12/2026
- **Para:** a tela de Automações (ver `automacoes.md`)
- **Método:** leitura rápida de resultados de busca (documentação oficial e alguns guias de terceiros). Nenhuma ferramenta foi testada. "Não confirmei" quer dizer que não apareceu na busca, e não que a ferramenta não tem.

## Comparação

| Ferramenta | Tipo | Gatilho por data | Conjunto de tarefas | Controle de repetição |
|---|---|---|---|---|
| NestCRM (canvas) | CRM interno | Antes do fim, depois do início, vencimento e data recorrente | Pacotes, com função por tarefa, sem prazo | Só uma vez, repetir a cada N, toda vez |
| HubSpot | CRM | Dias antes da renovação do contrato | Ação "criar tarefa" no fluxo | Chave de reinscrição |
| Pipedrive | CRM de vendas | Antes, no dia ou depois de um campo de data | Cria atividade; tem espera e se/senão | Não confirmei |
| RD Station CRM (RD Vendas) | CRM de vendas (Brasil) | Não confirmei; os exemplos são por negociação criada ou movida | Cria tarefa; personalização conforme o plano | Não confirmei |
| ClickUp | Gestão de tarefas | Quando chega a data (início, prazo ou campo de data) | Aplica modelos (conteúdo do artigo não lido) | Não confirmei |
| monday.com | Gestão de trabalho | Quando chega a data, com dias antes ou depois | Não encontrei criação nativa de grupo de tarefas | Não confirmei |
| Gainsight | Sucesso do cliente | Regras antes da renovação (ex.: 90 dias) | Playbooks, com tarefas encadeadas e prazos relativos | "Criar uma vez a cada X dias" e "não criar se a anterior está aberta" |

## Leitura da Sally (UX)

- O formato Quando, Se, Então é o mesmo padrão do mercado (o RD usa "Quando… então"). Não é preciso ensinar um modelo novo.
- Pipedrive e HubSpot deixam montar caminhos com espera ou se/senão. Isso aumenta bastante a complexidade da tela; hoje não há caso que peça.
- Ao ativar uma regra por data, a tela deveria dizer o que acontece com os contratos que já estão dentro do prazo. Um guia de terceiros sobre o HubSpot alerta que datas antigas podem gerar tarefas na hora.

## Leitura da Mary (Analista)

- O mais próximo do nosso caso é o Gainsight: carteira de clientes, renovação, risco e conjuntos de tarefas.
- **Duplicidade:** com "Toda vez", a mesma tarefa pode se acumular na conta. O Gainsight permite não criar outra enquanto a anterior está aberta.
- **Prazo:** Pipedrive e Gainsight definem a data da tarefa criada em relação ao disparo. No NestCRM ela nasce sem prazo (decisão de 03/12/2026), o que enfraquece o aviso de fim de contrato e de vencimento.
- **Diferencial nosso:** distribuir cada tarefa do pacote pela função no projeto.

## Sugestões (não são decisões)

1. Opção "Não criar se a anterior ainda estiver aberta".
2. Prazo relativo opcional na tarefa do pacote (ex.: 5 dias após o disparo). Reabre a decisão de 03/12.
3. Aviso ao ativar uma regra por data sobre os contratos já dentro do prazo.
4. Deixar caminhos com se/senão e espera de fora por enquanto.

## Fontes

- HubSpot: https://knowledge.hubspot.com/contracts/understand-contracts-in-hubspot e https://knowledge.hubspot.com/contracts/set-up-contracts
- HubSpot, guia de terceiro: https://www.pravinkumar.co/blog/build-a-renewal-date-reminder-in-hubspot-tutorial-2026
- Pipedrive: https://support.pipedrive.com/en/article/automations-date-triggers e https://support.pipedrive.com/en/article/workflow-automation
- RD Station: https://ajuda.rdstation.com/s/article/automacao-de-vendas?language=pt_BR e https://www.rdstation.com/planos/crm/
- ClickUp: https://help.clickup.com/hc/en-us/articles/6312128853015-Use-Automation-Triggers e https://help.clickup.com/hc/en-us/articles/35446142759575-Use-Custom-Fields-in-Automations
- monday.com: https://support.monday.com/hc/en-us/articles/36118127125778-Trigger-an-automation-after-a-set-number-of-days
- Gainsight: https://support.gainsight.com/gainsight_nxt/03Rules_Engine/Rules_Engine_(Horizon_Experience)/Set_Up_Rules_Action_Types/Create_CTA_Action_Type e https://support.gainsight.com/gainsight_nxt/04Cockpit_and_Playbooks/00Cockpit_Horizon_Experience/Admin_Guides/How_to_Create_Playbooks
