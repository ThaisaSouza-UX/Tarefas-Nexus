# Benchmark: tela de Eventos

- **Módulo:** Eventos, `v0.10.0` (a confirmar)
- **Data:** 08/12/2026
- **Situação:** material de apoio. Não é decisão; o canvas e o PRD não mudaram por causa dele.
- **Método:** pesquisa na web em centrais de ajuda e documentação. Nenhum produto foi testado. "Lido" quer dizer que a página foi aberta; "busca" quer dizer que a informação veio só do resumo do buscador e precisa de confirmação.

## O que muda na nossa proposta

1. **Separar resposta e presença.** No Luma, o check-in não faz parte da situação do convite. Proposta: **Resposta** (Convidado, Confirmado, Não vai) e **Presença** (Presente, Faltou), em campos diferentes. Substitui a ideia de uma situação única, que apaga o dado "confirmou e não foi".
2. **Calcular a falta.** No HubSpot, "no-show" é quem se inscreveu e não apareceu. A falta pode sair sozinha quando a presença é encerrada, como o canvas já faz.
3. **Prazos que acompanham a data.** Segundo relatos no fórum do Asana, as datas relativas do modelo só são calculadas na criação. O ClickUp desloca tarefas dependentes. Se a edição mudar de data, o NestCRM deveria perguntar se os prazos acompanham.
4. **Fila de espera.** É comum em ferramentas de eventos e não existe no NestOps nem no canvas. No Luma, só vale para eventos gratuitos: com ingresso pago, a regra precisa ser definida.
5. **Dados pessoais com permissão por campo.** O HubSpot restringe quem vê e edita cada campo sensível. Reforça a máscara de CPF, telefone e e-mail já proposta.

## Comparação por função

| Função | Referência | Como fazem | NestOps hoje | Canvas | Sugestão |
|---|---|---|---|---|---|
| Resposta ao convite | Luma (lido) | Going, Pending, Waitlist, Invited e Not Going, com contagem em cada filtro | Etapa convite | Convidado, Inscrito, Confirmado | Incluir **Não vai** |
| Presença | Luma (lido), HubSpot (lido) | Registro separado da resposta; faltas contadas à parte | Compareceu? | Presente ou Faltou, na mesma situação | Separar os dois campos |
| Ações em lote | Luma (lido) | Seleção com Shift, mudança de situação com aviso opcional, atualização por CSV ou lista de e-mails | Seleção e Importar | Inscrever, confirmar, tirar, marcar presença | Atualizar por lista colada; avisar é opcional |
| Check-in no dia | Luma (lido), Sympla e Even3 (busca) | QR Code ou busca manual; o app da Even3 funciona sem internet | Caixa na tabela | Marcação na gaveta e na tabela | Busca grande no celular; QR Code depois |
| Envio de convite | Sympla (busca) | E-mail com os dados do evento; permite reaproveitar participantes de eventos anteriores | Criar convite | Só um aviso | "Convidar quem foi na edição anterior" |
| Fila de espera | Luma, Eventbrite, Dynamics 365 (busca) | Entra ao lotar; vaga liberada vai para o próximo, às vezes com prazo para aceitar | Não há | Bloqueia quando lota | Fila manual primeiro |
| Várias datas | Eventbrite (busca) | Série com datas iguais, ou um evento com datas de detalhes diferentes | Cada data é um evento | Evento com edições | Manter: nossas edições têm detalhes próprios |
| Preparação | Asana (busca, fórum), ClickUp (busca) | Modelo com datas relativas; deslocamento de dependentes | Staff e Prazos em texto e data | Staff e Prazos separados | Modelo de entregas com quem e até quando |
| Ligação com o CRM | HubSpot (lido), Salesforce, Cvent, Zoho Backstage (busca) | Evento como registro do CRM, ligado a contatos ou leads, com a situação de cada um | Lead e dados do cliente na tabela | Ficha do participante | Mostrar o histórico de eventos no lead |
| Dados sensíveis | HubSpot (busca) | Permissão por campo; no nível mais alto, é preciso clicar para ver | Abertos | Máscara por perfil | Manter e validar com o time |

## Cuidados

- **Situação única perde informação.** No Salesforce, cada membro de campanha tem uma situação só, e a integração do Cvent escolhe qual vale por prioridade (busca).
- **Contagens por atividade e por pessoa divergem.** No HubSpot, quem se inscreve, cancela e se inscreve de novo pesa mais de uma vez nos totais da tela (lido). Nossos números devem contar a situação atual de cada pessoa.

## Não encontrado

- Nenhuma fonte descreve **"quem cobra" e "último contato"** na lista de convidados. Continua sendo hipótese nossa, a validar com o time de eventos.
- Nada confiável sobre **lembrete automático** para quem não respondeu.
- Duplicação de edição na Even3 e tarefas com prazo no Zoho Backstage não foram confirmadas.

## Fontes

Lidas:
- [Luma: gerenciar a lista de convidados](https://help.luma.com/p/managing-your-guest-list)
- [Luma: tabela expandida de convidados](https://help.luma.com/p/expanded-guest-table)
- [HubSpot: marketing events](https://developers.hubspot.com/docs/api-reference/latest/marketing/marketing-events/guide)

Só pela busca:
- [Luma: fila de espera](https://help.luma.com/p/waitlist)
- [Sympla: convite por e-mail](https://ajuda.produtor.sympla.com.br/hc/pt-br/articles/15445450320525-A-Sympla-possui-alguma-ferramenta-de-envio-de-convites-por-e-mail-para-o-meu-evento)
- [Sympla Organizador](https://www.sympla.com.br/app-organizador)
- [Even3: credenciamento](https://docs.even3.com.br/credenciamento)
- [Eventbrite: várias datas](https://eventbrite.com/help/en-us/articles/454084/how-to-setup-a-multi-date-multi-location-event/)
- [Eventbrite: fila de espera](https://www.eventbrite.co.uk/help/en-gb/articles/811539/)
- [Dynamics 365: fila de espera](https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/set-up-and-manage-waitlist)
- [Asana: datas relativas em modelos (fórum)](https://forum.asana.com/t/template-relative-dates/1101377)
- [ClickUp: reagendar dependências](https://help.clickup.com/hc/en-us/articles/6304547785367-Reschedule-Dependencies)
- [Cvent no Salesforce: situações](https://developers.cvent.com/docs/cvent-salesforce-app/understanding-attendee-and-event-statuses)
- [Zoho Backstage com o CRM](https://help.zoho.com/portal/en/kb/backstage/integrations/zoho-crm/articles/enhanced-zoho-crm-integration)
- [HubSpot: dados sensíveis](https://knowledge.hubspot.com/properties/store-sensitive-data)
