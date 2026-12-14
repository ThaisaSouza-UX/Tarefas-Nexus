---
title: "Aplicação do design system: tipografia e escalas"
template: ux-audit
category: ux-audit
status: draft
created: "2026-12-08"
sources:
  - "design-system/README.md, tokens.json e components/"
  - "Canvas Tarefas, versão 1796755553-1bc9: Main, Gaveta, NovaTarefa, Eventos, Automacoes, Pipelines"
  - "NestCRM-Prototype/ (só leitura): nestops-*.js, nestcrm-theme.js e a página principal"
  - "dev.nestcrm.com.br/login (estilos computados no navegador)"
---

# Aplicação do design system: tipografia e escalas

Somente análise: nenhuma tela, token ou componente foi alterado.

## Resumo

- **O canvas acerta os tamanhos e erra os pesos.** Os tamanhos fixos são só 12, 14, 16, 20 e 24px. Mas o mesmo papel aparece com pesos diferentes de uma tela para outra.
- **O protótipo do time não segue a escala.** São 34 valores de tamanho, e 45% das declarações ficam abaixo de 12px.
- **Parte do problema é do próprio DS.** Faltam estilos para usos comuns (valor de métrica, cabeçalho de tabela, texto em destaque, telas pequenas), e os previews dos componentes usam tamanhos fora da escala.

| Onde | Tipografia | Espaço e raio | Alturas |
|---|---|---|---|
| Canvas (6 telas) | Boa nos tamanhos, irregular nos pesos | Na escala | Várias fora dos tokens |
| Protótipo do time | Fora da escala | Fora da escala | Fora dos tokens |
| Previews do DS | Alguns tamanhos fora | Quase tudo em token | Alguns valores sem token |
| App vivo (só o login) | Quase tudo na escala | Não avaliado | Botão em 52px, como o token |

## Como foi medido

- **Canvas e protótipo:** contagem das declarações no código. Contagem de declaração não é contagem de elementos na tela.
- **Previews do DS:** leitura do CSS de `components/*/preview.html`.
- **App vivo:** só a tela de login. A página `/design-system` pede acesso e redirecionou para o login.
- **Não avaliado:** telas internas do app, zoom de 200%, preferência de tamanho de fonte do navegador e teste com pessoas.

## Escala de referência

| Estilo | Tamanho / linha | Peso | Uso |
|---|---|---|---|
| `title-display` | 48 / 56 | 700 | Autenticação e marca |
| `title-page` | 24 / 32 | 700 | Título da tela |
| `title-section` | 20 / 28 | 600 | Seção, diálogo e gaveta |
| `title-card` | 16 / 24 | 600 | Card e grupo de campos |
| `body` | 14 / 21 | 400 | Texto e células |
| `label` | 14 / 21 | 500 | Rótulo, menu e botão |
| `caption` | 12 / 16 | 400 | Ajuda e legenda |
| `tag` | 12 / 16 | 700 | Tag e contagem |
| `code` (mono) | 12 / 16 | 400 | Código e tecla |

Outras escalas: espaço em múltiplos de 4px (4 a 56), raio 4 / 8 / 12 / 16 / total, controles 32 / 40 / 52, toque 44, linha de tabela 56 (compacta 40).

## Canvas (Tarefas, Eventos, Automações, Pipelines)

### O que está certo

- Satoshi em tudo, com fallback do sistema; mono só em código e teclas.
- Tamanhos na escala. A única exceção é o código dentro das Anotações (`.92em`, cerca de 13px).
- Nenhuma caixa alta e nenhum espaçamento entre letras.
- `gap` só em 4, 8, 12, 16, 24 e 32px. Raios só em 4, 8, 12, 16 e total.
- Números tabulares em prazos, IDs, contadores e métricas.
- A gaveta, o título da tela e o corpo seguem o DS.

### Achados

Gravidade: **Alta** quebra a hierarquia ou se repete em várias telas; **Média** é inconsistência visível; **Baixa** é acabamento.

