# Proposta: tarefas filhas ao pedir parte do trabalho

- **Módulo:** Tarefas (tarefa avulsa), `v0.10.0`
- **Situação:** descartada em 03/12/2026. Ficou valendo o encaminhamento que troca o responsável, com registros por etapa: veja `encaminhamento-com-registros.md`. Em 10/12/2026 o botão Encaminhar saiu do detalhe da tarefa no canvas; ver `encaminhamento-com-registros.md`.
- **Data:** 02/12/2026

## Resumo

Hoje, encaminhar uma tarefa troca o responsável da mesma tarefa. A proposta é separar duas intenções:

- **Encaminhar:** transfere a tarefa, como hoje.
- **Pedir a alguém** (nome a definir): cria uma **tarefa filha** para outra pessoa, e quem pediu continua dono da tarefa original (o pai).

É uma versão enxuta da ideia de épico e tarefas filhas, com um nível só.

## O problema

Quando encaminha, a pessoa perde a tarefa da sua lista e passa a acompanhar só pelo histórico. Isso não combina com o fluxo real da Operação:

> assessor → gestor ou designer → volta ao assessor → assessor envia ao seller → feedback do seller → assessor avisa os gestores → gestores agem

Nesse fluxo, **o assessor nunca deixa de ser dono do caso**. Ele só pede partes do trabalho a outras pessoas. Com uma tarefa só passando de mão em mão:

- a tarefa vai e volta, e ninguém sabe quanto tempo cada parte levou;
- não dá para pedir duas partes ao mesmo tempo (gestor e designer), porque a tarefa tem um responsável só;
- "devolver" precisa ser uma ação à parte.

## Como ficaria

```
Tarefa (pai): "Campanha Black Friday — Cliente Exemplo"   Responsável: assessor
├── Filha: "Montar campanha de ADS"                         Responsável: gestor     Concluída
├── Filha: "Criar banners"                                  Responsável: designer   Em andamento
└── Filha: "Ajustar orçamento após feedback"                Responsável: gestor     A fazer
```

- **O pai é o caso.** Fica com quem pediu e aparece em "Minhas tarefas" dessa pessoa.
- **Cada filha é um pedido**, com responsável, prazo, situação e Comentários próprios. A regra de um responsável por tarefa continua valendo.
- **"Devolver" deixa de existir.** Quando o responsável conclui a filha, o trabalho volta naturalmente para quem pediu, que nunca deixou de ter o pai.
- **"Minhas solicitações"** passa a ser, na prática, as filhas que eu criei.
- **Pedidos em paralelo:** várias filhas podem andar ao mesmo tempo.

## Duas ações, não uma

| Intenção | Ação | O que acontece |
|---|---|---|
| "Não é comigo, é com você" | **Encaminhar** | Troca o responsável da mesma tarefa. Quem encaminhou sai. |
| "Faz essa parte pra mim" | **Pedir a alguém** | Cria uma filha. Quem pediu continua dono do pai. |

Por que não transformar todo encaminhamento em filha: um simples "abri no lugar errado, isso é do financeiro" geraria um pai órfão que ninguém quer concluir.

**Impacto numa decisão anterior:** em 02/12/2026 decidimos que retornar e encaminhar seriam uma ação só. Com filhas, "retornar" vira "concluir a filha", e encaminhar fica só para transferências de verdade.

## Regras propostas

1. **Um nível só.** Uma filha não tem filhas. Se o responsável da filha precisar de ajuda, cria outra filha no mesmo pai (fica como irmã) ou encaminha a sua. Hierarquias longas, como as quatro camadas do Azure DevOps (Epic > Feature > Story > Task), são onde as equipes se perdem.
2. **Filha × checklist.** Hoje "Subtarefas" é um checklist sem responsável. Para não ter duas coisas chamadas "sub", renomear o checklist para **Checklist** e reservar "tarefa filha" (ou "pedido") para a que tem responsável.
3. **A situação do pai não é calculada.** Calcular a partir das filhas entraria em conflito com "Aguardando aprovação do seller". O pai mostra um selo como "2 de 3 pedidos concluídos", e o responsável decide a situação dele.
4. **Concluir ou cancelar o pai com filhas abertas:** avisar e oferecer cancelar as filhas junto, em vez de proibir.
5. **Herança do vínculo.** A filha herda o vínculo do pai (projeto ou evento) e, com ele, quem pode vê-la. O responsável dela tem que ser usuário do projeto, a mesma regra de hoje. O afazer pessoal privado não pode ter filhas enquanto não estiver ligado a um projeto.
6. **Prazo.** O prazo da filha é sugerido dentro do prazo do pai, com aviso se passar dele.
7. **Sem notificações (PRD §8).** A Movimentação do dono do pai mostra os eventos das filhas, por exemplo "Bruno concluiu o pedido *Criar banners*". É assim que ele fica sabendo sem caixa de entrada.
8. **Dados.** Um campo opcional `parent_task_id` na tarefa. Isso mantém a tarefa avulsa compatível com o espelhamento futuro no To do.

## Em aberto

1. Duas ações separadas (Encaminhar transfere; Pedir cria filha) ou todo encaminhamento cria uma filha?
2. Um nível só de filhas atende ao fluxo, ou existe caso real em que alguém repassa uma parte para uma terceira pessoa?
3. Nome da ação: "Pedir a alguém", "Solicitar", "Criar pedido" ou "Delegar"?
4. Como a Lista e o Quadro mostram pai e filhas: recuo na Lista, contador no card do Quadro ou agrupamento pelo pai?

## Próximos passos

- Decidir os pontos em aberto.
- Listar as mudanças no PRD (seção, texto atual e texto proposto) para aprovação antes de editar.
- Só depois, desenhar as telas no canvas de Tarefas.
