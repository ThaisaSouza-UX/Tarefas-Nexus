---
title: "Tarefas — síntese das duas entrevistas com usuários-chave"
author: "Lia (Pesquisadora de UX, análise gerada por IA)"
status: draft
created: "2026-12-15"
sources:
  - "Entrevistas - Transcrições/ (duas transcrições, arquivos de 15/12/2026)"
  - "geral/analise-do-projeto-2026-12-07.md"
  - "features/tarefas/propostas/resumo-contas-em-queda-e-performance-score.md"
  - "features/tarefas/propostas/tarefas-tela.md, features/tarefas/propostas/encaminhamento-com-registros.md"
---

# Tarefas — síntese das duas entrevistas

Esta avaliação **refaz a de 07/12** com a primeira evidência real de usuários. Aquela dizia, no risco R7, que nada havia sido validado e que o olhar de "stakeholder" era simulado. Agora há duas conversas. Elas mudam algumas conclusões e deixam outras mais fracas do que parecem.

**Como ler:** P1 e P2 são as duas pessoas entrevistadas (sem nomes, porque o repositório é público). Pelo que dizem, os dois são líderes de operação: P1 é gestor em São Paulo e usa o gerenciador de tarefas e os tickets; P2 conduz reunião semanal com gestores e usa o Calendário e o Performance Score. Citações de P1 trazem o horário da transcrição; a de P2 não tem horário nem identificação de falante, então cito por assunto.

## 1. Veredito

**Objetivo desta fase:** validar telas e fluxo, para saber se quem usa concorda com o novo modo de trabalhar. O teste de usabilidade fica para **depois do desenvolvimento**. Para esse objetivo, a demonstração com conversa é o método certo.

**As duas conversas apoiam o fluxo proposto, com ajustes, mas ouviram só líderes.**

- **Fluxo apoiado:** trocar o ticket pela tarefa, ter pacote padrão com tarefas extras, separar "pedi" de "me pediram", quadro e lista parecidos com os de hoje. Nenhum dos dois reagiu contra (matriz na seção 3).
- **O que mais pesa:** o Calendário da carteira é a ferramenta de gestão da liderança (P2), e na análise de 07/12 ele estava como "não coberto". **Isso sobe de prioridade.**
- **O que falta para dizer que o fluxo foi validado:** quem executa o fluxo. Assessores e a equipe de Listing, que enviam e recebem o encaminhamento, não foram ouvidos.
- **Confiança geral:** média para "o que líderes precisam e aceitam"; baixa para "o assessor adere" e "a Listing aceita o encaminhamento".

## 2. As sessões em si

| Verificação | P1 | P2 | Observação |
|---|---|---|---|
| Amostra adequada | Não | Não | Duas pessoas, as duas lideranças. Indício, não prova. |
| Quem usa no dia a dia | Em parte | Em parte | A intenção declarada era "descer o degrau" até quem usa a tela todo dia; P2 sugeriu ouvir gestores de 2 a 3 meses de casa. |
| Comportamento antes da opinião | Sim | Sim | Boa abertura: P2 começou contando o uso atual; P1 trouxe a própria pauta. |
| Perguntas sem viés | Parcial | Parcial | Há perguntas fechadas e induzidoras: "achou muito complexo?", "teria adoção legal ou curva grande?". Respostas positivas a elas valem pouco. |
| Método adequado ao objetivo | Sim | Sim | O objetivo é validar telas e fluxo; demonstração com conversa serve. O teste de usabilidade, com tarefas, fica para depois do desenvolvimento. |
| Gravação legível | Ruim | Média | Transcrição automática com erros (ver seção 9). |
| Evidência citável | Sim, com horário | Parcial | A de P2 não tem horário nem falante. |

**Efeito de cortesia:** os dois elogiaram ("tá muito top", "ficou bom") depois de uma demonstração longa feita pela própria equipe de produto. Dê peso ao que pediram e ao que contaram do dia a dia, e pouco ao elogio.

## 3. Matriz de concordância com o fluxo

Legenda: **✓** concordou; **~** concordou pedindo ajuste; **?** não comentou ou não foi mostrado. "Concordou" vale com a ressalva de cortesia da seção 2. Resume só o que está nas transcrições.

