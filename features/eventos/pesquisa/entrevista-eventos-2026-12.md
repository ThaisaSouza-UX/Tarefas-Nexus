# Entrevista com o time de Eventos — análise

- **Data da análise:** 18/12/2026
- **Fonte:** transcrição automática da entrevista (fora do repositório, em `Entrevistas - Transcrições/Eventos/`). A transcrição tem trechos truncados e palavras mal reconhecidas; o que é interpretação está marcado como **(inferido)**.
- **Participantes:** a **gestora de eventos** (visão de gestão, ocupação, custos, diretoria) e a **analista de convites** (opera os convites no dia a dia, 20 a 30 por dia). Nomes das pessoas e dos clientes citados ficam fora deste documento.
- **Base de comparação:** a tela de Eventos do canvas (`propostas/eventos.md`, decisões de 04 e 08/12/2026).

## 1. Como trabalham hoje (NestOps)

**Analista de convites**
1. Filtra na Carteira do cliente os clientes que entraram no mês (dia 1 a 30/31), usando abas de mês que ela mesma criou.
2. Em cada cliente, usa **Criar convite**: escolhe o evento do mês e marca a etapa **Convidado**. Valor do ingresso só quando a pessoa compra; "Vai de carro?" não preenche.
3. Manda o convite um a um pelo WhatsApp, em texto curto e "humanizado" (a mensagem longa tinha baixa resposta).
4. Quando a pessoa responde no WhatsApp, volta ao NestOps e muda para **Aceito** (ou Recusado, Verificando). Como a tela trava, ela faz os convites primeiro e atualiza a etapa em lote depois, num horário separado.
5. Sem resposta = segundo convite.
6. Depois do evento, marca **compareceu** manualmente.
7. Para criar evento, **duplica** um anterior e muda a data: o formulário pede "um milhão de coisas".
8. Dados de logística vêm de um **Google Forms** e vão para uma **planilha à parte**.

**Gestora de eventos**
- Quase não abre a tela de Eventos ("dá para contar nos dedos"). Pergunta pelo WhatsApp ou Slack, porque é mais rápido do que navegar Categoria > Ano > Mês > Evento.
- Está construindo, com outra pessoa, um **sistema próprio de gestão** de eventos (agenda integrada com expansão e parcerias, patrocinadores, receita e custo, cronograma, palestrantes, NPS e ranking de palestrantes). Antes eram dezenas de planilhas por mês.
- Quer que o NestCRM fique **voltado ao cliente**: dados consolidados de quem participa, não a produção do evento.

## 2. Dores relatadas

| # | Dor | Quem | Gravidade |
|---|---|---|---|
| D1 | A tela **trava** depois de cada Criar convite (sem scroll, precisa de F5 e refazer o filtro do mês) | Analista | Alta: acontece sempre, 20–30 vezes por dia, e atrasa a atualização das etapas |
| D2 | **Contatos duplicados** ou incompletos na conta (mesma pessoa duas vezes, nomes aleatórios). Não sabe quem é o responsável pelo projeto; escolhe "na sorte" e depois confirma com o time de CS | Analista | Alta: convite vai para a pessoa errada |
| D3 | Números do evento **confusos**: o rótulo dá a entender "111 confirmados de 44", quando são 111 convidados, 20 confirmados e 44 lugares | As duas | Média |
| D4 | **Não exporta** a lista de participantes da tela de Eventos, só importa. O levantamento do ano (perfil de quem lotou cada sala) foi feito por outra tela e planilha | As duas | Alta |
| D5 | Ver ocupação dos próximos eventos exige 4 cliques de navegação por evento | Gestora | Alta para a gestora |
| D6 | **Formulário de criação** com muitos campos obrigatórios que ninguém usa (staff, prazos, recursos) | As duas | Média (contornam duplicando) |
| D7 | Muitas **colunas** e não dá para reordenar; para montar um convite personalizado (nome + empresa + telefone) precisa rolar de um lado a outro (usa Shift + scroll) | Analista | Média |
| D8 | Abas de mês na Carteira **chegaram ao limite** e há abas padrão (grupo A, B, C) que não dá para remover | Analista | Média |
| D9 | Não há **filtro por segmento e região** confiável. Região hoje é deduzida pelo DDD; cidade do CNPJ ≠ onde a pessoa está. Num evento de última hora (5 segmentos, só São Paulo), ligaram assessor por assessor | Gestora | Alta, mas depende da qualidade do dado |
| D10 | Não dá para relacionar **evento com churn** (o cliente saiu depois de quanto tempo? O evento reteve?) e não se sabe o que significa a cor laranja na carteira | Gestora | Baixa agora ("mais para o futuro") |
| D11 | Regras de elegibilidade por produto ficam na cabeça: Sprint convida quem entrou nos ~3 meses anteriores (eventos a cada 2 meses); outro produto dá 6 meses para comparecer | Analista | Média |

