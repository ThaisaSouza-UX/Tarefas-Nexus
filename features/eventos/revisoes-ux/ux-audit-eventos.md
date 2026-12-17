---
title: "Revisão de usabilidade — Eventos"
template: ux-audit
label: "UX Audit"
version: 1.0.0
category: ux-audit
status: draft
created: "2026-12-02"
updated: "2026-12-02"
sources:
  - "NestCRM-Prototype/nestops-data.js (entidade eventos: colunas e 11 registros)"
  - "NestCRM-Prototype/nestops-screens.js (NvEntity, NvRecord/REC_META, NvPipelines, NvTarefas)"
  - "NestCRM-Prototype/nestops-app.js (menu, store.openRecord)"
  - "NestCRM-Prototype/nestops-todo.js (agrupar por Evento)"
  - "NestCRM-Prototype/nestops-backoffice.js (módulo Eventos & Workshops)"
  - "design-system/README.md"
  - "NestCRM-Prototype/00-nestcrm-prd.md"
  - "AGENTS.md"
---

# Revisão de usabilidade — Eventos

## Table of Contents
<!-- open -->

## Executive scorecard
<!-- open -->

## Audit scope and baseline
<!-- open -->
- **O que foi revisado:** o código do protótipo do time. Eventos não tem tela própria: usa as telas genéricas de entidade.
  - **Lista (`Eventos` no menu):** a tela genérica `NvEntity` ([nestops-screens.js:314](../../../NestCRM-Prototype/nestops-screens.js)) com a configuração `eventos` de `nestops-data.js`: 11 eventos de exemplo, colunas Evento, Produto, Última edição, Convidados, Presentes, Faltas (no-show), Capacidade e Participantes (Edições, Pessoas, Assessores e Closers ficam ocultas). Ações: Colunas, Minha/Toda a carteira, "Novo evento", Atribuir exceções, editar e excluir por linha, ações em massa.
  - **Diálogo "Novo evento" / "Editar":** o formulário genérico da `NvEntity` (Nome, Empresa, Marketplace, Status, Responsável).
  - **Detalhe:** o nome do evento abre `NvRecord` ([nestops-screens.js:2739](../../../NestCRM-Prototype/nestops-screens.js)), mas `REC_META` só tem Projetos, Empresas e Pessoas ([nestops-screens.js:2714](../../../NestCRM-Prototype/nestops-screens.js)).
  - **Pipelines:** `NvPipelines` aceita Eventos como entidade, com filtro só por Produto.
  - **Pontos de ligação:** Tarefas pode vincular uma tarefa a um evento (`relTipoOpts`); o To do agrupa tarefas por evento; o lead mostra "Último evento", "Categoria evento" e "Ingressos"; o Backoffice liga ou desliga o módulo "Eventos & Workshops" por workspace.
- **Base de comparação:** o design system em [design-system/](../../../design-system/README.md) (seção "Para os próximos módulos (Tarefas e Eventos)") e o PRD em [NestCRM-Prototype/00-nestcrm-prd.md](../../../NestCRM-Prototype/00-nestcrm-prd.md), que põe Eventos na `v0.10.0` com escopo a definir. Não há `DESIGN.md` nem `EXPERIENCE.md`.
- **Tarefas principais avaliadas:** [ASSUMPTION: a confirmar] achar um evento e ver como foi a última edição; cadastrar um evento novo; ver quem foi e quem faltou; ligar tarefas ao evento.

## Usability and task clarity
<!-- open -->

## Visual hierarchy and craft
<!-- open -->

## State and edge coverage
<!-- open -->

## Accessibility and keyboard
<!-- open -->

## Responsive and consistency
<!-- open -->

## Remediation backlog
<!-- open -->