| Etapa ou tela mostrada | P1 | P2 | O que pediram |
|---|---|---|---|
| Resumo (progresso, situação, prazos) | ? | ~ | Período pronto, comparação, escolha de pessoa por rosto (A7); resultado da conta ao lado do % (A2) |
| Lista, Quadro e visão por conta e projeto | ✓ | ✓ | Gostaram de ser parecido com o de hoje |
| Detalhe da tarefa (subtarefas, comentários, histórico) | ? | ✓ | Nada além de registrar o briefing (A9) |
| Anotações vinculadas à tarefa | ✓ | ✓ | Saber se podem ser privadas (A9) |
| Criar tarefa avulsa e pedir para outra pessoa (substitui o ticket) | ✓ | ~ | Prazo por data (os dois); ticket sem conta (P2) (A3) |
| "Encaminhadas": o que pedi e o que me pediram | ✓ | ✓ | Nenhum |
| Encaminhamento com a Listing e aprovação do seller | ~ | ? | Tempo por etapa; aviso a quem precisa voltar (A6). Listing não ouvida |
| Pipelines com colunas editáveis pelo gestor | ✓ | ✓ | Nenhum; quem edita ainda está em aberto |
| Pacote padrão com tarefas extras e automações | ~ | ~ | Função na tarefa, catálogo revisto, dispensar tarefa da conta (A4, A5) |
| Calendário com eventos | ? | ✓ | Reação positiva a ver eventos no calendário; o Calendário da carteira não foi mostrado (A1) |
| Menção que avisa a pessoa | ✓ | ? | Atenção: avisar por Slack está fora do escopo (A6) |
| Janela de contagem de tempo | ~ | ? | Opção "não mostrar mais", por pessoa (A10) |
| Eventos (tela e fluxo) | ? | ? | Não foram abordados |

**Leitura:** nenhuma etapa foi rejeitada. As discordâncias são de **detalhe** (prazo, função, dispensar, período), não de **modelo**. Isso é o que se espera de uma validação de fluxo bem encaminhada, mas ainda sem o ponto de vista de quem executa.

## 4. Achados

Gravidade pensa em decisão de produto: **alta** muda escopo ou prioridade, **média** muda desenho, **baixa** é ajuste.

### A1. O Calendário da carteira é a ferramenta de gestão da liderança (alta)

- **Evidência:** P2 usa o Calendário toda semana na reunião com gestores: filtra pessoa por pessoa, compara a semana passada com a atual, olha % do calendário e Performance Score. Os filtros que mais valoriza são **contas em queda** e **platô**. Os gestores aprenderam que "cinco dias, 20% por dia".
- **Interpretação:** o uso principal do Calendário não é executar tarefa; é **cobrar e acompanhar o time**. Isso contradiz a hipótese de 07/12 de que o item poderia ser adiado ou descartado.
- **Recomendação:** tratar o Calendário da carteira, com score e filtros de queda e platô, como requisito da liderança na v0.10.0, ou decidir por escrito adiá-lo sabendo que o time continua dependendo do NestOps. Responde parcialmente à decisão **D2** da análise de 07/12.
- **Como medir:** a liderança conduz a reunião semanal só no NestCRM.
- **Confiança:** média (um usuário, mas intenso e coerente com o levantamento do NestOps).

### A2. A métrica mostrada vira o comportamento (alta)

- **Evidência (P2, autodeclarada):** depois que o time passou a ser cobrado pelo % do calendário, "quase todos entregam 100%". Mesmo assim, 44% das contas da carteira do time estavam em queda ou platô. Ao trocar o foco para esse filtro, relata que caiu para 22% em duas semanas, enquanto o calendário baixou "de propósito".
- **Interpretação:** só o % de tarefas concluídas premia o trabalho feito, não o resultado da conta. O número de 44% para 22% é relato de uma pessoa, sem dado independente: serve como hipótese forte, não como resultado.
- **Recomendação:** o Resumo não deve ter o % de conclusão sozinho. Mostrar ao lado um indicador de resultado da conta ("contas que pedem atenção"; depois queda e platô). Isso reforça a Opção C da proposta de 14/12 e a ordem B antes de A. A frase "a média esconde a queda" da proposta ganha um caso real.
- **Confiança:** média.

### A3. O ticket pode ser trocado pela tarefa, com três lacunas (alta)

