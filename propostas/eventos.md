# Proposta: tela de Eventos com edições

- **Módulo:** Eventos, `v0.10.0` (a confirmar)
- **Situação:** em discussão. O PRD não descreve a tela de Eventos; a mudança aguarda aprovação.
- **Data:** 04/12/2026
- **Protótipo:** canvas de Tarefas no Claude, linha "Eventos · edições, inscrições e presença" (artboards Eventos, visão da diretoria, detalhe do evento, inscrições, presença, novo evento e nova edição).
- **Fonte:** leitura, só em modo leitura, do Painel de Eventos do NestOps em 04/12/2026. Este documento registra só os nomes dos campos; os exemplos são fictícios.

## Resumo

No NestCRM, um **evento** é o formato que se repete (ex.: "Imersão Academy") e cada **edição** é uma ocorrência com data, local, capacidade e participantes. Eventos e edições ficam na **mesma tela, em cards**: cada card é um evento com as suas próximas e últimas edições. O detalhe abre numa gaveta de 560px.

O NestOps não separa evento e edição: cada item da lista já é uma ocorrência com a data no nome (formato "Nome | dd/mm/aaaa"), agrupada por Categoria > Ano > Mês. Na migração, **cada evento do NestOps vira uma edição** no NestCRM, e a Categoria do NestOps fica perto do que é o nosso evento.

## Decisões

Decididas em 04/12/2026:

1. **Evento com edições:** o evento é o formato; os números (convidados, presentes, faltas) são sempre por edição.
2. **Mesma tela, em cards:** sem abas separadas para eventos e edições. O card mostra até 4 edições (as próximas primeiro) e um link para ver todas.
3. **Quem usa:**
   - **time de eventos e marketing:** cria e edita eventos e edições, inscreve e marca presença;
   - **comercial (assessores e closers):** inscreve os sellers da própria carteira e vê a presença deles;
   - **diretoria:** só leitura.
4. **Fluxo completo na primeira entrega:** lista, detalhe em gaveta, criar evento, criar edição, inscrições e presença.

Provisórias, usadas no protótipo:

5. **Categoria = produto:** Academy, Master, Onboarding, Partida Acelerada e Virada.
6. **Capacidade em ingressos:** um participante pode ter de 1 a 3 ingressos; a ocupação conta ingressos, não pessoas.
7. **Presença pendente:** uma edição que já passou e ainda tem participantes sem marca aparece como "Presença pendente". O NestOps não tem esse estado.
8. **Cancelar edição** pede o motivo. **Excluir evento** só é possível quando ele não tem edições.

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

## Mapeamento NestOps → NestCRM

| NestOps | NestCRM | Situação |
|---|---|---|
| Evento ("Nome \| dd/mm/aaaa") | Edição do evento | Proposto |
| Categoria | Produto do evento (e, de forma aproximada, o próprio evento) | Proposto |
| Data do Evento, Início, Término, Local | Edição: data, início, término, local | No canvas: data e local; início e término faltam |
| Capacidade (ingressos), Valor do ingresso | Edição: capacidade em ingressos; valor do ingresso | Capacidade no canvas; valor falta |
| Convidados, ocupadas, confirmados, compareceram | Edição: convidados, inscritos, presentes, faltas | No canvas com outros nomes; alinhar os termos |
| Conteúdo, Marketplace, Público-alvo, Produtos, Objetivo, Proposta, Temática | Edição: seção Informações | Falta no canvas |
| Recursos, Staff, Prazos | Edição: seções próprias na gaveta | Falta no canvas |
| Observações, Anexos | Abas da gaveta da edição | Falta no canvas |
| Compareceu? | Presente / Faltou por participante | No canvas |
| Etapa convite | Situação do participante (convidado, inscrito, confirmado, presente, faltou) | No canvas |
| Assessor, Closer | Participante: assessor e closer | No canvas |
| Valor individual do Ingresso, Nº Cadeira, Vai de carro?, Encantos | Participante: ingresso e logística | Falta no canvas |
| Empresa, Faturamento, Serviço, upsell, HealthScore | Vêm do cadastro da conta, não da edição | Proposto: só leitura na tabela |
| Criar convite, Importar | Ações da edição | Falta no canvas |
| Duplicar | "Nova edição" a partir de outra edição | Proposto |

## Em aberto

1. **Nível do evento:** a Categoria do NestOps basta como evento, ou o evento precisa de nome próprio (ex.: "Imersão Academy" e "Academy regional" na mesma categoria)?
2. **Campos de planejamento:** Recursos, Staff e Prazos ficam na edição, como no NestOps, ou viram tarefas ligadas à edição no módulo de Tarefas (os Prazos, por exemplo, parecem tarefas com data)?
3. **Termos dos números:** convidados, ocupadas, confirmados e compareceram (NestOps) ou convidados, inscritos, presentes e faltas (canvas)?
4. **Presença pendente:** manter o estado novo ou seguir o NestOps, que só tem "Compareceu?"?
5. **Dados pessoais na tabela:** CPF, Telefone e Email aparecem para todos os perfis ou só para o time de eventos?
6. **Migração:** como agrupar os eventos históricos do NestOps em eventos do NestCRM (pelo nome sem a data, ou pela categoria).
7. **Mudanças no PRD:** incluir a tela de Eventos e o modelo evento × edição. O texto será proposto para aprovação antes de qualquer edição.
