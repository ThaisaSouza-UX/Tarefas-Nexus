# Proposta: tela de Eventos com edições

- **Módulo:** Eventos, `v0.10.0` (a confirmar)
- **Situação:** em discussão. O PRD não descreve a tela de Eventos; a mudança aguarda aprovação.
- **Data:** 04/12/2026
- **Protótipo:** canvas de Tarefas no Claude, linha "Eventos · edições, inscrições e presença" (artboards Eventos, visão da diretoria, detalhe do evento, inscrições, presença, novo evento, nova edição, detalhes da edição, ficha do participante e tabela de participantes).
- **Fonte:** leitura, só em modo leitura, do Painel de Eventos do NestOps em 04/12/2026. Este documento registra só os nomes dos campos; os exemplos são fictícios.

## Nomes e regras decididos em 08/12/2026

Valem sobre o restante deste documento, que ainda usa os nomes antigos.

- **Categoria** (ex.: Virada de Jogo, Partida Acelerada, Onboarding) reúne os eventos. É o que antes se chamava "evento".
- **Evento** é cada data criada numa categoria. É o que antes se chamava "edição".
- Uma pessoa pode ser **incluída e confirmada em qualquer momento**, antes, no dia ou depois (menos em evento cancelado). A capacidade continua valendo.
- A **presença também é marcada no celular**.
- Na lista, o evento do dia ou já passado, sem presença encerrada, tem **Registrar presença**; o realizado tem **Corrigir presença** no painel.

## Resumo

No NestCRM, um **evento** é o formato que se repete (ex.: "Imersão Academy") e cada **edição** é uma ocorrência com data, local, capacidade e participantes. Eventos e edições ficam na **mesma tela, em lista e detalhe**: a lista de eventos fica à esquerda e o evento escolhido aparece à direita, com os números, as edições e as tarefas ligadas. A edição e a ficha do participante abrem numa gaveta de 560px.

O NestOps não separa evento e edição: cada item da lista já é uma ocorrência com a data no nome (formato "Nome | dd/mm/aaaa"), agrupada por Categoria > Ano > Mês. Na migração, **cada evento do NestOps vira uma edição** no NestCRM, e a Categoria do NestOps fica perto do que é o nosso evento.

## Decisões

Decididas em 04/12/2026:

1. **Evento com edições:** o evento é o formato; os números (convidados, presentes, faltas) são sempre por edição.
2. **Mesma tela, em lista e detalhe** (substitui os cards em 04/12/2026): sem abas separadas para eventos e edições.
   - **Lista (à esquerda):** busca por nome ou local, filtro de produto e, para o comercial, "Só com sellers da minha carteira". Cada evento mostra o produto, quantas edições tem e um selo: Presença pendente, Hoje, "Próxima dd/mm" ou Sem próxima.
   - **Evento escolhido (à direita):** nome, produto, formato, equipe e descrição; os números (edições, última edição, convidados, presença média e faltas); e todas as edições. **Clicar numa edição abre os Detalhes dela ali mesmo, somente leitura** (Informações do evento, Ingressos e presença, Recursos, Staff e Prazos); clicar de novo fecha, e só uma fica aberta por vez. Recursos, Staff e Prazos vêm recolhidos; o título de Prazos mostra quantos foram feitos e quantos estão atrasados. O botão "Abrir edição" leva à gaveta. Editar, Nova edição e Excluir ficam aqui. Em 08/12/2026 saíram o filtro Todas, Próximas, Presença pendente e Realizadas e o bloco de tarefas ligadas.
   - **Números do topo:** continuam e filtram as edições; a lista passa a mostrar só os eventos com edições nesse filtro.
3. **Quem usa:**
   - **time de eventos e marketing:** cria e edita eventos e edições, inscreve e marca presença;
   - **comercial (assessores e closers):** inscreve os sellers da própria carteira e vê a presença deles;
   - **diretoria:** só leitura.
4. **Fluxo completo na primeira entrega:** lista, detalhe em gaveta, criar evento, criar edição, inscrições e presença.

5. **Edição com os campos do NestOps:** a gaveta da edição tem as abas Detalhes, Participantes, Observações e Anexos. Detalhes tem as seções Informações do evento, Ingressos e presença, Recursos, Staff e Prazos. O formulário da edição tem os mesmos campos.

6. **Ficha do participante:** abre pelo nome da pessoa na aba Participantes, numa gaveta com link de volta para a edição (ver "Ficha do participante").

