# Proposta de mudanças no PRD: Tarefas, Pipelines e Automações

- **Arquivo do PRD:** `NestCRM-Prototype/00-nestcrm-prd.md` (só leitura; fora do git). Este documento traz o texto para você aplicar lá.
- **Situação:** pronto para aprovação. O PRD **não foi alterado**. Nada abaixo vale até você aprovar.
- **Data:** 10/12/2026. As datas dentro dos textos propostos usam o formato do PRD (AAAA-MM-DD).
- **Fontes:** `tarefas-tela.md`, `pipelines-de-tarefas.md` e `automacoes.md`.

## Resumo das mudanças

| # | Onde no PRD | O que muda |
|---|---|---|
| 1 | §6, linha da `v0.10.0` | Acrescenta tarefas com pipelines e as automações de tarefas ao escopo |
| 2 | §8, "Fora do escopo inicial", item "Automações." | Separa as automações de rotina (fora) das de tarefas (na `v0.10.0`) |
| 3 | §9, nova seção "Tarefas e pipelines" | Regras da tarefa avulsa, dos pipelines e da tela de Tarefas |
| 4 | §9, nova seção "Automações de tarefas" | Regras da regra, ações, frequência, contas e pacotes |

Os itens 3 e 4 entram no fim da §9, antes de "## 10. Fluxo principal".

## 1. §6, linha da `v0.10.0`

**Texto atual:**

> * `v0.10.0` — Módulos operacionais: tarefas, eventos, onboarding e offboarding, com API e telas (escopo a definir neste PRD).

**Texto proposto:**

> * `v0.10.0` — Módulos operacionais: tarefas, eventos, onboarding e offboarding, com API e telas (escopo a definir neste PRD). Tarefas: a tarefa avulsa, com pipelines por setor, a tela de Pipelines e a tela de Tarefas (§9 "Tarefas e pipelines"). Automações de tarefas: regras que criam tarefas para as contas que atendem a condições, em pacote ou uma só (§9 "Automações de tarefas"; versão a confirmar).

## 2. §8, "Fora do escopo inicial"

**Texto atual:**

> * Automações.

**Texto proposto:**

> * Automações de rotina do sistema (criar OS, exportar listas, recomendar inativações). As automações que criam tarefas entram na `v0.10.0` (§9 "Automações de tarefas").

## 3. §9, nova seção "Tarefas e pipelines"

**Texto proposto:**

> ### Tarefas e pipelines
>
> Decisões de 2026-12-04 a 2026-12-10, para a `v0.10.0`. Detalhe e história em `features/pipelines/propostas/pipelines-de-tarefas.md` e `features/tarefas/propostas/tarefas-tela.md`.
>
> **Pipeline de tarefas.**
> * Cada setor tem um pipeline: uma lista de colunas, só com o nome, em ordem. O nome do pipeline é o do setor.
> * A posição define o papel da coluna: a primeira é a entrada (a tarefa nova entra nela), a última conclui a tarefa, e as do meio contam como em andamento. O nome da coluna é o status da tarefa.
> * A coluna **Cancelada** é fixa no fim do pipeline, não é editável, e cancelar uma tarefa exige um motivo.
> * Um pipeline tem pelo menos duas colunas, todas com nome, e o nome não pode repetir.
> * A alocação é por pessoa. A pessoa só escolhe, na tela de Tarefas, os pipelines em que está alocada. Quando uma conta entra na casa, uma pessoa é atribuída a ela.
> * Quem configura os pipelines vem de um cadastro de permissão a definir.
>
> **A tarefa não muda de pipeline.** Depois de criada, a tarefa fica no pipeline em que nasceu, inclusive quando é passada a outra pessoa.
>
> **Exclusão.**
> * Uma coluna só pode ser excluída se não tiver tarefas.
> * Um pipeline só pode ser excluído se não tiver tarefas e não for usado por nenhuma automação. Ninguém esvazia um pipeline para excluí-lo.
> * Renomear ou reordenar uma coluna mantém as tarefas nela.
>
> **Tela de Pipelines.** É só de configuração: cria, edita e exclui pipelines, e não mostra quadro nem lista de tarefas. Os funis de projetos não ficam nela.
>
> **Tela de Tarefas.**
> * O pipeline separa todas as abas: Resumo, Lista, Quadro, Calendário e Movimentação. Anotações são pessoais e não são separadas.
> * Há duas visões: **Minhas tarefas** (de que a pessoa é responsável) e **Solicitações** (as que ela pediu para outra pessoa e acompanha; existe só para tarefas feitas para outra pessoa).
> * A Lista e o Quadro agrupam só por **conta** ou por **evento**, em acordeões; tarefa sem o vínculo vai para "Sem conta" ou "Sem evento". No Quadro, só um grupo fica aberto por vez.
> * A tarefa **não tem prioridade**.
> * Os filtros ficam num painel lateral: status (o nome da coluna), prazo, tags e conta ou evento. Tags e conta ou evento aceitam várias escolhas.
> * As anotações são organizadas em pastas dentro de cada conta. O cabeçalho de cada grupo da Lista leva à pasta da conta ou do evento.
> * Na tarefa, "Responsável" é a pessoa responsável por ela. A equipe do projeto continua "usuários do projeto".

