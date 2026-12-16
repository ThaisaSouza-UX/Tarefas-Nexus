# Proposta: pular uma tarefa recorrente (só esta vez ou parar de repetir nesta conta)

- **Módulo:** Tarefas (tarefa avulsa) e Automações, `v0.10.0` (a confirmar)
- **Situação:** rascunho, revisado em 14/12/2026. **Nada aqui é decisão.** O PRD não foi alterado e o canvas não tem tela para isso. O nome do arquivo ficou "pausa" por histórico; a proposta agora fala em **pular**.
- **Pedido original (11/12):** "o usuário tem que ter a opção de pausar uma tarefa somente uma vez ou da recorrência" (frase truncada).
- **Pedido completo (14/12):** "Nos detalhes da tarefa os usuários devem poder pausar a tarefa uma vez ou tirar como recorrência daquela conta".
- **Correção (14/12):** "Não deve poder tirar a conta, mas sim se quer **pular essa tarefa uma vez**, ou se vai **tirar essa tarefa dessa conta**." Ou seja: a conta nunca sai de nada; a escolha é sobre a tarefa.
- **Relacionadas:** `automacoes.md` (frequência: só uma vez por conta ou repetir a cada N), `tarefas-tela.md` (situação da tarefa e colunas do pipeline).

## Ponto de partida

- **A tarefa avulsa não se repete.** Quem repete é a **automação**, na frequência "Repetir a cada N dias, semanas ou meses": cada ciclo cria uma **tarefa nova e independente** para a conta, com origem "automação" (`automacoes.md`, regra 7).
- **A tarefa não tem estado "pausada".** A situação "Pausada" e a coluna Pausadas saíram do canvas em 03/12/2026. Hoje só se pausa uma **automação inteira** (botão no cartão).
- **O que falta** é dar a quem recebe a tarefa um meio de dispensá-la sem pedir a quem administra as automações, e dizer qual é o alcance disso.

## Recomendação

No **detalhe da tarefa**, quando a tarefa tem origem "automação" **com repetição**, o botão **Cancelar tarefa** é **trocado** por **Pausar tarefa** (decidido em 14/12). Ele é um **botão com dropdown** (seta ao lado do texto) com duas opções; cada uma abre o dialog do motivo:

| Ação | O que acontece | Quem pode |
|---|---|---|
| **Pular esta vez** | Esta tarefa vai para **Cancelada** com a tag **"Pausada"**, e com motivo. A automação **cria a próxima normalmente** no ciclo seguinte. | Responsável pela tarefa |
| **Tirar da recorrência** (antes: "Não repetir nesta conta") | Esta tarefa vai para **Cancelada** com a tag **"Não se aplica"**, e com motivo, e a automação **deixa de criar essa tarefa para esta conta**. A conta continua na carteira, e as outras tarefas e automações dela não mudam. Quem administra a automação pode **voltar a repetir**. | Responsável pela tarefa (sozinho) e quem administra a automação |

**Dialog de alerta em "Tirar da recorrência"** (obrigatório, decidido em 14/12): antes de aplicar, a pessoa vê um aviso do risco e confirma. Conteúdo proposto:
- **Título:** "Tirar esta tarefa da recorrência?"
- **Texto (decidido em 14/12):** só "Somente o administrador poderá incluir novamente na recorrência." Nada além disso.
- **Um só dialog (14/12):** "Tirar da recorrência" abre direto este dialog, com o aviso, o motivo obrigatório e os botões "Voltar" e "Tirar da recorrência" (destrutivo). Não há etapa antes nem depois. Só "Pausar somente dessa vez" tem o dialog do motivo, sem alerta.
- "Pausar somente dessa vez" **não** tem dialog de alerta, só o motivo.

Em tarefa **sem repetição** (avulsa comum ou automação "só uma vez"), **continua o botão Cancelar tarefa**, como hoje; o Pausar tarefa não aparece.

O botão **pausar do cartão em Automações** continua existindo e vale para todas as contas; não é ação da tarefa.

## Regras propostas

1. **Pular não é concluir nem atrasar.** A tarefa pulada fica em Cancelada, sai do "em aberto" e dos atrasos, e não conta como concluída nos números.
2. **Motivo obrigatório**, com opções e "Outro motivo", como no cancelamento.
3. **O histórico da tarefa registra** quem pulou, a ação escolhida e o motivo.
4. **"Não repetir nesta conta" vale só para esta automação e esta conta.** Quem administra vê, no cartão da automação, "N contas sem repetir" e pode voltar a repetir cada uma.
5. **Voltar a repetir** faz a automação criar a tarefa a partir do **próximo ciclo**; **não cria de uma vez** as dos ciclos perdidos.
6. **Tarefa filha ou ligada** (se existirem) não mudam de estado sozinhas.

## Quais tarefas são recorrentes (14/12)

