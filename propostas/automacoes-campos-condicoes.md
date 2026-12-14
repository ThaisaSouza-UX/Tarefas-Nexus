# Mapeamento: campos do protótipo que podem virar condição

- **Para:** a etapa "2. Se (condições)" da tela de Automações (ver `automacoes.md`).
- **Fonte:** o protótipo do time, em `nestops-data.js`, `nestops-app.js`, `nestops-risco.js`, `nestops-oportunidades.js` e `nestops-financeiro.js`, comparado com o PRD.
- **Data:** 03/12/2026
- **Situação:** é um levantamento. Nada aqui é decisão, e o PRD não muda.
- **Atualização de 09/12/2026:** a regra não tem mais o "Quando" (ver `automacoes.md`). Onde este texto fala em "situação" ou "só na situação X", todos os campos valem sempre; produto anterior, motivo do churn e novo status do projeto saíram do `v0.10.0`.

Este documento não traz nenhum valor real de cliente: só os nomes dos campos e as categorias genéricas.

## Como ler

**Tipo de condição** é a forma de preencher a condição na tela:

| Tipo | Operadores | Existe hoje na tela? |
|---|---|---|
| Lista (um valor por conta) | igual a, diferente de | Sim |
| Lista múltipla (vários valores por conta) | contém, contém todos, não contém | Sim (Serviços da conta) |
| Valor em R$ | maior que, maior ou igual a, igual a, menor ou igual a, menor que | Sim |
| Número | os mesmos do valor em R$, sem "R$" | **Não, é novo** |
| Tempo | há mais de N dias, há menos de N dias, nos próximos N dias | **Não, é novo** |
| Sim ou não | é sim, é não | **Não, é novo** |
| Função no projeto | contém, não contém | Sim |

**No PRD:**
- **coberto:** o PRD define o dado;
- **calculado:** o PRD diz que o dado é calculado na leitura e nunca gravado (ex.: tempo de casa, inadimplência);
- **sem decisão:** o dado existe no protótipo (herdado do NestOps), mas o PRD não fala dele;
- **contra o PRD:** o PRD tirou ou proíbe o dado.

**Sugestão:**
- **Agora:** cabe na primeira versão da tela;
- **Depois:** útil, mas depende de outra versão ou de uma decisão;
- **Não usar:** não deve virar condição.

## 1. Conta do cliente (Projetos)

