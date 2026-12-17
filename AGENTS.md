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
- Documentos organizados por feature em `features/<feature>/` (`tarefas`, `eventos`, `automacoes`, `pipelines`), cada uma com `prd/`, `propostas/`, `pesquisa/`, `revisoes-ux/` e um `README.md` de índice. O que vale para o projeto todo fica em `geral/` (análise do projeto, mudanças no PRD principal). Documento novo vai para a pasta da feature, não para `_bmad-output/`.
- Como o NestOps funciona hoje: `features/tarefas/_privado/nestops/00-estrutura-atual-nestops.md` e `01-investigacao-codigo-nestops.md`.
- Módulo de Eventos: não tem tela própria no protótipo. Usa a lista genérica `NvEntity` (rota `eventos`) e o detalhe `NvRecord`, com os dados da entidade `eventos` em `nestops-data.js`. Como `REC_META` não tem `eventos`, o detalhe de um evento não tem configuração. Eventos também aparece em Pipelines, no vínculo da tarefa (Tarefas), no agrupamento do To do e nos campos "Último evento", "Categoria evento" e "Ingressos" do lead.
- Propostas em discussão: `features/<feature>/propostas/` (por exemplo, `features/tarefas/propostas/tarefas-filhas.md`: pedir parte do trabalho cria uma tarefa filha). Não são decisões; o PRD só muda com aprovação.
- Revisões de usabilidade (Sally, BMad): `features/tarefas/revisoes-ux/` e `features/eventos/revisoes-ux/`. A de Eventos está em rascunho, parada na abertura.

## Repository

- Remoto: `https://github.com/ThaisaSouza-UX/Tarefas-Nexus.git`, branch `main`. O repositório é **público**.
- Ficam fora, pelo `.gitignore`: `NestCRM-Prototype/` e `_ds/` (dados reais de clientes e participantes), `features/*/_privado/` (capturas e textos do NestOps e transcrições de entrevistas, com clientes, leads e contas reais) e `design-system/fonts/` (a licença da Satoshi não permite redistribuir).
- `features/tarefas/nestops/` é a cópia pública dos dois documentos de `features/tarefas/_privado/nestops/`: clientes trocados por exemplos fictícios, sem o domínio e sem os endereços de API do NestOps, e sem as capturas. A fonte de verdade continua em `_privado/`: quando ela mudar, refaça a cópia com o mesmo cuidado.
- Nunca faça commit de nomes de clientes, sellers, leads, contas ou participantes reais. Em textos que vão para o repositório, use exemplos fictícios.
- Autor dos commits, configurado só neste repositório: `ThaisaSouza-UX` com o e-mail `noreply` do GitHub, nunca o e-mail pessoal.

## Conventions that differ from defaults

- Não copie os padrões visuais do protótipo (PrimeIcons, cores fixas, detalhe em modal): o design system pede ícones Solar via `AppIcon`, os tokens do preset e uma gaveta de 560px para o detalhe.
- Na tarefa, "Responsável" é a pessoa responsável por ela e mantém esse nome, apesar da regra do design system; a equipe do projeto continua "usuários do projeto", nunca "responsáveis".

<!-- /bmad:context -->
