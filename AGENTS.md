<!-- bmad:context -->
<!-- Verificado em 2026-12-02; repositório ainda sem commits (sem SHA). Gerido por bmad-project-context; edições dentro deste bloco são substituídas no refresh. Mantenha o que quiser preservar fora dos marcadores. -->

## NestCRM — design de produto

Espaço de design de produto do NestCRM, o CRM interno da Mamba. Não é o código do app: aqui ficam o PRD, o protótipo do time (HTML com Vue 3 e PrimeVue pelo CDN), a documentação do design system e as análises dos módulos Tarefas e Eventos (`v0.10.0`). Responda em português do Brasil.

## Policy

- Nunca crie nem altere telas (no protótipo, no Figma ou em páginas publicadas) sem pedido explícito; até lá, entregue análise, fluxo e estrutura em texto.
- `NestCRM-Prototype/` é só leitura: é o protótipo do time. Quando uma tela for pedida, pergunte onde ela deve ficar em vez de editar esses arquivos.
- Toda UI segue só o design system do NestCRM tirado de dev.nestcrm.com.br/design-system e documentado em `design-system/` (`README.md`, `tokens.json`, `components/`). Não use `_ds/` nem `handoff/` como referência.
- Antes de alterar o PRD, liste o que muda (seção, texto atual e texto proposto) e espere a aprovação; nunca edite o PRD direto.

## Where things are

- PRD: `NestCRM-Prototype/00-nestcrm-prd.md`. O escopo por versão está na §6.
- Protótipo: abra `NestCRM-Prototype/NestCRM PrimeVue - Kauan.dc.html`. As telas estão em `nestops-*.js`.
- Módulo de Tarefas: a base é a tela Tarefas (`NvTarefas`, em `NestCRM-Prototype/nestops-screens.js`), com os dados `TASKS`, `PRIO` e `STAGE` em `nestops-app.js`. O escopo atual é só a tarefa avulsa.
- `NestCRM-Prototype/nestops-todo.js` (To do List) copia o Calendário do NestOps. Fica fora do escopo atual: mantenha a tarefa avulsa compatível com um espelhamento futuro entre as duas telas.
- Como o NestOps funciona hoje: `modulo-tarefas/00-estrutura-atual-nestops.md` e `01-investigacao-codigo-nestops.md`.

## Conventions that differ from defaults

- Não copie os padrões visuais do protótipo (PrimeIcons, cores fixas, detalhe em modal): o design system pede ícones Solar via `AppIcon`, os tokens do preset e uma gaveta de 560px para o detalhe.
- Na tarefa, "Responsável" é a pessoa responsável por ela e mantém esse nome, apesar da regra do design system; a equipe do projeto continua "usuários do projeto", nunca "responsáveis".

<!-- /bmad:context -->