## 3. Solicitações classificadas

**Viável** = cabe na tela de Eventos do NestCRM com dados que o CRM já tem ou terá. **Viável com dependência** = precisa de dado ou decisão de fora da tela. **Fora do escopo** = a própria entrevista indica que vai para outro sistema ou para depois.

### Viáveis

| Solicitação | Dor | Observação |
|---|---|---|
| Números claros: **Convidados · Confirmados / Capacidade · Presentes** | D3 | Já decidido como pendente no item 3 de "Em aberto". A entrevista responde: separar convidados da ocupação |
| **Exportar** participantes (CSV/planilha) com dados do cliente (empresa, faturamento, serviço, data de entrada, assessor) | D4 | Pedido mais repetido. Estava na página de convidados, que saiu do fluxo em 08/12 |
| **Visão de gestão**: próximos eventos com data, categoria, convidados, confirmados e vagas restantes, sem navegar evento a evento | D5 | Lista ou painel; gráfico (pizza/ocupação) é desejo secundário |
| **Formulário enxuto**: só categoria, nome, data, horário, local, conteúdo, marketplace e capacidade; o resto opcional ou fora | D6 | Recursos, Staff e Prazos: a gestora pede para **remover** (responde o item 2 de "Em aberto") |
| Manter **Duplicar** evento (copia tudo, muda a data) | D6 | É o caminho real de criação |
| Mudar a etapa do convite **em lote** e sem recarregar a tela | D1 | O travamento em si é bug do NestOps; no NestCRM vira requisito de não perder filtro nem posição após convidar |
| Etapas do convite: Convidado → Aceito / Recusado / **Verificando** | — | "Verificando" existe no uso e não está no canvas (Pendente, Confirmado, Recusado) |
| **Convidar a partir de uma lista filtrada** (clientes que entraram no mês X) em vez de um a um | D8, D11 | Filtro por data de entrada direto na escolha de convidados |
| **Cargo/função** e marca de **responsável pelo projeto** ao lado do nome do contato na hora de convidar | D2 | Função já existe no participante; falta mostrar na seleção |
| **Escolher e reordenar colunas**, e salvar a escolha | D7 | Seleção de colunas já estava proposta; reordenar não |
| Copiar dados para o convite personalizado (nome, empresa, telefone) sem rolar a tabela | D7 | Ex.: ação "copiar mensagem" ou ficha com esses três campos juntos (inferido) |
| **Filtros de convidados**: data de entrada, produto, segmento, região | D9, D11 | Os quatro filtros que elas pediram; segmento e região dependem do dado (abaixo) |
| Remover colunas que não usam do padrão: Nº da cadeira, Encantos, Anotações, Produto do upsell | D7 | Podem ficar disponíveis em "Colunas", fora do padrão |

### Viáveis com dependência

| Solicitação | Depende de |
|---|---|
| Filtro por **região** confiável | Um campo de cidade/UF de atuação no cadastro do cliente (não o do CNPJ, não o DDD) |
| Filtro por **segmento** | Segmento preenchido no cadastro; hoje não é confiável ("não sabemos se as pessoas preenchem") |
| Saber o **responsável** do projeto e evitar duplicados | Qualidade do cadastro vindo do comercial e da migração da Carteira; deduplicação é fora da tela de Eventos |
| **Elegibilidade por produto** (Sprint: entrou nos ~3 meses anteriores; outro produto: 6 meses de prazo) | Regra por categoria a confirmar com a gestora; pode virar sugestão de convidados ou automação |
| Abas/visões salvas de mês na Carteira sem limite | Tela de Carteira, não de Eventos |
| Templates de campos por tipo de evento | Pedido final da reunião: levantar os campos necessários de cada evento |