| # | Gravidade | Achado | Onde | Recomendação |
|---|---|---|---|---|
| T1 | Alta | Título de card e de seção (16px) com peso 700 em umas telas e 600 em outras | 700 em Eventos, Automações e Pipelines (`.sech h3`, `.fsec h3`, `.empty h2`, `.anome`, `.pch h2`); 600 em Tarefas e gavetas | 600, como `title-card` |
| T2 | Alta | Título de gaveta e diálogo (20px) com o mesmo desencontro | 700 em Eventos, Automações e Pipelines (`.dh h2`, `.dlg h2`, `.mdh h2`); 600 em Gaveta e NovaTarefa | 600, como `title-section` |
| T3 | Alta | Cabeçalho de tabela em dois estilos | 14/600 na lista de Tarefas (`.row.head`); 12/700 em Eventos, Automações e Pipelines | Um estilo só (proposta: 12/16 700) |
| T4 | Média | 12px aparece em quatro pesos: 400, 500, 600 e 700. O DS só tem 400 e 700 | Chips, contadores, selos, links curtos | Ficar com 400 (legenda), 500 (rótulo curto) e 700 (tag); trocar o 600 |
| T5 | Média | 14px em 600 e 700, que não existem no DS | Links (`.lnk`), pastas, cliente no card do quadro (`.kcli`), nomes em opções | Link em 500; destaque em 600, se o DS criar `body-strong` |
| T6 | Média | 30 regras usam o atalho `font:` sem altura de linha (27 em 14px e 3 em 12px). O atalho volta a linha para `normal` | Botões de menu, abas, campos, itens de popover | Escrever sempre `14px/21px` ou `12px/16px` |
| T7 | Média | Valor de métrica em três tamanhos | 24px nos cards de Tarefas e Eventos; 20px em `.kpi b` (Eventos); 16px dentro da gaveta | 24/32 no card; 20/28 em resumo dentro de gaveta |
| T8 | Baixa | Alturas de linha soltas em texto de 12px: 18, 20, 21, 22 e 24px | `.ptag`, `.gtx a`, `.tta`, `.hist .when`, `.t`, `.alab` | 16px; na tag, centralizar com flex em vez de `line-height` |
| T9 | Média | Alturas fora de `control-sm/md/lg`: 28, 30 e 36px em controles, 18 a 22px em selos e botões pequenos | `.fchip`, `.ntask`, `.nfadd` (28); `.dc .dnum` (30); `.ein`, `.nsq` (36) | Campos e botões em 32 ou 40; definir token para chip e botão de ícone compacto |
| T10 | Baixa | Valores escritos direto no CSS; não há variável de tipo, espaço ou raio | As seis telas | Depende do DS publicar esses tokens como variáveis |

Os pesos acima foram contados por regra de CSS: em regras com tamanho declarado, 16px tem peso 700 em 9 e 600 em 4; 20px tem 700 em 5 e 600 em 5.

### Telas pequenas (até 720px)

O DS não define escala para telas pequenas. O canvas criou a sua:

| Papel | Desktop | Até 720px |
|---|---|---|
| Título da tela e valor de métrica | 24 / 32 | 20 / 28 |
| Título de gaveta e diálogo | 20 / 28 | 16 / 24 |
| Campos de formulário | 14 | 16 (evita o zoom automático no iPhone) |

A regra é coerente e vale a pena levar ao DS. Falta conferir se o `.kpi b` de Eventos (16px no celular) deve acompanhar o valor de métrica (20px).

## Protótipo do time

O protótipo é só leitura e não deve servir de modelo visual. Os números mostram o tamanho da distância.

| Medida | Protótipo | DS |
|---|---|---|
| Valores de `font-size` | 34 (de 7,5 a 38px, com meios pixels) | 7 tamanhos |
| Declarações na escala | 115 de 544 (21%) | — |
| Declarações abaixo de 12px | 243 de 544 (45%) | Mínimo de 12px |
| Mais usados | 11px (103), 12px (85), 12,5px (73), 13px (59) | 14px é o corpo |
| Pesos | 400, 500, 600, 700, 800 (700 e 600 dominam) | 400 a 700 |
| Caixa alta | 33 declarações | Nunca |
| Valores de `gap` | 27 | Múltiplos de 4 |
| Valores de `border-radius` | 26 | 5 |
| Fonte | Não declara Satoshi nos arquivos lidos; usa `inherit` e, em dois pontos, Inter | Satoshi |

