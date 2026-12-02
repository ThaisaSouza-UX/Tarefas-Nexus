# PageHeader

O topo de cada tela: breadcrumb, título e, opcionalmente, um subtítulo ou as ações.

## Variantes
- **Com subtítulo:** uma linha sobre para que serve a tela.
- **Tela interna, com ação à direita:** Cancelar e Salvar, ou "Histórico", "Editar", "Mais ações" e a ação primária (ex.: "Mudar valor" no contrato).
- **Carregando:** skeleton na mesma altura, sem pulo de layout.

## Regras
- O título usa `title-page` (24/32, 700). É um por tela e recebe o foco ao trocar de tela.
- O breadcrumb começa em "Tela inicial", com ícone, e termina na página atual, sem link.
- "Mais ações" segue a ordem: movimentações, separador e o destrutivo por último.
- A ação primária fica por último, à direita. Nas telas com abas (ex.: Produtos), a ação da aba aberta fica no PageHeader.