Segundo a Thaisa (14/12), os primeiros tipos de tarefa recorrente serão **ADS de produtos**, **Promoções** e **Envio Fulfillment**, mas **não são os únicos**: pode haver outros. Por isso a regra **não depende da tag**: vale para toda tarefa criada por automação com repetição, e "Pausar tarefa" aparece em todas elas. No canvas, as tags fixas foram renomeadas para "ADS de produtos", "Promoções" e "Envio Fulfillment" (a tarefa que já tinha as tags antigas é convertida ao abrir).

## Em aberto

1. ~~**Onde nasce a recorrência?**~~ **Decidido em 14/12:** só nas Automações. A tarefa avulsa não se repete e o Nova tarefa não ganha campo de recorrência.
2. ~~**A tarefa pulada aparece em Cancelada?**~~ **Decidido em 14/12:** sim. **Não se cria a situação "Pulada"**; a tarefa pulada vai para **Cancelada**, com uma **tag** que a distingue de um cancelamento comum. Nenhuma regra de `tarefas-tela.md` muda. A tag: **"Pausada"** (pular esta vez) ou **"Não se aplica"** (não repetir nesta conta). *Leitura minha, a confirmar:* uma tag para cada ação. Se a intenção era escolher entre as duas tags, ou usar uma só, diga qual.
5. **A tag filtra e conta à parte?** Recomendação: sim, filtro "Tag" na Lista e no Quadro, para que cancelada de verdade e pulada não se misturem nos números.
3. ~~**Quem pode "Não repetir nesta conta"?**~~ **Decidido em 14/12:** o responsável pela tarefa escolhe sozinho, sem aprovação de quem administra. Quem administra vê no cartão da automação e pode voltar a repetir.
4. **"Não repetir" é definitivo ou temporário?** Recomendação: definitivo até alguém voltar a repetir, sem data de volta.

## Tela (ainda não desenhada)

Sem tela até você pedir e a pergunta 2 (situação da tarefa pulada) ser fechada. O ponto de entrada é o botão do detalhe da tarefa que hoje é "Cancelar tarefa". Em tarefa recorrente ele vira "Pausar tarefa" e abre as duas opções; "Tirar da recorrência" abre o dialog de alerta acima. **Aplicado em 14/12 no canvas de Tarefas** (`Gaveta.dc.html`: botão e dois dialogs; `Automacoes.dc.html`: a automação pula as contas tiradas e o detalhe lista "N contas sem repetir" com "Voltar a repetir"). A tag ("Pausada" ou "Não se aplica") aparece também na **Lista** e no **Quadro**, em cinza, antes das tags da tarefa, e no status do detalhe ("Cancelada · Pausada"). Na Lista e no Quadro, as tags se concatenam pela largura da tela: 3 visíveis acima de 1100px, 2 até 1100px e 1 até 720px, e o resto vira "+N" (a dica lista as ocultas). O botão **Filtros** (Lista e Quadro) tem a seção "Tag de situação", com "Pausada" e "Não se aplica", contagem por opção e chip "Situação: …" (decisão de 14/12). Depois de pausar ou tirar da recorrência, o aviso tem **Desfazer** (10 segundos; em "Tirar da recorrência" também devolve a conta à automação), e o detalhe de uma tarefa "Pausada" mostra o botão **Reabrir tarefa** (decisão de 14/12). Tarefa recorrente também ganha uma marca de repetição (decisão de 14/12, versão simples): ícone ao lado do título na Lista, chip "Repete" no cartão do Quadro e no cabeçalho do detalhe, com dica com o nome da automação. A frequência (toda semana, todo mês) fica para quando as tarefas tiverem automação ligada. **Em 16/12 (decisão):** a tarefa recorrente **não pode ser cancelada**. O seletor de status não oferece Cancelada, e arrastar para a coluna Cancelada só mostra o aviso "#N é recorrente e não pode ser cancelada. Abra a tarefa e use Pausar tarefa." A tarefa **tirada da recorrência fica em Cancelada**: não tem "Reabrir tarefa" nem troca de status; a única volta é o Desfazer de 10 segundos. Também em 16/12 (substitui a ideia, do mesmo dia, de só data inicial): **o prazo da tarefa recorrente é calculado e não pode ser trocado**. A data inicial é o dia da criação, e a final é a **véspera da próxima repetição**; se cair no sábado ou no domingo, vale a **sexta** anterior (nunca antes do início). A mesma regra vale para dias, semanas e meses, também no último ciclo. Passado o prazo, ela fica atrasada, e o próximo ciclo é criado normalmente. Feriados não são considerados (em aberto).

## Mudança no PRD

Nenhuma ainda. O PRD não detalha o comportamento da tarefa; quando a regra for decidida, a única linha a mudar é a de Tarefas na §6, `v0.10.0`, e a lista de mudanças será apresentada antes, para aprovação.
