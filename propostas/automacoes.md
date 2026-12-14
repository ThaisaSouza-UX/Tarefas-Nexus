# Proposta: tela de Automações

- **Módulo:** Automações, junto com Tarefas (`v0.10.0`, a confirmar)
- **Situação:** em discussão. O PRD ainda lista "Automações" fora do escopo inicial (§8); a mudança aguarda aprovação.
- **Data:** 03/12/2026 (cartões revistos e pipelines incluídos em 04/12/2026; ações e alcance revistos em 07/12/2026; **regra simplificada, sem o "Quando", em 09/12/2026**)
- **Protótipo:** canvas de Tarefas no Claude, na linha "Automações · condições, frequência e contas" (artboards Automações, Nova automação, Pacotes e Editar pacote). A base veio da tela Automações do protótipo do time (`NvAutomacoes`). O canvas foi atualizado em 09/12/2026 e já não tem o "Quando".

## Resumo

Automações é a tela onde se programa **o que o sistema faz sozinho**: fazer **tarefas aparecerem para as contas que atendem a certas condições**, em pacote ou uma só, cada uma já atribuída à função certa de cada projeto. As ações de rotina do sistema (criar OS, exportar listas e recomendar inativações) saíram da tela em 07/12/2026.

- **Acesso:** só quem tem a permissão **Gerenciar automações** (`automations:manage`).
- **Execução:** cada automação roda **em nome de quem a programou**, com as permissões e a leitura dessa pessoa.

## Regras atuais (10/12/2026)

Resumo do que vale hoje. O detalhe e a história de cada decisão estão nas seções abaixo. Estas regras ficam neste documento: o PRD não foi alterado.

1. **Acesso e execução:** só quem tem `automations:manage` usa a tela. Cada automação roda em nome de quem a programou, com as permissões e a leitura dessa pessoa. O sistema avalia as contas **uma vez por dia**.
2. **Forma da regra:** **Se** (condições) → **Então** (ação) → **Frequência** → **Contas**. Não há "Quando", gatilho nem evento.
3. **Condições:** entre condições diferentes vale **E**, sem limite. Sem condição, vale para todas as contas do alcance. Se o dado está vazio, a conta não atende (exceto em "está vazio").
4. **Ações:** só duas, **aplicar um pacote** e **criar uma tarefa**. As ações de rotina do sistema (criar OS, exportar listas, recomendar inativações) ficam fora.
5. **Tarefa criada pela automação:** é uma tarefa avulsa com origem "automação". Nasce **sem prazo**, com a **função** definida na tarefa cadastrada. **Não tem prioridade** (saiu em 10/12/2026).
6. **Pipeline:** "Aplicar no pipeline" é obrigatório. A tarefa entra na **primeira coluna** e **nunca muda de pipeline**. Um pipeline usado por automação não pode ser excluído, e um pipeline com tarefas também não.
7. **Frequência:** **só uma vez por conta** (padrão) ou **repetir** a cada N dias, semanas ou meses, enquanto a conta atender. A repetição para quando a conta deixa de atender, depois de N vezes ou numa data.
8. **Contas:** **todas as aplicáveis** (padrão) ou **somente as selecionadas** (pelo menos uma).
9. **Pacotes:** modelos de tarefas montados com **tarefas cadastradas** (título, descrição e função). Um pacote em uso não pode ser excluído. Mudar um pacote vale só para as próximas vezes. Uma tarefa cadastrada em uso também não pode ser excluída.
10. **Prévia e efeito retroativo:** a gaveta mostra quantas contas atendem hoje, quantas receberiam na próxima verificação e quantas ficam de fora por frequência ou por falta de dado. Ao salvar, toda conta que já atende recebe as tarefas na primeira verificação.

## Como uma regra funciona

Decisão de 09/12/2026: **a regra não tem "Quando"**. Não há gatilho nem evento. A regra diz quais contas recebem o quê e com que frequência.

```
SE [condições]  →  ENTÃO [ação]  →  FREQUÊNCIA [quantas vezes]  →  CONTAS [onde vale]
```

Lida em voz alta: "Se a conta tem Platinum e está em risco, então aplicar o pacote Plano de retenção, a cada 2 semanas, para todas as contas."

**Verificação diária:** o sistema avalia as contas **uma vez por dia**, sem aparecer na tela. A conta que atende às condições e ainda pode receber (pela frequência) ganha as tarefas na verificação. Por isso a tarefa pode nascer até um dia depois de a conta passar a atender.

