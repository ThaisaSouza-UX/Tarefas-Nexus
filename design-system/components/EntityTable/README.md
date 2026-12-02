# EntityTable

A tabela padrão de toda lista do NestCRM. A paginação, a ordenação e a busca acontecem no back-end (lazy). Tem cabeçalho agrupado, seleção, exportação, configuração de colunas, rolagem horizontal no topo e skeleton.

## Partes
- **Abas de visualização** acima: Visualização Padrão (com o ponto quando há mudança não salva), favoritas e públicas, com "×" para tirar das abas.
- **Toolbar:**
  - pesquisa;
  - filtro "Usuários do projeto" (botão com ícone de pessoas);
  - seletor de visualização;
  - Filtros (gaveta, com o número de filtros aplicados);
  - Colunas (reordenar e fixar);
  - Salvar visualização e Redefinir visualização;
  - Exportar CSV à direita.
- **Chips** de "Filtros aplicados" abaixo da toolbar.
- **Cabeçalho** em `table-header-bg`, 40px, com a ordenação nas colunas ordenáveis.
- **Linhas** de 56px, com hover em `hover`. As tags ficam junto do dado. As pessoas aparecem no UserAvatarGroup.
- **Rodapé:** "1–25 de 137", itens por página (10, 25, 50) e paginação com a página atual em `highlight-bg`.

## Estados
Carregando (skeleton das linhas), vazio ("Nenhum registro encontrado", com "Revise a pesquisa ou os filtros aplicados."), falha (StatusPanel dentro da tabela, com "Tentar de novo") e coluna protegida ("Restrito": não ordena e o CSV exporta "Restrito").

## Regras
- A ação sobre uma coluna fica na célula (CellAction). O menu "Ações" (⋯) fica só com o que é do registro inteiro.
- A Padrão de cada tela vem do catálogo da API. Um filtro que a pessoa não pode usar sai, com aviso.
- Os filtros sempre se somam (E).
