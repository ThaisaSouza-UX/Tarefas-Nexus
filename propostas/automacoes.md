# Proposta: tela de Automações

- **Módulo:** Automações, junto com Tarefas (`v0.10.0`, a confirmar)
- **Situação:** em discussão. O PRD ainda lista "Automações" fora do escopo inicial (§8); a mudança aguarda aprovação.
- **Data:** 03/12/2026 (cartões revistos e pipelines incluídos em 04/12/2026; ações e alcance revistos em 07/12/2026)
- **Protótipo:** canvas de Tarefas no Claude, na linha "Automações · pacotes por situação e condição" (artboards Automações, Nova automação, Pacotes e Editar pacote). A base veio da tela Automações do protótipo do time (`NvAutomacoes`).

## Resumo

Automações é a tela onde se programa **o que o sistema faz sozinho**: fazer **tarefas aparecerem em certas situações e condições**, em pacote ou uma só, cada uma já atribuída à função certa de cada projeto. As ações de rotina do sistema (criar OS, exportar listas e recomendar inativações) saíram da tela em 07/12/2026.

- **Acesso:** só quem tem a permissão **Gerenciar automações** (`automations:manage`).
- **Execução:** cada automação roda **em nome de quem a programou**, com as permissões e a leitura dessa pessoa.

## Como uma regra funciona

```
QUANDO [situação]  →  SE [condições]  →  ENTÃO [ação]  →  ALCANCE [onde vale]
```

### Quando: situações

| Grupo | Situações |
|---|---|
| Data | Data recorrente: diária, todo dia útil, semanal (um ou mais dias da semana), mensal (dia 1 a 28, último dia ou último dia útil) ou anual (dia e mês), "a cada N" dias, semanas, meses ou anos, num horário, com data de início e fim (nunca, numa data ou depois de N vezes) |
| Data do contrato (07/12/2026) | N dias antes do fim da vigência (padrão 30), N dias depois do início (padrão 90) e vencimento (N dias antes, no dia ou N dias depois; padrão 3 antes). Contratos sem a data ficam de fora. A repetição vem em "Toda vez" |
| Ciclo do contrato | Contrato ativado, upgrade, downgrade, mudança de produto, retorno do cliente, contrato pausado |
| Churn | Churn solicitado, churn efetivado |
| Onboarding e risco | Projeto muda de etapa no pipeline X (qualquer pipeline de projetos configurado na tela de Pipelines, ex.: "Onboarding de seller"; decisão de 04/12/2026), risco de churn avaliado |
| Projeto e evento | Projeto criado, projeto muda de status, seller inscrito num evento |

### Se: condições

- **Conta nova pelo Tempo de casa** (07/12/2026): a condição **Tempo de casa** repete o filtro da Carteira de Cliente do NestOps: **mais de**, **menos de** ou **entre**, em **dias**, **meses** ou **anos**. Começa em "menos de 3 meses". Conta do início do primeiro contrato ("Cliente desde", PRD) e vale em qualquer situação. Substitui as condições "Conta nova" e "Cliente desde".
- **Tipos de condição** (revistos em 07/12/2026):
  - **Lista:** **igual a** ou **diferente de**. Marca-se um ou mais valores. Com "igual a", basta um valer ("Produto do contrato igual a A ou B"). Com "diferente de", não pode ser nenhum deles ("diferente de A e B").
  - **Vários valores** (serviços e tags): **contém** (algum dos marcados), **contém todos** ou **não contém** (nenhum deles).
  - **Valor em R$** e **número:** maior que, maior ou igual a, igual a, menor ou igual a, menor que.
  - **Tempo:** **mais de**, **menos de** ou **entre**, em dias, meses ou anos. Vale para o tempo de casa, no contrato atual, no stage atual e na situação de churn.
  - **Sim ou não:** "Conta está / não está inadimplente".
  - **Funções no projeto:** **contém** ou **não contém** a função X.
  - **Está vazio** e **está preenchido:** nos campos que podem não ter dado, como o regime tributário.