## 4. §9, nova seção "Automações de tarefas"

**Texto proposto:**

> ### Automações de tarefas
>
> Decisões de 2026-12-03 a 2026-12-10, para a `v0.10.0` (versão a confirmar). Detalhe em `features/automacoes/propostas/automacoes.md`.
>
> * **Acesso e execução.** Só quem tem a permissão `automations:manage` usa a tela de Automações. Cada automação roda em nome de quem a programou, com as permissões e a leitura dessa pessoa. O sistema avalia as contas uma vez por dia.
> * **Forma da regra.** Se (condições), então (ação), frequência e contas. Não há gatilho nem evento.
> * **Condições.** Entre condições diferentes vale E, sem limite. Sem condição, a regra vale para todas as contas do alcance. Quando o dado está vazio, a conta não atende, exceto em "está vazio".
> * **Ações.** Só duas: aplicar um pacote e criar uma tarefa.
> * **Tarefa criada.** É uma tarefa avulsa com origem "automação". Leva a função definida na tarefa cadastrada, não tem prioridade e entra na primeira coluna do pipeline escolhido no campo obrigatório "Aplicar no pipeline". Se a automação repete, o prazo vai do dia da criação até a véspera da próxima repetição (sexta, se cair no fim de semana) e não pode ser trocado; se é só uma vez por conta, nasce sem data final. O histórico da tarefa registra que a automação a criou.
> * **Frequência.** Só uma vez por conta (padrão) ou repetir a cada N dias, semanas ou meses, enquanto a conta atender às condições. A repetição para quando a conta deixa de atender, depois de N vezes ou numa data.
> * **Contas.** Todas as aplicáveis (padrão) ou somente as selecionadas, pelo menos uma.
> * **Pacotes e tarefas cadastradas.** O pacote é um modelo de tarefas, montado com tarefas cadastradas (título, descrição e função). Um pacote em uso não pode ser excluído, e uma tarefa cadastrada em uso também não. Mudar um pacote vale só para as próximas vezes.
> * **Prévia e efeito retroativo.** Antes de salvar, a tela mostra quantas contas atendem hoje, quantas receberiam na próxima verificação e quantas ficam de fora por frequência ou por falta de dado. Ao salvar, toda conta que já atende recebe as tarefas na primeira verificação.

## O que fica de fora do PRD (por enquanto)

- **Subtarefas das sugestões (ADS):** falta definir o que é uma sugestão relacionada.
- **Anotações sem conta:** falta definir o que acontece com elas.
- **Encaminhar:** o botão saiu do detalhe; falta decidir se volta por outro caminho.
- **Quem configura os pipelines:** a permissão fica a definir.
- **Versão das Automações:** a confirmar.
- **§15, "Telas previstas por fase":** não alterei. Se quiser, acrescento ali as telas de Tarefas, Pipelines e Automações.
