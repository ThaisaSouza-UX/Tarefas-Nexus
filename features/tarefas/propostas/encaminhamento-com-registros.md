# Proposta: encaminhamento com registros por etapa

- **Módulo:** Tarefas (tarefa avulsa), `v0.10.0`
- **Situação:** decisão de design de 03/12/2026, para o desenvolvimento. O PRD ainda não foi alterado: a mudança proposta está no fim deste documento e depende de aprovação.
- **Substitui:** a proposta `tarefas-filhas.md` (tarefa pai e tarefas filhas), descartada em 03/12/2026.
- **Protótipo:** canvas de Tarefas no Claude. O detalhe da tarefa tinha a seção "Encaminhamentos" (removida em 10/12/2026), e o sticky "Para o desenvolvimento" fica ao lado do detalhe.
- **Revisão de 10/12/2026 (canvas):** o botão **Encaminhar** saiu do detalhe da tarefa, e as linhas **Pedida por** e **Participantes** também, assim como a seção **Encaminhamentos** (a lista de etapas, com quem pediu, quem ficou responsável e a duração). Hoje a tela não oferece como passar uma tarefa para outra pessoa depois de criada: o pedido nasce na criação, com a pessoa responsável escolhida, e a pessoa que pediu acompanha em **Solicitações** (antes "Encaminhados"). O painel e a lógica de encaminhar continuam no protótipo, sem botão que os abra. Falta decidir se o encaminhamento volta por outro caminho ou se esta proposta fica como histórico. A tarefa também nunca muda de pipeline (`pipelines-de-tarefas.md`, regra 9). O texto abaixo descreve o desenho de 03/12/2026 e não foi reescrito.

## Resumo

Na tela, **a tarefa é uma só**. Encaminhar troca o responsável, e cada troca fica registrada.

No backend, **cada encaminhamento gera uma tarefa nova (uma etapa)**:

- A primeira tarefa é criada por quem abriu o pedido.
- Quando essa pessoa encaminha, nasce uma tarefa nova em que **ela é o criador** e **a pessoa escolhida é a responsável**.
- A etapa anterior fecha, com data de fim.

O front agrupa as etapas e mostra só a mais recente, com o histórico de todas.

## Por que assim

- **Na tela, a pessoa vê o que já conhece:** uma tarefa que vai e volta, com o mesmo número.
- **No backend, cada etapa tem dono, início e fim.** Isso dá o tempo de cada parte do trabalho: quanto tempo ficou com a designer, quanto tempo com o gestor.
- **Os relatórios contam pela etapa.** "Quem pediu" e "quem fez" são de cada etapa, não só da última.

## Como funciona na tela

