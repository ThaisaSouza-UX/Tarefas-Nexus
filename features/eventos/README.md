# Eventos

Ponto de partida para a tela de Eventos.

## Onde está hoje
- **Protótipo do time:** Eventos não tem tela própria. Usa a lista genérica `NvEntity` (rota `eventos`) e o detalhe `NvRecord`, que não tem configuração para eventos.
- **Canvas "NestCRM — Tarefas (v0.10.0)":** a tela de Eventos foi desenhada entre 04 e 09/12/2026, na linha "Eventos · categorias, convidados e presença". Tem lista e detalhe, painel do evento, convidados, registro de presença, ficha do participante, formulário de novo evento e calendário. Os perfis são equipe de eventos, comercial e diretoria.
- **Nomes na tela:** a **categoria** (ex.: Virada de Jogo, Onboarding) reúne os **eventos**; cada data é um evento. No código do canvas, os nomes antigos continuam (`eventos` = categorias, `edicoes` = eventos).

## Propostas
- [propostas/eventos.md](propostas/eventos.md) — tela de Eventos, mapeamento de campos com o NestOps
- [propostas/plano-acao-eventos.md](propostas/plano-acao-eventos.md) — plano de ação: categoria como template, lista de elegíveis, dashboard geral + painel do evento
- [propostas/benchmark-eventos.md](propostas/benchmark-eventos.md)

## Revisões de UX
- [revisoes-ux/revisao-2026-12-08.md](revisoes-ux/revisao-2026-12-08.md) — revisão da tela do canvas (Sally + Mary)
- [revisoes-ux/ux-audit-eventos.md](revisoes-ux/ux-audit-eventos.md) — rascunho de 02/12, parado na abertura

## Pesquisa
- [pesquisa/entrevista-eventos-2026-12.md](pesquisa/entrevista-eventos-2026-12.md) — entrevista com a gestora de eventos e a analista de convites: dores, pedidos viáveis e o que o canvas já atende

## Ainda não existe
- `prd/` — Eventos não tem PRD próprio. O escopo da v0.10.0 está no PRD principal (§6).

## Cuidados
O painel de Eventos do NestOps tem dados pessoais reais (CPF, telefone, e-mail). Nada disso entra no repositório nem nos canvas: use exemplos fictícios. Material com dados reais vai em `_privado/`.
