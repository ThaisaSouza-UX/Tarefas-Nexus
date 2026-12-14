---
title: "Revisão de acessibilidade e aderência ao design system — canvas do NestCRM"
template: ux-audit
category: ux-audit
status: draft
created: "2026-12-07"
sources:
  - "Canvas Tarefas, versão 1796667804-4a6f: Main, Automacoes, Eventos, Gaveta, NovaTarefa, Pipelines"
  - "design-system/README.md, tokens.json e components/"
---

# Acessibilidade e design system (Sally)

Somente relatório: nenhuma tela foi alterada.

## Como foi avaliado

- **Código:** varredura das seis telas principais (rótulos, nomes de botões, foco, teclado, contraste calculado dos tokens, medidas).
- **Navegador, tema claro:** foco na busca de Tarefas, Tab e Esc na gaveta Nova tarefa.
- **Não avaliado:** leitor de tela, tema escuro na tela (só o contraste calculado), zoom de 200%, largura de celular e teste com pessoas. Não é uma certificação WCAG.

## Veredito

**Os tokens estão certos; o uso do design system ainda não.** Cores, raios, espaços e fontes batem com o DS. Faltam comportamentos e componentes: o teclado não funciona direito nas gavetas, há informação passada só por cor e alguns padrões do DS não são seguidos.

## O que está bom

- Todos os campos têm rótulo e todos os botões e links têm nome acessível.
- Avisos usam `role="status"`; confirmações de exclusão usam `alertdialog`.
- Idioma da página declarado.
- Contraste do tema escuro passa em todos os pares de texto calculados.
- Gavetas de 560px e diálogos de 420px, como o DS.
- Reordenar colunas em Pipelines funciona também pelas setas do teclado.

## Graves

| # | Problema | Onde | Critério | Evidência |
|---|---|---|---|---|
| A1 | Com a gaveta aberta, o foco não entra nela: o Tab anda pela tela de trás. Nas gavetas e diálogos não há controle de foco. | Todas as gavetas | WCAG 2.4.3 | Navegador (Nova tarefa) e código |
| A2 | Esc não fecha a gaveta. No teste, a tecla saiu do modo de apresentação. | Automações, Eventos, Pipelines, gavetas de tarefa | WCAG 2.1.1 / padrão de diálogo | Navegador e código |
| A3 | A busca não mostra foco nenhum. Outros campos sem borda própria também removem o contorno. | Tarefas, gavetas | WCAG 2.4.7; DS: anel `focus-ring` | Navegador e código |
| A4 | Prazo atrasado é marcado só pela cor laranja. | Lista e Calendário (o Quadro e o detalhe já escreviam "Atrasada") | WCAG 1.4.1; DS: "situação sempre com texto" | Navegador e código |

**Aplicado no canvas em 07/12/2026:** A1, A2, A3 e A4, além do anel de foco do DS (A10). O Esc ainda sai do modo de apresentação do canvas; o fechamento da gaveta foi testado só numa página local com a mesma rotina.

## Médios

| # | Problema | Onde | Critério | Evidência |
|---|---|---|---|---|
| A5 | `text-muted` sobre `bg-subtle` dá 4,35:1 (mínimo 4,5). | Opções não marcadas do seletor segmentado, cabeçalho de tabela de Eventos, rótulos em blocos cinza | WCAG 1.4.3 | Cálculo |
| A6 | `text-muted` sobre `highlight-bg` dá 4,12:1. | Descrição dentro de opção marcada | WCAG 1.4.3 | Cálculo |
| A7 | Interruptor desligado em `border-strong` dá 2,52:1. | Automações pausadas, Pipelines | WCAG 1.4.11 | Cálculo |
| A8 | Botões de 20 a 28px (tirar etiqueta, adicionar no calendário, expandir). | Tarefas, gavetas | DS: toque de 44px | Código |
| A9 | A tabela de Tarefas não marca os cabeçalhos de coluna. | Lista | WCAG 1.3.1 | Código |
| A10 | O foco usa o contorno padrão do navegador (preto) em Tarefas e nas gavetas, e não o roxo. | Tarefas, gavetas | DS: `focus-ring` | Navegador |
| A11 | "Reduzir movimento" só é respeitado em Automações e Pipelines. | Demais telas | DS: movimento | Código |
| A12 | Seletores e abas não andam pelas setas (só Tab). | Várias | Padrão ARIA | Código |