### Fora do escopo (ou para depois)

| Solicitação | Por quê |
|---|---|
| Staff, cronograma, prazos, palestrantes, patrocinadores, custos, receita, NPS e ranking | A gestora disse que isso vai para o sistema de gestão próprio; no NestCRM "só a parte do cliente" |
| Agenda integrada entre eventos, expansão e parcerias | Mesmo sistema externo |
| Análise evento × churn (tempo até sair, retenção pelo evento) | Elas mesmas colocaram "para o futuro"; precisa da data de saída do cliente |
| Disparo em massa pelo WhatsApp (Bryan) | Risco de bloqueio do número compartilhado; preferem envio um a um. Exportar resolve o caso urgente por outras plataformas |
| Integração com HubSpot | Fora do NestCRM |
| Confirmação automática do convite pelo WhatsApp | Hoje é manual; seria uma integração futura |

## 4. O que a tela atual (canvas) já atende

| Pedido da entrevista | Canvas hoje | Situação |
|---|---|---|
| Ver ocupação sem navegar Categoria > Ano > Mês | Lista à esquerda com selos ("Próxima dd/mm", Hoje) e números por categoria no painel | **Parcial**: mostra por categoria, não uma visão única dos próximos eventos de todas as categorias |
| Números claros | Convidados, presentes, faltas, presença média | **Parcial**: falta "confirmados / capacidade" e vagas restantes |
| Duplicar evento | "Duplicar" copia tudo, menos data, participantes, prazos e observações | **Atende** |
| Marcar presença depois do evento, inclusive em lote | Registrar / Corrigir presença; marcar no celular | **Atende** |
| Resposta ao convite separada da presença | Pendente, Confirmado, Recusado + Presença | **Atende**, faltando "Verificando" |
| Ficha com empresa, função, assessor, telefone juntos | Ficha do participante (Pessoa + Comercial) | **Atende** para o convite personalizado |
| Exportar | Estava na página de convidados, removida em 08/12 | **Não atende** hoje |
| Escolher colunas | Proposta de "Colunas" com 21 opções na página removida | **Não atende** hoje; reordenar nunca esteve |
| Ações em lote (confirmar, recusar) | Na página removida | **Não atende** hoje |
| Formulário enxuto | Formulário tem Recursos, Staff e Prazos (todos os campos do NestOps) | **Contraria** o pedido |
| Filtros por data de entrada, segmento, região, produto | Só produto/categoria e "minha carteira" | **Não atende** |
| Convidar em lote a partir de filtro | Criar convite e Importar com aviso; fluxo não roda | **Não atende** |
| Gráfico de ocupação | — | **Não atende** |

**Leitura geral:** o canvas acertou a separação convite × presença, o Duplicar e a ficha do participante. Mas três decisões de 08/12 vão contra o que o time pediu: (1) tirar a página de convidados levou junto exportar, colunas e lote, os três pedidos mais fortes da analista; (2) manter Recursos, Staff e Prazos contraria a gestora, que quer o NestCRM só com o cliente; (3) a visão por categoria não responde "como estão os próximos eventos e a ocupação de cada sala", a principal pergunta da gestora.

## 5. Respostas para o "Em aberto" de `propostas/eventos.md`

Indicações da entrevista, a confirmar antes de virar decisão:

- **Item 2 (campos de planejamento):** tirar Recursos, Staff e Prazos do NestCRM.
- **Item 3 (termos dos números):** Convidados, Confirmados / Capacidade, Presentes (vagas = capacidade − confirmados).
- **Item 4 (presença pendente):** sem objeção; elas já marcam presença depois.
- **Encantos:** a analista não usa; confirmar se pode sair.
- **Etapas do convite:** incluir "Verificando" ou confirmar se equivale a Pendente.

## 6. Próximos passos sugeridos

1. Validar com a gestora e a analista a lista "Viáveis" e as respostas do item 5.
2. Decidir se a tabela de convidados (exportar, colunas, lote) volta ao fluxo.
3. Desenhar a visão de gestão (próximos eventos × ocupação).
4. Levantar com elas os campos necessários por categoria de evento (pedido do fim da reunião) e as regras de elegibilidade por produto.
5. Levar ao dono da Carteira/cadastro: região, segmento, responsável do projeto e duplicados.