| Campo no protótipo | Tipo de condição | Exemplo de condição | No PRD | Sugestão |
|---|---|---|---|---|
| Serviço (16 serviços) | Lista múltipla | Serviços da conta contém Assessoria ou Academy | coberto (produtos do contrato) | **Agora** (já está na tela) |
| Stage (Gestão, Aviso prévio, Ausente Academy) | Lista | Stage igual a Aviso prévio | sem decisão: o PRD trata o status do projeto e do contrato | Depois: confirmar se Stage é o status do projeto |
| Ativo | Sim ou não | Conta ativa é sim | coberto (status do projeto) | Agora, como "Status do projeto" |
| Fluxo de churn (7 valores) | Lista | Situação de churn igual a Cliente solicitou | coberto, com outros valores: situação de churn calculada (dez situações + vazio) | **Agora**, com os valores do PRD |
| Risco de churn | Lista | Risco de churn igual a Em risco | coberto (Sem risco, Em risco, Risco revertido) | **Agora** (já está na tela) |
| Sinal do risco | Lista | Sinal do risco igual a Pouco engajamento | coberto (catálogo de sinais) | **Agora** (já está na tela) |
| Etapa do onboarding | Lista | Etapa igual a Kickoff | sem decisão (pipeline do protótipo; onboarding é `v0.10.0`) | **Agora** (já está na tela), etapas a confirmar |
| Data de entrada / Tempo de casa | Tempo | Cliente desde há mais de 365 dias | calculado ("Cliente desde", "Tempo com contrato") | **Agora** |
| Última reunião | Tempo | Última reunião há mais de 30 dias | sem decisão | Depois: depende de onde a reunião é registrada |
| Total de reuniões | Número | Total de reuniões menor que 2 | sem decisão | Depois |
| Marketplaces / Integrações API | Lista múltipla | Marketplaces contém Shopee | sem decisão | Depois: confirmar se o dado vem das lojas |
| Status grant | Lista | Status grant igual a Elegível | sem decisão | Depois |
| Faturamento (MTD), Faturamento 90d | Valor em R$ | Faturamento 90d menor que R$ 50.000 | sem decisão (vem da integração) | Depois |
| Status faturamento (Abaixo, Acima, Platô) | Lista | Status faturamento igual a Abaixo | sem decisão | Depois |
| Faturamento global (faixas) | Lista | Faturamento global igual a Acima de 1M | sem decisão | Depois |
| GMV Score (A a D), Health Score, Health título, Project Score, Nota geral | Lista ou Número | Health título igual a Detrator | **contra o PRD**: "não existe pontuação nem nível de risco" | **Não usar** |
| NPS / NPS status | Número / Lista | NPS menor que 7 | sem decisão (o PRD tem a pesquisa de saída do churn, não NPS) | Depois |
| Fee mensal, Mensalidade, Valor pgto | Valor em R$ | Fee mensal maior ou igual a R$ 3.000 | coberto como "Valor do contrato" | **Agora** (já está na tela) |
| Status pgto / Vencimento | Lista / Tempo | ver Financeiro (seção 4) | calculado (inadimplência das OS) | Agora, como "Inadimplente" |
| Líder, Farmer, Assessor, Gestor, Designer, Closer | Função no projeto | Funções no projeto não contém Gestor | coberto (usuários do projeto com função) | **Agora** (já está na tela) |
| UF, Cidade | Lista | UF igual a SP | sem decisão | Depois: só se houver caso real |
| Nicho | Lista | Nicho igual a Moda | sem decisão | Depois |
| Último evento, Categoria evento, Ingressos | Lista / Número | Categoria do último evento igual a master | sem decisão | Depois, com o módulo de Eventos |
| Nome, Lead ID, Grupo, Loja, Contato, e-mail, telefone, CNPJ | Identificador | — | — | **Não usar**: identifica uma conta só. Para isso existe o alcance "Projetos escolhidos" |
| Objetivo curto prazo | Texto livre | — | — | **Não usar**: texto livre não dá regra confiável |

## 2. Empresa

| Campo | Tipo | Exemplo | No PRD | Sugestão |
|---|---|---|---|---|
| Regime tributário | Lista | Regime tributário diferente de Simples Nacional | coberto | **Agora** (já está na tela) |
| ERP | Lista | ERP igual a não tem | sem decisão | Depois |
| Margem (faixas) | Lista | Margem igual a Até 10% | sem decisão | Depois |
| Canais de venda | Lista múltipla | Canais contém Loja física | sem decisão | Depois |
| Colaboradores, Sócios | Número | Colaboradores menor que 10 | sem decisão | Depois |
| Estrutura física | Lista | — | sem decisão | Não usar por enquanto (um valor só no protótipo) |
| Razão social, CNPJ, CEP, Endereço | Identificador | — | — | **Não usar** |

## 3. Contrato

| Campo | Tipo | Exemplo | No PRD | Sugestão |
|---|---|---|---|---|
| Produto, Categoria do produto | Lista | Categoria do produto igual a Marketplace | coberto | **Agora** (já está na tela) |
| Tipo de cobrança, Forma de pagamento | Lista | Forma de pagamento igual a Boleto | coberto | **Agora** (já está na tela) |
| Valor do contrato | Valor em R$ | Valor maior ou igual a R$ 3.000 | coberto | **Agora** (já está na tela) |
| Status do contrato | Lista | Status do contrato igual a Pausado | coberto (`v0.5.0` e `v0.6.0`) | **Agora** |
| Contrato atual desde | Tempo | Contrato atual desde há menos de 30 dias | calculado | **Agora** |
| Fim do contrato / renovação | Tempo | Fim do contrato nos próximos 30 dias | a confirmar no PRD | Depois: útil para pacote de renovação |
| Produto anterior | Lista | Produto anterior igual a A | coberto (movimentações) | **Agora**, só nas situações de upgrade, downgrade e mudança de produto |

## 4. Financeiro (OS)

