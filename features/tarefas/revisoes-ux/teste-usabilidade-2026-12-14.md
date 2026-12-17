---
title: "Teste de usabilidade — Pausar tarefa recorrente, tags de situação e filtros (Tarefas)"
template: ux-audit
category: ux-audit
status: draft
created: "2026-12-14"
sources:
  - "Canvas Tarefas, versão 1797265706-bff6, aberto no Chrome (janela de 1242 × 575 px, tema claro)"
  - "features/tarefas/propostas/pausa-de-tarefa-recorrente.md"
---

# Teste de usabilidade — Pausar tarefa recorrente

Navegação real no canvas, feita pela Sally como uma pessoa que usa a tela pela primeira vez. **Não é teste com usuários**: é uma avaliação de uma só pessoa avaliadora. Nada foi alterado nos arquivos do canvas durante o teste. Os dados do navegador mudaram: a tarefa #3040 ficou pausada (para voltar, abra o detalhe e use Reabrir tarefa no menu ⋯, ou limpe os dados do site).

## O que foi percorrido

1. Lista de "Minhas tarefas", troca de pipeline, busca por uma tarefa recorrente.
2. Detalhe da #3040: botão "Pausar tarefa", dropdown, "Pausar somente dessa vez" até a confirmação.
3. Lista e Quadro depois da pausa; filtro "Tag de situação".
4. Detalhe da #3043: "Tirar da recorrência" até o dialog de alerta, sem confirmar.
5. Esc com o dialog aberto.

**Não testado:** teclado e leitor de tela, larguras abaixo de 1242 px, tema escuro, arrastar para a coluna Cancelada, confirmar "Tirar da recorrência", "Voltar a repetir" em Automações, Calendário e Resumo.

## O que funcionou

- O botão "Pausar tarefa" com seta é encontrado de imediato no detalhe, e o dropdown abre as duas opções com "Tirar da recorrência" em vermelho.
- Os dois dialogs são curtos. O botão de confirmar fica desabilitado até escolher o motivo.
- No Quadro, a tag "Pausada" aparece em cinza no cartão da coluna Cancelada, ao lado de "ADS", e é legível.
- O seletor de pipeline escolhe um só (marcador de rádio, contagem de abertas e dica "Escolha o pipeline que quer ver.").
- A Lista sem a linha de cabeçalhos ficou mais limpa. O painel Filtros tem a seção "Tag de situação" no lugar esperado.

## Problemas, por gravidade

São 14 problemas: 1 crítico (já corrigido), 3 altos, 8 médios e 2 baixos. Os números T1 a T14 seguem a ordem em que apareceram no teste.

### Crítica

| # | Problema | O que se viu |
|---|---|---|
| T1 | **O filtro "Tag de situação" não acha nada.** **Corrigido em 14/12 e conferido no navegador.** | Com a #3040 pausada, "Pausada" mostrava contagem 0 e o Quadro só "Nenhuma tarefa encontrada". A causa: as contagens, o aviso de vazio e os grupos do Quadro usavam a lista sem as canceladas. Agora a contagem é 1, a Lista mostra a tarefa e o Quadro abre o grupo com a coluna Cancelada. |

### Alta

| # | Problema | O que se viu |
|---|---|---|
| T2 | **A tag "Pausada" some na Lista.** **Corrigido em 14/12 e conferido:** a Lista mostra o chip único "Cancelada · Pausada" na coluna Situação, e a tag deixou a coluna de tags. A tag "ADS" ainda aparece como "A…" nessa largura. | Em 1242 px a linha mostra "P…" e "A" (de "ADS"). A tag é o único sinal de que a tarefa foi pausada e não cancelada. A regra de largura que fiz usa a janela, não a coluna. |
| T3 | **"Pausar" leva a "Cancelada".** **Corrigido em 14/12 e conferido:** o aviso tem o botão Desfazer (10 segundos) e o detalhe da tarefa pausada mostra o botão Reabrir tarefa. A palavra "Pausada" foi mantida. | O detalhe mostra "Cancelada · Pausada" e o prazo "· cancelada". A palavra "pausar" promete voltar; o único caminho é "Reabrir tarefa" no menu ⋯, e o aviso (toast) não diz isso nem tem Desfazer. |
| T4 | **Nada diz que a tarefa é recorrente.** **Corrigido em 14/12 (versão simples) e conferido:** ícone de repetição ao lado do título na Lista, chip "Repete" no cartão do Quadro e no cabeçalho do detalhe, com dica "Tarefa recorrente · <nome da automação>"; o botão "Pausar tarefa" também ganhou uma dica. Sem a frequência, porque as tarefas de exemplo não têm automação ligada. | Na Lista, no Quadro e no detalhe não há marca de repetição; só aparece "Pausar tarefa" no lugar de "Cancelar tarefa". A pessoa não sabe por que o botão mudou nem o que "recorrência" significa para ela (só o histórico menciona a automação). |

