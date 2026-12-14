---
title: "Revisão de usabilidade e acessibilidade — Tarefas (cores e tipografia)"
template: ux-audit
label: "UX Audit"
version: 1.0.0
category: ux-audit
status: draft
created: "2026-12-03"
updated: "2026-12-03"
sources:
  - "https://claude.ai/artifact/XFXykqVxpvajQ5yMgrta8q (canvas Tarefas, versão 1796309607-f80c): Main, Gaveta e NovaTarefa"
  - "design-system/README.md"
  - "design-system/tokens.json"
---

# Revisão de usabilidade e acessibilidade — Tarefas (cores e tipografia)

Somente relatório: nada foi alterado no canvas. Contrastes calculados pela fórmula da WCAG 2.1 a partir das cores do código. A leitura foi feita no código; a tela não foi aberta no navegador.

## Executive scorecard

**Veredito:** as cores do canvas vêm quase todas dos tokens do design system, e os pares de texto principais passam de 4,5:1 nos dois temas. Os problemas estão nas bordas do sistema: um vermelho fixo sem versão escura, texto cinza sobre fundo cinza, foco invisível em vários campos e uma escala de tipo com quase o dobro dos tamanhos que o design system permite.

| Dimensão | Nota | Em uma linha |
|---|---|---|
| Cor e contraste | Friction | Tokens bem usados; vermelho fixo reprova no escuro; cinza sobre cinza no limite. |
| Tipografia | Friction | 7 estilos no DS, 15 tamanhos no canvas (ajustado em 2026-12-03, ver Atualização). |
| Usabilidade | Adequate | Menu ⋯ e Encaminhar sob o título deixam a gaveta mais limpa. |
| Acessibilidade e teclado | Blocker | Campos sem foco visível; diálogos sem Esc, sem `aria-modal` e sem prender o foco. |
| Consistência com o DS | Friction | Controles de 20, 24 e 28px; cores fixas fora dos tokens. |

**Os 3 maiores bloqueios**

1. **Foco invisível nos campos.** Pesquisa, comentário, nova subtarefa e o editor de Anotações tiram o contorno (`outline:0`) e não põem nada no lugar. Quem usa teclado não sabe onde está.
2. **"Cancelar tarefa" quase some no tema escuro.** O vermelho `#B91C1C` é fixo e fica com 2,77:1 sobre `#171717`.
3. **Diálogos e gavetas não funcionam bem com teclado.** Esc não fecha, o foco não vai para dentro nem fica preso, e falta `aria-modal="true"`.

## Cor e contraste

### Pares de texto

| Par | Tema | Contraste | Resultado |
|---|---|---|---|
| `text` #171717 / `bg-surface` | claro | 17,9:1 | Passa |
| `muted` #737373 / `bg-surface` #FFF | claro | 4,74:1 | Passa |
| `muted` / `bg-app` #FAFAFA | claro | 4,54:1 | Passa, no limite (o DS já avisa) |
| `muted` / `bg-subtle` #F5F5F5 | claro | **4,35:1** | **Reprova** |
| Botão desabilitado: `muted` / `border` #E5E5E5 | claro | 3,76:1 | Aceitável (desabilitado é exceção na WCAG), mas fraco |
| `primary-text` #4C10AD / surface | claro | 10,58:1 | Passa |
| `hl-text` / `hl-bg` (item ativo, Encaminhada) | claro | 10,27:1 | Passa |
| Tag Concluída `ok-fg` / `ok-bg` | claro | 4,57:1 | Passa, no limite |
| Tag Em andamento `info-fg` / `info-bg` | claro | 5,17:1 | Passa |
| Tag Atrasada `warn-fg` / `warn-bg` | claro | 4,52:1 | Passa, no limite |
| Tag neutra `neu-fg` / `neu-bg` | claro | 7,17:1 | Passa |
| Cancelar (menu e botão) #B91C1C / surface | claro | 6,47:1 | Passa |
| `muted` #A3A3A3 / surface #171717 | escuro | 7,11:1 | Passa |
| `on-primary` / `primary` #7E47EC | escuro | 5,25:1 | Passa |
| Tags ok / info / warn | escuro | 8,3 a 10,6:1 | Passam |
| **Cancelar #B91C1C / surface #171717** | **escuro** | **2,77:1** | **Reprova** |