| Campo | Tipo | Exemplo | No PRD | Sugestão |
|---|---|---|---|---|
| Inadimplente | Sim ou não | Inadimplente é sim | calculado das OS | **Agora** |
| Estado da OS (prevista, gerada, enviada, paga, atrasada, em negociação, renegociada…) | Lista | Tem OS atrasada | sem decisão sobre os estados | Depois |
| Modalidade (boleto, Pix, cartão, TED) | Lista | — | coberto como forma de pagamento | Usar "Forma de pagamento" do contrato |
| Dias em atraso | Tempo | OS vencida há mais de 15 dias | calculado | Depois |

## 5. Lojas, Pessoas e Eventos

| Campo | Tipo | Exemplo | Sugestão |
|---|---|---|---|
| Marketplace da loja | Lista múltipla | A conta tem loja na Shopee | Depois, junto com Marketplaces da conta |
| Status grant da loja | Lista | — | Depois |
| Função do contato (Proprietário, Gerente…) | Lista | O contato responsável é Proprietário | Depois |
| Gênero, Nascimento, CPF | Dado pessoal | — | **Não usar**: dado pessoal (LGPD), sem uso para tarefas |
| Produto do evento (Academy, Master, Onboarding…) | Lista | Categoria do evento igual a master | **Agora**, na situação "seller inscrito num evento" (já está na tela) |
| Presentes, Faltas | Sim ou não | O seller faltou ao evento | Depois: pede a situação "evento terminou" |

## 6. Telas de Risco e Oportunidades do protótipo

As duas telas têm um "motor" com sinais configuráveis, e cada um vira uma condição:

| Sinal no protótipo | Condição equivalente | No PRD | Sugestão |
|---|---|---|---|
| Health abaixo de X | — | contra o PRD (sem pontuação) | **Não usar** |
| Queda de faturamento acima de X% | Variação de faturamento menor que −X% | sem decisão | Depois, com a integração |
| X dias sem contato | Última reunião há mais de X dias | sem decisão | Depois |
| NPS detrator | NPS menor que 7 | sem decisão | Depois |
| Pagamento em aberto | Inadimplente é sim | calculado | **Agora** |
| Fee abaixo do potencial | Valor do contrato menor que R$ X | coberto | **Agora** (valor em R$) |
| Poucos marketplaces | Marketplaces contém… / Número de marketplaces | sem decisão | Depois |
| Cliente maduro | Cliente desde há mais de X dias | calculado | **Agora** |

## 7. Tarefas (o próprio módulo)

| Condição | Tipo | Exemplo | Sugestão |
|---|---|---|---|
| A conta tem tarefa atrasada | Sim ou não | Tem tarefa atrasada é não | Depois |
| Pacote já aplicado | — | — | Já resolvido pela opção "Só uma vez por conta" |

## Resumo

- **Entram agora, sem campo novo:** serviços, risco, sinal, etapa do onboarding, produto, categoria, cobrança, forma de pagamento, valor, funções no projeto, regime tributário, produto anterior e evento (já estão na tela).
- **Entram agora, com dois tipos novos:**
  - **Tempo:** "Cliente desde" e "Contrato atual desde";
  - **Sim ou não:** "Inadimplente".
  - Também entram o status do contrato e a situação de churn com os valores do PRD.
- **Depois:** faturamento, marketplaces, grant, NPS, reuniões, ERP, margem, canais, nicho, UF e estados da OS. Todos existem no protótipo, mas o PRD não decide sobre eles.
- **Não usar:**
  - pontuações (GMV, Health, Project Score, Nota geral), porque o PRD proíbe;
  - identificadores (nome, CNPJ, contato…), porque para isso existe o alcance;
  - texto livre;
  - dados pessoais.

## Leitura da Sally (UX)

- **Lista curta:** a lista "Adicionar condição" já tem 4 grupos. Se tudo do "Depois" entrar, passa de 30 campos. Proposta: busca no topo da lista e os grupos Conta do cliente, Contrato, Financeiro, Empresa e Evento, nessa ordem de uso.
- **Tempo:** pede um controle próprio: "há mais de / há menos de / nos próximos" + número + "dias". A frase fica "Cliente desde há mais de 365 dias".
- **Sim ou não:** vira uma frase só, sem valores ("A conta está inadimplente"), com o operador "é / não é" virando "está / não está".
- **Valores:** quando os valores vêm de um cadastro (serviços, nicho), a lista de chips precisa de busca acima de uns 10 itens.

## Leitura da Mary (Analista)

