# NestCRM Design System

O padrão visual e de escrita do NestCRM, o CRM interno da Mamba. Ele roda sobre PrimeVue 4 (Aura) com preset próprio: o arquivo `theme/tokens.ts` é a fonte única, e dele saem o preset do PrimeVue e as variáveis `--p-app-*`. **Nenhum componente recebe cor, altura, raio ou espaço fixo.**

Esta documentação foi montada a partir da página viva em `dev.nestcrm.com.br/design-system` (Desenvolvimento › Design System) e do código compilado do front, em 01/12/2026. Os valores são os do código. Quando os dois divergirem, vale o código, e esta página precisa ser atualizada.

## Princípios

1. **O dado vem primeiro.** O NestCRM é uma ferramenta de trabalho diária: listas densas, linhas de 56px, cinza puro e um único roxo para a ação. A cor de marca aparece pouco e sempre significa "faça isto aqui".
2. **Situação sempre com texto, nunca só com cor.** Toda tag diz o que é ("Em risco", "Atrasada"). O cadastro (Ativa, Inativa, Arquivada…) **nunca usa vermelho**: vermelho é só erro e ação destrutiva.
3. **Cada estado tem tela.** Vazio, carregando, falha, sem permissão ("Restrito"), registro alterado em outra aba: todo componente documenta os seus. Um estado vazio diz por que está vazio e oferece a saída.
4. **A API decide, a tela mostra.** Permissão, alcance da carteira, cálculo de situação ("Atrasada") e valores vêm prontos da API. A tela nunca faz conta de negócio nem esconde um botão para fingir segurança: mostra travado, com o motivo.
5. **Movimento curto.** No máximo 200ms. Entra em ease-out e sai mais rápido em ease-in. Com "reduzir movimento" ligado, tudo aparece e some de uma vez.
6. **Os dois temas são o mesmo produto.** Os tokens semânticos têm o mesmo nome no claro e no escuro. Valide sempre os dois.

## Escrita

O NestCRM fala português do Brasil, direto, com o vocabulário do time.

- **Rótulos em caixa de frase.** Exemplos: "Salvar alterações", "Nova tarefa", "Exportar CSV". Nunca use caixa alta.
- **Botão é verbo + objeto.** Escreva "Registrar retorno", não "Retorno"; "Tentar de novo", não "Erro".
- **Erro diz o que fazer.** Por exemplo: "Informe um e-mail válido, como nome@empresa.com.", "O período pode ter no máximo 12 meses." Sempre com ponto final, ícone e cor de erro, 4px abaixo do campo.
- **Mensagem fixa tem título e ação.** Por exemplo: título "Integração expira em 3 dias", ação "Reconecte o Mercado Livre para manter a sincronização."
- **Datas e números no formato brasileiro.** Datas como `dd/mm/aaaa`, valores como `R$ 2.700,00`, percentuais como `98,4%`. Em tabelas, use números tabulares.
- **Vazio é travessão.** Campo sem valor mostra "—", nunca "null", "0" ou espaço em branco.
- **Nomes do domínio.** Use "projeto" (o `project`), "empresa" (a company), "organização" (a organization), "ordem de serviço" (OS), "usuários do projeto". As pessoas vinculadas **nunca são "responsáveis"**: a função no projeto é só informativa.
- **Sem segredo na tela.** O código para o suporte aparece em mono (`IDENTITY_SERVICE_UNAVAILABLE`). Token, senha e ID interno nunca aparecem.
- **Código desconhecido aparece cru.** Se a API mandar uma situação nova que a tela não conhece, a tag mostra o código como veio (`suspended`, `at_risk`), em texto, sem cor. Nunca some.

## Fundamentos visuais

### Cor