### Se: condições

- **Sem condição:** a regra vale para todas as contas do alcance.
- **Combinação:** entre condições diferentes vale **E**, como nos filtros das telas (PRD §9, "Visualizações salvas"). Não há limite de quantidade.
- **Conta nova pelo Tempo de casa** (07/12/2026): a condição **Tempo de casa** repete o filtro da Carteira de Cliente do NestOps: **mais de**, **menos de** ou **entre**, em **dias**, **meses** ou **anos**. Começa em "menos de 3 meses". Conta do início do primeiro contrato ("Cliente desde", PRD). Substitui as condições "Conta nova" e "Cliente desde".
- **Tipos de condição** (revistos em 07/12/2026):
  - **Lista:** **igual a** ou **diferente de**. Marca-se um ou mais valores. Com "igual a", basta um valer ("Produto do contrato igual a A ou B"). Com "diferente de", não pode ser nenhum deles ("diferente de A e B").
  - **Vários valores** (serviços e tags): **contém** (algum dos marcados), **contém todos** ou **não contém** (nenhum deles).
  - **Valor em R$** e **número:** maior que, maior ou igual a, igual a, menor ou igual a, menor que.
  - **Tempo:** **mais de**, **menos de** ou **entre**, em dias, meses ou anos. Vale para o tempo de casa, no contrato atual, no stage atual, na situação de churn e nas datas do contrato.
  - **Sim ou não:** "Conta está / não está inadimplente".
  - **Funções no projeto:** **contém** ou **não contém** a função X.
  - **Está vazio** e **está preenchido:** nos campos que podem não ter dado, como o regime tributário.
- **Dado vazio** (07/12/2026): a conta **não atende** à condição, a não ser em "está vazio". A prévia diz quantas contas ficaram de fora por falta do dado e em qual campo. Nos campos de vários valores e nas funções, não ter nenhum é uma resposta válida: "não contém" atende.

#### Campos

Sem o "Quando", **todos os campos valem sempre**, em qualquer automação.

| Grupo | Campos |
|---|---|
| Conta do cliente | Tempo de casa, serviços da conta, risco de churn (Sem risco, Em risco, Risco revertido), sinal do risco (catálogo do PRD §9), etapa do pipeline (as etapas do pipeline de projetos escolhido; decisão de 04/12/2026) |
| Contrato | Produto, categoria do produto, tipo de cobrança, forma de pagamento, valor do contrato |
| Datas do contrato (09/12/2026) | **Fim da vigência** (faltam menos de N dias), **início** (há mais de N dias) e **vencimento** (faltam N dias, vence hoje ou venceu há N dias). Vêm do antigo "Quando: Data do contrato". Contratos sem a data ficam de fora |
| Projeto | Funções no projeto, usuários no projeto, status do projeto |
| Empresa | Regime tributário |
| Churn e financeiro | Situação de churn (as do PRD), tempo na situação de churn, inadimplente |
| Evento | Inscrito no evento, categoria do evento |

**Situações que viram condição de estado** (09/12/2026):

| Antes (Quando) | Agora (Se) |
|---|---|
| Contrato ativado | **Tempo de casa** menos de N dias, ou **início do contrato** há menos de N dias |
| Fim da vigência em N dias | **Fim da vigência** faltam menos de N dias |
| Churn solicitado ou efetivado | **Situação de churn** igual a Solicitado ou Efetivado |
| Projeto muda de etapa no pipeline X | **Etapa do pipeline** igual a Kickoff |
| Projeto muda de status | **Status do projeto** igual a X |
| Seller inscrito num evento | **Inscrito no evento** igual a X |
| Risco de churn avaliado | **Risco de churn** igual a Em risco |
| Toda segunda, todo mês | Frequência (ver abaixo) |

**Campos que saem** (09/12/2026): só existiam na hora do evento. Sem o "Quando", ficam fora do `v0.10.0`:

- **Motivo do churn** (era do churn solicitado ou efetivado);
- **Produto anterior** (era de upgrade, downgrade e mudança de produto);
- **Novo status do projeto** (substituído por **Status do projeto**, o estado atual);
- as situações **upgrade, downgrade, mudança de produto, retorno do cliente e contrato pausado**, que eram movimentos e não têm estado equivalente no PRD.