- **Fonte de cada dado:** cada condição precisa de uma fonte com dono. Os campos marcados como "sem decisão" vêm do NestOps e não têm regra no PRD. Usá-los numa automação cria dependência de um dado que pode sumir ou mudar de significado.
- **Pontuações:** o PRD foi claro ao tirar pontuação e nível de risco. Trazer o Health Score como condição reabriria essa decisão pela porta dos fundos.
- **Calculados:** os dados calculados (tempo de relacionamento, inadimplência) são as melhores condições novas, porque o PRD já define o cálculo.
- **Faturamento:** é o pedido mais provável do time (queda de faturamento → pacote de retenção). Depende da integração com os marketplaces, que não tem versão no PRD.

## Recomendação

1. Na primeira versão, manter os campos já na tela e acrescentar:
   - **Cliente desde** e **Contrato atual desde** (Tempo);
   - **Inadimplente** (Sim ou não);
   - **Status do contrato** (Lista);
   - **Situação de churn** (Lista, com os valores do PRD).
2. Deixar o resto em uma lista de "campos candidatos", que entram quando o PRD decidir sobre cada dado.
3. Nunca usar pontuações, identificadores, texto livre ou dados pessoais como condição.

## No canvas (03/12/2026)

Os campos do "agora" entraram no canvas, na gaveta da automação:

- **Status do projeto** (Lista): Ativo, Pausado, Finalizado ou Churn.
  - É o status do `project` no PRD ("Status das entidades cadastrais").
  - Entrou no lugar de "Status do contrato": o PRD não lista os status do contrato como valores para escolher (o contrato nasce `active` e termina `canceled`, com o tipo da saída).
- **Situação de churn** (Lista): os onze valores do PRD, contando o vazio ("Sem avaliação").
- **Cliente desde** e **Contrato atual desde** (Tempo): "há mais de" ou "há menos de" N dias.
- **Inadimplente** (Sim ou não): a frase fica "Conta está inadimplente" ou "Conta não está inadimplente".

A automação de exemplo "Todo dia 1" ganhou duas condições: "Conta não está inadimplente" E "Cliente desde há mais de 90 dias".

## Campos pedidos pela usuária (03/12/2026)

A usuária pediu estes campos, e eles foram para o canvas, inclusive os que este mapeamento classificava como "Depois" ou "Não usar":

| Campo | Grupo na tela | Tipo | Valores | Atenção |
|---|---|---|---|---|
| Tags do projeto | Conta do cliente | Lista múltipla | Key account, Prioritário, Sazonal, Indicação, Novo canal | existe no NestOps, não no protótipo nem no PRD |
| Stage | Conta do cliente | Lista | Gestão, Aviso prévio, Ausente Academy | sem decisão no PRD |
| Status do faturamento | Performance | Lista | Acima, Platô, Abaixo | sem decisão; depende da integração |
| Health Score | Performance | Número (0 a 5) | — | **contra o PRD** ("não existe pontuação nem nível de risco") |
| Status grant | Loja | Lista | Elegível, Novo cliente, Não concedido | sem decisão |
| Status do último NPS | Satisfação | Lista | Gerado, Enviado, Respondido, Expirado | sem decisão |
| Pagamento | Financeiro | Lista | Pago, Em aberto | parecido com "Inadimplente", que o PRD calcula das OS |
| Fluxo de churn | Churn e risco | Lista | os 7 valores do protótipo | duplica "Situação de churn" (11 valores do PRD) |
| Churn reversível | Churn e risco | Lista | Sim, Não, Não preenchido | existe no NestOps, não no protótipo nem no PRD |
| Tags de evento | Evento | Lista múltipla | Academy, Master, Onboarding, Virada, Partida Acelerada | vale em qualquer situação, ao contrário de "Evento" e "Categoria do evento" |

Também entrou um tipo novo de condição, **Número** (sem R$), usado pelo Health Score: "Health Score menor que 3".

## Estados do NestOps (03/12/2026)

Os valores das condições acima foram trocados pelos estados reais das colunas do NestOps. Eles foram lidos nos filtros da Carteira de Cliente, só para consulta: nenhum filtro foi aplicado e nada foi alterado.