**Onde o `muted` cai sobre `bg-subtle`:** o selo "de quem veio" (`.from`), os dias fora do mês no Calendário (`.cell.out .num`) e qualquer texto auxiliar dentro de áreas recuadas. São textos de 11 a 12px, então precisam de 4,5:1.

**Texto com opacidade:** o projeto ou evento dentro dos chips do Calendário (`.crel`) usa 11px com `opacity:.8`. Isso tira de 20% da cor da tag; os pares que já estavam no limite (Concluída 4,57 e Atrasada 4,52) caem abaixo de 4,5:1.

### Elementos que não são texto (mínimo 3:1)

| Elemento | Contraste | Resultado |
|---|---|---|
| Borda de campo `input-border` #8A8A8A (claro) | 3,45:1 | Passa |
| Borda de campo #737373 (escuro) | 3,78:1 | Passa |
| Borda das tags de etiqueta `border-strong` #A3A3A3 | 2,52:1 | Reprova se a borda for o que mostra o limite do controle (o "×" de remover fica dentro) |
| Barras de prioridade apagadas `border` #E5E5E5 | 1,26:1 | Reprova; a prioridade depende de contar barras acesas |

**Prioridade só por forma e cor.** Na lista e no quadro, a prioridade aparece só como 1 a 4 barras, com as apagadas quase invisíveis. Sem o rótulo ao lado, quem tem baixa visão não distingue Média de Alta. A gaveta mostra o texto; a lista não.

### Cores fora dos tokens

| Cor fixa | Onde | Token que deveria usar |
|---|---|---|
| `#B91C1C` (×4) | "Cancelar tarefa" no menu, botão de perigo | `danger-fg` / `danger-bg` (o DS tem os dois, com versão escura) |
| `#F0F9FF` + `#0369A1`, e `#0B2438` + `#7DD3FC` no escuro | Avisos (`.note`) na gaveta e em Nova tarefa | `info-soft` e `info-fg` |
| `#15803D` | Ícone do toast | `success-fg` |
| `#0A0A0A` / `#FAFAFA` | Tag "Nova" (`.t-new`) | `contrast` |
| `#440E9A` / `#340B75` | Cor de link | `primary-hover` e o hover do link no preset |

O caso do vermelho é o único que quebra de fato (escuro). Os outros acertam a cor no claro, mas ficam fora do tema e não acompanham mudanças do preset.

## Tipografia

O DS tem **7 estilos**: 48/56, 24/32, 20/28, 16/24, 14/21 (corpo), 14/21 peso 500 (rótulo) e 12/16 (legenda). O canvas usa **15 tamanhos**.

| Tamanho | Usos | Fora do DS? | Onde |
|---|---|---|---|
| 8px | 1 | Sim | Avatar das barras (`.gbar .av`), resto do Gantt que saiu |
| 10px | 3 | Sim | Iniciais nos avatares de 24px |
| 11px | 10 | Sim | Tags compactas, dias do mês, contadores, selo "Te enviou", relação nos chips |
| 12px | 119 | Não (legenda) | Rótulos de campo, IDs, ajudas, tags, células |
| 13px | ~20 | Sim | Botões de ação, itens de popover, links da gaveta, vazios |
| 14px | base | Não | Corpo |
| 15px | 2 | Sim | Editor de Anotações |
| 16px | 8 | Não | Títulos de seção |
| 17px, 26px, 28px | 1 cada | Sim | Títulos H2/H1 das Anotações e título da página da anotação |
| 20px | 7 | Não | Título da gaveta e de diálogos (20/28 peso 600, correto) |
| 24px | 8 | Não | Título da tela |
| 40px | 1 | Sim | Número do Progresso no Resumo |

**Problemas de leitura**

1. **11px é a letra mais usada depois da legenda**, e vem quase sempre em `muted` ou dentro de tag colorida. Combinado com o contraste no limite, é o texto mais difícil de ler da tela.
2. ~~Rótulos de campo em 12px cinza.~~ **Corrigido nesta revisão:** a regra de 12px cinza é só do rótulo dos cards de métrica (`.mc .l`), que é legenda. Os rótulos de campo (`.fld label.l`) já herdam 14/21 peso 500 na cor do texto, como pede o DS.
3. **13px nos botões de ação e itens de menu.** O DS diz que item de menu e texto de botão usam `label` 14/21. O menu ⋯ novo está certo (14px peso 500); os popovers de Filtros e Vincular ainda usam 13px.
4. **Anotações têm uma escala própria** (15, 17, 26, 28px). Faz sentido para um editor de documento, mas precisa ser decidido e registrado no DS, não ficar solto.
5. **Iniciais de 10px** nos avatares de 24px. Aceitável como decoração, desde que o nome apareça em texto ao lado. Na lista e no quadro, às vezes só o avatar identifica a pessoa (ver Acessibilidade).

