# Overlays

Diálogo, gaveta, popover, menu, ConfirmDialog, toast e dica: tudo que flutua sobre a tela.

## Medidas e movimento
- **Dialog:** 420, 560 ou 960px (ou tela cheia no celular). Raio `radius-xl`, padding de 20px, `shadow-overlay` e máscara `scrim`. Entra em 160ms e sai em 120ms.
- **Drawer (gaveta):** 420px (padrão), 560px (edição, como a Equipe do projeto) ou 960px (larga). Tem variantes para filtros e histórico. Entra em 200ms e sai em 160ms, com a máscara.
- **Popover e Menu:** ancorados ao botão, com raio `radius-lg`. Entram em 120ms e saem em 100ms.
- **Dica:** fundo `tooltip-bg`, raio `radius-sm`. Entra em 100ms e sai em 80ms.
- **Toast:** no canto, entra em 200ms e sai em 150ms. Confirma o que acabou de acontecer ("Alterações salvas.").

## ConfirmDialog
- Para ações destrutivas ou que não se desfazem: título em pergunta ("Excluir conta?") e o efeito em uma frase ("A conta Loja Horizonte Varejo e o histórico dela serão removidos. Não é possível desfazer.").
- O botão destrutivo repete o verbo ("Excluir conta").
- Quando a pessoa perde o próprio acesso, o aviso diz o que ela perde antes de confirmar.

## Regras
- O rodapé segue a hierarquia de botões: Cancelar e depois a ação primária.
- O registro alterado em outra aba mostra a RecordChangedMessage dentro do diálogo, sem perder o que foi digitado.
- Com "reduzir movimento" ligado, os overlays aparecem e somem de uma vez.
