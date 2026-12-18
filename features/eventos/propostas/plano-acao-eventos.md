# Plano de ação: Eventos

- **Situação:** proposta em discussão. Não é decisão nem muda o PRD.
- **Data:** 18/12/2026
- **Base:** [pesquisa/entrevista-eventos-2026-12.md](../pesquisa/entrevista-eventos-2026-12.md) e [eventos.md](eventos.md)
- **Ideias da designer:** templates de evento, lista de clientes elegíveis ao duplicar ou usar o template, e um dashboard (geral e/ou por evento, ainda sem decisão).

## 1. Recomendação em uma frase

Fazer da **categoria o template**: ela guarda os campos padrão e a **regra de elegibilidade**. Ao criar um evento (pelo template ou ao duplicar), o NestCRM já traz a **lista de clientes elegíveis** para convidar em lote. Por cima disso, um **dashboard geral** como porta de entrada e um **painel do evento** com os números daquele evento, sem criar uma segunda tela de dashboard.

## 2. Templates de evento

### Opção recomendada: o template mora na categoria

O time já pensa assim: cada categoria (Virada de Jogo, Sprint, Onboarding) é "o mesmo evento repetido, muda a data". Criar um conceito novo de "template" separado da categoria duplicaria o que já existe.

| Opção | A favor | Contra |
|---|---|---|
| **A. Categoria = template** (recomendada) | Nenhum conceito novo; casa com o "eu duplico e mudo a data"; a regra de elegibilidade fica num só lugar | Uma categoria com dois formatos (ex.: presencial e online) precisaria de duas categorias |
| B. Templates soltos, escolhidos ao criar | Flexível, vários por categoria | Mais um cadastro para manter; o time não pediu |
| C. Só Duplicar, sem template | Zero trabalho de configuração | A regra de elegibilidade não teria onde morar; cada duplicação herdaria dados velhos |

### O que o template (categoria) guarda

- **Padrões do evento:** horário de início e fim, local, formato, capacidade, valor do ingresso, conteúdo, marketplace, público-alvo.
- **Regra de elegibilidade** (ver seção 3).
- **Frequência** (opcional): ex.: "a cada 2 meses", para sugerir a próxima data.
- **Nada de** staff, prazos, recursos, cronograma, patrocinadores ou custos: a gestora pediu para tirar, isso vai para o sistema de gestão dela.

### Criar evento

1. **Novo evento** → escolhe a categoria → o formulário vem preenchido com os padrões; obrigatórios só **data** e **capacidade** (já vem do template, confirmar).
2. **Duplicar** um evento continua existindo e faz o mesmo: copia os padrões, pede a data nova e **recalcula a lista de elegíveis** para a nova data (não copia os convidados do evento anterior).
3. Depois de salvar, abre direto o passo **Convidar elegíveis**.

## 3. Lista de clientes elegíveis

### A regra

Configurada por categoria, sempre **relativa à data do evento**, para não precisar ser editada a cada duplicação:

| Critério | Exemplo da entrevista |
|---|---|
| **Janela de data de entrada** do cliente | Sprint: entrou de 4 a 2 meses antes do evento (o evento de março chama novembro, dezembro e janeiro) |
| **Produto / serviço** contratado | Sprint, Assessoria |
| **Prazo para comparecer** | Outro produto: o cliente tem 6 meses desde a entrada para ir a um evento |
| **Excluir** quem já foi | Já compareceu a um evento desta categoria |
| Segmento e região (quando o dado existir) | Evento em São Paulo para 5 segmentos |

### A lista