### Média

| # | Problema | O que se viu |
|---|---|---|
| T5 | **Os motivos são os do cancelamento.** | Tanto em "Pausar somente dessa vez" quanto em "Tirar da recorrência" as opções são "Pedido retirado", "Perdeu o sentido", "Duplicada", "Outro motivo". "Perdeu o sentido" não combina com pular só uma vez. |
| T6 | **O dropdown não explica o efeito.** | As duas linhas são só o nome da ação. O que acontece com a tarefa e com as próximas só aparece no dialog seguinte. |
| T7 | **O alerta não diz o que está sendo removido (a testar).** | O texto é só "Somente o administrador poderá incluir novamente na recorrência." Não nomeia a conta nem a automação, e não diz que esta tarefa vai para Cancelada. Foi decisão sua deixar assim; vale confirmar com pessoas se entendem. |
| T8 | **As tarefas de exemplo ficam num pipeline que não abre por padrão.** | O canvas abre em Customer Success; as recorrentes estão em Operações (11 em aberto). Em um pipeline por vez, uma pessoa com tarefas em três pipelines não vê as recorrentes sem trocar. A contagem de "Minhas tarefas" muda a cada pipeline (4, 15, 14) e o número da barra lateral não acompanha. |
| T9 | **A Lista se contradiz quando só há canceladas.** | A mensagem "Nenhuma tarefa encontrada" aparecia acima da tarefa cancelada, que continuava listada logo abaixo. (Corrigido junto com T1.) |
| T10 | **No Quadro, Cancelada fica fora da tela.** | Em 1242 px o quadro rola na horizontal e a 4ª coluna só aparece depois de rolar. A dica "Arraste para Cancelada para cancelar" convida a cancelar, e o arraste ignora o "Pausar tarefa". |
| T11 | **A Lista exige rolagem horizontal em 1242 px.** **Corrigido em 14/12 e conferido em 1242, 768 e 400 px:** abaixo de 1060 px de largura da própria lista, cada linha vira duas (título em cima; responsável, situação, prazo e comentários embaixo) e os cabeçalhos dos grupos quebram linha, sem cortar "x/y concluídas". Sem os cabeçalhos de coluna, a data continua sem rótulo de "prazo". | A barra de rolagem aparece, o título do grupo corta ("0/1 conclu…") e a coluna de comentários fica à direita. Sem os cabeçalhos, a data não diz que é prazo. |
| T12 | **Esc com o dialog aberto saiu do protótipo (a confirmar).** | A tela ficou cinza em vez de fechar o dialog. Pode ser do reprodutor do canvas e não do app. |

### Baixa

| # | Problema | O que se viu |
|---|---|---|
| T13 | **Dados de exemplo incoerentes (meu erro).** | O canvas considera "hoje" como 02/12, então a #3040 (prazo 16/12) mostra "em 14 dias" e "Criada em hoje, 07:00" com início em 14/12. |
| T14 | **Texto solto no detalhe.** | Em tarefa sem tags aparece "Sem tags" e logo abaixo o fragmento "· as tags são ADS de produtos, Promoções e Envio Fulfillment". |

## Ordem sugerida

1. **Altos (T2, T3, T4):** decidir a tag legível (tag sempre inteira, ou texto na coluna Situação: "Cancelada · Pausada"), a linguagem ("Pausada" ou "Pulada") e uma marca de repetição na tarefa.
2. **Médios de conteúdo (T5, T6, T8):** motivos próprios, descrição curta no dropdown e as tarefas recorrentes de exemplo no pipeline de abertura.
3. **Médios de layout (T10, T11):** coluna Cancelada e colunas da Lista em larguras menores.
4. **A testar com pessoas (T7, T12):** o texto do alerta e o Esc.
5. **Baixos (T13, T14):** limpeza dos dados de exemplo e do texto solto.

## Próximo teste com pessoas

Tarefa 1: "Hoje você não vai fazer a revisão de ADS desta semana, mas quer continuar recebendo as próximas." Tarefa 2: "Esta conta não precisa mais dessa revisão." Observar: se escolhe sozinha a opção certa, o que espera ver depois, e se acha a tarefa pausada de volta.