O canvas tem ainda campos trazidos do NestOps a pedido, em 03/12/2026, como tags, stage, Health Score, NPS e fluxo de churn. Parte deles não está no PRD ou vai contra ele. A lista e as ressalvas estão em `automacoes-campos-condicoes.md`, e a análise em `condicoes-de-automacao.md`.

### Então: ações

| Ação | Disponível em |
|---|---|
| **Aplicar um pacote** (principal) | Sempre |
| Criar uma tarefa (título, função) | Sempre |

São as **únicas duas ações** (decisão de 07/12/2026).

As ações que geram tarefas criam **tarefas avulsas** com origem "automação". O histórico de cada tarefa registra "A automação … criou a tarefa".

**Aplicar no pipeline** (decisão de 04/12/2026): "Aplicar um pacote" e "Criar uma tarefa" pedem o pipeline em que as tarefas entram. O campo é obrigatório, e as tarefas entram na **primeira coluna** do pipeline. Ver "Pipelines de tarefas por setor".

### Frequência

Quantas vezes a **mesma conta** recebe o pacote ou a tarefa por aquela automação (09/12/2026). Duas opções:

- **Só uma vez por conta** (padrão): a conta que já recebeu não recebe de novo, mesmo que continue atendendo às condições.
- **Repetir:** a conta recebe de novo a cada **N dias, semanas ou meses**, enquanto continuar atendendo às condições. A repetição para quando a conta deixa de atender, **depois de N vezes** ou **numa data**. Ex.: conta em risco recebe o "Plano de retenção" a cada 2 semanas até sair do risco.

Mudanças em relação a 07/12/2026:

- **"Toda vez" saiu.** Sem gatilho, não há "cada vez que a situação acontece". Para o efeito de "a cada execução", usa-se "Repetir a cada 1 dia".
- **Dia da semana, dia do mês e horário saíram.** A verificação é diária e a repetição conta a partir do primeiro recebimento.
- **A agenda das próximas quatro execuções saiu.** No lugar, a prévia mostra quem receberia hoje (ver "Prévia").

O cartão mostra a frequência e quantas contas já receberam.

### Contas

As mesmas duas opções aparecem **sempre** (decisão de 07/12/2026; o campo se chamava "Alcance" e passou a "Contas" em 09/12/2026):

- **Todas as contas aplicáveis** (padrão): as que atenderem às condições, inclusive as que passarem a atender depois.
- **Somente as selecionadas:** só as contas marcadas, e só se as condições valerem. É preciso marcar pelo menos uma. A lista tem busca (ignora acentos), mantém as marcadas visíveis durante a busca e mostra o contador "N de M selecionadas".

### Prévia

A gaveta mostra, ao vivo, **"Atendem hoje: N de M contas"**, com os nomes. A prévia também diz:

- quantas contas **receberiam na próxima verificação** (as que atendem e ainda podem receber, pela frequência);
- quantas ficam de fora **por causa da frequência** (já receberam);
- quantas ficam de fora **por falta de dado**, e em qual campo.

**Efeito retroativo:** ao salvar, toda conta que já atende recebe as tarefas na primeira verificação. Se N for grande, a prévia destaca o aviso antes de salvar ("120 contas receberão o pacote amanhã"). Para pegar só as contas novas, usa-se **Tempo de casa menos de N dias**.

### Exemplos

- **Contas Platinum ou Enterprise recém-chegadas:** se o **tempo de casa é menos de 30 dias** E os serviços da conta **contêm Platinum ou Enterprise** → aplicar o pacote "Aceleração", **só uma vez por conta**, para todas as contas.
- **Contas em risco:** se o risco de churn **igual a Em risco** E o sinal **igual a Questionou o preço ou Pouco engajamento** E os serviços da conta **contêm Gestão de Ads ou Consultoria** → aplicar o pacote "Plano de retenção", **a cada 2 semanas até sair do risco**, para todas as contas.
- **Onboarding:** se o projeto está no pipeline "Onboarding de seller" com a **etapa igual a Kickoff** E os serviços da conta **contêm Gestão de marketplace ou Consultoria** → aplicar o pacote "Kickoff do onboarding", **só uma vez por conta**.
- **Renovação:** se o **fim da vigência** faltam **menos de 30 dias** → criar a tarefa "Contato de renovação", só uma vez por conta, para as contas selecionadas.

## Pacotes

