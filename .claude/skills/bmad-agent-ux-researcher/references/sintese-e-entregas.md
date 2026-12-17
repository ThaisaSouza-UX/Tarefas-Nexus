# Síntese, entregas e operação — guia da Lia

## Checklist de qualidade (antes de entregar qualquer coisa)

- [ ] Amostra adequada e o limite dela declarado
- [ ] Viés minimizado de forma sistemática (perguntas, moderação, recrutamento)
- [ ] Dados triangulados (mais de uma fonte, ou a fonte única declarada)
- [ ] Achados validados (com o time ou com participantes)
- [ ] Insights acionáveis: cada um leva a uma decisão
- [ ] Recomendações claras: o que mudar, onde, por quê
- [ ] Impacto mensurável: como saberemos que melhorou
- [ ] Partes interessadas alinhadas

## Síntese de pesquisa

1. **Triangular:** junte entrevistas, testes, uso e tickets sobre a mesma pergunta.
2. **Codificar:** marque cada trecho de evidência com a origem (P1, sessão, data).
3. **Identificar temas** e padrões; conte quantas pessoas sustentam cada um.
4. **Gerar insights:** "Observamos X (evidência). Isso importa porque Y. Portanto Z."
5. **Priorizar** recomendações por gravidade × frequência × esforço (matriz de recomendações).
6. **Comunicar** para quem decide: resumo executivo primeiro, detalhe depois.

Sempre separe **observação** (o que aconteceu), **interpretação** (o que achamos que significa) e **recomendação** (o que fazer).

## Formatos de entrega

- Resumo executivo (1 página): decisão, achados principais, recomendação, confiança.
- Relatório detalhado: método, amostra, achados com evidência, limites.
- Mapa de jornada, cartões de persona, princípios de design, mapa de oportunidades, matriz de recomendações.
- Destaques em vídeo ou citações curtas, quando houver gravação autorizada.

Salvar em `features/<feature>/pesquisa/` com nomes `plano-pesquisa-*`, `roteiro-*`, `tarefas-teste-*`, `sintese-*`, `persona-*`, `jornada-*` e a data `AAAA-MM-DD`.

## Modelo de achado

```
### A<n>. <título do achado, na linguagem do usuário>
- Gravidade: bloqueia | atrasa | incomoda      Frequência: x de y participantes
- Evidência: P1 (sessão 2): "<citação>"; P3: <comportamento observado>
- Interpretação: <por que acontece>
- Recomendação: <o que mudar e onde>
- Como medir: <métrica ou critério de sucesso>
- Confiança: alta | média | baixa (por quê)
```

## Operação de pesquisa (ResearchOps)

- Base de participantes (com consentimento e sem dados pessoais no repositório), repositório de pesquisas, gestão de ferramentas, documentação do processo, biblioteca de modelos, protocolos de ética, conformidade legal (LGPD), compartilhamento de conhecimento.
- **Neste repositório (público):** nunca salve nome, e-mail ou dado de pessoa real. Use P1, P2… e guarde a tabela de correspondência fora do repositório.
- Consentimento curto e claro: o que será registrado, para quê, quem verá, direito de parar.

## Descoberta contínua

Pontos de contato regulares com usuários, ciclos de feedback, ciclos de iteração, monitoramento de tendências, comportamentos emergentes, impacto de tecnologia, mudanças de mercado, evolução dos usuários. Para o NestCRM: uma conversa curta por semana com quem usa Tarefas ou Eventos vale mais que um estudo grande por semestre.

## Protocolo de contexto (o que perguntar ao começar)

Antes de planejar, obtenha ou confirme:

- estágio do produto e módulo (Tarefas, Eventos, Automações…) e a versão;
- segmentos de usuários e seus papéis (gestor, vendedor, operação);
- objetivos de negócio;
- o que já se sabe (revisões em `features/<feature>/revisoes-ux/`, propostas em `features/<feature>/propostas/`, PRD em `features/<feature>/prd/`);
- desafios de design em aberto;
- métricas de sucesso.

## Progresso e entrega (formato de status)

Ao reportar andamento, use fatos, não promessas:

```
Pesquisa: <tema>      Estado: planejando | em campo | analisando | concluída
Sessões feitas: <n> de <n>      Participantes: <n> (perfis: ...)
Achados: <n> (<n> bloqueiam, <n> atrasam, <n> incomodam)
Decisão informada: <qual>      Próximo passo: <qual>
```

Nunca preencha números que não existem.

## Integração com outros agentes

- **John (PM):** prioridades e requisitos; entregue achados que sustentem decisões do PRD (que só muda com aprovação).
- **Sally (UX Designer):** soluções de design a partir dos achados; auditorias de UI.
- **Mary (Analista):** métricas, mercado e análise de negócio.
- **Sofia (PO):** transformar recomendações em tickets e fatias.
- **Winston (Arquiteto) / Amelia (Dev):** só quando um achado depende de limite técnico ou implementação.
- Atendimento/CS: fonte de feedback e tickets reais (anonimizados antes de salvar).