- **Dado vazio** (07/12/2026): a conta **não atende** à condição, a não ser em "está vazio". A prévia diz quantas contas ficaram de fora por falta do dado e em qual campo. Nos campos de vários valores e nas funções, não ter nenhum é uma resposta válida: "não contém" atende.
- **Combinação:** entre condições diferentes vale **E**, como nos filtros das telas (PRD §9, "Visualizações salvas"). Não há limite de quantidade.
- **Sem condição:** a regra vale para todos os casos da situação.
- **Campos por situação:** os campos mudam conforme a situação.

| Grupo | Campos | Aparece em |
|---|---|---|
| Conta do cliente | Serviços da conta, risco de churn (Sem risco, Em risco, Risco revertido), sinal do risco (catálogo do PRD §9), etapa do pipeline (as etapas do pipeline de projetos escolhido; decisão de 04/12/2026) | Todas as situações |
| Contrato | Produto, categoria do produto, tipo de cobrança, forma de pagamento, valor do contrato | Todas as situações |
| Projeto | Funções no projeto, usuários no projeto (07/12/2026) | Todas |
| Empresa | Regime tributário | Todas |
| Churn e financeiro (07/12/2026) | Situação de churn (as do PRD), tempo na situação de churn, inadimplente | Todas |
| Movimentação do contrato | Produto anterior | Upgrade, downgrade, mudança de produto |
| Churn | Motivo do churn | Churn solicitado ou efetivado |
| Projeto | Novo status do projeto | Projeto muda de status |
| Evento | Evento, categoria do evento | Seller inscrito num evento |

O canvas tem ainda campos trazidos do NestOps a pedido, em 03/12/2026, como tags, stage, Health Score, NPS e fluxo de churn. Parte deles não está no PRD ou vai contra ele. A lista e as ressalvas estão em `automacoes-campos-condicoes.md`, e a análise em `condicoes-de-automacao.md`.

### Então: ações

| Ação | Disponível em |
|---|---|
| **Aplicar um pacote** (principal) | Todas as situações |
| Criar uma tarefa (título, função, prioridade) | Todas as situações |

São as **únicas duas ações** (decisão de 07/12/2026).

As ações que geram tarefas criam **tarefas avulsas** com origem "automação". O histórico de cada tarefa registra "A automação … criou a tarefa".

**Aplicar no pipeline** (decisão de 04/12/2026): "Aplicar um pacote" e "Criar uma tarefa" pedem o pipeline em que as tarefas entram. O campo é obrigatório, e as tarefas entram na **primeira coluna** do pipeline. Ver "Pipelines de tarefas por setor".

### Alcance

As mesmas duas opções aparecem **sempre**, em qualquer situação e ação (decisão de 07/12/2026):

- **Todas as contas aplicáveis** (padrão): as que atenderem à situação e às condições, inclusive as que entrarem depois.
- **Somente as selecionadas:** só as contas marcadas, e só se as condições valerem. Numa situação, a automação só age quando ela acontece numa das marcadas. É preciso marcar pelo menos uma. A lista tem busca (ignora acentos), mantém as marcadas visíveis durante a busca e mostra o contador "N de M selecionadas".

Exemplos:

- **Contrato ativado:** se a linha dos serviços da conta **contém Platinum ou Enterprise** → aplicar o pacote "Aceleração" (Otimização de Descrição; Otimização em massa: Curva C e sem vendas; Imagens completas; Estruturação de Minha Página), só uma vez por conta. O gatilho é provisório (04/12/2026).
- **Data recorrente, toda segunda:** se o risco de churn **igual a Em risco** E o sinal **igual a Questionou o preço ou Pouco engajamento** E os serviços da conta **contém Gestão de Ads ou Consultoria** → aplicar o pacote "Plano de retenção".
- **Projeto muda de etapa no pipeline "Onboarding de seller":** se a etapa **igual a Kickoff** E os serviços da conta **contém Gestão de marketplace ou Consultoria** → aplicar o pacote "Kickoff do onboarding".

**Repetição para a mesma conta** (em pacotes e tarefas), em três modos:

- **Só uma vez** (padrão): a conta que já recebeu o pacote por aquela automação não recebe de novo, mesmo que continue atendendo às condições.
- **Repetir:** a conta recebe de novo a cada N dias, semanas ou meses, enquanto continuar atendendo às condições. Em semanas, escolhe-se o dia da semana ("a cada semana, às segundas"); em meses, o dia do mês ou o último dia. A repetição para quando a conta deixa de atender, depois de N vezes ou numa data. Ex.: conta em risco recebe o "Plano de retenção" a cada 2 semanas até sair do risco.
- **Toda vez:** a cada execução (Data recorrente) ou a cada vez que a situação acontece.

