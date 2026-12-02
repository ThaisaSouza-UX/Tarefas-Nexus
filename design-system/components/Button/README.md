# Button

O botão de ação do NestCRM, sobre o Button do PrimeVue, em seis variantes, da mais para a menos destacada.

## Variantes
- **Primário:** a ação principal da área. Use **uma por área**, por último, à direita.
- **Secundário** (`severity="secondary" outlined`): Cancelar e ações de apoio.
- **Fantasma** (`severity="secondary" text`): ações discretas na barra, como "Colunas".
- **Texto e link:** "Ver detalhes" e "Abrir ficha". O link é sublinhado e usa a cor `link`.
- **Destrutivo:** preenchido (`danger-solid`) para "Excluir conta" no diálogo de confirmação, ou contornado em `danger-fg` para "Remover".

## Tamanhos
- 40px (`control-md`) em toda a aplicação.
- 32px (`control-sm`) em popovers e rodapés de overlay.
- 52px (`control-lg`) na autenticação.
- A área de toque mínima é de 44px.

## Estados
Padrão, hover (`primary-hover`), pressionado (`primary-active`), foco (anel `focus-ring`), carregando (ícone girando e texto "Salvando…", o botão fica desabilitado) e desabilitado (`disabled-bg` e `disabled-fg`).

## Regras
- O texto é verbo + objeto, em caixa de frase.
- O botão só com ícone tem `aria-label` e dica. O selo de contagem (ex.: filtros aplicados) fica no canto superior direito.
- Rodapé de formulário: Cancelar (secundário) e depois Salvar alterações (primário).
- Barra de página: Exportar CSV (secundário) e depois a ação de criar (primário, com ícone `add`).
