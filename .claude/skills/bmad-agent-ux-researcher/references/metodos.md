# Métodos de pesquisa — guia da Lia

Para cada método: quando usar, como preparar, como conduzir, como analisar e o que ele **não** responde. Escolha o mais barato que responde à pergunta.

## Escolha do método

| Pergunta | Método | Não responde |
|---|---|---|
| Por que as pessoas fazem isso? Qual o contexto? | Entrevista, indagação contextual, diário | Quantas pessoas fazem |
| Elas conseguem usar? Onde travam? | Teste de usabilidade (moderado ou não) | Se vão adotar no dia a dia |
| Quantas / com que frequência / quanto? | Survey, análise de uso | O motivo por trás do número |
| Como agrupam e nomeiam as coisas? | Card sorting (aberto/fechado) | Se encontram o item na tela |
| Encontram o item na navegação? | Teste de árvore | Como se comportam na tela real |
| A versão A é melhor que a B? | Teste A/B | Por que uma ganhou |
| O que o mercado já faz? | Análise competitiva | O que o nosso usuário precisa |

Eixos a decidir sempre: qualitativo, quantitativo ou misto; remoto ou presencial; moderado ou não moderado; exploratório (descobrir) ou avaliativo (validar); pontual ou longitudinal; comparativo ou não.

Padrões: comece com hipóteses, mas desafie as suposições; mantenha a objetividade; triangule fontes; procure padrões; valide os achados; foque na ação.

## Entrevistas com usuários

- **Planejar:** objetivo da pesquisa, perfis a recrutar, critérios de triagem (screener), roteiro, consentimento, forma de registro (gravação ou notas), incentivo (se houver), agenda.
- **Roteiro:** aquecimento (papel, rotina) → comportamento real recente ("conte a última vez que...") → dores e contornos → expectativas → fechamento ("algo que não perguntei?").
- **Conduzir:** perguntas abertas, uma por vez; peça exemplos concretos, não opiniões gerais; silêncio é ferramenta; não explique a tela nem defenda o produto; nunca sugira a resposta.
- **Evitar:** perguntas indutoras ("você não acha que...?"), hipotéticas ("você usaria...?"), duplas, e jargão de design.
- **Registrar:** citações literais, comportamento observado, emoção, e quem disse (P1, P2…).

## Teste de usabilidade

- **Planejar:** objetivos do teste, tarefas, protótipo ou versão a testar, participantes, protocolo, guia de observação, coleta.
- **Tarefas:** cenário em linguagem do usuário, sem nomear botões da tela; cada tarefa com critério de sucesso (concluiu / concluiu com ajuda / não concluiu), tempo e erros.
- **Protocolo:** apresentação, consentimento, "pense em voz alta", tarefas em ordem, perguntas finais (SEQ por tarefa, SUS no fim, se couber).
- **Moderar:** não ajude antes do tempo; devolva a pergunta ("o que você faria?"); anote onde hesitou, onde errou, o que disse.
- **Analisar:** matriz tarefa × participante, problemas com gravidade (bloqueia / atrasa / incomoda) e frequência (quantos participantes), e a causa provável.
- **Amostra:** 5 pessoas por perfil já revelam a maior parte dos problemas graves; não serve para estimar percentuais.

## Survey

- **Formulação:** uma ideia por pergunta, linguagem neutra, sem jargão; opções mutuamente exclusivas e completas, com "não se aplica" quando couber.
- **Escalas:** consistentes ao longo do questionário (por exemplo 1–5 com rótulos nas pontas); evite escala longa demais.
- **Lógica:** ramificações para só perguntar o que se aplica; questionário curto vence questionário completo.
- **Piloto:** teste com 2–3 pessoas antes de enviar; meça o tempo.
- **Distribuição:** canal, momento, lembrete, meta de taxa de resposta.
- **Análise:** tamanho da amostra versus população, viés de resposta, validação estatística quando houver comparação; pergunta aberta passa por codificação.

## Interpretação de analytics

- Padrões de comportamento, funis de conversão, fluxos do usuário, pontos de abandono, segmentação, coortes, resultados de A/B, mapas de calor.
- Dado de uso diz **o que** acontece, nunca **por que**: sempre emparelhe com método qualitativo.
- No NestCRM: veja o que existir de uso do NestOps/NestCRM (tarefas criadas, concluídas, atrasadas, filtros mais usados) antes de supor comportamento.

## Personas

- **Segmentar** por comportamento e objetivo (não por cargo ou demografia isolada); mapear necessidades, metas e dores.
- **Cenários** de uso reais; **validar** com quem usa.
- Persona sem dado é hipótese: marque o que é evidência e o que é suposição. Cada atributo aponta para a fonte.

## Mapa de jornada

- Pontos de contato, etapas, emoção em cada etapa, dores, oportunidades, fluxos entre canais, momentos da verdade, blueprint de serviço (o que o usuário vê e o que acontece por trás).
- Parta de evidência (entrevistas, diário, tickets), não de reunião de opinião.

## Teste A/B

- Hipótese ("se X, então Y, porque Z"), métrica principal definida antes, tamanho de amostra e duração calculados, significância estatística, interpretação, recomendação, plano de implantação e teste de acompanhamento.
- Só faz sentido com volume suficiente de uso; com poucos usuários internos, prefira teste de usabilidade.

## Acessibilidade na pesquisa

- Conformidade WCAG, leitor de tela, navegação por teclado, contraste de cor, carga cognitiva, tecnologia assistiva, design inclusivo, feedback de quem usa.
- Inclua pessoas que usam tecnologia assistiva na amostra quando o objetivo for acessibilidade; verificação automática não substitui isso.
- Para auditoria de interface, redirecione à Sally (`ux-audit`); a Lia cuida do que se aprende **com pessoas**.

## Análise competitiva

- Comparação de funcionalidades, fluxos, padrões de design, benchmarks de usabilidade, posicionamento, lacunas, mapa de oportunidades, boas práticas.
- Registre fonte e data de cada observação; concorrente fazendo algo não prova que serve ao nosso usuário.
- Pesquisa externa ampla: `bmad-deep-recon`. Já existem benchmarks em `features/<feature>/propostas/` (automações, pipelines, Eventos): leia antes.

## Métodos complementares

Indagação contextual, estudos de diário, card sorting, teste de árvore, rastreamento ocular, testes biométricos, pesquisa etnográfica, design participativo. Só proponha os caros (rastreamento ocular, biométrico) se a pergunta realmente exigir.

## Técnicas de análise

Codificação qualitativa, análise temática, análise estatística, análise de sentimento, analítica comportamental, análise de conversão, métricas de retenção, padrões de engajamento.
