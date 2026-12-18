# Resumo de Tarefas e Enviar Bryan

Decisões de 16/12/2026, desenhadas no canvas de Tarefas (v0.10.0). Esta é uma proposta: o PRD só muda depois que as alterações forem aprovadas.

Os nomes de pessoas, contas e sellers deste documento são exemplos fictícios.

## 1. Aba Resumo

### Filtros no topo

- **Período:** Semana (padrão), Mês, 7 dias, 30 dias ou 90 dias. Ao lado aparece o intervalo de datas.
- **Pessoas**, no mesmo formato do filtro do NestOps:
  - pessoas do sistema, com foto, nome e função, busca e uma caixa para marcar cada uma;
  - três grupos: **Você**, **Ligadas a você** e **Outras pessoas**. "Ligadas a você" são as pessoas que estão nos mesmos pipelines que você.
  - a opção **Time todo** fica no topo da lista.
- **Função:** um seletor que filtra as pessoas por papel.
- O Resumo abre filtrado em você. Só os gestores de pipeline veem o filtro de pessoas.
- O Resumo não tem mais duas abas (Meu resumo e Time): as duas visões viraram uma só, com estes filtros.

### Andamento por pessoa

Esta tabela aparece para quem é gestor e escolheu outras pessoas além de si.

| Coluna | O que conta |
|---|---|
| Progresso | Tarefas com prazo no período, comparadas com o período anterior |
| Concluídas | Tarefas concluídas no período, pela data de conclusão |
| A fazer | Tarefas na situação "A fazer" hoje, com ou sem prazo (antes se chamava "Faltam") |
| Atrasadas, Vencem hoje | Situação de hoje |

Quando nenhuma tarefa da pessoa tem prazo no período, a tabela mostra "Nada no período".

### Performance Score

- **Score geral:** a média do score das contas que têm tarefas de quem está no filtro.
- **Por conta:** uma barra por conta, da mais fraca para a mais forte, com marcas em 50% e 70%.
- **O score muda com o tempo:** cada número mostra quanto variou desde o início do período, por exemplo "+3 (antes 79%)".
- **Faixas:** de 70% para cima é "Bom", abaixo de 50% é "Baixo" e o meio é "Atenção". Essas faixas ainda precisam ser confirmadas.
- O score também aparece nos acordeões das contas, na Lista e no Quadro, com um selo como "Score 82%".

### Gráficos

| Gráfico | O que mostra |
|---|---|
| Por situação | A grossura das barras se adapta à quantidade de situações |
| Prazos dos próximos dias | Não segue o período escolhido. A coluna "Depois" aparece hachurada e não define mais a escala |
| Contas em risco | Contas que uma pessoa marcou como em risco, com o sinal, a data da avaliação, as tarefas em aberto e as atrasadas |
| Progresso | Concluídas, em dia e atrasadas no período |

## 2. Enviar Bryan, o diálogo de conclusão

**Quando aparece:** em toda conclusão de tarefa, seja pela gaveta, pela Lista ou pelo Quadro. O título é sempre "Enviar Bryan".

**Comentário de conclusão:** só é obrigatório quando a tarefa passou por outras pessoas. Nos outros casos, é opcional.

**Tarefa com conta:**
- O diálogo mostra **"Enviar uma pergunta ao seller de [conta]"**, já marcado.
- O seletor **Modelo da mensagem** tem cinco modelos:
  - **A partir das anotações** (padrão): reformula as anotações vinculadas em tópicos e termina com uma pergunta. Se as anotações estiverem vazias, usa a descrição e as subtarefas concluídas.
  - **Avisar a entrega**
  - **Pedir aprovação**
  - **Pedir feedback** (nota de 0 a 10)
  - **Pedir uma informação**
- **Tipo de envio:** há só duas opções, e não existe envio diário.
  - **Envio programado:** a mensagem vai para o seller às 6h30 do dia seguinte à conclusão.
  - **Registro interno:** a mensagem não vai para o seller e fica só registrada na tarefa.
- O texto pode ser editado. "Restaurar o modelo" desfaz as edições e "Copiar" copia a mensagem.
- O botão final diz **"Concluir e enviar"**. Se o envio for desmarcado, ele volta a ser "Concluir tarefa".
- A mensagem fica registrada na Discussão como "Enviou ao seller" e entra no histórico da tarefa.

**Tarefa sem conta:** o diálogo mostra só o comentário de conclusão.

## 3. Bryan guardado na anotação

- A lateral da anotação ganhou a seção **"Bryans gerados por esta anotação"**.
- Cada Bryan feito com o modelo "A partir das anotações" fica guardado em todas as anotações vinculadas à tarefa, com o número da tarefa, a conta, a hora e o texto. Os mais recentes ficam em cima.
- Os modelos pré-formulados não guardam nada na anotação.

## Em aberto

- Por qual canal o Bryan chega ao seller: WhatsApp, e-mail ou portal. No protótipo, a mensagem só é registrada e copiada.
- Se a reformulação das anotações será feita por IA no produto. No protótipo, o texto é montado por regra.
- O que fazer quando o seller da conta não tem contato cadastrado.
- Quem cria e edita os modelos de mensagem e se eles mudam por pipeline.
- Confirmar as faixas do score e de onde vem o histórico dele.
- Listar, para aprovação, as mudanças no PRD (Resumo, Enviar Bryan e anotações).
