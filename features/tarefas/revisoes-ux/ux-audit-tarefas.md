---
title: "Revisão de usabilidade — Tarefas"
template: ux-audit
label: "UX Audit"
version: 1.0.0
category: ux-audit
status: draft
created: "2026-12-02"
updated: "2026-12-02"
sources:
  - "https://claude.ai/artifact/XFXykqVxpvajQ5yMgrta8q (canvas Tarefas, versão 1796240938-4c27, protótipo funcional)"
  - "design-system/README.md"
  - "design-system/components/"
  - "NestCRM-Prototype/00-nestcrm-prd.md"
  - "AGENTS.md"
---

# Revisão de usabilidade — Tarefas

## Table of Contents
<!-- open -->
- [Executive scorecard](#executive-scorecard): veredito, notas das 6 dimensões e os 3 maiores bloqueios
- [Audit scope and baseline](#audit-scope-and-baseline): o que foi revisado e com o que foi comparado
- [Usability and task clarity](#usability-and-task-clarity): visões, abas, encaminhar, concluir, textos
- [Visual hierarchy and craft](#visual-hierarchy-and-craft): densidade do topo, avisos empilhados, cores fora dos tokens
- [State and edge coverage](#state-and-edge-coverage): tarefas canceladas, datas inválidas, listas vazias
- [Accessibility and keyboard](#accessibility-and-keyboard): foco da gaveta, Esc, links que são botões
- [Responsive and consistency](#responsive-and-consistency): quadro de 5 colunas, dois jeitos de editar o prazo
- [Remediation backlog](#remediation-backlog): fatias de correção em ordem de impacto

## Executive scorecard
<!-- open -->
**Veredito:** a tarefa principal (abrir Tarefas e ver o que é meu e o que pedi) funciona e está mais simples do que na primeira revisão. Restam três problemas que podem travar uma pessoa de verdade e muito controle na mesma tela.

| Dimensão | Nota | Em uma linha |
|---|---|---|
| Usabilidade e clareza | Friction | Duas visões claras; 7 abas e o "concluir" escondido na tag pesam. |
| Hierarquia visual | Adequate | Gaveta organizada; o topo da tela tem controles demais na mesma altura. |
| Estados e casos-limite | Friction | Tarefa cancelada some sem volta; data inválida vira "Atrasada". |
| Acessibilidade e teclado | Friction | Gaveta sem foco inicial, sem Esc e sem prender o foco. |
| Responsivo e consistência | Adequate | Quadro rola na horizontal; prazo tem dois editores diferentes. |
| Visão geral | Friction | Bom para testar com usuários depois das fatias 1 a 3. |

**Os 3 maiores bloqueios:**
1. **Tarefa cancelada some de todas as telas.** Ninguém consegue achá-la para reabrir (fatia 1).
2. **Prazo editado à mão sem validação.** Uma data digitada errado marca a tarefa como Atrasada (fatia 2).
3. **Concluir só existe dentro do menu da situação.** Quem não sabe disso não acha como terminar a tarefa (fatia 3).

**Primeira fatia a construir:** a fatia 1, "Canceladas e concluídas encontráveis".

## Audit scope and baseline
<!-- open -->
- **O que foi revisado:** o canvas de Tarefas ([link](https://claude.ai/artifact/XFXykqVxpvajQ5yMgrta8q)), versão `1796240938-4c27`. Agora é um protótipo que funciona: os dados ficam compartilhados entre as telas, e as gavetas abrem por cima da Main.
  - **Main (Tarefas):** as visões Minhas tarefas e Minhas solicitações; busca, filtro por colaborador, Filtros e agrupamento; e as abas Resumo, Lista, Quadro, Calendário, Gantt, Anotações e Movimentação.
  - **Gaveta de Detalhe** (560px): situação, Editar, Encaminhar, Cancelar e Reabrir, Participantes, Anotações, Subtarefas, Discussão e Histórico.
  - **Gaveta de Nova tarefa:** inclui o seletor de intervalo de datas no prazo.
- **Base de comparação:** o design system em [design-system/](../../../design-system/README.md) e o PRD em [NestCRM-Prototype/00-nestcrm-prd.md](../../../NestCRM-Prototype/00-nestcrm-prd.md). Não há `DESIGN.md` nem `EXPERIENCE.md`.
- **Situação de hoje:** a tela ainda não existe. Os pedidos entre pessoas passam pela Central de Tickets do NestOps. Numa entrevista, as pessoas reclamaram que não conseguiam repassar um ticket, só concluir.
- **Decisões já tomadas, que a revisão respeita:**
  - Retornar e Encaminhar viraram uma ação só.
  - Concluir é feito pela situação, sem botão próprio.
  - Saíram os seguidores, a tarefa ligada e a escolha de colunas.
  - As anotações vinculadas ficam visíveis para quem vê a tarefa.
- **Tarefas avaliadas:**
  - ver o que é meu e o que pedi;
  - encaminhar;
  - concluir;
  - criar uma tarefa para outra pessoa;
  - acompanhar novidades.
- **Acessibilidade:** só o que o design system pede, sem auditoria formal de WCAG.
- **Como foi avaliado:** pela leitura do código das telas e por 28 fluxos rodados por script. A tela não foi aberta no navegador. [ASSUMPTION: o comportamento visual segue o código; nada foi conferido em tela.]

## Usability and task clarity
<!-- open -->
**Nota: Friction.**

Funciona bem:
- **As visões são fáceis de entender.** As duas visões (Minhas tarefas e Minhas solicitações) respondem direto à pergunta do usuário e mostram a contagem de cada uma.
- **Encaminhar é a ação principal e se explica.** Sugere primeiro quem te enviou, já traz uma mensagem pronta e agora avisa quem passa a ser o responsável.
- **As permissões aparecem na tela.** Avisos dizem por que você vê ou não vê cada ação: quem pediu, quem foi mencionado ou quem é usuário do projeto.

Atrito:

| # | Onde | O que acontece | Por que confunde | Severidade |
|---|---|---|---|---|
| U1 | Main › abas | São 7 abas, e Calendário e Gantt mostram quase a mesma coisa (datas). | Para "o mais simples possível", a pessoa precisa escolher entre muitas formas de ver a mesma lista. | Média |
| U2 | Detalhe › tag de situação | Concluir só existe como opção dentro da tag. | A tag não parece um botão de ação. Quem vem do NestOps procura "Concluir" e não acha. | Alta |
| U3 | Minhas solicitações | Inclui tarefas que eu **encaminhei**, mesmo que eu não tenha pedido. | O rótulo "Pedi para outra pessoa" não descreve uma tarefa que só passou por mim. [ASSUMPTION: a regra que você quer é essa mesma] | Média |
| U4 | Movimentação | Os itens do histórico aparecem como "Ana Beatriz em #3012 …: mudou a situação…". | A frase fica truncada e menos natural que a dos comentários ("comentou em #3012"). | Baixa |
| U5 | Main › topo | "Restaurar exemplo" ficava ao lado de "Nova tarefa". | **Resolvido em 02/12:** o botão saiu da tela. | — |
| U6 | Lista e Quadro | As concluídas continuam nas visões até o fim. | A lista cresce, e o que está aberto se perde entre o que já acabou. | Média |

## Visual hierarchy and craft
<!-- open -->
**Nota: Adequate.**

- **O topo tem controles demais.** Visão e "Nova tarefa" ficam na mesma linha. Abaixo vêm busca, colaborador, Filtros e agrupamento, e depois as 7 abas. São quatro faixas de controle antes da primeira tarefa.
- **Os avisos se empilham no Detalhe.** Os avisos azuis (quem pediu, mencionado, usuário do projeto, tarefa pessoal) aparecem logo abaixo das ações. Quando aparecem junto com a faixa de edição, o título fica espremido.
- **Há cores fora dos tokens do design system:**
  - o fundo do aviso (`#F0F9FF`);
  - o vermelho de perigo (`#B91C1C`);
  - a tag "Novo" (`#0A0A0A`);
  - o ícone do aviso flutuante (`#15803D`).
  Elas deveriam usar `--info-*`, `--danger-*`, `--ok-fg` e os demais tokens do design system.
- **Funciona bem:**
  - as tags de situação não quebram mais e ocupam só o espaço do texto;
  - o Quadro tem colunas com cor de situação e um cadeado em quem não pode mover;
  - a gaveta tem ordem clara: título, ações, dados, descrição, subtarefas, discussão.

## State and edge coverage
<!-- open -->
**Nota: Friction.**

| Tela | Vazio | Erro de validação | Sem permissão | Outros |
|---|---|---|---|---|
| Lista, Quadro, Calendário | "Nenhuma tarefa encontrada" | — | — | **Cancelada some de tudo, sem filtro para achar** (Alta) |
| Detalhe › prazo (Editar) | — | **Aceita qualquer texto. Data inválida marca "Atrasada"; início depois do fim passa** (Alta) | — | — |
| Detalhe › subtarefas e comentários | "Nenhuma subtarefa" e "Ainda sem comentários" | botão desligado se o texto está vazio | campo some para quem só lê | — |
| Detalhe | — | — | "Tarefa privada" para tarefa pessoal de outra pessoa | — |
| Nova tarefa | — | Criar fica desligado sem título ou sem fim | — | Evento tem uma opção só (Esquenta de Natal) |
| Anotações | página de boas-vindas se a pessoa não tem nenhuma | — | só o autor edita e desvincula | — |
| Encaminhar | — | não deixa enviar mensagem vazia | só o responsável vê | Encaminhar uma tarefa concluída a reabre em A fazer, sem avisar |
| Calendário e Gantt | — | — | — | Só mostram dezembro de 2026; prazos de janeiro ficam encostados no fim |

Carregamento e erro de rede não existem no protótipo. [ASSUMPTION: entram na especificação de desenvolvimento, não nesta revisão.]

## Accessibility and keyboard
<!-- open -->
**Nota: Friction.**

- **Gaveta, Nova tarefa e as janelas de encaminhar, concluir e cancelar não cuidam do foco:**
  - ao abrir, o foco não vai para dentro delas;
  - o Tab escapa para a tela de trás;
  - **Esc não fecha**;
  - ao fechar, o foco não volta para a tarefa clicada.
- **O fundo escuro que fecha a gaveta não é alcançável pelo teclado.** Hoje é só uma área clicável. O botão ✕ cobre o teclado, mas o fundo não deveria parecer uma ação.
- **Títulos de tarefa são links que funcionam como botões.** Na Lista, no Quadro, no Calendário, no Gantt e na Movimentação, eles usam `href="#"` e abrem a gaveta. Deveriam ser botões, ou links com endereço real.
- **O ponto roxo de novidade só tem `title`.** O leitor de tela não anuncia "tem novidade".
- **O seletor de intervalo de datas não navega por setas.** A grade de dias diz ser `role="grid"`, mas falta a navegação pelo teclado.
- **Funciona bem:**
  - o menu da situação tem `aria-label` e mostra o contorno de foco;
  - o aviso flutuante usa `role="status"`;
  - quem não arrasta no Quadro pode mudar a situação pela tag.

## Responsive and consistency
<!-- open -->
**Nota: Adequate.**

- **Quadro:** as 5 colunas têm no mínimo 220px. Abaixo de ~1200px, o quadro rola na horizontal, e as colunas do seller ficam escondidas à direita.
- **Gaveta de 560px:** em telas estreitas ocupa 100%. O aviso flutuante muda de lugar abaixo de 900px.
- **O prazo tem dois editores diferentes:**
  - na Nova tarefa, um calendário de intervalo com dois meses;
  - no Editar do Detalhe, dois campos de texto livres.
  O mesmo dado deveria ser editado com o mesmo componente.
- **O mesmo papel tem nomes diferentes:** "Pedida por" no Detalhe, "Criado por" em versões anteriores e "quem pediu" nos avisos. Vale usar um só, por exemplo "Pedida por".
- **Os botões do quadro não seguem uma regra única.** "Nova tarefa" no quadro é um botão tracejado, e na Main é o botão roxo. Isso está OK por terem papéis diferentes, mas vale registrar a regra.

## Remediation backlog
<!-- open -->
Em ordem de impacto. Cada fatia está pronta para virar um card de construção.

1. **Canceladas e concluídas encontráveis** (Alta, U6 e casos-limite)
   - Onde: Main, na busca/Filtros e na Lista e no Quadro.
   - O que fazer:
     - criar em Filtros o campo "Situação", com "Abertas" (padrão), "Concluídas" e "Canceladas";
     - as abertas ficam como padrão;
     - as canceladas aparecem só quando filtradas e podem ser reabertas pelo Detalhe.
   - Como verificar: cancelar a #3021, filtrar por Canceladas, abrir e reabrir.
2. **Prazo validado e com um editor só** (Alta)
   - Onde: Detalhe › Editar › Prazo.
   - O que fazer:
     - trocar os dois campos de texto pelo mesmo seletor de intervalo da Nova tarefa;
     - bloquear o Salvar com data inválida ou com início depois do fim.
   - Como verificar: digitar "32/13" não deve deixar salvar, e a tarefa não deve ficar "Atrasada".
3. **Concluir fácil de achar sem botão extra** (Alta, U2)
   - Onde: a tag de situação no Detalhe, na Lista e no Quadro.
   - O que fazer (escolher uma):
     - a) a tag ganha o rótulo "Mudar situação" ao passar o mouse e "Concluída" vem primeiro no menu;
     - b) uma caixa de marcar na linha da Lista conclui direto.
   - Como verificar: num teste com 3 pessoas vindas do NestOps, todas concluem uma tarefa em menos de 10 segundos.
4. **Foco e Esc nas gavetas e janelas** (Média)
   - Onde: Gaveta, Nova tarefa e as janelas de encaminhar, concluir e cancelar.
   - O que fazer:
     - ao abrir, o foco vai para o título;
     - o Tab fica preso dentro;
     - Esc fecha;
     - ao fechar, o foco volta para a tarefa de origem.
   - Como verificar: abrir e fechar a #3012 usando só o teclado.
5. **Menos abas** (Média, U1)
   - Onde: as abas da Main.
   - O que fazer: juntar Calendário e Gantt numa aba "Agenda", com um seletor mês/linha do tempo. Em vez de 7 abas, ficam 6. [ASSUMPTION: Gantt ainda é necessário para a v0.10.0]
   - Como verificar: a aba Agenda mostra as mesmas tarefas nas duas formas.
6. **Cores do design system** (Média)
   - Onde: aviso azul, perigo, tag "Novo" e ícone do aviso flutuante.
   - O que fazer: trocar as cores fixas pelos tokens do preset.
   - Como verificar: buscar `#` nos estilos da gaveta não deve mais achar essas cores.
7. **Textos da Movimentação** (Baixa, U4)
   - O que fazer: cada evento do histórico passa a ter um verbo próprio ("mudou a situação de #3012 para Em andamento").
   - Como verificar: ler os 10 primeiros itens em voz alta, sem frases cortadas.
8. ~~**Tirar "Restaurar exemplo" do caminho**~~: feito em 02/12, o botão saiu da tela.

Pontos em aberto:
- U3: a visão "Minhas solicitações" deve incluir as tarefas que eu só encaminhei?
- Encaminhar uma tarefa concluída deve reabri-la sozinha, ou é melhor bloquear?