**Aplicado no canvas em 07/12/2026 (ajustes básicos):**

| Item | O que mudou |
|---|---|
| A7 | Interruptor desligado usa `text-muted`. O componente do DS usa `border-strong`: levar ao time do DS |
| A8 | Botões com pelo menos 24px; em tela de toque, 44px |
| A9 | Lista de Tarefas com cabeçalhos e células marcados |
| A11 | "Reduzir movimento" vale nas seis telas |
| A12 | Seletores e abas andam pelas setas; as abas informam qual está escolhida |
| D2 | Caminho começa em "Tela inicial", com ícone (sem link: o canvas não tem essa tela) |
| D3 | Sem caixa alta |
| D4 | Nova tarefa sem asterisco; Descrição marcada como opcional |
| D5 | Erro com ícone |
| D6 | Contador nos quatro campos que têm limite. Os outros campos de texto não têm limite definido |
| D7 | Gaveta larga com 960px |
| D9 | Nova tarefa diz o que falta para criar |

Também: "1 nova" no singular e o aviso do interruptor de automação, que estava invertido.

**Continuam abertos:** A5 e A6 (contraste que vem do DS), D1 (ícones Solar), D8 (tabela do DS), D10 e as etiquetas cortadas na lista.

## Aderência ao design system

| # | O DS pede | O canvas faz |
|---|---|---|
| D1 | Ícones Solar Linear | Ícones desenhados à mão, com espessuras de 1,5 a 3 |
| D2 | Caminho começa em "Tela inicial", com ícone | "Operação / Tarefas", "CRM / Eventos" |
| D3 | Nunca usar caixa alta | Quando, Se, Então e títulos de grupo em caixa alta |
| D4 | Obrigatório sem marca; opcional escrito "(opcional)" | Nova tarefa usa asterisco, e Prazo e Descrição não dizem se são opcionais |
| D5 | Erro com ícone | Erros só com texto vermelho |
| D6 | Textarea com contador de caracteres | Nenhum tem |
| D7 | Gaveta larga de 960px | Expandida vai a 1040px |
| D8 | Listas com a EntityTable (visualizações salvas, "Colunas", paginação) | A lista de Tarefas não tem visualizações nem "Colunas" |
| D9 | Botão travado mostra o motivo | "Criar tarefa" fica apagado sem explicar |
| D10 | Select e DatePicker do PrimeVue | Listas e datas nativas do navegador (limite do protótipo) |

## Também visto

- A Descrição da tarefa padrão mostrava `[object Object]` (G1 da revisão de Automações). Corrigida no canvas em 07/12/2026, junto com o mesmo erro em Eventos (três campos) e no detalhe da tarefa.
- "1 novas" na aba Movimentação.
- Etiquetas cortadas na lista ("Pro…").

## Problemas que são do design system

A5 e A6 vêm de combinações que o próprio DS permite. Corrigir só no canvas criaria uma diferença; vale levar ao time do DS.

## Ordem sugerida

1. Foco nas gavetas e Esc (A1, A2).
2. Foco visível com o anel do DS (A3, A10).
3. "Atrasada" em texto (A4).
4. Interruptor, cabeçalhos de tabela e alvos pequenos (A7, A8, A9).
5. Ajustes de escrita e formulário (D2 a D7, D9).
6. Ícones Solar e EntityTable (D1, D8), que são os maiores.

## Decisões em aberto

1. Levar o contraste de `text-muted` (A5, A6) ao time do DS ou ajustar já no canvas?
2. Trocar os ícones por Solar agora? Precisa trazer os desenhos da biblioteca.
3. A lista de Tarefas ganha visualizações salvas e "Colunas" nesta versão?