- **Evidência:** P1 (09:35): pedido pontual pelo Slack virava "caos, controle zero"; o ticket melhorou; "ia virar tudo tarefa" lhe agrada. P2 conta que a equipe reserva de meia hora a uma hora por dia só para tickets, e que até ele e o time dele abrem tickets um para o outro, porque pelo Slack "se perde".
- **Lacunas pedidas:**
  1. **Prazo por data.** Dito pelos dois (P1 09:36, P2). Hoje o prazo vem de faixas fixas ligadas à prioridade (P1 lembra de 1, 3 e 5 dias; P2 lembra de 1, 2 e 5: confirmar no NestOps). P1: "prioridade... era absurdo". O desenho já tem calendário e separa prioridade de prazo.
  2. **Ticket sem conta.** P2 abre um ticket "de gestão" numa conta qualquer e escreve "desconsidere o título". Já cabe no desenho (grupo "Sem conta", RF-07), mas a regra "ticket exige conta" foi flexibilizada na própria conversa e vale registrar.
  3. **Tempo de resposta por etapa.** P1 (09:30) quer o SLA de cada etapa do fluxo para enxergar onde ele trava.
- **Interpretação:** a promessa da v0.10.0 ("a Central de Tickets deixa de ser necessária") tem apoio, e a troca de prazo por data é de baixo custo e alta aceitação.
- **Confiança:** alta para o prazo por data (2 de 2); média para as demais.

### A4. O pacote personalizado é a regra, não a exceção (alta)

- **Evidência:** P1 (09:16) diz que 99% dos clientes do time dele têm tarefas personalizadas e pede, em "editar pacote", uma coluna que diga **para quem é a tarefa** (assessor, gestor, Listing) (09:17 a 09:19). P1 também aponta no catálogo: cinco tarefas para a mesma coisa (conteúdo, anúncio, curva C, descrição, título), tarefas obsoletas e tarefas únicas (configuração do Full, plano de envio) criadas como recorrentes (09:19 a 09:21). P2 diz que o pacote é definido no kickoff com o que o cliente quer.
- **Interpretação:** "pacote por conta" não é um caso à parte; é o caso comum. Em 07/12 estava como "parcial". Além disso, o catálogo atual traz o problema para a automação: se for migrado como está, repete a redundância.
- **Recomendação:** (a) campo de **Função** na tarefa padrão, separado de "Responsável"; (b) revisar o catálogo com a operação **antes** de configurar as automações; (c) tarefa única marcada como "uma vez por conta". A entrevistadora já disse a P1 que "aplicar uma vez por conta" existe.
- **Confiança:** média (um gestor de uma operação).

### A5. Falta dizer "esta tarefa não se aplica a esta conta" (alta)

- **Evidência (P2):** quando o cliente não usa Full, a tarefa continua aparecendo toda semana; o assessor precisa registrar o "dono interno" para chegar ao 100%, e isso pesa na qualidade de tarefas dele. Ele sabe que dá para tirar no gerenciador, mas achou "complicado de enxergar". Quer que o assessor ou o líder consigam tirar com facilidade, e que a conta não perca ponto.
- **Interpretação:** sem uma situação própria para "não se aplica", o % de conclusão pune quem não tem o que fazer. É o efeito de A2 na ponta.
- **Recomendação:** situação **Dispensada para esta conta**, com motivo, reversível (P2: o cliente às vezes volta atrás depois de anos) e **fora do cálculo do %**. Decidir quem pode dispensar. Combina com a proposta de pausa de tarefa recorrente, mas aqui o alcance é a conta e a tarefa, não a ocorrência.
- **Confiança:** média (uma fonte, relato claro e específico).

### A6. O encaminhamento melhora um fluxo hoje confuso, mas a dependência é o assessor e o seller (média)

- **Evidência:** P1 (09:29): o fluxo atual com a Listing "é muito confuso"; o desenhado "já melhora o ponto maior". Pede o tempo de cada etapa para enxergar gargalo (09:30). P2: o gargalo real é que o assessor envia as imagens ao seller e **não volta para revisar a aprovação**; a Listing só recebe novas imagens depois da aprovação, e o processo é manual (baixar, enviar, voltar ao fluxo). Alguém do time está testando uma automação para isso.
- **Interpretação:** o desenho resolve o registro; o atraso nasce em quem precisa voltar. O que ajuda de fato é aviso e prazo. P1 reagiu bem à ideia de, ao mover para "Aguardando cliente", avisar o assessor.
- **Atenção:** na reunião com P1 (09:27), ao falar de menção, foi dito que "vai chegar no Slack". O PRD §8 diz que não há notificações na v0.10.0 (encaminhamento-com-registros.md). **A expectativa dita aos usuários está à frente do escopo.** Alinhar a fala nas próximas conversas ou decidir D3.
- **Lacuna:** ninguém da Listing foi ouvido, e eles são a metade do fluxo.
- **Confiança:** média para o problema; baixa para a solução.

### A7. O Resumo precisa de período e de comparação, e de uma pessoa a um clique (média)