**Impacto no handoff:** quem copiar uma tela do protótipo leva texto de 9 a 11px, difícil de ler numa ferramenta usada o dia todo.

## Dentro do próprio design system

| # | Gravidade | Achado | Recomendação |
|---|---|---|---|
| D1 | Média | O `README.md` fala em sete estilos; o `tokens.json` tem nove (faltam `tag` e `code` no texto) | Corrigir o README |
| D2 | Média | O preview do MetricCard usa 22/28, fora da escala; o README do componente diz "`title-section` ou maior" | Fixar 24/32 |
| D3 | Média | Iniciais de avatar em 10px (UserAvatarGroup e EntityTable) e selo de contagem em 10px | 12px, ou registrar a exceção |
| D4 | Baixa | 18px no ícone de Message e no avatar de 56px; 22px no ícone de EmptyState, onde o README pede 24px; raio de 9px no selo | Alinhar aos tokens |
| D5 | Baixa | Botão com `14px/1`, e não 14/21 | Usar 14/21 |
| D6 | Média | A tag tem 24px (28 no tamanho grande), sem token de altura; os previews usam 22 e 24px | Criar `tag-height` |
| D7 | Média | O DS não diz o peso do cabeçalho de tabela, nem tem estilo para valor de métrica, texto em destaque ou telas pequenas | Ver a proposta abaixo |

## App vivo (tela de login)

| Elemento | Medido | DS | Situação |
|---|---|---|---|
| Fonte | Satoshi carregada | Satoshi | Certo |
| Título de marca | 48/56 700 | `title-display` | Certo |
| Subtítulo e aviso | 14/21 e 12/16 | `body` e `caption` | Certo |
| Título "Entre na sua conta" | 24/**30** 700 | `title-page` 24/32 | Diverge |
| Texto do botão grande | **16px**/normal 500 | `label` 14/21 | Diverge ou falta documentar |
| Texto da marca | 20/28 **400** | `title-section` é 600 | Estilo não documentado |
| Rodapé | 12/**18** | `caption` 12/16 | Diverge |

O `html` do app tem 14px. Assim, 1rem vale 14px, e não 16px: vale conferir isso antes de converter qualquer valor para rem.

## Proposta para o DS

São sugestões para o time do DS decidir. Nada foi aplicado ao `tokens.json`.

| Estilo novo | Tamanho / linha / peso | Resolve |
|---|---|---|
| `metric` | 24 / 32 / 700, tabular | T7, D2 |
| `table-header` | 12 / 16 / 700 | T3, D7 |
| `caption-strong` | 12 / 16 / 500 | T4 |
| `body-strong` | 14 / 21 / 600 | T5 |
| `label-lg` (se o botão grande for mesmo 16px) | 16 / 24 / 500 | Login |

Também: registrar a escala até 720px, e publicar tipo, espaço, raio e alturas como variáveis CSS.

## Regras rápidas para novas telas

1. Só 12, 14, 16, 20, 24 e 48px.
2. O peso vem do papel: títulos de tela 700, de seção e card 600, rótulo e botão 500, corpo 400, tag 700.
3. Todo tamanho vem com a altura de linha da tabela de referência.
4. Nunca caixa alta, nunca abaixo de 12px.
5. Espaço em múltiplos de 4; raio 4, 8, 12, 16 ou total.
6. Uma linha usa uma só altura de controle: 32, 40 ou 52.

## Ordem sugerida

1. Unificar os pesos de título e o cabeçalho de tabela no canvas (T1, T2, T3).
2. Completar a altura de linha e padronizar o valor de métrica (T6, T7).
3. Corrigir o README e os previews do DS (D1 a D6).
4. Levar a proposta de estilos e a escala de telas pequenas ao time do DS.
5. Ajustar alturas de controle e pesos de 12 e 14px (T4, T5, T8, T9).

## Decisões em aberto

1. O cabeçalho de tabela fica em 12/700 ou 14/600?
2. O botão grande usa 16px de propósito?
3. Iniciais de avatar podem ser uma exceção de 10px?
4. A escala de telas pequenas do canvas vira regra do DS?