O cartão mostra a repetição e quantas contas já receberam. A prévia avisa quais contas ficam de fora agora por causa da repetição.

**Agenda da Data recorrente:** a gaveta mostra as próximas quatro execuções, para conferir a regra antes de salvar.

## Pacotes

- **Onde ficam:** são modelos de tarefas montados na própria tela, na aba **Pacotes**.
- **Cada tarefa do pacote:** é uma **tarefa padrão**, escolhida da aba Tarefas padrão (título, descrição, função e prioridade). A tarefa criada pela automação nasce **sem prazo**: o responsável define a data quando for o caso (decisão de 03/12/2026).
- **Reúso:** um pacote serve para várias automações, e cada um mostra em quantas é usado.
- **Mudanças:** valem para as próximas vezes; as tarefas já criadas não mudam.
- **Exclusão:** um pacote em uso não pode ser excluído. Antes, troca-se o pacote nas automações ou excluem-se as automações.

## Pipelines de tarefas por setor

A proposta completa dos pipelines, incluindo o Quadro de Tarefas, está em `pipelines-de-tarefas.md`. Decisões de 04/12/2026 que tocam as Automações:

- **Um pipeline por setor:** cada setor tem o seu pipeline (kanban) de tarefas, com colunas próprias. Exemplos fictícios no protótipo: Performance, Listing, Design, Customer Success e Financeiro.
- **Quem edita:** os pipelines e as colunas são editados pelos **gestores**. A tela de Automações só escolhe um pipeline que já existe.
- **Tarefa pessoal:** também entra num pipeline criado.
- **Sem transferência entre setores:** não é recomendado que uma tarefa mude de pipeline depois de criada.
- **Na automação:** o pipeline é escolhido no **Então**, no campo "Aplicar no pipeline". Ele vale para todas as tarefas que a automação cria. A alternativa de definir o pipeline no cadastro da tarefa padrão, como a função e a prioridade, foi considerada e não escolhida.
- **Coluna de entrada:** a primeira coluna do pipeline. Escolher outra coluna fica para depois, só se houver um caso real.
- **No protótipo:** a tarefa criada por "Executar agora" guarda o pipeline. O card mostra o chip "Pipeline …" na linha Então, e o resumo da regra diz "… no pipeline …".

## Formato da tela

```
Operação / Automações
Automações                                        [+ Nova automação]
Pacotes de tarefas que aparecem sozinhos…  só com automations:manage
──────────────────────────────────────────────────────────────────
[ Automações 7 ] [ Pacotes 4 ]
[Todas 7 | Ativas 6 | Pausadas 1]   [Buscar situação, pacote, condição]

┌──────────────────────────────────────────────────────────────┐
│ (●) Onboarding de seller  [Pausada]                   ▶ ✎ 🗑 │
│  ┌────────────────────────────────────────────────────────┐  │
│  │ ⚡ QUANDO  [Ciclo do contrato] Quando o contrato é ativado │  │
│  │ │                                                        │  │
│  │ ⏷ SE      [Produto igual a A ou B] e [Valor ≥ R$ 3.000]  │  │
│  │ │                                                        │  │
│  │ ⬡ ENTÃO   Aplicar o pacote “Onboarding de seller”  5 tarefas │
│  │           [Pipeline Customer Success]                   │  │
│  └────────────────────────────────────────────────────────┘  │
│  Só uma vez · Em nome de… · Última vez…                        │
└──────────────────────────────────────────────────────────────┘
```

Cartão da aba Pacotes:

```
┌──────────────────────────────────────────────────────────────┐
│ [⬡] Aceleração                                    [4 tarefas] │
│     Para contas com serviço Platinum ou Enterprise.          │
│ ┌────────────────────────────────────────────────────────┐   │
│ │ ① Otimização de Descrição                      [Alta]  │   │
│ │ ② Otimização em massa: Curva C e sem vendas    [Alta]  │   │
│ │ ③ Imagens completas                            [Média] │   │
│ │ ④ Estruturação de Minha Página                 [Média] │   │
│ └────────────────────────────────────────────────────────┘   │
│ ⚡ Usado em 1 automação: [● Aceleração para Platinum…]  ✎ 🗑  │
└──────────────────────────────────────────────────────────────┘
```