Provisórias, usadas no protótipo:

7. **Categoria = produto:** Academy, Master, Onboarding, Partida Acelerada e Virada.
8. **Capacidade em ingressos:** um participante pode ter de 1 a 3 ingressos; a ocupação conta ingressos, não pessoas.
9. **Presença pendente:** uma edição que já passou e ainda tem participantes sem marca aparece como "Presença pendente". O NestOps não tem esse estado.
10. **Cancelar edição** pede o motivo. **Excluir evento** só é possível quando ele não tem edições.
11. **Quem vê os dados pessoais:** CPF, telefone e e-mail aparecem para a equipe de eventos e para o assessor e o closer da pessoa. Para os outros, aparecem mascarados (ex.: "***.***.***-03").
12. **Quem edita a ficha:** a equipe de eventos, sempre (menos em edição cancelada). O comercial edita os sellers da própria carteira até o dia da edição; depois, só vê. A diretoria só vê.

## Ficha do participante

Gaveta de 560px, aberta pelo nome da pessoa. No topo: link de volta para a edição, nome, função, empresa e a etapa do convite.

| Seção | Campos | Quem edita |
|---|---|---|
| Pessoa | Nome, Lead, CPF, Telefone, E-mail, Função | Ninguém aqui: vêm do contato no CRM |
| Convite e ingresso | Resposta ao convite; Presença (a partir do dia da edição); Ingressos (1 a 3); Valor individual; Nº da cadeira e "Vai de carro?" (só em edição presencial ou híbrida) | Equipe de eventos e comercial (ver decisão 12); a Presença, só a equipe de eventos |
| Comercial | Empresa, Faturamento, Serviço, Quando fechou o serviço, Fez upsell?, Produto do upsell, Assessor, Closer e o HealthScore no título | Ninguém aqui: vêm da conta do seller |
| Anotações | Texto livre desta pessoa nesta edição (ex.: restrição alimentar, acompanhante) | Equipe de eventos e comercial |
| Outras edições | As outras edições em que a pessoa está, com a etapa; cada uma abre a ficha naquela edição | — |

Regras:
- **Resposta ao convite** (decidido em 08/12/2026): Pendente, Confirmado ou Recusado. "Inscrito" deixou de existir. Quem entra na edição começa como Pendente.
- **Presença:** campo separado da resposta, com Presente ou Faltou, marcado pela equipe de eventos a partir do dia da edição. Quem apareceu sem confirmar pode ser marcado como Presente. **Falta é só de quem confirmou e não foi**; encerrar a presença marca como Faltou os confirmados sem marca.
- **Vagas:** só confirmados ocupam lugar, além de quem apareceu sem confirmar.
- **Ingressos:** não passa da capacidade. Os números que não cabem ficam desabilitados.
- **Valor individual:** vazio usa ingressos × valor do ingresso. Muda só em caso de desconto ou cortesia.
- **Nº da cadeira:** não pode repetir na mesma edição nem passar da capacidade.
- **Salvar** só fica ativo quando algo muda; "Descartar" volta ao que estava. "Tirar da edição" só aparece antes do dia da edição.


## Como é o Painel de Eventos do NestOps

### Lista

- **Agrupamento:** Categoria > Ano > Mês.
- **Linha do evento:** ID, nome e quatro números: convidados, lugares ocupados da capacidade (ex.: 72/185), confirmados e compareceram.
- **Ações da linha:** Criar convite, Importar (lista de convidados), Detalhes do evento, Duplicar e Excluir.
- **Topo:** filtro por nome do evento, busca por lead ou empresa, Selecionar colunas, Filtros, Configurar Tags e Novo Evento.
- **Filtros:** Lead participante, Categoria, Ano do evento, Mês do evento, Comparecimento, Vai de carro, Upsell, Mês de fechamento e Serviço.

### Detalhe (gaveta com 3 abas)

**Detalhes**, em 5 seções:

