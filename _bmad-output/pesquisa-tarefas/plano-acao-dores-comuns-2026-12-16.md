---
title: "Tarefas — plano de ação para as dores em comum"
author: "Lia (Pesquisadora de UX, análise gerada por IA)"
status: draft
created: "2026-12-16"
sources:
  - "_bmad-output/pesquisa-tarefas/reavaliacao-pain-points-2026-12-16.md"
  - "_bmad-output/pesquisa-tarefas/mapa-pain-points-2026-12-15.md"
  - "PRD §6 (v0.10.0) e §8"
---

# Plano de ação — dores em comum

## Decisões de 16/12
- **Fluxo de imagens:** não entra neste momento.
- **Janela de tempo:** não é necessariamente desta tela. Regra: ao clicar no ícone de fechar, ela fecha e fica fechada.
- **Notificações:** serão um módulo à parte.
- **Tarefas:** serão criadas no sistema novo.
- **Resumo:** terá uma lista de contas em risco (parte de D3 e PP05).

## 1. Recorte
**Entra:** dor trazida por quem usa a tela em **4 ou mais das 6 sessões**. São nove. Duas saem das ações por decisão: o fluxo de imagens (PP09) e a janela de tempo (PP01).

**Fica para depois** (menos de 4 sessões): PP10 (% de tarefas), PP02 ("dono interno"), PP08 (várias contas), PP06 (prazo e semanas, cujo prazo por data já vem junto com PP07) e PP14 (tela não mostra o que fazer agora). Ficar de fora **não** quer dizer que não importa.

**Ponto de partida:** o PRD define a v0.10.0 de Tarefas como **tarefa avulsa**, com escopo ainda a definir. Parte das dores pede mais do que isso, e a coluna "Cabe na avulsa?" mostra quais.

## 2. Três frentes

| Frente | Dores | O que resolve |
|---|---|---|
| B. Executar e pedir | PP07 (4), PP12 (4) | Pedido entre pessoas e tarefas misturadas |
| C. Contexto da conta | PP03 (5), PP04 (4), PP13 (4) | Informação fora do Nest ou escondida |
| D. Priorizar e acompanhar | PP05 (4), PP11 (4) | Qual conta vem primeiro e como vai o time |

## 3. Ações

### Onda 1 — Decidir e validar (antes de desenhar)

| ID | Ação | Dor | Quem | Pronto quando |
|---|---|---|---|---|
| B2 | Revisar o **catálogo de tarefas** por função, juntando as repetidas | PP12 | Liderança de cada função | Lista com uma função por tarefa |
| D1 | Entrevistar **assessores** sobre como escolhem a conta do dia e mostrar a semana passada | PP05, PP04 | Design (Lia prepara o roteiro) | Três sessões feitas, sem mostrar o protótipo antes |

### Onda 2 — Cabe na tarefa avulsa

| ID | Ação | Dor | Cabe na avulsa? | Depende de | Pronto quando |
|---|---|---|---|---|---|
| B3 | **Prazo por data** e tarefa **sem conta** permitida | PP07 | Sim | | Um pedido de gestão é criado sem conta inventada |
| B4 | Formulário que **não perde o rascunho** (clique fora, colar texto, ordem de preenchimento) | PP07, PP04 | Sim | | Fechar e reabrir mantém o que foi escrito |
| B5 | Campo **Função** na tarefa, separado de Responsável, com filtro | PP12 | Sim, se o campo for aprovado | B2 | Cada pessoa vê só o da sua função sem tirar tarefas à mão |
| C2 | **Pessoas da conta** (assessor, gestor, designer) visíveis na tarefa | PP03 | Sim, se os dados existirem no projeto | Desenvolvimento | Ninguém abre a carteira para saber a quem enviar |
| C3 | Anotação ligada à tarefa como **rascunho do briefing**, para enviar ao concluir ou em lote | PP04 | Parcial | D1 | O briefing sai do Nest, sem bloco de notas |

### Onda 3 — Pede outro módulo ou mais pesquisa

| ID | Ação | Dor | Cabe na avulsa? | Depende de |
|---|---|---|---|---|
| C4 | **Contexto da conta** (estratégia, Full, PriceBot, combinados) a um clique da tarefa | PP03, PP13 | Não: é dado da conta | Módulo de projects |
| D2 | **Resumo da equipe**: todos de uma vez, por função, com detalhe ao clicar e comparação de períodos | PP11 | Não | B5; decidir quem vê quem |
| D3 | **Atalhos** "vence hoje", "em queda", "em risco" | PP05 | "Vence hoje" sim; queda e risco não | Origem desses dois dados |

### Em todas as ondas — descoberta (PP13)
- Toda função nova fica a **no máximo um clique** da tarefa.
- Antes do lançamento, testar com uma pessoa que não viu a demonstração: ela acha o contexto da conta e o filtro por função sem ajuda?
- Treinamento no lançamento, por função.

## 4. O que não fazer agora
- **Fluxo de imagens (PP09):** fora por decisão. Era a única dor marcada como "bloqueia", então a Listing segue no fluxo atual.
- **Fila automática de prioridade:** há quatro jeitos diferentes de ordenar a carteira.
- Usar o **tempo por tarefa** atual como indicador: o dado não é confiável.

## 5. Como medir
Registrar o número de hoje **antes** da mudança.

| Frente | Medida |
|---|---|
| B | Tickets novos no NestOps nas equipes que migraram; tarefas sem função |
| C | Contas com contexto preenchido; pessoas que ainda usam bloco de notas ou Notion (perguntar) |
| D | Tempo para a liderança montar a visão da semana (cronometrar numa sessão) |

## 6. Riscos
- **Escopo:** o Resumo é maior que a tarefa avulsa. Se entrar, o PRD (§6, v0.10.0) precisa mudar; eu listo texto atual e proposto antes de qualquer edição.
- **Evidência:** nenhuma das seis sessões foi com assessor que executa hoje. A ação D1 existe para isso e pode mudar B4, C3 e D3.
- **Esforço:** não foi estimado com o desenvolvimento. As ondas indicam ordem de dependência, não prazo.