- **Cabeçalho:** título, descrição, aviso da permissão e o botão principal. O botão vira "Novo pacote" na aba Pacotes.
- **Aba Automações:**
  - filtro Todas, Ativas e Pausadas, com contagem;
  - busca por situação, pacote ou condição.
- **Cartão da automação** (revisto em 04/12/2026):
  - **Cabeçalho:** botão para ativar ou pausar, o título, a tag "Pausada" quando for o caso e as ações: ▶ ("Executar agora" em Data recorrente, "Simular a situação" nas outras), editar e excluir.
  - **Título:** o nome da automação. Sem nome, o título mostra só o que a ação produz, e o verbo fica na linha Então:

    | Ação | Título sem nome |
    |---|---|
    | Aplicar um pacote | o nome do pacote ("Onboarding de seller") |
    | Criar uma tarefa | o título da tarefa padrão ("Reunião de kickoff") |

  - **A regra em etapas:** um bloco de fundo suave mostra **Quando → Se → Então** em três linhas ligadas por uma linha vertical, na mesma ordem dos passos da gaveta.
    - **Quando:** a tag do grupo da situação e o gatilho ("Ciclo do contrato" · "Quando o contrato é ativado"). A tag do grupo fica aqui, e não no cabeçalho.
    - **Se:** as condições em chips ligados por "e". No máximo duas; as outras viram um "+N" com a lista no texto de apoio, e todas aparecem nos detalhes. Os cartões têm a mesma altura (04/12/2026). Sem condição, aparece "Sem condição: vale para todos os casos".
    - **Então:** a ação, com o link para o pacote e a quantidade de tarefas; em "Criar uma tarefa", a função de quem recebe. Nas ações que criam tarefas, um chip mostra o pipeline ("Pipeline Listing").
  - **Rodapé:** alcance, repetição por conta, em nome de quem roda e a última execução. O alcance aparece em todos os cartões (07/12/2026).
  - **Pausada:** a regra e o rodapé ficam esmaecidos; o cabeçalho continua legível.
  - **Clicar no cartão** (04/12/2026) abre a gaveta de **detalhes da automação**, só de leitura. Os botões do cartão (ativar, executar, editar, excluir e o link do pacote) continuam fazendo a ação deles, sem abrir o detalhe.
- **Detalhes da automação** (gaveta de 560px, 04/12/2026):
  - **Topo:** o título do cartão, o botão para ativar ou pausar, o estado e em nome de quem roda.
  - **Regra:** Quando, Se, Então (com o pipeline) e **Alcance**, nas mesmas etapas do cartão.
  - **Tarefas:** as tarefas do pacote, ou a tarefa padrão, com função e prioridade; diz em qual pipeline entram e que nascem sem prazo; link "Abrir o pacote".
  - **Execução:** última execução (com quantas tarefas criou), repetição por conta, quantas contas já receberam e, em Data recorrente, as próximas quatro execuções (nenhuma se estiver pausada).
  - **Rodapé:** Excluir, "Executar agora" (ou "Simular a situação agora") e **Editar**, que abre o formulário.
  - **Por que o Quando vem primeiro** (análise de UX e de negócio, 04/12/2026): é a ordem em que a regra acontece e em que se lê ("Quando…, se…, então…"), é a ordem dos passos da gaveta e das ferramentas de automação conhecidas, e a situação define quais condições e ações existem. Quem pensa a partir do pacote, como no NestOps, tem a aba Pacotes, que mostra onde cada pacote é usado.