- **Evidência (P2):** hoje o filtro de semana não muda o Performance Score (continua o atual), então não consegue ver "contas em queda na semana passada versus esta". Pede botões prontos: últimos 7, 30 e 90 dias, semana atual contra a passada, mês contra mês, para usar em PDI e indicador. Pede o resumo **por time por padrão** e a escolha de pessoa por **rosto com nome** ("Débora, clicou, abriu"). A própria lista dele passou para temas de outras telas (projeção, churn, temperamento, último briefing, dias sem ativação) e ele mesmo avisou: "se for mudar muito, já vai entrar em outras telas".
- **Interpretação:** o pedido essencial para Tarefas é pequeno e claro; o resto é da ficha da conta e não deve entrar no Resumo.
- **Recomendação:** no Resumo, só períodos prontos, comparação com o período anterior, seleção por pessoa com avatar e queda e platô como atalhos. Pendente: histórico do score, que a proposta de 14/12 já apontava como lacuna.
- **Confiança:** média.

### A8. O planejamento semanal da carteira acontece fora do NestCRM (média, a validar)

- **Evidência (P2):** cada gestor planeja com o assessor, no começo da semana, quais contas são prioridade, numa **planilha por dia** (por exemplo, 12 contas por dia para 60 na semana), pintando as prioritárias. Existe em "tags do projeto" a "prioridade operacional", mas não é usada porque "não acharam jeito". Há ainda canvas no Slack com links de controles, e gestores com Notion, Trello ou planilha própria.
- **Interpretação:** é uma necessidade que nenhuma proposta atende hoje. Pode ser só um Calendário por pipeline com marcação de prioridade, mas é hipótese de uma equipe.
- **Recomendação:** não desenhar ainda; perguntar a mais 2 gestores e a 3 assessores como planejam a semana.
- **Confiança:** baixa a média.

### A9. Anotações e comentários cobrem uma necessidade de prova (média)

- **Evidência (P2):** gestores guardam em Notion ou Trello o briefing que enviaram, "de segurança", para quando o cliente questionar. Segundo a entrevistadora, vários assessores mantêm bloco de notas enorme durante o dia.
- **Interpretação:** confirma o valor da anotação vinculada à tarefa e do histórico. Falta saber quem enxerga a anotação: a proposta diz que todos do projeto veem, e um bloco de notas pessoal costuma ser privado.
- **Pergunta aberta:** a anotação precisa ter modo privado?

### A10. Duas operações, dois hábitos (baixa, mas importa para a regra)

- **Evidência:** a janela de contagem de tempo ao iniciar e sair da tarefa **incomoda em São Paulo** (P1, 09:37 a 09:38); a entrevistadora afirma que **em Santos funciona bem**. Ambos concordaram com uma opção "não mostrar mais". P1 também diz que a janela do ticket é muito usada lá e menos pelo pessoal de edição.
- **Recomendação:** configuração **por pessoa**, desligada ou ligada por padrão conforme a operação. Antes de descartar o tempo de execução (hipótese de 07/12), ouvir quem o usa em Santos: ninguém dessa operação foi entrevistado.

## 5. O que muda na análise de 07/12

| Item de 07/12 | Antes | Depois das entrevistas |
|---|---|---|
| R7, nada validado com usuários | Médio | Reduzido: há validação de conceito com 2 líderes. Faltam quem executa (assessor, Listing). Teste de usabilidade fica para depois do desenvolvimento. |
| Calendário da carteira, "não coberto" | Podia ser adiado | Sobe: é o uso central da liderança (A1). |
| Pacote semanal, "parcial" | Pacote por conta como detalhe | Pacote por conta é a regra (A4). |
| Tempo de execução, "pode ser descarte" | Possível corte | Manter opcional por pessoa até ouvir Santos (A10). |
| D2 (recriar, adiar ou descartar) | Aberta | Calendário: recriar. Pacote: recriar com catálogo revisto. Nexus e Estratégia da Conta: **sem evidência** (não foi perguntado). |
| D3 (avisos) | Aberta | Pesa mais: o fluxo de aprovação depende de aviso (A6). |
| Medida de sucesso (seção 10) | Candidatos | Novo candidato: contas em queda e platô (P2 relata 44% para 22%). Registrar o número de hoje antes de comparar. |

## 6. Decisões e perguntas que as entrevistas abrem

