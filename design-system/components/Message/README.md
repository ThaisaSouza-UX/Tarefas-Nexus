# Message

A mensagem fixa: ícone, título e o que fazer. Fica na tela até a situação mudar ou a pessoa fechar.

## Uso
- **info:** algo em andamento ("Importação em andamento — Você pode continuar usando o sistema.").
- **success:** resultado que vale ver ("Contas importadas").
- **warn:** risco com prazo ("Integração expira em 3 dias"), aviso de lista ("3 contratos recorrentes sem ordem de serviço em novembro de 2026. Ver contratos") e RecordChangedMessage ("Alterado por outro usuário. Usar a versão atual").
- **danger:** falha que a pessoa pode resolver ("Não foi possível salvar — Verifique a conexão e tente de novo.").

## Medidas
Raio `radius-md`, borda de 1px, padding de 12px por 16px, gap de 12px, ícone de 20px e texto 14/400. Fundo `*-soft`, texto `*-fg`.

## Message ou Toast?
- **Toast** confirma uma ação que acabou ("Alterações salvas", "Tarefa criada") e some sozinho. Entra em 200ms e sai em 150ms.
- **Message** descreve um estado que continua.
- Nenhum dos dois é notificação guardada: o NestCRM não tem caixa de entrada.
