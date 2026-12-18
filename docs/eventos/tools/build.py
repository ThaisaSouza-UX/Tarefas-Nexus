"""Gera docs/eventos/index.html a partir do Eventos.dc.html do canvas.
Uso: uv run --no-project python build.py <caminho do Eventos.dc.html>"""
import re, sys, pathlib
src = pathlib.Path(sys.argv[1]).read_text(encoding='utf-8')
here = pathlib.Path(__file__).parent
helmet = src[src.index('<helmet>') + 8: src.index('</helmet>')]
tpl = src[src.index('</helmet>') + 9: src.index('</x-dc>')]
m = re.search(r'<script type="text/x-dc" data-dc-script data-props=\'([^\']*)\'>(.*?)</script>', src, re.S)
props_json, code = m.group(1), m.group(2)
# fonte: Satoshi pelo CDN oficial da Fontshare (o arquivo não vai para o repositório)
helmet = re.sub(r'@font-face\{font-family:"Satoshi";[^}]*\}', '', helmet)
tpl = tpl.replace('/_blob/f443e7f8e5113b7f28c0e1a999715e24', 'logo.png')
assert '/_blob/' not in tpl + helmet, 'blob restante'
# sc-if / sc-for viram <template>, que o parser aceita até dentro de <select>
tpl = re.sub(r'<sc-if\s+value=', '<template data-sc-if=', tpl)
tpl = re.sub(r'<sc-for\s+list=("[^"]*")\s+as=', r'<template data-sc-for=\1 data-as=', tpl)
tpl = tpl.replace('</sc-if>', '</template>').replace('</sc-for>', '</template>')
assert '<sc-' not in tpl
runtime = (here / 'runtime.js').read_text(encoding='utf-8')
out = f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NestCRM · Eventos (protótipo)</title>
<link rel="preconnect" href="https://api.fontshare.com">
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900&display=swap">
{helmet}
</head>
<body>
<template id="dc-tpl">{tpl}</template>
<div id="dc-root"></div>
<script>
{runtime}
</script>
<script>
{code}
(function(){{
  var spec = {props_json}, props = {{}}, q = new URLSearchParams(location.search);
  Object.keys(spec).forEach(function(k){{ if (k.charAt(0) !== '$') props[k] = spec[k].default; }});
  q.forEach(function(v, k){{ if (k in props) props[k] = v === 'true' ? true : v === 'false' ? false : v; }});
  DCMount(Component, document.getElementById('dc-tpl'), document.getElementById('dc-root'), props);
}})();
</script>
</body>
</html>
'''
(here.parent / 'index.html').write_text(out, encoding='utf-8')
print('ok', len(out))
