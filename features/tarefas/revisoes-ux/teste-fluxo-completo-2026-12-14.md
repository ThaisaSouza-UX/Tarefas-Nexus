---
title: "Teste de usabilidade do fluxo completo — Pipelines, Automações e Tarefas"
template: ux-audit
category: ux-audit
status: draft
created: "2026-12-14"
sources:
  - "Canvas Tarefas, versão 1797270427-54bc, aberto no Chrome (janela de 1242 × 575 px, tema claro, perfil Ana Beatriz)"
  - "features/tarefas/propostas/pausa-de-tarefa-recorrente.md"
  - "features/tarefas/revisoes-ux/teste-usabilidade-2026-12-14.md"
---

# Teste do fluxo completo: Pipelines → Automações → Tarefas

Navegação real no canvas pela Sally, como uma pessoa que cuida de um setor e quer **montar o fluxo de trabalho do começo ao fim**. **Não é teste com usuários**: é a avaliação de uma pessoa avaliadora. Nenhum arquivo do canvas foi alterado. Os dados criados no navegador foram desfeitos no fim (automação de teste excluída, #3042 devolvida a "A fazer").

## O percurso

| Etapa | O que foi feito |
|---|---|
| 1. Pipelines | Abrir a tela pelo menu, ler os cartões, tentar editar o Performance (sem permissão), abrir "Editar pipeline" do Customer Success e olhar as colunas. |
| 2. Automações | Ler a lista, abrir "Nova automação", percorrer Se → Então → Frequência → Contas, criar sem pipeline (erro), escolher o pipeline Operações, marcar Repetir e criar. Usar o botão de executar. |
| 3. Tarefas | Escolher o pipeline Operações, abrir a #3042 (recorrente), "Pausar tarefa" → "Tirar da recorrência" até o fim, Desfazer. |

**Não testado:** teclado e leitor de tela, larguras abaixo de 1242 px, tema escuro, o perfil de quem não tem a permissão de Automações, editar e salvar um pipeline, e uma tarefa que veio de uma automação real (as tarefas de exemplo não têm automação ligada).

## O que funcionou

- **Pipelines:** a tela diz o que faz e o que não faz ("Aqui só se configuram as colunas… As tarefas são vistas e movidas na tela de Tarefas"). Cada cartão mostra colunas, Entrada, "Conclui a tarefa", Cancelada fixa, gestores e quantas automações usam o pipeline.
- **Permissão visível:** no Performance, em vez de esconder o lápis, a tela mostra o cadeado "Só os gestores editam". Quem não é gestor entende por quê.
- **Edição do pipeline:** o aviso de topo ("Usado por 4 automações…") e o texto "Sempre a última. Recebe as tarefas canceladas e não pode ser mudada" explicam a regra no lugar certo.
- **Nova automação:** o painel vai na ordem de leitura (Se → Então → Frequência → Contas), mostra "Atendem hoje: 4 de 4 contas" antes de salvar e fecha com um Resumo em linguagem corrida.
- **Validação:** "Criar automação" sem pipeline leva a página até o campo, abre o foco nele e escreve "Escolha o pipeline em que as tarefas entram."
- **Frequência:** a frase "Se a conta receber hoje, a próxima vez é seg. 21/12/2026" mostra o efeito da repetição.
- **Tarefa recorrente:** a marca "Repete" aparece na Lista e no detalhe; o botão "Pausar tarefa" tem duas opções; o dialog de "Tirar da recorrência" é um só, curto, com o botão desabilitado até escolher o motivo; o aviso tem **Desfazer**, que funcionou.
- **Excluir automação:** o dialog explica que as tarefas já criadas continuam e sugere pausar, se for por um tempo.

## Problemas, por gravidade

São 11 problemas: 1 crítico, 4 altos, 5 médios e 1 baixo. Os números F1 a F11 são deste teste e não repetem os T1 a T14 do teste anterior.

### Crítica

| # | Problema | O que se viu |
|---|---|---|
| F1 | **O botão de executar parece rodar de verdade e só simula.** | O ícone de "play" ao lado do lápis abre "Simulação: nada será criado". A pessoa que clica esperando gerar tarefas vê uma lista de 16 tarefas que **não nasceram**. No protótipo não há como ver as tarefas de uma automação nova nascerem: a #3040 a #3043 foram plantadas à mão. O fluxo não fecha. |

### Alta

| # | Problema | O que se viu |
|---|---|---|
| F2 | **Criar uma automação sem condição e sem confirmação.** *(corrigido em 14/12: ao criar, abre "Criar esta automação?" com "N contas vão receber N tarefas no pipeline X", aviso "Sem condição: vale para todas as contas", frequência e dono)* | Com "Sem condição: vale para todas as contas", pacote já escolhido ("Aceleração") e pipeline vazio, o botão "Criar automação" fica ativo e só o pipeline bloqueia. Depois de escolher o pipeline, a automação foi criada para **4 de 4 contas**, repetindo toda semana, sem pedir confirmação nem mostrar quantas tarefas nasceriam (a simulação disse 16). |
| F3 | **O Resumo omite o pipeline e o nome.** *(corrigido em 14/12: o nome padrão passa a ser "pacote · pipeline"; o Resumo avisa quando falta escolher o pipeline; o diálogo de criação traz pipeline e dono)* | O Resumo diz "Aplicar o pacote 'Aceleração'" e "Só uma vez por conta · Todas as contas aplicáveis", mas não diz **onde** as tarefas entram nem **em nome de quem** além de uma frase pequena. A automação criada ficou com o nome do pacote ("Aceleração"), idêntico ao de outras. |
| F4 | **Pipeline e tarefa não se encontram.** *(corrigido em 14/12: Pipelines ganhou o link "Ver automações", que abre Automações já filtrada pelo pipeline; o detalhe da tarefa ganhou a linha "Recorrência", com a automação, o pipeline e "Ver automação")* | A tela de Pipelines mostra "Usado por 4 automações", mas **não leva** às automações. Na tarefa, o detalhe mostra "Repete" e a tag, mas **não diz de qual automação nem de qual pipeline veio** (só a dica). Quem quer entender uma tarefa recorrente tem de sair, abrir Automações e procurar. |
| F5 | **A mesma palavra, dois sentidos: "Pausada".** *(corrigido em 14/12: em Automações o estado passa a ser "Desativada"; "pausar" e "Pausada" ficam só para a tarefa)* | Em Automações os filtros são "Ativas 7" e "Pausadas 0" (a regra desligada). Na tarefa, "Pausada" é a tag de uma tarefa cancelada só dessa vez. Uma pessoa que "pausa a tarefa" pode achar que pausou a automação, e vice-versa. |

### Média

| # | Problema | O que se viu |
|---|---|---|
| F6 | **O alerta fala em "administrador", que não existe em outro lugar.** | Em "Tirar da recorrência" o texto é "Somente o administrador poderá incluir novamente na recorrência." Em Automações a pessoa que pode mexer é "quem tem a permissão Gerenciar automações". A pessoa não sabe quem é o administrador, nem se ela mesma já é. |
| F7 | **A tarefa que saiu da recorrência continua dizendo "Repete".** | Depois de "Tirar da recorrência", o detalhe mostra "Cancelada · Não se aplica" **e** o selo "Repete" no cabeçalho. Contradiz-se, e sem o botão de ação a tela não oferece nenhum caminho. |
| F8 | **O dialog não diz que conta sai nem de qual automação.** | O título é "Tirar esta tarefa da recorrência?" e o alerta repete o aviso do administrador. Nome da conta ("Empório Horizonte Digital") e da automação só aparecem **depois**, no aviso de confirmação. (Já era o T7 do teste anterior; permanece.) |
| F9 | **Tags e situações cortadas na Lista.** | Com 1242 px, os chips de tag aparecem como "F…", "Pr…", "P…", "A" e a situação como "Aguardando aprov…". O nome da coluna do pipeline vira a situação e não cabe no chip. (Continua o T2.) |
| F10 | **Texto com erro: "Para de repetir".** | No painel de Frequência, o título da opção é "Para de repetir" (verbo no imperativo). O certo é "Parar de repetir". |

### Baixa

| # | Problema | O que se viu |
|---|---|---|
| F11 | **Os prazos do exemplo não batem com a data de hoje.** | O canvas considera "hoje" como 02/12: a Lista mostra 11/12 e 09/12 sem atraso e a #3042 com "em 16 dias". Atrapalha a leitura de prazos no fluxo. (Continua o T13.) |

## Ordem sugerida

1. **F1 e F2 primeiro:** decidir se a automação precisa de "Rodar agora" real e de uma confirmação ("4 contas vão receber 16 tarefas no pipeline Operações. Criar?"). Sem isso o fluxo não fecha nem protege.
2. **F4, F5, F7 e F6 (linguagem e ligações):** um link do pipeline para as automações, o nome da automação e do pipeline no detalhe da tarefa, outro nome para a automação desligada (ex.: "Desligadas") e o fim do selo "Repete" na tarefa que saiu. Padronizar "administrador" com "quem gerencia automações".
3. **F3 e F8:** Resumo com pipeline e dono, e conta e automação no dialog.
4. **F9, F10 e F11:** limpeza.

## Próximo teste com pessoas

Tarefa 1: "O time de Operações precisa de uma revisão de campanhas toda semana para as contas Platinum. Configure e confira que a tarefa aparece para quem trabalha." Tarefa 2: "Uma conta pediu para não receber mais essa revisão. Tire-a." Tarefa 3: "Hoje você não fará a revisão, mas ela volta na semana que vem." Observar: onde procuram o pipeline, se esperam ver as tarefas nascerem, se confundem "pausar a tarefa" com "pausar a automação".
