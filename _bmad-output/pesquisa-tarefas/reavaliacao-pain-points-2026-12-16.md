---
title: "Tarefas — reavaliação dos pain points com a sexta entrevista"
author: "Lia (Pesquisadora de UX, análise gerada por IA)"
status: draft
created: "2026-12-16"
sources:
  - "_bmad-output/pesquisa-tarefas/mapa-pain-points-2026-12-15.md (cinco sessões)"
  - "Entrevistas - Transcrições/ (sexta transcrição, de 16/12)"
---

# Reavaliação dos pain points

Atualiza o mapa de 15/12 com a sessão **S6** e corrige o que a conferência achou. As evidências de S1 a S5 continuam no mapa anterior; onde os dois divergem, **vale este**.

**S6:** líder de uma equipe de assessores e gestores de performance, que usa a tela para acompanhar o time. Transcrição automática, sem falantes: a atribuição entre quem entrevista e quem responde é minha leitura.

## 1. Resposta curta

- **A ordem das prioridades mudou pouco, mas a confiança subiu.** A janela de tempo e o fluxo de imagens aparecem agora em 5 de 6 sessões, assim como o contexto da conta.
- **O Resumo da equipe subiu** de "incomoda" para **"atrasa"**: hoje a líder filtra pessoa por pessoa.
- **O dado de tempo de tarefa não é confiável.** Não serve de linha de base.
- **Há um achado novo:** a tela atual não mostra o que fazer agora (PP14).
- **Há um risco de escopo:** foi dito, na entrevista, que haverá notificação no sininho e no Slack. O PRD deixa notificações fora.

## 2. Quadro atualizado

| ID | Pain point | S1–S5 | S6 | Agora | Gravidade |
|---|---|---|---|---|---|
| PP09 | Fluxo de imagens: aprovação e espera | 4 | ● | **5 de 6** | **bloqueia** |
| PP01 | Janela de tempo trava o ritmo | 4 | ● | **5 de 6** | atrasa |
| PP03 | Contexto da conta fora do Nest | 4 | ● | **5 de 6** | atrasa |
| PP07 | Pedido pontual por ticket | 4 | | 4 de 6 | atrasa |
| PP12 | Funções misturadas e catálogo redundante | 3 | ● | **4 de 6** | atrasa |
| PP05 | Ordem de atendimento da carteira | 3 | ● | **4 de 6** | atrasa |
| PP04 | Briefing manual | 3 (+1) | ● | **4 de 6** (+1) | atrasa |
| PP11 | Resumo sem visão da equipe e sem período | 3 | ● | **4 de 6** | **atrasa** (antes: incomoda) |
| PP13 | Funções que não se descobrem | 3 (+1) | ● | **4 de 6** (+1) | incomoda |
| PP10 | % de tarefas não mede o resultado | 3 | | 3 de 6 | incomoda |
| PP02 | "Dono interno" no que não se aplica | 2 | ○ | 2 de 6 (+1) | atrasa |
| PP08 | Mesmo pedido para várias contas | 2 | | 2 de 6 | atrasa |
| PP06 | Prazo por prioridade e semanas confusas | 2 (+2) | | 2 de 6 (+2) | incomoda |
| **PP14** | **A tela não mostra o que fazer agora** (novo) | 1 (S2) | ● | **2 de 6** | atrasa |

● dito por quem usa a tela. ○ reação a uma proposta. O número entre parênteses soma as sessões só com ○.

## 3. O que S6 acrescenta

### PP11 e PP10. A líder não consegue comparar a equipe
- **Dito:** já existiu um painel com todas as pessoas. Hoje é preciso filtrar uma por uma e ainda tirar as tarefas da Listing. Sem acompanhar, há quem feche a sexta-feira com 56% (relato, não conferido).
- **Pede:** todo o time de uma vez, comparação entre pessoas, filtro por assessor ou gestor, o número cru primeiro ("faltam 16 tarefas") e o detalhe ao clicar.
- **Novo:** quebra por tema (Full, publicidade, promoção), para relacionar o que deixou de ser feito com as contas em queda.

### PP01. O cronômetro não mede nada
- **Dito:** a equipe não usa o contador como previsto. Faz as tarefas, envia todos os briefings no fim do dia e o tempo registrado fica em um minuto. "Todos reclamaram disso."
- **Leitura:** além de atrasar, a janela produz dado falso. Retiro do mapa anterior a medida "tarefas concluídas em menos de 2 minutos" como linha de base.

### PP04. Conflito sobre quando o briefing é enviado
- **S5:** agrupar no fim do dia "não funciona"; o ideal é ao concluir a tarefa.
- **S6:** a equipe envia tudo no fim do dia.
- **Consequência:** o desenho não pode exigir o envio na conclusão. Precisa aceitar os dois ritmos até a pergunta ser feita a quem executa.