- Abre já filtrada pela regra; a analista pode **ajustar os filtros** (data de entrada, produto, segmento, região) e **tirar ou incluir** pessoas à mão.
- Cada linha: cliente (empresa), contato, **função**, marca de **responsável pelo projeto**, telefone, assessor, data de entrada e um aviso quando há **contato duplicado** ou incompleto na conta.
- Selos úteis: "já convidado para outro evento desta categoria", "prazo vence em X dias" (regra dos 6 meses).
- **Convidar selecionados** cria todos como **Convidado** de uma vez, sem recarregar a tela (resolve o travamento, D1) e sem perder a lista.
- **Exportar** a lista (CSV) para o envio por outras ferramentas.
- O envio da mensagem continua **um a um pelo WhatsApp**, como elas preferem: a linha pode ter "copiar mensagem" com nome e empresa já preenchidos.

### Riscos

- A lista é tão boa quanto o cadastro: **responsável, segmento e região** dependem de dados que hoje não são confiáveis. A primeira versão deve funcionar só com **data de entrada e produto**, que já existem.
- A regra errada esconde gente. Por isso a lista mostra a regra aplicada ("Entraram entre 01/11 e 31/01 · Sprint") e deixa incluir manualmente.

## 4. Dashboard: geral, por evento ou os dois

| Opção | Atende | Problema |
|---|---|---|
| Só por evento | Analista no dia a dia | Não responde a pergunta da gestora: "como estão os próximos eventos?" sem entrar um a um |
| Só geral | Gestora e diretoria | A analista perde os números de um evento enquanto convida |
| **Os dois, em níveis** (recomendado) | As duas | Precisa definir bem o que fica em cada um para não repetir |

**Recomendação:** um **dashboard geral** como tela de entrada de Eventos, e os números de cada evento **no painel do evento** (que já existe no canvas), não numa segunda tela de dashboard.

**Dashboard geral** (gestora, diretoria)
- Próximos eventos de todas as categorias, por mês: data, categoria, convidados, confirmados / capacidade, vagas restantes, barra de ocupação.
- Filtros: período, categoria.
- Totais do período: eventos, convidados, confirmados, presentes, taxa de comparecimento.
- Alertas: evento com ocupação baixa perto da data, presença pendente.
- Pedido de "algo visual": a barra de ocupação resolve a maior parte; gráfico de perfil da sala (novos × antigos) fica como segunda etapa.
- Exportar.

**Painel do evento** (analista)
- Convidados · Confirmados / Capacidade · Vagas · Presentes, com nomes claros (resolve D3).
- Funil do convite: Convidado → Verificando → Aceito / Recusado → Presente.
- Perfil da sala (segunda etapa): por data de entrada, produto, segmento.
- Lista de participantes com colunas escolhidas e reordenáveis, ações em lote e exportar.

## 5. Plano por etapas

**Etapa 1 — destravar o dia a dia (pendências com o nosso time)**
1. Números claros no evento (convidados, confirmados / capacidade, vagas, presentes).
2. Lista de participantes de volta, com exportar, colunas escolhidas e reordenáveis e ações em lote.
3. Mudar etapa do convite sem recarregar; incluir "Verificando".
4. Formulário enxuto: sair Recursos, Staff e Prazos.

**Etapa 2 — template e elegíveis (a ideia principal)**
5. Categoria como template, com padrões e frequência.
6. Regra de elegibilidade por data de entrada e produto.
7. Criar ou duplicar abre a lista de elegíveis; convidar em lote.

**Etapa 3 — visão de gestão**
8. Dashboard geral com ocupação dos próximos eventos.
9. Perfil da sala e gráficos.

**Etapa 4 — depende de dados de fora**
10. Segmento e região nos filtros e na regra.
11. Responsável do projeto e aviso de duplicados (com o time da Carteira/cadastro).
12. Evento × churn.

## 6. Para decidir

1. Categoria = template (opção A) ou templates soltos (B)?
2. Dashboard geral como entrada de Eventos + números no painel do evento, ou um dashboard por evento separado?
3. Regras de elegibilidade de cada categoria: levantar com a gestora (Sprint e o produto com 6 meses já citados).
4. "Elegível" exclui quem já compareceu na mesma categoria?
5. "Verificando" é uma etapa própria ou é o mesmo que Pendente?
6. Quem configura o template: só a gestora ou também a analista?
