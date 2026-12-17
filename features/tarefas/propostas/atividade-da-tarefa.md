# Atividade da tarefa: Menções, Comentários e Movimentações

Decisão de 17/12/2026, desenhada no canvas de Tarefas (v0.10.0), no detalhe da tarefa (gaveta). Esta é uma proposta: o PRD só muda depois que a alteração for aprovada.

Os nomes de pessoas e contas deste documento são exemplos fictícios.

## 1. O que muda

| | Antes | Depois |
|---|---|---|
| Nome da seção | Duas abas: **Comentários** e **Histórico** | Uma seção, **Atividade**, com um seletor (dropdown) à direita do título |
| Opções | Comentários ou Histórico | **Menções** (padrão), **Comentários**, **Movimentações** e **Todos** |
| Padrão ao abrir | Comentários | **Menções** |
| Contagem | Na aba | Entre parênteses em cada opção, por exemplo "Comentários (3)" |

"Histórico" passa a se chamar **Movimentações**, o mesmo nome da aba Movimentação da tela de Tarefas.

## 2. O que cada opção mostra

| Opção | Conteúdo | Campo de comentário |
|---|---|---|
| **Menções** | Só os comentários que mencionam quem está vendo (@nome da pessoa) | Aparece |
| **Comentários** | Todos os comentários da tarefa | Aparece |
| **Movimentações** | O que mudou na tarefa: criação, situação, prazo, responsável, encaminhamentos, conclusão e cancelamento | Não aparece: ali não se comenta |
| **Todos** | Os comentários e, abaixo, as movimentações, sob o subtítulo "Movimentações" | Aparece |

## 3. Regras

- A opção escolhida vale para aquela tarefa. Ao abrir outra tarefa, volta para **Menções**.
- **Menções sem nenhuma:** mostra "Nenhum comentário menciona você nesta tarefa." A contagem das outras opções avisa que há comentários.
- **Comentários sem nenhum:** mostra "Ainda sem comentários."
- O comentário de conclusão (anotações e Enviar Bryan) continua sendo um comentário e aparece em Comentários e em Todos.
- Mencionar continua igual: @ menciona e a pessoa passa a participar da tarefa; # cita outra tarefa.

## 4. Por quê

- Quem abre uma tarefa quer saber primeiro o que pedem a ela. As menções eram misturadas aos outros comentários.
- Quatro visões não cabem como abas na gaveta de 560px. O seletor ocupa uma linha só.

## 5. Pontos em aberto

1. **Padrão vazio:** como Menções é o padrão, quem abre uma tarefa sem menção a si vê a lista vazia de primeira. Alternativa: abrir em Menções só quando houver menção e, se não houver, em Comentários.
2. **Ordem em Todos:** hoje mostra os comentários primeiro e as movimentações depois. Outra opção é misturar tudo numa linha do tempo, em ordem de data.
3. **Guardar a escolha:** hoje a escolha é por tarefa e não fica salva. A outra opção é lembrar a última escolha da pessoa.

## 6. Mudança proposta no PRD

O PRD ainda não descreve o detalhe da tarefa. A proposta é acrescentar ao item da `v0.10.0` (§6), no trecho de Tarefas:

> No detalhe da tarefa, a seção Atividade reúne comentários e movimentações com um seletor: Menções (padrão), Comentários, Movimentações e Todos (decisão de 2026-12-17, proposta `features/tarefas/propostas/atividade-da-tarefa.md`).
