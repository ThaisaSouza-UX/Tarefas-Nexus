# Proposta: condições das Automações, possibilidades e opções

- **Módulo:** Automações (complementa `automacoes.md`)
- **Situação:** a opção recomendada (opção 2, só E, dado vazio não atende) foi aplicada na proposta e no canvas em 07/12/2026. O restante segue em discussão.
- **Atualização de 09/12/2026:** a regra não tem mais o "Quando" (ver `automacoes.md`). Onde este texto fala em situação ou gatilho, leia como condição de estado. A seção 6 ficou superada, e os campos que só existiam na hora do evento (motivo do churn, produto anterior, novo status) saíram do `v0.10.0`.
- **Ressalva:** as colunas "Na proposta?" descrevem a proposta antes dessa aplicação. O canvas já tinha, desde 03/12, campos das seções 3.2 e 3.3 (tags, stage, Health Score, NPS, fluxo de churn, entre outros), pedidos na época e registrados em `automacoes-campos-condicoes.md`. Decisão de 07/12/2026: **esses campos continuam no canvas**, mesmo os que o PRD não prevê ou não aceita.
- **Data:** 07/12/2026
- **Base:** a Carteira de Cliente do NestOps (colunas e filtros), o PRD do NestCRM (§6 e §9) e a proposta de Automações.

## 1. Resumo

| Pergunta | Opção recomendada |
|---|---|
| Quais campos entram primeiro? | Só os que o NestCRM terá até a `v0.10.0` (seção 3.1) |
| Que tipos de condição? | Os quatro atuais mais **tempo**, **número** e **preenchimento** (seção 2) |
| Como combinar? | Só **E** entre condições, como hoje (seção 4) |
| Dado vazio atende? | Não, a menos que a condição peça "está vazio" (seção 5) |

## 2. Tipos de condição e operadores

| Tipo | Operadores | Exemplo | Situação |
|---|---|---|---|
| Lista | igual a, diferente de | Produto igual a A ou B | Já na proposta |
| Valor em R$ | maior que, maior ou igual a, igual a, menor ou igual a, menor que | Valor do contrato maior ou igual a R$ 3.000 | Já na proposta |
| Funções no projeto | contém, não contém | Não contém a função Designer | Já na proposta |
| Vários valores | contém, contém todos, não contém | Serviços da conta contém Consultoria | Já na proposta, só para serviços |
| Tempo | mais de, menos de, entre (dias, meses, anos) | Cliente há menos de 3 meses | Hoje só em Tempo de casa; **proposto como tipo geral** |
| Número | maior que, menor que, entre | Menos de 1 usuário no projeto | **Novo** |
| Preenchimento | está preenchido, está vazio | Regime tributário está vazio | **Novo** |
| Sim ou não | sim, não | Está inadimplente: sim | **Novo** |

Não proponho um tipo de **data fixa** (entre 01/03 e 31/03): numa regra que roda sozinha, a data vence e a regra para de agir sem avisar. O tipo Tempo cobre o caso.

## 3. Campos possíveis

### 3.1 Previstos no PRD até a `v0.10.0`

| Campo | Tipo | Opções | Na proposta? |
|---|---|---|---|
| Serviços da conta | Vários valores | Produtos dos contratos ativos | Sim |
| Produto e categoria do produto | Lista | Cadastro de produtos | Sim |
| Tipo de cobrança, forma de pagamento | Lista | Do contrato | Sim |
| Valor do contrato | R$ | | Sim |
| Cliente desde | Tempo | Início do primeiro contrato | Sim (Tempo de casa) |
| Contrato atual desde | Tempo | | Novo |
| Tempo com contrato | Tempo | Soma das vigências, sem os intervalos | Novo |
| Status do projeto | Lista | Entre eles ativo, pausado, em churn e finalizado | Só na situação "muda de status" |
| Situação de churn | Lista | Sem risco, Em risco, Risco revertido, Aguardando formulário, Aguardando formalização, Formalizado, Cancelado, Efetivado, Revertido, Recuperado, vazio | Em parte (só os três de risco) |
| Há quanto tempo está na situação | Tempo | Data da última atualização do churn | Novo |
| Sinal do risco | Lista | Catálogo do PRD | Sim |
| Motivo do churn | Lista | Catálogo de motivos | Sim |
| Inadimplente | Sim ou não | Calculado das ordens de serviço | Novo |
| Funções no projeto | Funções | | Sim |
| Usuários no projeto | Número | | Novo |
| Regime tributário | Lista ou preenchimento | `v0.7.0` | Sim |
| Etapa do pipeline | Lista | Pipelines de projetos | Sim (os pipelines ainda não estão no PRD) |
| Acessos a ferramentas | Lista | Registro por ferramenta, `v0.10.0` | Novo |
| Evento e categoria do evento | Lista | | Sim |

**Atenção à permissão:** a situação de churn só aparece para quem tem `churns:read`, `projects:mark_risk` ou `contracts:churn`, e o financeiro depende da leitura das ordens de serviço. Como a automação roda em nome de quem a programou, a tela só pode oferecer os campos que essa pessoa lê.

### 3.2 Existem na Carteira do NestOps, mas o PRD não prevê

Cada um precisa de uma decisão de produto antes de virar condição, porque o NestCRM ainda não tem onde guardar o dado.

