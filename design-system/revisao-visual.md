# Revisão visual

Revisão da página `dev.nestcrm.com.br/design-system` em 01/12/2026, feita com capturas de tela inteira, só no tema claro. São 13 pontos. Nenhum muda tokens: são correções de componente, de texto ou de dado de exemplo.

## Problemas visuais

| # | Onde | O que acontece | Correção sugerida |
|---|---|---|---|
| 1 | Formulários › Código OTP › "Código incorreto" | Os dígitos aparecem cortados ao meio nas caixas. | Conferir a altura da linha e o padding do InputOtp no estado inválido. |
| 2 | Ajuda › HelpSupport | Os dois cards lado a lado começam em alturas diferentes (cerca de 16px). | Alinhar a grade pelo topo (`align-items: start`) ou igualar o padding. |
| 3 | Formulário público de churn › motivo da saída | O radio fica centralizado no bloco de duas linhas, e não na linha do título. | Alinhar o radio à primeira linha, como nos outros grupos de opção. |
| 4 | Histórico › tela geral | A linha "Migração" está sem data em "Quando". A ordem decrescente começa em 20/10, acima de 22/10. | Toda alteração tem data. Revisar a ordenação do exemplo. |

## Inconsistências entre componentes

| # | Onde | O que acontece | Correção sugerida |
|---|---|---|---|
| 5 | Datas | O DateRangePicker usa `01/12/26 — 31/12/26` (ano com 2 dígitos e travessão). O campo "Datas" do Histórico usa `01/11/2025 - 01/12/2026`. | Usar um só padrão de intervalo. Sugestão: o do DateRangePicker em filtros e `dd/mm/aaaa` completo em formulários. Documentar a regra. |
| 6 | Rótulos | Formulários usam rótulo acima do campo. Filtros de toolbar usam rótulo flutuante na borda. | Documentar: rótulo flutuante só em filtros da toolbar, onde o rótulo sobe quando há valor. |
| 7 | Coluna de usuários | A tabela padrão mostra avatares. O exemplo da toolbar mostra nomes em texto. | Usar o UserAvatarGroup nos dois. |
| 8 | Ajuste de valor | Num lugar aparece "10% do preço do produto", noutro "10% do valor do contrato". | Escolher um texto. No contrato, a base é o preço do produto. Na OS, é o valor do contrato. Deixar isso explícito. |
| 9 | Nome de projeto | A Ajuda usa "MELI 1", o resto usa "MELI - 1". | Seguir "MELI - 1". |
| 10 | Erro da API | "(tabela 3000.00, ajuste 3500.00)" com ponto decimal. | Formatar como `R$ 3.000,00` antes de mostrar, ou a API devolver o texto já formatado. |

## Conteúdo desatualizado em relação ao PRD

| # | Onde | O que acontece | Correção sugerida |
|---|---|---|---|
| 11 | Tela Churns › cards | Ainda mostra "Offboardings com pendência" e "Taxa de reversão". | A decisão de 01/12/2026 tirou os dois. Os seis cards agora são: aguardando formulário, aguardando formalização, efetivam em 7 dias, revertidos e cancelados, ticket médio e tempo médio de casa. |
| 12 | Ajuda › HelpTree | "Ordens de serviço" aparece como "Em breve". | Já existem desde a v0.4.0. Tirar o selo. |

## Dados de exemplo e texto

| # | Onde | O que acontece | Correção sugerida |
|---|---|---|---|
| 13 | Vários pontos | Nomes repetidos na mesma linha ("Ana Souza, Ana Souza"). A OS /02 aparece "Atrasada" com vencimento em 10/12/2026, depois de hoje. Um contrato começa em 21/11/2026 com primeiro vencimento em 10/10/2026. "Permite atribuir usuários **a as** empresas". | Corrigir os mocks e trocar o texto por "às empresas". |

## Ainda não verificado

- O tema escuro.
- Os overlays em movimento (diálogo, gaveta, popover, toast).
- O formulário público na largura de 360px.