- **Marca:** o roxo `brand-primary` (#4C10AD) e a escala dele (base-purple → darkest-navy). No escuro o primário passa para a escala `purple-dark-*`, porque o roxo do claro não tem contraste sobre fundo escuro.
- **Neutros:** cinza puro (sem tom azulado). `bg-app` é a página, `bg-surface` são os cards e tabelas, `bg-subtle` são as áreas recuadas.
- **Estados (severity):** success, info, warn e danger, cada um com `-bg` (tag), `-fg` (texto), `-soft` (mensagem fixa) e borda. Mais `neutral` e `contrast` (destaque máximo, como Super Admin).
- **Contraste medido nos testes:** texto 4,5:1 ou mais, borda de campo e foco 3:1 ou mais. Os pares no limite são `text-muted` sobre `bg-app` (4,5:1) e `warn-fg` sobre `warn-bg` (4,5:1). Não escureça esses fundos nem clareie esses textos.

Correspondência de cor das situações mais usadas:

| Significado | Severity | Exemplos |
|---|---|---|
| Ativo, pago, concluído com sucesso | success | Ativo, Paga, Revertido, Recuperado |
| Em andamento, aguardando terceiro | info | Onboarding, Pendente, Aguardando formulário |
| Precisa de atenção | warn | Em risco, Pausado (projeto), Atrasada, Aguardando formalização, Formalizado |
| Erro ou bloqueio | danger | Cancelado (cliente), Combinação inválida |
| Encerrado, inativo, histórico | neutral | Inativa, Arquivada, Finalizado, Churned, Efetivado, Cancelada (OS) |
| Destaque máximo | contrast | Super Admin, Novo |

### Tipografia

Satoshi (variável, 300–900) em tudo, com fallback do sistema. Mono só para código e teclas. São sete estilos: `title-display` 48/56, `title-page` 24/32, `title-section` 20/28, `title-card` 16/24, `body` 14/21, `label` 14/21 peso 500, `caption` 12/16. O corpo da aplicação é 14px. Números em colunas usam algarismos tabulares.

### Espaço, tamanho e forma

- **Espaçamento:** escala de 4px (`space-1` 4 … `space-14` 56).
  - Formulário: rótulo a 8px do campo, ajuda ou erro a 4px abaixo, campos a 16px um do outro, uma coluna de até 520px.
- **Controles:** três alturas (`control-sm` 32, `control-md` 40, `control-lg` 52). **Uma linha nunca mistura tamanhos.**
  - A área de toque é de 44px.
- **Tabela:** linha de 56px (compacta 40), cabeçalho de 40px.
- **Raios:** `radius-sm` 4 para teclas e caixa de seleção, `radius-md` 8 para campos, botões e tags, `radius-lg` 12 para cards, tabelas e menus, `radius-xl` 16 para diálogos e gavetas, `radius-full` para avatar, chip e progresso.
- **Elevação só no que flutua:** `shadow-overlay` para menus, popovers, diálogos e toasts, `shadow-side` para o menu lateral por cima do conteúdo. Card comum tem borda, não sombra.

### Movimento

| Tipo | Entra | Sai | Onde |
|---|---|---|---|
| Cor, fundo e borda | 150ms ease | 150ms ease | Hover, foco, troca de tema |
| Overlay ancorado | 120ms ease-out | 100ms ease-in | Popover, Select, MultiSelect, Menu |
| Dica | 100ms | 80ms | v-tooltip |
| Diálogo | 160ms | 120ms | Dialog, ConfirmDialog, com a máscara |
| Gaveta | 200ms | 160ms | Drawer, com a máscara |
| Toast | 200ms | 150ms | Toast |
| Mensagem | 150ms | 120ms | Message que aparece e fecha |
| Entrada de conteúdo | 150ms ease-out | — | Troca de tela, chips dos filtros (`nc-reveal`) |

As variáveis CSS são `--p-app-motion-<tipo>-*`. As camadas (z-index) são: fixo 10, dropdown 1000, gaveta 1100, diálogo 1200, toast 1300.

## Iconografia

- **Biblioteca:** **Solar**, estilo *Linear* (480 Design, licença CC BY 4.0), registrada em `theme/icons.ts`. São 135 ícones nomeados pelo **significado**, não pelo desenho: `changeStatus` é o `refresh-circle`, `churn` é o `logout-2`.
- **Uso:** nos templates, `<AppIcon name="search" :size="16" />`. Em props do PrimeVue, `:icon="icon('add')"`. Os ícones internos do PrimeVue (seta do Select, check, ordenação, fechar, paginação) também são Solar, trocados no build.
- **Tamanhos:**
  - 14px: separador, marca, remover chip;
  - 16px: controles;
  - 20px: navegação e mensagens;
  - 24px: estado vazio.
- **Ícone com "Escolha":** foi escolhido pelo significado, sem desenho próprio na documentação. Antes de criar um ícone novo, procure um significado que já existe.
- **Botão só com ícone:** sempre tem nome acessível e dica (tooltip).

## Marca

O símbolo é um "N" em quatro faces com degradê roxo. Use as versões do jeito que a página viva mostra:

- **Wordmark clara** (`nestcrm-wordmark-light-V2.svg`): menu, header e login no tema claro.
- **Wordmark escura:** fundo escuro, com "CRM" em `purple-dark-300`.
- **Só o símbolo:** menu recolhido e header abaixo de 480px.
- **Símbolo monocromático:** uma máscara na cor `--p-app-brand-symbol`, sobre o painel do login.
- **Favicon:** `favicon.svg` (16 e 32px), `favicon.ico` e `apple-touch-icon.png`.

O símbolo está no grupo de assets **Marca**.

## Padrões de tela

- **Moldura:** menu lateral (abre e fecha com Ctrl+B), busca global (Ctrl+K), atalhos (?) e alternância de tema no header.
- **PageHeader:** breadcrumb, título (`title-page`) e, opcionalmente, uma linha de subtítulo ou as ações à direita. A ação primária fica por último, à direita.
- **Listas:** todas usam a EntityTable, com o mesmo formato:
  - abas de visualizações salvas (Padrão, favoritas, públicas);
  - pesquisa, filtro "Usuários do projeto" e drawer de filtros com contagem;
  - "Colunas" para reordenar e fixar;
  - paginação no servidor;
  - "Exportar CSV";
  - cards de métricas no topo, quando a tela tiver.
- **Coluna protegida:** sem a permissão, a célula mostra "Restrito", a coluna não ordena e o CSV também exporta "Restrito".
- **Célula acionável:** a ação que muda o dado de uma coluna fica na própria célula (uma ação abre direto, duas ou mais abrem um menu). O menu "Ações" da linha fica só com o que é do registro inteiro. Quem não pode agir vê só o dado, sem controle desabilitado.
- **Detalhe:** gaveta lateral (420, 560 ou 960px) ou tela com "Fatos" (rótulo à esquerda, valor à direita) e o Histórico em painel lateral.
- **Histórico:** uma frase por alteração ("Ana Lima tirou Bruno Costa da equipe do projeto Site"), com o antes e o depois de cada campo.

## Para os próximos módulos (Tarefas e Eventos)

O que já existe e deve ser reaproveitado:
- EntityTable com visualizações;
- gaveta de 560px;
- DateRangePicker;
- célula acionável para a situação;
- UserAvatarGroup para pessoas;
- card de métrica ("Tarefas atrasadas" já aparece como exemplo);
- toasts "Tarefa criada" e "Tarefa concluída";
- botão "Nova tarefa".

**Ainda não existe** e precisa ser proposto: um ícone dedicado de tarefa ou checklist e um componente de agenda ou calendário além do seletor de datas.

## Pendências conhecidas

A revisão visual de 01/12/2026 encontrou pontos a corrigir na página viva. Eles estão na [revisão visual](analises/revisao-visual-2026-12-01.md). As demais análises, como a de [tipografia e escalas](analises/tipografia-e-escalas-2026-12-08.md), estão em [`analises/`](analises/README.md).