| Campo | Estados no NestOps |
|---|---|
| Stage | Boas Vindas, Integração, Onboarding (Legado), Onboarding Sprint, Onboarding Performance, Onboarding Grandes Negócios, Gestão, Aviso Prévio, Pausado, Encerrado Aviso Prévio, Churn Imediato, Contratos Finalizados, Upgrade, Kick Off, Pós Venda, Primeiro Contato, Assignment, Ausente, Manutenção |
| Tags do projeto (31) | 5 de restrição (Confidencialidade, Exclusão de Campanhas, Financeira, Operacional, Uso de Imagem/Dados), 7 de risco (Atendimento/Relacionamento, Cliente ausente, Entrega abaixo da expectativa, Erro Operacional, Escopo não atende, Margem negativa, Não tem caixa) e outras: Acima 1M, Aguardando Assinatura, Aguardando Briefing, Arrependimento Pós-Venda, Cliente Ausente, Congelado, Desalinhamento comericial, Erro Processual, Ignorar Churn, Instabilidade (Acesso Colaborador, Authenticator), Pós venda - Análise Jurídica, Prioridade Listing, Priorioridade Operacional, Processo de handoff, Reclame Aqui - Reversão, Sem Contrato, Sprint -> Assessoria, VIP |
| Status do faturamento | Acima, Platô, Abaixo (lidos na coluna; o NestOps não tem filtro para ele) |
| Status grant | Granteado, Elegível, Não concedido |
| Tags de eventos | 2027, Após janeiro 2027, Data mais distante (2-3 meses), Deu churn, Distância, Não consegue nessa data, Não pode ir, Não pode sair da operação, Não tem interesse, Sem retorno, Solicitou 2º ingresso bônus, Verificando |
| Health Score | número de 0,0 a 5,0 |
| Status do último NPS | Gerado, Enviado, Respondido, Expirado |
| Pagamento | Won, Open, Lost |
| Fluxo de churn | 1- Churn, 2- Churn formalizado, 3- Formulário preenchido, 4- Enviar Pausa, 5- Enviar Churn, 6- Baixa financeiro, 7- Cliente solicitou, 8- Risco mapeado, 9- Inadimplente, 10- Risco revertido, 11- Churn revertido, 12- Churn cancelado, 13- Sem risco, Sem avaliação |
| Churn reversível | Sim, Não, Não preenchido (no NestOps é um campo de três valores, e não sim ou não) |

Observações:
- **Grafia:** os nomes foram mantidos como estão no NestOps, com os erros de digitação ("comericial", "Priorioridade").
- **Campos de valores:** as Tags do projeto e as Tags de eventos aceitam vários valores. Como no filtro do NestOps ("tem pelo menos uma" ou "tem todas"), a condição usa **contém**, **contém todos** ou **não contém**.
- **Busca:** listas com mais de 10 valores ganharam uma busca acima dos chips. Os valores já marcados continuam visíveis durante a busca.

## Carteira de Onboarding do NestOps (03/12/2026)

Lida só para consulta: os filtros foram abertos e fechados sem escolher nada, e nenhuma coluna foi mostrada ou escondida.

**Stages do onboarding (7),** na ordem da tela: Pós-Venda, Integração, Onboarding Sprint, Onboarding Performance, Onboarding Grandes Negócios, Boas-vindas e Kick Off. São os mesmos valores do campo Stage da Carteira de Cliente, só que com outra grafia: lá aparecem como "Pós Venda" e "Boas Vindas". O canvas usa a grafia da Carteira de Cliente, porque o campo é o mesmo.

**Colunas (18 visíveis):**

| Grupo | Colunas |
|---|---|
| Identificação | Lead, Empresa (as duas obrigatórias), Serviço, Data de Entrada |
| Responsáveis | Usuários, Atribuir usuário, Líder, Assessor, Gestor, Designer, Gerente Sucesso |
| Contas e acessos | Contas (contas vinculadas nos marketplaces) |
| Projeto | HealthScore, Formulário de Onboarding |
| Organização | Tags, Stage, Histórico de stages (por quais stages a lead passou, quando e quem trocou) |

**Filtros:**
- **Últimos meses:** de 1 a 12 meses, pela data de entrada;
- **Serviço;**
- **Tags:** as mesmas 31 tags da Carteira de Cliente.

