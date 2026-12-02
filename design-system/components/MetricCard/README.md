# MetricCard

Os cards de métricas no topo das listas: números do que a lista mostra, calculados pela API com o mesmo filtro.

## Estrutura
- Rótulo 12px em `text-muted`, com ⓘ para a definição.
- Valor em `title-section` ou maior.
- Linha opcional: a soma em R$, ou uma tag de variação ("+12,4% vs. mês anterior" em success, "3 em risco" em warn).

## Estados
- **Normal.**
- **Filtro que não acha nada:** contagens zeradas e média "—".
- **Card que a pessoa não lê:** "Restrito".
- **Carregando:** skeleton, só na primeira carga ou numa recarga acima de 200ms.
- **Falha:** "—" em todos, com "Não foi possível carregar os números." e "Tentar de novo".

## Regras
- O card não segue a aba da lista, só os filtros.
- "Cards" esconde e reordena os cards, como "Colunas" faz com as colunas.
- A definição no ⓘ diz exatamente o que entra e o que fica de fora (ex.: "As canceladas ficam de fora.").
- Usa a mesma leitura e a mesma regra de dado protegido da tela.