| Campo no detalhe | De onde vem |
|---|---|
| Número (#3012) | O número da **primeira** etapa, que é o número da tarefa para todos |
| Criada em … por … | O criador da **primeira** etapa |
| Responsável | O responsável da **etapa atual** |
| Pedida por | O criador da **etapa atual**: quem encaminhou por último |
| Encaminhamentos | Todas as etapas, da primeira à atual |

Exemplo fictício, a #3012 "Criar imagens da campanha de Natal":

| Etapa | Criador (pediu) | Responsável | Início | Fim |
|---|---|---|---|---|
| 1 | Ana Beatriz | Ana Beatriz | 25/11 17:30 | 26/11 09:15 |
| 2 | Ana Beatriz | Daniela Rocha | 26/11 09:15 | 01/12 16:02 |
| 3 | Daniela Rocha | Ana Beatriz | 01/12 16:02 | — (atual) |

Na tela, a #3012 aparece com Ana como responsável e Daniela em "Pedida por". Na seção Encaminhamentos aparecem as três linhas, com a duração de cada uma.

## Regras

1. **Criar.** Gera a etapa 1. O criador é quem cria. O responsável é quem cria, ou a pessoa escolhida em "Para outra pessoa".
2. **Encaminhar.**
   - **Quem encaminha:** só o responsável da etapa atual. A tarefa precisa estar ligada a um projeto ou evento, como hoje.
   - **O que acontece:**
     - a etapa atual recebe a data de fim;
     - nasce a etapa seguinte, com quem encaminhou como criador e a pessoa escolhida como responsável;
     - a situação volta para "A fazer" se a tarefa estava concluída;
     - o comentário é opcional: se a pessoa escrever, ele entra nos Comentários e menciona quem recebe; sem comentário, a troca fica só em Encaminhamentos e no Histórico.
   - **Quem passa a acompanhar:** quem encaminhou vira "quem pediu" da etapa atual e acompanha a tarefa em **Solicitações** (antes "Encaminhados", e antes disso "Minhas solicitações"; renomeado em 10/12/2026). Pode editar, concluir ou cancelar, como o criador pode hoje.
3. **Quem já participou continua vendo.** Quem foi criador ou responsável em qualquer etapa continua vendo a tarefa e pode comentar. Isso equivale ao `fw` (quem já encaminhou) do protótipo.
4. **O que é da tarefa, e não da etapa:**
   - Título, descrição, vínculo (conta ou evento), prazo, tags, checklist, anexos, Comentários e Histórico pertencem à tarefa como um todo.
   - Quem abre qualquer etapa vê tudo isso igual. Isso é sugestão, e falta o desenvolvedor confirmar (veja "Em aberto").
5. **Concluir e cancelar** valem para a etapa atual, que fecha, e para a tarefa inteira.
6. **Duplicar** cria uma tarefa nova, com etapa 1 própria. Ela não herda as etapas da original.

## Para o desenvolvimento

- **Modelo sugerido**, seguindo a decisão de "tarefas diferentes no backend":
  - cada etapa é um registro de tarefa com `tarefa_raiz_id` (o número que aparece na tela) e `etapa_anterior_id`;
  - cada registro tem `criado_por`, `responsavel_id`, `inicio_em` e `fim_em` (vazio na etapa atual).
- **Etapa atual:** é a da raiz que tem `fim_em` vazio. Só pode existir uma etapa aberta por raiz.
- **A API devolve uma tarefa por raiz,** com os campos da etapa atual e a lista `encaminhamentos` (todas as etapas, em ordem).
- **Listas e filtros:**
  - "Minhas tarefas" usa o responsável da etapa atual.
  - "Solicitações" usa o criador da etapa atual, mais quem foi criador de alguma etapa anterior e ainda acompanha.
  - Os cards e as métricas contam **raízes**, nunca etapas, para a mesma tarefa não ser contada duas vezes.
- **Histórico** (`entity_changes`): cada encaminhamento registra "X encaminhou a tarefa para Y". A Movimentação continua calculada a partir desse histórico, sem caixa de entrada (PRD §8, sem notificações).
- **Migração dos Tickets do NestOps:** um ticket com encaminhamentos vira uma raiz com uma etapa por encaminhamento, quando o histórico do NestOps permitir reconstruir isso.

## Em aberto

1. Comentários, anexos e checklist ficam na raiz (compartilhados por todas as etapas) ou em cada etapa? A sugestão é na raiz.
2. O prazo é da tarefa toda ou cada etapa pode ter o seu? Hoje, no protótipo, é da tarefa toda. (A prioridade saiu das telas em 10/12/2026.)
3. O desenvolvedor prefere registros de tarefa por etapa (como decidido) ou uma tarefa única com uma tabela de etapas? A tela é a mesma nos dois casos, e a escolha é técnica.
4. A pessoa que criou a etapa 1 e saiu da cadeia ainda pode cancelar a tarefa? A sugestão é que não: só quem pediu a etapa atual e quem é responsável por ela.

## Mudança proposta no PRD (superada em 11/12/2026)

> Superada: o Encaminhar saiu da tela em 10/12/2026, e a §6 do PRD recebeu outro texto em 11/12/2026 (remetente e responsável, em `tarefas-tela.md`). O texto abaixo não vale mais.

- **Seção:** §6 Escopo por versão, item `v0.10.0`.
- **Texto atual:** "`v0.10.0` — Módulos operacionais: tarefas, eventos, onboarding e offboarding, com API e telas (escopo a definir neste PRD)."
- **Texto proposto:** "`v0.10.0` — Módulos operacionais: tarefas, eventos, onboarding e offboarding, com API e telas (escopo a definir neste PRD). Tarefas: encaminhar troca o responsável e gera uma etapa nova no backend; quem encaminha vira o criador da etapa e a pessoa escolhida vira a responsável; a tela mostra uma tarefa só, com a lista de encaminhamentos (proposta `features/tarefas/propostas/encaminhamento-com-registros.md`, decisão de 2026-12-03)."
