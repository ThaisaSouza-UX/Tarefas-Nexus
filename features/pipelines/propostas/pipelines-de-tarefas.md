# Proposta: tela de Pipelines (pipelines de tarefas por setor)

- **Módulo:** Tarefas (tarefa avulsa) e Automações, `v0.10.0` (a confirmar)
- **Situação:** em discussão. O PRD não tem pipelines de tarefas; a mudança aguarda aprovação.
- **Escopo deste documento:** só a **tela de Pipelines**, onde os gestores configuram os pipelines. Revisado em 10/12/2026 para guardar apenas as regras que valem nessa tela, e em 11/12/2026 para incluir as categorias de estado. O que acontece na tela de Tarefas (abas, Quadro, Solicitações, agrupamento, anotações) está em `tarefas-tela.md`.
- **Protótipo:** canvas de Tarefas no Claude, página **Pipelines**.
- **Relacionada:** `automacoes.md` (seção "Pipelines de tarefas por setor").

## Resumo

Cada setor tem o seu **pipeline** de tarefas: uma lista de **estados** (as colunas do Quadro), que os gestores definem, agrupados em **quatro categorias fixas**: Para fazer, Em desenvolvimento, Finalizado e Cancelado. A tela de Pipelines serve **só para configurar**: não mostra quadro nem lista de tarefas. As tarefas dos pipelines ficam na tela de Tarefas, e a pessoa só escolhe lá os pipelines em que está alocada.

## Regras

1. **Um pipeline por setor**, com estados próprios. O nome do pipeline é o do setor; não há um campo de setor separado.
2. **Só pipelines de tarefas:** os funis de projetos não ficam nesta página. Um pipeline não guarda tarefas: ele é só a definição dos estados.
3. **Quem edita:** os **gestores** do pipeline. Cada pipeline tem pelo menos um gestor.
4. **Quem vê as tarefas:** as **pessoas alocadas**, na tela de Tarefas. A alocação é **por pessoa** (decisão de 10/12/2026), e quando uma conta entra na casa uma pessoa é atribuída a ela.
5. **Categorias fixas (decisão de 11/12/2026):** todo pipeline tem as quatro categorias, nesta ordem: **Para fazer**, **Em desenvolvimento**, **Finalizado** e **Cancelado**. O gestor não cria, tira nem reordena categorias.
6. **Estados dentro da categoria:** cada estado tem só o **nome**.
   - **Para fazer** e **Em desenvolvimento** aceitam **mais de um estado**, em ordem, e cada uma tem pelo menos um.
   - **Finalizado** e **Cancelado** têm **um único estado cada**, que o gestor só pode **renomear**. Não dá para acrescentar outro nem tirar.
7. **O papel do estado vem da categoria**, e não mais da posição: a tarefa nova entra no **primeiro estado de Para fazer**; o estado de Finalizado conclui a tarefa (conta como concluída e sai do atraso); o de Cancelado a encerra sem concluir. A contagem, o atraso e o Resumo seguem a categoria.
8. **Nome do pipeline:** não pode repetir. Ao **renomear** o pipeline, as automações passam a usar o nome novo. Ao **renomear ou reordenar um estado**, as tarefas continuam nele (decisão de 10/12/2026).
9. **Sem transferência entre boards** (decisão de 10/12/2026): a tarefa nunca muda de pipeline depois de criada.
10. **Excluir um estado:** só se ele **não tiver tarefas** (decisão de 10/12/2026) e **não for o único da categoria**. O botão de tirar fica desabilitado e diz o motivo: quantas tarefas o estado tem, ou que a categoria precisa de ao menos um.
11. **Excluir um pipeline:** só se ele **não tiver tarefas** (decisão de 10/12/2026; o gestor não esvazia um pipeline para excluí-lo) e **não for usado por nenhuma automação**. O aviso diz quantas tarefas ele tem e quantas automações o usam.
12. **Automações:** o campo "Aplicar no pipeline", obrigatório no **Então** da automação, lê os pipelines desta tela. A tarefa criada entra no primeiro estado de Para fazer.
13. **Termo:** "o pipeline", no masculino, em todas as telas e textos. "Stage" não aparece.

## Como é a tela

- **Onde fica:** no menu, no grupo Operação, depois de Tarefas e Automações. O item só aparece para quem é gestor de algum pipeline. Quem não é gestor e abre a página vê um aviso e um link para Tarefas.
- **Lista de cartões**, um por pipeline:
  - os estados lado a lado, separados pelas quatro categorias, cada uma com o seu título;
  - o primeiro estado de Para fazer marcado "Entrada";
  - os gestores, as pessoas alocadas e quantas automações usam o pipeline;
  - editar e excluir só para os gestores daquele pipeline.
- **Gaveta de 560px, para criar e editar:**
  - o nome;
  - os gestores (pelo menos um) e as pessoas alocadas;
  - as **quatro categorias**, uma sob a outra, cada uma com os seus estados só com o nome;
  - em Para fazer e Em desenvolvimento: "Adicionar estado", arrastar (ou mover pelas setas do teclado) dentro da categoria e tirar;
  - em Finalizado e Cancelado: um campo de nome só, sem adicionar, tirar nem arrastar.
- **Validação:** nome sem repetir, pelo menos um gestor, ao menos um estado em Para fazer e em Em desenvolvimento, um em Finalizado e um em Cancelado, e todos com nome, sem repetir dentro do pipeline.
- **Excluir:** a confirmação bloqueia o pipeline com tarefas ou usado por automação, e explica o motivo. O botão de tirar estado segue a regra 10.
- **Design system:** ícones Solar, tokens do preset e gaveta de 560px. A tela do protótipo do time usa PrimeIcons, cores fixas, diálogo modal e gaveta de 420px, e não serve de referência.
- **Armazenamento do protótipo:** `nestcrm-pipelines-prototipo-v1`.

## Dados

- **Pipeline:** nome, gestores, pessoas alocadas e estados.
- **Estado:** nome, categoria (Para fazer, Em desenvolvimento, Finalizado ou Cancelado) e ordem dentro da categoria. Finalizado e Cancelado têm sempre um só estado.

## Pontos em aberto (11/12/2026)

1. **Migração** dos pipelines de exemplo, que hoje têm colunas livres e a Cancelada fixa. Sugestão: a primeira coluna vira Para fazer, a última vira Finalizado, as do meio viram Em desenvolvimento e a Cancelada fixa vira o estado de Cancelado.
2. **Nome inicial** dos estados de Finalizado e Cancelado ao criar um pipeline. Sugestão: "Concluída" e "Cancelada".
3. **Tela de Tarefas:** o Quadro segue com um estado por coluna. Falta decidir se o filtro Status e o Resumo passam a agrupar pela categoria, o que mudaria `tarefas-tela.md`.
4. **Mais de um estado em Finalizado e Cancelado** ficou fora de propósito. Se um dia houver mais de um motivo de cancelamento, a regra 6 muda.