1. **Calendário da carteira entra na v0.10.0?** (A1, D2). Quem decide: produto e liderança.
2. **O que é "queda" e "platô"?** A proposta de 14/12 perguntava; P2 mostra que o time já usa os dois como filtros, então a regra existe no NestOps e pode ser lida lá. Falta confirmar o cálculo.
3. **O Resumo é do trabalho ou da conta?** (A2, A7). Decisão da proposta de 14/12, ainda aberta.
4. **Quem pode dispensar uma tarefa de uma conta e com que motivo?** (A5).
5. **Aviso:** o que vale dizer aos usuários sobre notificação hoje? (A6).
6. **Registro:** o prazo por data e o ticket sem conta passam a valer na proposta de Tarefas? Se sim, anotar (a mudança no PRD só com aprovação).

## 7. Como medir (depois do desenvolvimento)

- Tickets novos no NestOps nas equipes que migraram: zero.
- Reunião semanal da liderança feita só no NestCRM.
- Tempo para tirar uma tarefa que não se aplica à conta (hoje: "complicado de enxergar").
- % de contas em queda e platô por time, antes e depois (registrar hoje).
- Tarefas dispensadas fora do cálculo de conclusão, em vez de marcadas como concluídas.

## 8. Próxima rodada de validação de fluxo (proposta, sem agendar nada)

O que falta é o ponto de vista de **quem executa o fluxo**. O formato continua sendo demonstração com conversa, com ajustes para ganhar mais evidência.

| Quem | Quantos | Etapas a validar |
|---|---|---|
| Assessores (de pelo menos duas operações) | 3 a 4 | Receber e cumprir tarefa do pacote, pedir algo a outra pessoa, dispensar uma tarefa da conta, ver o dia no Calendário. |
| Gestores de 2 a 3 meses de casa (sugestão de P2) | 2 | Resumo, período, seleção por pessoa; reação sem a presença de uma liderança. |
| Equipe de Listing | 2 | Receber um encaminhamento, anexar, voltar para aprovação. |
| Alguém de Santos que use a janela de tempo | 1 | Decidir o tempo de execução. |

**Como conduzir, para a validação valer mais:**

1. **Hoje antes do novo.** Pedir "me conta a última vez que você..." antes de mostrar a tela, para comparar com o fluxo atual.
2. **Cenário em vez de passeio.** Demonstrar uma situação real (por exemplo, um pedido que precisa de aprovação do seller), etapa por etapa, parando em cada decisão.
3. **Antes de revelar, perguntar.** "O que você espera que aconteça agora?" e depois mostrar. A diferença entre o esperado e o desenhado é o dado.
4. **Explicar com as próprias palavras.** "Como você explicaria isso a um colega?" mede se o modelo foi entendido (por exemplo, a diferença entre "encaminhar" e "pedir").
5. **Perguntas neutras.** Trocar "achou complexo?" e "teria adoção boa?" por "o que mudaria no seu dia?" e "o que você deixaria de fazer ou passaria a fazer?".
6. **Não prometer o que está fora do escopo,** como aviso por Slack.
7. **Registrar por etapa** na matriz da seção 3 (✓, ~ ou ?), com a frase da pessoa, para comparar com as próximas rodadas.
8. **Gravar com áudio melhor,** ou pedir a transcrição com falantes identificados.

**Teste de usabilidade (depois do desenvolvimento):** com tarefas e critério de sucesso (criar e encaminhar, dispensar da conta, achar o dia no Calendário, trocar de período no Resumo), tempo e erros por tarefa. Já deixo registradas as tarefas candidatas; o roteiro eu monto quando o desenvolvimento estiver perto.

Posso montar o roteiro da próxima rodada de validação quando você quiser.

## 9. Limites e cuidados com a transcrição

- Texto gerado por transcrição automática, com muitos erros. Leituras prováveis (a confirmar na gravação antes de citar literalmente): "lixo", "listen" e "listing" = **Listing**; "cérebro", "céu" e "Célia" = provavelmente **seller**; "Brian" = **briefing**; "cheat" = **planilha**; "Next" e "Net" = **Nest**; "tese" e "teste" = **tarefa**; "títulos" = **tickets**; "135 dias" = **1, 3 e 5 dias**.
- Em alguns trechos o sentido ficou incerto; por isso não usei esses trechos como evidência.
- Ambos os entrevistados são líderes; nada aqui diz como o assessor vê as telas.
- Não foi dito nem perguntado nada sobre o Nexus (tarefas que o cliente vê) nem sobre a Estratégia da Conta; seguem sem evidência.
- Os relatos de resultado (44% para 22%, "99% dos clientes") são autodeclarados e não foram conferidos em dado.
- As revisões de usabilidade de 07/12 e 14/12 (Sally) continuam valendo como revisão de especialista, não como teste com usuários.
