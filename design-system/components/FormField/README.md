# FormField

O campo de formulário: rótulo, controle, ajuda ou erro. Vale para InputText, Select, MultiSelect, DatePicker, InputNumber (moeda), Textarea e os campos de domínio (CnpjInput, PriceFields).

## Medidas
- Rótulo 14/500 a 8px do campo. Ajuda ou erro 4px abaixo, com ícone e texto.
- Campos a 16px um do outro. Formulário de uma coluna com até 520px (`form-max`).
- Altura de 40px. A borda usa `input-border` (3,5:1). No foco, o anel é `focus-ring`.

## Estados
- **Vazio:** com placeholder de exemplo ("Pesquisar nome, CNPJ ou cidade…").
- **Preenchido.**
- **Inválido:** borda e mensagem em `danger-fg`. A mensagem diz o que fazer, com ponto final.
- **Bloqueado:** `disabled-bg`, com o motivo como valor ("Definido pelo contrato").
- **Opcional:** "(opcional)" em `text-muted` ao lado do rótulo. Obrigatório é o padrão e não leva marca.
- **Carregando:** skeleton na altura do campo.

## Regras
- O Textarea mostra o contador ("0 de 500 caracteres").
- Moeda no formato `R$ 2.490,00`. Data em `dd/mm/aaaa`, com o ícone de calendário.
- Escolhas curtas usam radio, checkbox, interruptor ou o seletor segmentado (Semana, Mês, Ano).
- Rótulo flutuante na borda só nos filtros da toolbar: o rótulo sobe quando o campo tem valor, e "Todas" é o campo vazio.