### PP05 e PP14. O que atender primeiro
- **Dito:** segunda-feira é a correção de rota. Primeiro as contas em queda, as com reunião na semana (que segue o vencimento) e as com risco de cancelamento. Para isso, o gestor consulta o fluxo de churn e depois volta ao calendário, à mão.
- **Dito sobre a tela:** é complexa, tem muita informação e "não te leva para caminho nenhum". Gostou da proposta de clicar no Resumo e abrir só o que vence hoje.
- **Pede:** marcar na tarefa a conta em risco; o líder poder retirar a marca quando discordar.
- **Leitura:** é um quarto jeito de ordenar a carteira. A recomendação de **não desenhar uma fila automática** continua. Atalhos prontos ("vence hoje", "em queda", "em risco") já cabem sem escolher um modelo.

### PP09. Ver a imagem sem baixar, e a transição
- **Dito:** o Slack é pesado, mas mostra a prévia da imagem. Baixar pasta compactada e abrir uma a uma, com cerca de 60 contas, faz a aprovação ficar para depois.
- **Requisito:** **prévia das imagens dentro da tarefa**, sem download.
- **Novo risco:** o que fazer com as aprovações pendentes no fluxo antigo. A sugestão foi dar um prazo para zerar e deixar o antigo como histórico.

### PP03 e PP13. A Estratégia da conta não é usada
- Segunda fonte independente: a adesão é "baixíssima", a tela é escondida e pede muitos cliques. A equipe usa Notion.
- Regra que a líder propõe: se precisa de dois ou três cliques, a equipe não usa.

### Retorno sobre a proposta: menções
Gostou das menções, mas teme que fiquem escondidas em Movimentação. Pede **menções separadas e em destaque**, com contador. Uma sessão só; vale testar.

## 4. Fora das entrevistas de usuário
- **Eventos:** continua **sem evidência de usuário**. Quem conduzia a sessão informou que a equipe de eventos usa o ClickUp e que há tarefas no cadastro do evento fora das tarefas do Nest. É informação do time, a confirmar com quem faz eventos.
- **Notificações:** na sessão, falou-se em lançar um motor de notificações junto com as tarefas, com sininho e talvez Slack. O PRD §8 lista notificações fora do escopo inicial, e a linha 1016 exclui disparo para o Slack no churn. **Precisa de decisão do produto**, e de avisar quem ouviu se não for entregue.

## 5. Correções ao mapa de 15/12
| Onde | Estava | Correto |
|---|---|---|
| PP06 | faixas de "cerca de 1, 3 e 5 dias" | S1 e S2 citam números diferentes (1, 3 e 5; ou 1, 2 e 5), os dois "se não me engano". Confirmar no NestOps |
| PP07, quadro | S3 em branco | S3 reagiu bem à proposta: marca ○ |
| PP01, "como medir" | tarefas em menos de 2 minutos | O dado atual não serve de base |
| PP09, confiança | média | média, ainda: a Listing segue ouvida numa sessão só |

Conferi por amostragem, nas transcrições, os três meses de tarefa parada, o prazo de 3 dias, os dois briefings, a aprovação tácita e os oito tickets. Estão lá. **Não** conferi frase a frase o restante.

## 6. Prioridades revistas

| # | Recomendação | Mudança |
|---|---|---|
| 1 | Encaminhamento da Listing no lote semanal, aprovação tácita e **prévia de imagem** | Ganhou a prévia |
| 2 | Tirar o bloqueio da janela de tempo | Mais forte |
| 3 | Campo **Função** e revisão do catálogo | Mais forte |
| 4 | **Resumo da equipe**: todos de uma vez, por função, com o detalhe ao clicar | **Subiu** |
| 5 | Pessoas e contexto da conta dentro da tarefa | Igual |
| 6 | Situação "Dispensada para esta conta" | Desceu uma posição |
| 7 | Formulário que guarda rascunho, conta no topo, prazo por data | Igual |
| 8 | Briefing a partir da tarefa, **no fim de cada tarefa ou em lote** | Ajustada |
| 9 | Atalhos "vence hoje", "em queda", "em risco"; sem fila automática | Ajustada |
| 10 | Vínculo a várias contas | Igual |

**Decisões que esperam alguém:**
1. Notificações entram na v0.10.0? (seção 4)
2. Quem pode retirar a marca de risco de uma conta?
3. O fluxo de imagens antigo tem data para ser desligado?

**Próxima sessão:** uma pessoa assessora que use planilha ou quadro próprio em paralelo (houve indicação em S6). Pedir para mostrar a semana passada dela, sem apresentar o protótipo antes.

## 7. Limites
- Seis sessões, **nenhuma com quem executa** as tarefas como assessor hoje.
- S6 também viu a demonstração, com perguntas fechadas perto do fim; os elogios pesam pouco.
- A transcrição de S6 cita pelo nome uma pessoa que não participou, com um comentário pessoal sobre ela. Não repeti aqui. **Não compartilhar esse arquivo sem retirar o trecho.**
