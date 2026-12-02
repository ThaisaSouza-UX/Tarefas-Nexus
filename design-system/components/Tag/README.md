# Tag

O selo de situação: 24px de altura (28px no tamanho grande), texto 12/700, com ponto opcional.

## Uso
- Mostra a situação de um registro, **sempre com texto**. A cor só reforça.
- A severity segue a tabela do README: success, info, warn, danger, neutral e contrast.
- Componentes de domínio montam a tag a partir do código da API: `RegistryStatusTag` (cadastro), `ServiceOrderStatusTag` (OS), `ChurnStatusTag` (churn).
- **O cadastro nunca usa vermelho.** Ativa e Ativo são success, Pausado é warn, e Inativa, Arquivada, Finalizado e Churned são neutral.
- Um código que a tela não conhece aparece cru, em texto, sem fundo (`suspended`).
- Numa tabela, a tag fica junto do dado (ex.: "Coordenador" + "Combinação inválida").

## Não use
- Tag como botão. Para agir sobre a situação, use a célula acionável (CellAction).
- Mais de uma cor de destaque na mesma linha de tabela.