**O que está certo:** Satoshi em tudo com fallback, números tabulares em IDs, prazos e contadores, título da gaveta 20/28 peso 600, título da tela 24/32 peso 700, corpo 14/21.

## Usabilidade

- **Menu ⋯ e Encaminhar sob o título (versão atual):** a ação principal fica perto do título e as secundárias saem do caminho. "Cancelar tarefa" separada por linha e em vermelho é o padrão certo. Falta só a versão escura do vermelho.
- **Encaminhar sem comentário:** o diálogo ficou mais rápido. Em troca, quem recebe não tem contexto de por que recebeu. Vale ver na prática se as pessoas passam a comentar logo depois, separado.
- **Fechar clicando fora:** está em todos os diálogos e popovers. Nos diálogos de Concluir e Encaminhar, um clique fora sem querer apaga o que foi preenchido, sem aviso. Diálogo com texto digitado não deveria fechar pelo fundo, ou deveria guardar o rascunho.
- **Clique fora "engole" o clique:** com um popover aberto, o primeiro clique só fecha o popover. É o comum, mas na barra de Filtros o usuário costuma clicar direto em outro botão; ele vai precisar de dois cliques.
- **Tag de situação com seta:** a tag é um `select` disfarçado. Funciona, mas a cor da tag (verde, azul, laranja) é a mesma de uma tag que não muda. Só a seta de 12px diz que dá para clicar.

## Acessibilidade e teclado

| Problema | Onde | Critério WCAG | Gravidade |
|---|---|---|---|
| Campo sem foco visível (`outline:0` sem substituto) | Pesquisa (`.inp input`), comentário (`.composer textarea`), nova subtarefa, entrada rápida do quadro (`.qin`), editor e título das Anotações | 2.4.7 Foco visível | Alta |
| Esc não fecha gaveta, diálogo nem popover | Gaveta, Nova tarefa, Encaminhar, Concluir, Cancelar, Filtros, menu ⋯ | 2.1.1 Teclado | Alta |
| Diálogos sem `aria-modal="true"` e sem prender o foco | `.dlg`, `.drawer` | 4.1.2 Nome, função, valor; 2.4.3 Ordem do foco | Alta |
| Foco não vai para dentro ao abrir nem volta ao fechar | Gaveta e diálogos | 2.4.3 | Média |
| Elementos clicáveis que não são botões | Blocos do editor (`.nb`), links internos `[[ ]]` e `#número` (`span` com `onClick`), célula do dia no Calendário | 2.1.1 | Média (a célula tem o botão "+", os outros não têm alternativa) |
| Menu ⋯ com `role="menu"` sem setas do teclado | Gaveta | 4.1.2 | Baixa (melhor tirar o `role` e deixar como lista de botões) |
| Nova tarefa sem região de status | Toast de criação | 4.1.3 Mensagens de status | Baixa |
| Sem `prefers-reduced-motion` | Gavetas e popovers | 2.3.3 (AAA) e regra do próprio DS | Baixa |
| Alvos de toque de 20, 24 e 28px | Tags removíveis, botões da gaveta, "+" do Calendário, chips | 2.5.8 (AA, 24px) e regra do DS (44px) | Média |
| Avatar sem nome | Lista e quadro, quando só as iniciais aparecem | 1.1.1 | Baixa (conferir se há `title` ou texto oculto) |

**Os popovers usam `role="dialog"`** sem `aria-modal`, o que está certo para popovers. O problema está só nos diálogos e gavetas de verdade.

## Consistência com o design system