- **Condições na gaveta:**
  - **Leitura e edição:** cada condição aparece como uma frase legível ("**Produto do contrato** igual a *A* ou *B*"). Para editar, clica-se nela, e só uma fica aberta por vez.
  - **Na condição aberta:** campo agrupado por tema, operador em botões segmentados (igual a / diferente de; maior que, maior ou igual a, igual a, menor ou igual a, menor que; contém / não contém), valores em chips marcáveis e o botão "Pronto".
  - **"Adicionar condição":** abre a lista de campos por grupo, com o tipo de cada campo e a marca "em uso".
  - **Ligação:** um conector **E** visual liga as condições.
  - **Vários valores:** "igual a" e "contém" ligam com "ou"; "diferente de" e "contém todos" com "e"; "não contém" com "nem".
  - **Prévia ao vivo:** "Atendem hoje: 2 de 4 projetos", com os nomes. Em situações, a frase é "Se a situação acontecesse hoje, atenderiam…". Campos que só existem na hora da situação, como o motivo do churn, ficam fora da conta e são avisados.
  - **Erro ao salvar:** a condição incompleta abre sozinha com o erro.
- **Gaveta de 560px**, que pode ser expandida até 1040px. Expandida, o resumo vira uma coluna fixa à direita.
  - **Automação:** passos 1. Quando, 2. Se, 3. Então e 4. Alcance, mais um resumo da regra em frase. No passo Então, as ações que criam tarefas têm o campo obrigatório **Aplicar no pipeline**, com a ajuda "As tarefas entram na primeira coluna do pipeline e não mudam de setor depois. Os pipelines e as colunas são editados pelos gestores."
  - **Pacote:** nome, para que serve e tarefas, com adicionar e tirar tarefa. Cada linha tem só o campo da tarefa padrão: a função e a prioridade vêm do cadastro dela, na aba Tarefas padrão (decisão de 04/12/2026).
  - **Tarefas padrão (aba nova, 03/12/2026):** lista com busca; cada tarefa padrão tem título, descrição opcional, função e prioridade, e mostra em quantos pacotes e automações é usada. Mudar uma tarefa padrão vale para as próximas tarefas criadas. Não dá para excluir uma tarefa padrão em uso. A ação "Criar uma tarefa" também escolhe uma tarefa padrão.
  - **Nome da automação (03/12/2026):** campo opcional no topo do formulário. Aparece como título na lista, na busca e na descrição das tarefas criadas ("Criada pela automação “Kick Off de Start e Sprint”"). Sem nome, o cartão mostra o que a ação produz (ver "Cartão da automação").
- **Aba Pacotes** (cartões revistos em 04/12/2026):
  - **Cabeçalho:** ícone do pacote num quadrado lilás, nome, descrição e a quantidade de tarefas.
  - **Tarefas em etapas:** numeradas e ligadas por uma linha vertical; cada uma mostra o título e a prioridade (Alta e Urgente em destaque). A função não aparece no pacote: ela é definida no cadastro da tarefa padrão (decisão de 04/12/2026).
  - **Onde é usado:** "Usado em N automações", com até duas pelo nome (ponto verde se ativa, cinza se pausada) e "+N" para as demais; sem uso, "Ainda não é usado em nenhuma automação".
  - **Ações:** editar e excluir.
- **Estados:**
  - nenhuma automação ou nenhum pacote;
  - nada encontrado na busca ou no filtro;
  - sem permissão;
  - pacote em uso, que não pode ser excluído;
  - condição sem valor, título vazio ou pipeline não escolhido, que impedem salvar.

## Decisões provisórias

1. **Tarefa sem ninguém com a função:** se ninguém no projeto tem a função escolhida, a tarefa vai para quem programou a automação.
2. **Excluir não apaga:** excluir uma automação não apaga as tarefas que ela já criou. Para parar só por um tempo, a pessoa pausa.
3. **Versão:** a tela entra na `v0.10.0`, junto com Tarefas. Por isso nenhuma situação ou ação depende de versão posterior: contratos e churn (`v0.5.0`) e pausa (`v0.6.0`) chegam antes.

## Em aberto