- **Onde ficam:** são modelos de tarefas montados na própria tela, na aba **Pacotes**.
- **Cada tarefa do pacote:** é uma **tarefa cadastrada**, escolhida da aba Tarefas cadastradas (título, descrição e função). A tarefa criada pela automação nasce **sem prazo**: o responsável define a data quando for o caso (decisão de 03/12/2026).
- **Reúso:** um pacote serve para várias automações, e cada um mostra em quantas é usado.
- **Mudanças:** valem para as próximas vezes; as tarefas já criadas não mudam.
- **Exclusão:** um pacote em uso não pode ser excluído. Antes, troca-se o pacote nas automações ou excluem-se as automações.

## Pipelines de tarefas por setor

A proposta da tela de Pipelines está em `pipelines-de-tarefas.md` (o Quadro e as outras abas de Tarefas não estão mais lá). Decisões de 04/12/2026 que tocam as Automações:

- **Um pipeline por setor:** cada setor tem o seu pipeline (kanban) de tarefas, com colunas próprias. Exemplos fictícios no protótipo: Performance, Listing, Design, Customer Success e Financeiro.
- **Quem edita:** os pipelines e as colunas são editados pelos **gestores**. A tela de Automações só escolhe um pipeline que já existe.
- **Tarefa pessoal:** também entra num pipeline criado.
- **Sem transferência entre boards (decisão de 10/12/2026):** a tarefa nunca muda de pipeline depois de criada.
- **Na automação:** o pipeline é escolhido no **Então**, no campo "Aplicar no pipeline". Ele vale para todas as tarefas que a automação cria. A alternativa de definir o pipeline no cadastro da tarefa cadastrada, como a função, foi considerada e não escolhida.
- **Coluna de entrada:** a primeira coluna do pipeline. Escolher outra coluna fica para depois, só se houver um caso real.

## Formato da tela