- **Alturas de controle:** o DS tem 32, 40 e 52px e diz que "uma linha nunca mistura tamanhos". O canvas usa também 20, 24 e 28px (tags compactas, botões dentro da gaveta, ações do topo). A linha do topo da gaveta mistura 32px (⋯ e Fechar) com o texto do ID.
- **Ícones:** o DS pede Solar via `AppIcon`; o canvas usa SVG próprios de traço. Aceitável no protótipo, mas o handoff precisa dizer qual ícone Solar substitui cada um.
- **Tokens:** quase todas as cores vêm de variáveis. As exceções estão na tabela "Cores fora dos tokens".

## Remediation backlog

Em ordem de impacto. Nada foi aplicado.

| # | Fatia | Esforço | Resolve |
|---|---|---|---|
| 1 | Foco visível: anel de 2px `primary` em `:focus-visible` de todo campo e botão, e `:focus-within` nos invólucros (`.inp`, `.composer`, `.subadd`) | P | Bloqueio 1 |
| 2 | Trocar `#B91C1C` por `danger-fg` / `danger-bg` com a versão escura | P | Bloqueio 2 |
| 3 | Gaveta e diálogos: Esc fecha, foco entra no primeiro campo, fica preso e volta ao botão que abriu, `aria-modal="true"` | M | Bloqueio 3 |
| 4 | ~~Botões e itens de popover em 14px~~ (feito em 2026-12-03) | P | Hierarquia |
| 5 | ~~Tirar 11px~~ (feito em 2026-12-03); falta tirar `opacity` do `.crel` | P | Contraste no limite |
| 6 | `muted` sobre `bg-subtle`: usar `neu-fg` #525252 (7,17:1) nesses lugares | P | 4,35:1 |
| 7 | Prioridade com texto ou `aria-label` na lista e no quadro; barras apagadas com `border-strong` | P | Cor e forma como único sinal |
| 8 | Diálogo com texto digitado não fecha pelo fundo (ou pede confirmação) | P | Perda de rascunho |
| 9 | Avisos e tag "Nova" nos tokens `info-soft` e `contrast` | P | Consistência |
| 10 | Decidir e documentar a escala das Anotações (15/17/26/28) no DS | P (decisão) | Tipografia solta |
| 11 | Alvos de 24px no mínimo; ações da gaveta em `control-sm` 32 | M | Toque |
| 12 | `prefers-reduced-motion` nas gavetas e popovers | P | Regra do DS |

## Atualização de 2026-12-03: tamanhos na escala do DS

Aplicado no canvas (versão 1796314033-db08). Só tamanhos, alturas de linha e pesos dos títulos; cores e alturas de controle não mudaram.

| Antes | Depois | Onde |
|---|---|---|
| 10px | 12px | Iniciais dos avatares |
| 11px | 12/16 | Tags compactas, dias do mês, contadores, legendas, "Te enviou", selo pendente |
| 13px | 14/21 | Botões e itens de popover, cliente no card do quadro, eventos e anotações na gaveta, vazios, campo de tag |
| 13px (mono) | 12px | Código inline nas Anotações |
| 15/1.75 | 14/21 | Corpo do editor de Anotações |
| H1 26/36, H2 20/30, H3 17/26 (700) | 24/32 700, 20/28 600, 16/24 600 | Títulos dentro das Anotações |
| 28/36 | 24/32 | Título da página da anotação |
| 40/48 | 24/32 | Número do Progresso no Resumo |

Ficou de fora o `8px` de `.gbar .av`, CSS que sobrou do Gantt e não aparece na tela.

## Leitura da Mary (evidências e impacto)

- **O que é fato e o que é suposição:** contrastes e tamanhos foram medidos no código. Que "rótulo em 12px atrapalha" é inferência; dá para confirmar com 3 a 5 pessoas do time preenchendo Nova tarefa.
- **Impacto real:** o NestCRM é interno, mas usado o dia todo. Foco invisível e Esc que não fecha custam tempo a cada tarefa, não só para quem usa leitor de tela. O tema escuro existe no DS, então o vermelho que some não é um caso raro.
- **Risco de handoff:** se o canvas for para o time de desenvolvimento como está, as cores fixas e os tamanhos fora da escala tendem a ser copiados. As fatias 2, 4, 5 e 9 são baratas e evitam isso.

## Decisões em aberto

1. Diálogo com texto digitado deve fechar ao clicar fora? (Recomendação: não.)
2. As Anotações ganham uma escala tipográfica própria no DS ou seguem os 7 estilos?
3. A prioridade na lista mostra texto, ou só o ícone com `aria-label`?