1. **Offboarding:** o PRD (§9, "Churn") cria um checklist fixo de offboarding, com três itens, na efetivação do churn, e diz que ele "não é motor de workflow". Um pacote de offboarding disparado pelo churn efetivado faz o mesmo papel. Ele substitui o checklist ou os dois convivem?
2. **Quem programou perde a permissão ou é inativado:** a automação pausa ou passa para outra pessoa? Sugestão: pausar e avisar quem administra.
3. **Grupos de condições ligados por OU**, como "(A e B) ou C": só se houver um caso real que precise.
4. **Listas de valores reais:** motivos de churn, categorias de produto, formas de pagamento e status do projeto. No protótipo, os valores são fictícios.
5. **Quando a conta volta a atender:** com "Só uma vez", uma conta que sai do risco e volta a ficar em risco deve receber o pacote de novo? Sugestão: sim, quando houver uma nova avaliação Em risco.
6. **Etapas do onboarding e serviços da conta:** no protótipo, as etapas vêm do pipeline "Onboarding de seller" e os serviços são os produtos dos contratos ativos. Confirmar se "serviço" é isso ou outro cadastro.
7. **Menu:** resolvido em 04/12/2026. Tarefas e Automações ficam juntas no grupo Operação do menu lateral, com o mesmo menu nas duas telas. O item Automações só aparece para quem tem `automations:manage` (decisão de 04/12/2026).
8. **Mudanças no PRD:** a §6 (incluir Automações na `v0.10.0`), a §8 (tirar "Automações" de fora do escopo, ou restringir o item) e a §15 (incluir a tela). Os pipelines de tarefas por setor também não estão no PRD. O texto será proposto para aprovação antes de qualquer edição.
9. **Quadro de Tarefas com pipelines:** resolvido em 04/12/2026: o Quadro e a tela de Pipelines, em que os gestores editam os pipelines, já estão no protótipo (ver `pipelines-de-tarefas.md`).
10. **Colunas e situação:** resolvido em 04/12/2026: os nomes das colunas são as situações; a primeira é a entrada e a última conclui a tarefa (ver `pipelines-de-tarefas.md`).
11. **Pacote com tarefas de setores diferentes:** um pipeline por automação leva todas as tarefas do pacote ao mesmo setor. No exemplo da Aceleração, as tarefas de Designer entram no pipeline Listing. Como as tarefas não mudam de setor, há três saídas: pacotes de um setor só, dividir o pacote ou permitir um pipeline por tarefa.
12. **Tarefa pessoal:** em qual pipeline ela entra quando a pessoa a cria? Por exemplo, o pipeline do setor da pessoa, ou um que ela escolhe.

## Tarefas padrão que já existem no NestOps (03/12/2026)

Lidas no Gerenciador de Tarefas, só para consulta. O formulário "Nova Tarefa Personalizada" foi aberto só para ler a lista e fechado em Cancelar, sem salvar.

**Modelos de tarefa (28):**
- ADS de Display e Mídia Programática, ADS de Marca, ADS de Produto;
- Aplicação de Conteúdo Enriquecido, Aplicação de Imagem Complementar;
- Configuração Envio Direto, Configuração Envio Fulfillment, Configuração Envio Rápido;
- Criação de Conteúdo Enriquecido, Criação de Imagem Complementar;
- Criação e Configuração Canal de Transmissão, Criação e Configuração de Afiliados, Criação e Configuração do FAQ;
- Cupom da Loja, Oferta em Combo, Oferta Relâmpago, Promoções, Sugestão de Ofertas, Programa de Fidelidade;
- Diagnóstico, Plano de Negócio, Revisão de Negócio;
- Otimização de Descrição, Otimização de Ficha Técnica;
- Planejamento Envio Fulfillment;
- Relatório de ADS, Relatório de Performance, Relatório de Preços.

**Pacote padrão:** toda conta recebe ADS de Produto, Promoções e Planejamento Envio Fulfillment, todas com impacto Alto e sem dia, repetidas nas Semanas A a D.

**Campos da tarefa no NestOps:**
- modelo, tipo de tarefa (escopo, que depende do modelo) e impacto (Indefinido, Baixo, Médio ou Alto);
- data-chave e descrição de até 255 caracteres;
- o canal aparece no card (ex.: Mercado Livre).

**Modelo antigo:** a tela mostrou uma tarefa do modelo "Otimização de Anúncio (Ficha Técnica, Descrição, Imagens)", que não está mais na lista. Parece ter sido dividido em Otimização de Ficha Técnica, Otimização de Descrição e Imagem Complementar.

**Diferença para o canvas:** no NestOps, o modelo não tem função. No NestCRM, a tarefa padrão tem função e prioridade. O impacto do NestOps (Baixo, Médio, Alto) se aproxima da prioridade, que no NestCRM vai até Urgente.
