# StatusPanel

O painel de estado de tela inteira ou de área: sobretítulo, título, explicação, ações e "Precisa de ajuda?".

## Casos documentados
- **Recusa de negócio, sem código** (large, AuthLayout): "Acesso recusado / Usuário inativo", com "Autenticado como" e "Entrar com outra conta".
- **Falha técnica, com código para o suporte:** "Serviço indisponível / Não foi possível verificar sua identidade", com "Tentar agora", "Voltar ao login" e o código em mono (`IDENTITY_SERVICE_UNAVAILABLE`).
- **404** (default, AppLayout): "Erro 404 / Página não encontrada", com o endereço, "Ir para a tela inicial" e "Página anterior".
- **Falha ao carregar o app:** "Não foi possível carregar o NestCRM", com o código `APP_LOAD_FAILED`.
- **Acesso pendente** (abaixo do PageHeader da tela inicial): "Seu acesso ainda não foi liberado", com "Atualizar".
- **Falha dentro da EntityTable:** "Sem conexão / Não foi possível carregar a lista de usuários".

## Regras
- O sobretítulo dá a categoria, e o título diz o que aconteceu em linguagem simples.
- A explicação diz o que a pessoa pode fazer e tranquiliza quando cabe ("Seus dados continuam protegidos.").
- Uma ação primária. "Falar com o suporte" é link, em outra aba.
- O código só aparece em falha técnica, nunca em recusa de negócio.