| Seção | Campos |
|---|---|
| Informações do Evento | Evento, ID, Categoria, Data do Evento, Início, Término, Local, Conteúdo do evento, Marketplace do evento, Público-alvo, Produtos (vários), Objetivo, Proposta, Temática/Storytelling |
| Ingressos e presença | Valor do ingresso, Capacidade (ingressos), Presença atual ("X presentes de Y convidados"), lista de convidados com a situação de cada um |
| Recursos | Valet de estacionamento (Sim/Não), Comercial (Sim/Não), Material impresso, Material digital, Buffet ou Catering, Kit de boas-vindas ou brindes, Marketing e audiovisual |
| Staff | Escopo e proposta, Líderes e assessores, Conteúdo, Cronograma, Palestrante(s), Produção do evento, Convites e vendas, Material complementar, Staff, Recepção, Gravação de conteúdo, Equipe técnica |
| Prazos | Escopo do conteúdo, Cronograma, Conteúdo, Comunidade, Convites e vendas, Produção dos slides, Alterações dos slides, Produção do material complementar, Repasse da palestra, Produção do kit |

**Observações:** texto de até 5.000 caracteres, com histórico.

**Anexos:** tipo do anexo e um link externo.

### Tabela de convidados

São 21 colunas, que o usuário mostra ou esconde, mais Anotações. As linhas têm seleção para ações em lote.

| Grupo | Colunas |
|---|---|
| Pessoa | Nome, Lead, CPF, Telefone, Email, Função |
| Logística | Vai de carro?, Encantos, Valor individual do Ingresso, Nº Cadeira |
| Presença | Compareceu? (caixa de marcar, também em lote) |
| Comercial | Empresa, Faturamento, Serviço, Quando fechou o serviço?, Fez upsell?, Produto que fez Upsell, HealthScore |
| Responsáveis e convite | Assessor, Closer, Etapa convite (ex.: Convidado) |

## Lista de edições e painel lateral (08/12/2026)

- A lista de eventos não tem filtro por produto: os próprios itens filtram as edições.
- Cada edição da lista tem **Editar** e **Duplicar** como botões de ícone, e **Ver detalhes** (ghost). Nada de detalhes abaixo da linha.
- Os detalhes aparecem só no painel lateral, sem Editar e Duplicar; Recursos, Staff e Prazos começam recolhidos.
- **Nova edição** fica só no evento escolhido.

## Página de convidados

**Fora do fluxo desde 08/12/2026:** os convidados ficam só na lista do painel lateral, e não há mais "Abrir em tabela". O que está abaixo fica como registro, caso a tabela volte (colunas extras, ações em lote e Exportar CSV).

- **Colunas:** entram só Nome, Empresa, Resposta ao convite e Assessor; no dia e depois, Presença no lugar do Assessor. O botão "Colunas" oferece as 21, em cinco grupos, com Nome fixo; a escolha é de cada pessoa e "Restaurar padrão" volta ao padrão do momento.
- **Ordenação:** clicar no título da coluna ordena; clicar de novo inverte.
- **Busca e filtros:** por pessoa ou empresa; por resposta (Todos, Confirmados, Convidados, Não vão) e, a partir do dia da edição, por presença (Todas, Presentes, Faltas, Sem marca), com contagem; "Só a minha carteira" para o comercial.
- **Seleção em lote:** antes da edição, Confirmar, Recusar e Tirar da edição (Confirmar respeita a capacidade: quem não cabe fica de fora e o aviso diz quantos); no dia ou depois, Marcar presentes e Marcar faltas (falta só para confirmados); sempre, Exportar seleção.
- **Presença:** a equipe de eventos marca na própria página no dia ou depois, uma a uma ou em lote, e encerra por ali.
- **Quem seleciona:** a equipe de eventos, todos; o comercial, só os sellers da carteira (marcados com uma faixa); a diretoria só lê.
- **Rodapé:** pessoas, ingressos e a receita de ingressos do que está na tela.
- **Dados pessoais:** CPF, telefone e e-mail seguem a regra da ficha (decisão 11).

## Mapeamento NestOps → NestCRM

Situação no canvas em 04/12/2026: **Feito** (já está no canvas), **Parcial** (está, com diferenças), **Falta** (ainda não está) ou **Decidir** (depende de um item de "Em aberto").