| Campo | Tipo que teria | O que falta decidir |
|---|---|---|
| NPS e CSAT (nota, status, há quanto tempo) | Número, lista, tempo | O PRD cita um motor de formulários futuro, sem versão |
| Último contato ou reunião, tipo e total | Tempo, lista, número | Se o NestCRM registra contatos |
| Tags do projeto | Vários valores | Se existem tags |
| Stage | Lista | O PRD diz que o stage ainda não existe e que o restante dele é pendência do backlog |
| GMV Score, faturamento do cliente, scores de marketplace | Lista, R$, número | Integração com os marketplaces |
| Vínculo de API e Grant | Lista | Integração |
| Termômetro comportamental | Lista | Se a avaliação continua |
| Perfil da empresa (nicho, ERP, canais, marketplaces, estrutura) | Vários valores, lista | Quais campos o cadastro terá |
| Participação em eventos (última, quantidade, convite) | Tempo, número, lista | Escopo de Eventos, a definir |

### 3.3 Não usar

| Campo | Motivo |
|---|---|
| HealthScore | O PRD o deixa fora |
| Fluxo de Churn com 13 passos | O PRD o substituiu pela situação de churn (seção 3.1) |
| Condições de churn como stage (aviso prévio, churn imediato) | O PRD diz que vêm do registro de churn |
| Nome, CPF, e-mail, telefone, endereço | Dado pessoal, sem uso como regra |

## 4. Como combinar condições

| Opção | Como é | A favor | Contra |
|---|---|---|---|
| **A. Só E** (recomendada) | Todas precisam valer; "ou" fica dentro de um campo ("A ou B") | Fácil de ler e já está no protótipo | "(A e B) ou C" exige duas automações |
| B. E com grupos OU | Blocos ligados por "ou", cada um com "e" | Cobre quase todos os casos | Leitura e prévia mais difíceis |
| C. Construtor livre | Grupos dentro de grupos | Cobre tudo | Complexo demais para o uso previsto |

Com a opção A, se duas automações servirem à mesma conta, ela recebe as tarefas duas vezes. Se isso virar caso real, é o sinal para a opção B.

## 5. Dado vazio

| Opção | O que acontece com "Regime tributário diferente de X" quando o campo está vazio |
|---|---|
| **Não atende** (recomendada) | A conta fica de fora; para alcançá-la, usa-se "está vazio" |
| Atende | A conta entra, mesmo sem ninguém saber o regime |

Com "não atende", a prévia deve dizer quantas contas ficaram de fora por falta do dado.

## 6. Situações que combinam com essas condições

Algumas necessidades são um **Quando**, não um **Se**.

| Situação possível | Exemplo | Hoje na proposta |
|---|---|---|
| Situação de churn muda | Entrou em risco → "Plano de retenção" | Em parte: risco avaliado, churn solicitado e efetivado |
| Churn cancelado, revertido ou cliente recuperado | Cliente ficou → tarefa de acompanhamento | Não |
| Cliente fica inadimplente | OS venceu sem pagamento → tarefa para o Financeiro | Em parte: vencimento do contrato |
| Usuário vinculado ou desvinculado | Saiu o Assessor → tarefa para o líder | Não |

## 7. Exemplos de regras (fictícios)

| Quando | Se | Então |
|---|---|---|
| Toda segunda | Situação de churn igual a Em risco **e** há mais de 14 dias na situação | Criar a tarefa "Revisar o risco" |
| Toda segunda | Cliente há menos de 3 meses **e** projeto não contém a função CS | Criar a tarefa "Definir o CS" |
| Contrato ativado | Valor maior ou igual a R$ 3.000 **e** serviços contém Consultoria | Aplicar o pacote "Onboarding" |
| Todo dia 1 | Inadimplente: sim **e** status do projeto igual a ativo | Criar a tarefa "Contato sobre pagamento" |
| Toda sexta | Regime tributário está vazio | Criar a tarefa "Completar o cadastro" |

## 8. Tamanho da primeira entrega

| Opção | Inclui | Esforço | Risco |
|---|---|---|---|
| 1. Mínima | O que a proposta já tem | Baixo | Não cobre inadimplência nem as etapas do churn |
| **2. Recomendada** | Opção 1 mais situação de churn completa, tempo na situação, inadimplência, usuários no projeto e os tipos Tempo, Número, Sim ou não e Preenchimento | Médio | Poucas decisões novas |
| 3. Carteira completa | Opção 2 mais a seção 3.2 | Alto | Depende de dados e integrações que o PRD não prevê |

## 9. Leituras

### Sally (UX)

- Uma lista com 30 campos precisa de **busca e grupos**: Conta, Contrato, Churn, Equipe e Evento.
- O operador deve mudar com o tipo do campo, para a pessoa nunca escolher uma combinação sem sentido.
- A **prévia ao vivo** é o que dá segurança: ela mostra quem entra e quem ficou de fora por falta de dado.
- A condição continua legível como frase: "Há **mais de 14 dias** na situação".

### Mary (Analista)

- Copiar os filtros do NestOps traria campos sem fonte no NestCRM, e a regra nunca dispararia.
- O PRD já corrigiu dois problemas do NestOps: o churn de 13 passos e o stage misturado com churn. As condições não devem recriá-los.
- **Não há dado de uso** sobre quais condições o time precisa. Vale pedir a CS e Financeiro cinco regras que fariam hoje e conferir se a opção 2 as cobre.

### Recomendação comum

Seguir a opção 2, com só **E** entre condições e dado vazio fora. Levar a seção 3.2 ao time como lista de pedidos, e não como escopo.

## 10. Decisões em aberto

1. ~~Opção 1, 2 ou 3 na primeira entrega?~~ Resolvido em 07/12/2026: opção 2.
2. Algum campo da seção 3.2 é indispensável? O NPS e o último contato são os candidatos mais prováveis para CS.
3. A situação de churn completa substitui a condição "risco de churn" da proposta?
4. A inadimplência conta a partir de quantos dias de atraso?
5. As situações da seção 6 entram junto ou ficam para depois?