**O que foi ao canvas:**
- **Stage do onboarding:** é o novo nome de "Etapa do onboarding" e usa os 7 stages acima. A situação passou a se chamar "Conta muda de stage do onboarding", e o pacote de exemplo virou "Kick Off do onboarding".
- **Entrou no stage atual (Tempo):** campo novo, vindo do Histórico de stages ("desde 30/11/26"). Ex.: "Entrou no stage atual há mais de 3 dias".

**Sem estado para virar condição:** a coluna Formulário de Onboarding é só um botão para preencher, sem mostrar se foi preenchido. O HealthScore abre uma janela.

## Serviços do NestOps (03/12/2026)

Lidos no filtro "Serviço" da Carteira de Cliente, só para consulta: o agrupamento foi trocado só na tela, sem aplicar filtro, e voltou para "Serviço" no fim.

**47 serviços**, cada um com uma categoria, um tipo e uma linha:

| Categoria | Serviços |
|---|---|
| Educação & Consultoria (17) | Academy 4.0 - BASIC, Academy 4.0 - PRO, Academy Basic 5.0, Academy Legacy, Academy Plataforma 5.0, Academy Pro 5.0, Assessoria Estratégica, Assessoria Sprint (Meli, Shopee), Assessoria Start (Amazon, Meli, Shopee, Tiktok), Consultoria PRO 5.0, Mamba GO, Mamba GO 2.0, Mamba Sprint |
| Enterprise (5) | Assessoria Enterprise, Assessoria Platinum (Contrato 360, Meli, Shopee), Consultoria Enterprise |
| Master (7) | Assessoria Master (Amazon, Meli, Shopee), Master - Comunidade, Master Conta Extra (Amazon, Meli, Shopee) |
| Performance (18) | Assessoria - Brigada Meli, 360 (Amazon, Meli, Shopee, Tiktok), 365 (Meli, Shopee), Ads (Amazon, Meli, Shopee), Dedicada (Meli, Shopee), Modular (Amazon, Meli, Shopee), Performance (Amazon, Meli, Shopee) |

- **Tipo (4):** Assessoria 360 (26 serviços), Assessoria Sprint (2), Assessoria Start (4) e Sem tipo (15: Academy, Ads, Estratégica, Consultoria e Mamba).
- **Linha (13 e "sem linha"):** 360, 365, Brigada Meli, Dedicada, Enterprise, Master, Master + Conta Extra, Master Comunidade, Modular, Performance, Platinum, Sprint, Start. Os mesmos 15 serviços sem tipo também não têm linha.
- **Nomes de linha ajustados:** o NestOps mostra três linhas com o nome interno ("brigada_meli", "master_comunidade", "performance"). O canvas usa "Brigada Meli", "Master Comunidade" e "Performance".
- **Serviço fora do filtro:** "Ingresso Extra (Academy)" aparece na tabela, mas não no filtro. Talvez o filtro liste só os serviços ativos.

**O que foi ao canvas:**
- **Serviços da conta:** os 47 serviços reais, com busca;
- **Categoria, Tipo e Linha dos serviços:** saem dos serviços da conta. São de seleção múltipla, com "contém / contém todos / não contém". Ex.: "Linha dos serviços contém Start ou Sprint";
- **No grupo Contrato:** "Produto do contrato" usa os 47 serviços e "Categoria do produto" usa as 4 categorias. Entraram "Tipo do produto" e "Linha do produto".

## Decisões em aberto

1. **Stage:** "Stage" (Gestão, Aviso prévio, Ausente Academy) é o status do projeto do PRD ou outra coisa?
2. **Faturamento:** entra na `v0.10.0` ou espera a integração?
3. **Última reunião:** onde ela é registrada no NestCRM?
4. **Tempo e Sim ou não:** levar os dois tipos novos de condição para o canvas?
5. **Tags do projeto e Churn reversível:** existem no NestOps (ver "Estados do NestOps"). Falta o PRD decidir se entram no NestCRM e quem mantém a lista de tags.
6. **Duplicações:** manter "Fluxo de churn" e "Situação de churn", ou só um deles? E "Pagamento" e "Inadimplente"?
7. **Health Score:** usar como condição reabre a decisão do PRD de não ter pontuação. A mudança precisa de aprovação no PRD.
8. **Formulário de onboarding:** a condição "Formulário de onboarding preenchido" (sim ou não) entrou no canvas em 03/12. Falta saber de onde vem o dado, porque o NestOps não mostra esse estado na lista.