| NestOps | NestCRM | Situação |
|---|---|---|
| Evento ("Nome \| dd/mm/aaaa") | Edição do evento | Feito |
| Categoria | Produto do evento (e, de forma aproximada, o próprio evento) | Decidir (item 1) |
| Agrupamento Categoria > Ano > Mês | Lista de eventos à esquerda, com filtro de produto; edições do evento à direita | Parcial: sem agrupar por ano e mês |
| Data do Evento, Início, Término, Local | Edição: data, início, término, formato, local ou link | Feito |
| Capacidade (ingressos), Valor do ingresso | Edição: capacidade em ingressos, valor do ingresso e receita de ingressos | Feito |
| Presença atual | "X presentes de Y convidados" na seção Ingressos e presença | Feito |
| Convidados, ocupadas, confirmados, compareceram | Ingressos, pessoas, presentes, faltas | Decidir (item 3) |
| Conteúdo, Marketplace, Público-alvo, Produtos, Objetivo, Proposta, Temática | Seção Informações do evento (aba Detalhes e formulário) | Feito |
| Recursos | Seção Recursos: valet e comercial (Sim/Não) e cinco campos de texto | Feito |
| Staff | Seção Staff: 12 funções, com texto livre | Parcial: texto livre, sem escolher pessoas do cadastro |
| Prazos | Seção Prazos: data de cada entrega e marca Feito, No prazo, Hoje ou Atrasado | Feito; decidir se vira tarefa (item 2) |
| Observações | Aba Observações: texto de até 5.000 caracteres, com autor e data | Feito |
| Anexos | Aba Anexos: tipo e link | Feito |
| Compareceu? | Presente / Faltou por participante, encerrar presença | Feito |
| Etapa convite | Resposta ao convite (convidado, confirmado, não vai); a presença é outro campo | Feito |
| Assessor, Closer | Participante: assessor e closer | Feito |
| Valor individual do Ingresso, Nº Cadeira, Vai de carro? | Linha do participante e ficha do participante | Feito |
| Encantos | — | Falta: confirmar o que é |
| Nome, Lead, CPF, Telefone, Email, Função | Ficha do participante, seção Pessoa | Feito; quem vê é provisório (item 5) |
| Empresa, Faturamento, Serviço, Quando fechou, upsell, HealthScore | Ficha do participante, seção Comercial (só leitura) | Feito |
| Anotações | Ficha do participante, seção Anotações | Feito |
| Selecionar colunas, ações em lote | Tabela de participantes | Feito |
| Criar convite, Importar | Ações da aba Participantes | Parcial: botões com aviso; o fluxo não roda |
| Duplicar | "Duplicar" na gaveta da edição: copia tudo, menos data, participantes, prazos e observações | Feito |
| Filtros (Lead, Comparecimento, Vai de carro, Upsell, Mês de fechamento, Serviço) | Filtros da tela | Falta: hoje só produto, situação e "minha carteira" |
| Busca por lead ou empresa | Busca da tela | Falta: hoje só nome do evento e local |
| Configurar Tags | — | Falta: confirmar para que servem |

## O que fazer

Em ordem de prioridade.

**1. Decidir (com o time de eventos e a diretoria)**
- Itens 1 a 6 de "Em aberto": evento × categoria, prazos como tarefas, nomes dos números, dados pessoais, migração.
- O que são "Encantos" e "Configurar Tags" no NestOps.

**2. Completar no canvas**
- Filtros que faltam e busca por lead ou empresa.
- Agrupar as edições por ano e mês na visão de lista (se o item 1 mantiver a categoria como agrupamento).
- Staff ligado ao cadastro de pessoas, se o time quiser notificar quem tem cada função.
- Fluxos de Criar convite (link e mensagem) e Importar (planilha, conferência e erros).

**3. Documentar**
- Propor o texto do PRD (§6, `v0.10.0`, e o modelo de dados de evento, edição e participante) para aprovação.
- Plano de migração do NestOps: cada evento vira uma edição; a categoria e o nome sem a data definem o evento.

## Em aberto

1. **Nível do evento:** a Categoria do NestOps basta como evento, ou o evento precisa de nome próprio (ex.: "Imersão Academy" e "Academy regional" na mesma categoria)?
2. **Campos de planejamento:** Recursos, Staff e Prazos ficam na edição, como no NestOps, ou viram tarefas ligadas à edição no módulo de Tarefas (os Prazos, por exemplo, parecem tarefas com data)?
3. **Termos dos números:** convidados, ocupadas, confirmados e compareceram (NestOps) ou convidados, inscritos, presentes e faltas (canvas)?
4. **Presença pendente:** manter o estado novo ou seguir o NestOps, que só tem "Compareceu?"?
5. **Dados pessoais na tabela:** CPF, Telefone e Email aparecem para todos os perfis ou só para o time de eventos?
6. **Migração:** como agrupar os eventos históricos do NestOps em eventos do NestCRM (pelo nome sem a data, ou pela categoria).
7. **Mudanças no PRD:** incluir a tela de Eventos e o modelo evento × edição. O texto será proposto para aprovação antes de qualquer edição.