```
Operação / Automações
Automações                                        [+ Nova automação]
Pacotes de tarefas que aparecem sozinhos…  só com automations:manage
──────────────────────────────────────────────────────────────────
[ Automações 7 ] [ Pacotes 4 ]
[Todas 7 | Ativas 6 | Pausadas 1]   [Buscar condição, pacote, tarefa]

┌──────────────────────────────────────────────────────────────┐
│ (●) Onboarding de seller  [Pausada]                      ✎ 🗑 │
│  ┌────────────────────────────────────────────────────────┐  │
│  │ ⏷ SE      [Produto igual a A ou B] e [Valor ≥ R$ 3.000]  │  │
│  │ │                                                        │  │
│  │ ⬡ ENTÃO   Aplicar o pacote “Onboarding de seller”  5 tarefas │
│  │           [Pipeline Customer Success]                   │  │
│  └────────────────────────────────────────────────────────┘  │
│  Só uma vez · Todas as contas · Em nome de… · Última vez…      │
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
  - busca por condição, pacote ou tarefa.
- **Cartão da automação** (revisto em 04/12/2026 e simplificado em 09/12/2026):
  - **Cabeçalho:** botão para ativar ou pausar, o título, a tag "Pausada" quando for o caso e as ações: **Simular** (mostra quem atende hoje, sem criar tarefas), editar e excluir. O "Executar agora" saiu com o "Quando".
  - **Título:** o nome da automação. Sem nome, o título mostra só o que a ação produz, e o verbo fica na linha Então:

    | Ação | Título sem nome |
    |---|---|
    | Aplicar um pacote | o nome do pacote ("Onboarding de seller") |
    | Criar uma tarefa | o título da tarefa cadastrada ("Reunião de kickoff") |

  - **A regra em etapas:** um bloco de fundo suave mostra **Se → Então** em duas linhas ligadas por uma linha vertical, na mesma ordem dos passos da gaveta.
    - **Se:** as condições em chips ligados por "e". No máximo duas; as outras viram um "+N" com a lista no texto de apoio, e todas aparecem nos detalhes. Os cartões têm a mesma altura (04/12/2026). Sem condição, aparece "Sem condição: vale para todas as contas".
    - **Então:** a ação, com o link para o pacote e a quantidade de tarefas; em "Criar uma tarefa", a função de quem recebe. Nas ações que criam tarefas, um chip mostra o pipeline ("Pipeline Listing").
  - **Rodapé:** frequência, contas, em nome de quem roda e a última verificação com tarefas criadas. A frequência e as contas aparecem em todos os cartões.
  - **Pausada:** a regra e o rodapé ficam esmaecidos; o cabeçalho continua legível.
  - **Clicar no cartão** (04/12/2026) abre a gaveta de **detalhes da automação**, só de leitura. Os botões do cartão (ativar, simular, editar, excluir e o link do pacote) continuam fazendo a ação deles, sem abrir o detalhe.
- **Detalhes da automação** (gaveta de 560px, 04/12/2026):
  - **Topo:** o título do cartão, o botão para ativar ou pausar, o estado e em nome de quem roda.
  - **Regra:** Se, Então (com o pipeline), **Frequência** e **Contas**, nas mesmas etapas do cartão.
  - **Tarefas:** as tarefas do pacote, ou a tarefa cadastrada, com a função; diz em qual pipeline entram e que nascem sem prazo; link "Abrir o pacote".
  - **Execução:** última verificação (com quantas tarefas criou), quantas contas já receberam e quantas receberiam hoje.
  - **Rodapé:** Excluir, **Simular** e **Editar**, que abre o formulário.
  - **Por que a regra começa pelo Se** (09/12/2026): o "Quando" levava a pessoa a pensar em eventos e agendas, que o sistema não precisa mostrar. A pergunta que a pessoa se faz é "para quem, o quê e quantas vezes". Quem pensa a partir do pacote, como no NestOps, tem a aba Pacotes, que mostra onde cada pacote é usado.
- **Condições na gaveta:**
  - **Leitura e edição:** cada condição aparece como uma frase legível ("**Produto do contrato** igual a *A* ou *B*"). Para editar, clica-se nela, e só uma fica aberta por vez.
  - **Na condição aberta:** campo agrupado por tema, operador em botões segmentados (igual a / diferente de; maior que, maior ou igual a, igual a, menor ou igual a, menor que; contém / não contém), valores em chips marcáveis e o botão "Pronto".
  - **"Adicionar condição":** abre a lista de campos por grupo, com o tipo de cada campo e a marca "em uso". Todos os campos aparecem sempre.
  - **Ligação:** um conector **E** visual liga as condições.
  - **Vários valores:** "igual a" e "contém" ligam com "ou"; "diferente de" e "contém todos" com "e"; "não contém" com "nem".
  - **Prévia ao vivo:** ver "Prévia" acima.
  - **Erro ao salvar:** a condição incompleta abre sozinha com o erro.
- **Gaveta de 560px**, que pode ser expandida até 1040px. Expandida, o resumo vira uma coluna fixa à direita.
  - **Automação:** passos **1. Se, 2. Então, 3. Frequência e 4. Contas**, mais um resumo da regra em frase ("Se …, aplicar …, a cada …, para …"). No passo Então, as ações que criam tarefas têm o campo obrigatório **Aplicar no pipeline**, com a ajuda "As tarefas entram na primeira coluna do pipeline e não mudam de setor depois. Os pipelines e as colunas são editados pelos gestores."
  - **Pacote:** nome, para que serve e tarefas, com adicionar e tirar tarefa. Cada linha tem só o campo da tarefa cadastrada: a função vem do cadastro dela, na aba Tarefas cadastradas (decisão de 04/12/2026).
  - **Tarefas cadastradas (aba nova, 03/12/2026):** lista com busca; cada tarefa cadastrada tem título, descrição opcional e função, e mostra em quantos pacotes e automações é usada. Mudar uma tarefa cadastrada vale para as próximas tarefas criadas. Não dá para excluir uma tarefa cadastrada em uso. A ação "Criar uma tarefa" também escolhe uma tarefa cadastrada.
  - **Nome da automação (03/12/2026):** campo opcional no topo do formulário. Aparece como título na lista, na busca e na descrição das tarefas criadas ("Criada pela automação “Kick Off de Start e Sprint”"). Sem nome, o cartão mostra o que a ação produz (ver "Cartão da automação").
- **Aba Pacotes** (cartões revistos em 04/12/2026):
  - **Cabeçalho:** ícone do pacote num quadrado lilás, nome, descrição e a quantidade de tarefas.
  - **Tarefas em etapas:** numeradas e ligadas por uma linha vertical; cada uma mostra o título (a prioridade saiu em 10/12/2026). A função não aparece no pacote: ela é definida no cadastro da tarefa cadastrada (decisão de 04/12/2026).
  - **Onde é usado:** "Usado em N automações", com até duas pelo nome (ponto verde se ativa, cinza se pausada) e "+N" para as demais; sem uso, "Ainda não é usado em nenhuma automação".
  - **Ações:** editar e excluir.
- **Estados:**
  - nenhuma automação ou nenhum pacote;
  - nada encontrado na busca ou no filtro;
  - sem permissão;
  - pacote em uso, que não pode ser excluído;
  - condição sem valor, título vazio ou pipeline não escolhido, que impedem salvar;
  - nenhuma conta atende hoje (a prévia avisa, mas deixa salvar).

## Decisões provisórias

1. **Tarefa sem ninguém com a função:** se ninguém no projeto tem a função escolhida, a tarefa vai para quem programou a automação.
2. **Excluir não apaga:** excluir uma automação não apaga as tarefas que ela já criou. Para parar só por um tempo, a pessoa pausa.
3. **Versão:** a tela entra na `v0.10.0`, junto com Tarefas. Por isso nenhuma condição ou ação depende de versão posterior: contratos e churn (`v0.5.0`) e pausa (`v0.6.0`) chegam antes.
4. **Verificação diária (09/12/2026):** a tarefa nasce na verificação do dia, não na hora em que a conta passa a atender. O horário da verificação é do sistema e não aparece na tela.

## Em aberto

1. **Offboarding:** o PRD (§9, "Churn") cria um checklist fixo de offboarding, com três itens, na efetivação do churn, e diz que ele "não é motor de workflow". Um pacote de offboarding aplicado a "Situação de churn igual a Efetivado" faz o mesmo papel. Ele substitui o checklist ou os dois convivem?
2. **Quem programou perde a permissão ou é inativado:** a automação pausa ou passa para outra pessoa? Sugestão: pausar e avisar quem administra.
3. **Grupos de condições ligados por OU**, como "(A e B) ou C": só se houver um caso real que precise.
4. **Listas de valores reais:** categorias de produto, formas de pagamento e status do projeto. No protótipo, os valores são fictícios.
5. **Quando a conta volta a atender:** com "Só uma vez por conta", uma conta que sai do risco e volta a ficar em risco deve receber o pacote de novo? Sugestão: sim, quando houver uma nova avaliação Em risco. Sem o "Quando", essa questão fica central.
6. **Etapas do onboarding e serviços da conta:** no protótipo, as etapas vêm do pipeline "Onboarding de seller" e os serviços são os produtos dos contratos ativos. Confirmar se "serviço" é isso ou outro cadastro.
7. **Mudanças no PRD:** a §6 (incluir Automações na `v0.10.0`), a §8 (tirar "Automações" de fora do escopo, ou restringir o item) e a §15 (incluir a tela). Os pipelines de tarefas por setor também não estão no PRD. O texto será proposto para aprovação antes de qualquer edição.
8. **Pacote com tarefas de setores diferentes:** um pipeline por automação leva todas as tarefas do pacote ao mesmo setor. No exemplo da Aceleração, as tarefas de Designer entram no pipeline Listing. Como as tarefas não mudam de setor, há três saídas: pacotes de um setor só, dividir o pacote ou permitir um pipeline por tarefa.
9. **Tarefa pessoal:** em qual pipeline ela entra quando a pessoa a cria? Por exemplo, o pipeline do setor da pessoa, ou um que ela escolhe.
10. **Retroativo (09/12/2026):** ao salvar, as contas que já atendem recebem as tarefas. Basta o aviso da prévia, ou a automação deve ter a opção "Só para contas que passarem a atender depois de salvar"?
11. **Movimentos do contrato (09/12/2026):** upgrade, downgrade, mudança de produto, retorno do cliente e contrato pausado saíram com o "Quando". Algum desses casos é necessário no `v0.10.0`? Se sim, pede um campo de estado novo (por exemplo, "Teve upgrade nos últimos N dias").
12. **Dia da semana na repetição (09/12/2026):** "toda segunda" saiu. Volta só se houver um caso real em que o dia importe.
13. **Resolvidos em 04/12/2026:** menu (Tarefas e Automações juntas no grupo Operação, com o item Automações só para `automations:manage`), Quadro de Tarefas com pipelines, e colunas como situações (ver `pipelines-de-tarefas.md`).

## Modelos de tarefa que já existem no NestOps (03/12/2026)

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

**Diferença para o canvas:** no NestOps, o modelo não tem função. No NestCRM, a tarefa cadastrada tem função. O impacto do NestOps (Baixo, Médio, Alto) não tem equivalente: a prioridade saiu do NestCRM em 10/12/2026.
