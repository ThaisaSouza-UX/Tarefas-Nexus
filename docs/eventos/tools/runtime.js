/* Motor mínimo para rodar a tela do canvas fora dele: sc-if, sc-for, {{ }} e setState. Código próprio. */
(function(){
  'use strict';
  var EVM = { onclick:'click', oninput:'input', onchange:'change' };
  function lit(s){
    if (s === 'true') return true; if (s === 'false') return false; if (s === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(s)) return +s;
    if (/^(['"]).*\1$/.test(s)) return s.slice(1, -1);
    return undefined;
  }
  function ev(expr, sc){
    var s = expr.trim(), l = lit(s); if (l !== undefined || s === 'null') return l;
    var p = s.split('.'), v = sc[p[0]];
    for (var i = 1; i < p.length && v != null; i++) v = v[p[i]];
    return v;
  }
  var RX = /\{\{([^}]*)\}\}/g, ONE = /^\s*\{\{([^}]*)\}\}\s*$/;
  function interp(t, sc){ return t.replace(RX, function(_, e){ var v = ev(e, sc); return v == null || v === false ? '' : String(v); }); }
  function changeType(el){ var t = (el.getAttribute('type') || '').toLowerCase(); return el.tagName === 'SELECT' || t === 'checkbox' || t === 'radio' || t === 'date' || t === 'file' ? 'change' : 'input'; }
  function bind(el){
    el.__b = el.__b || {};
    for (var k in el.__h) if (!el.__b[k]) { el.__b[k] = true; (function(type){ el.addEventListener(type, function(e){ var f = el.__h && el.__h[type]; if (typeof f === 'function') f(e); }); })(k); }
  }
  function build(node, sc, out){
    if (node.nodeType === 3) { out.push(document.createTextNode(node.data.indexOf('{{') < 0 ? node.data : interp(node.data, sc))); return; }
    if (node.nodeType !== 1) return;
    if (node.tagName === 'TEMPLATE' && node.hasAttribute('data-sc-if')) { if (ev(node.getAttribute('data-sc-if').replace(/^\s*\{\{|\}\}\s*$/g, ''), sc)) kids(node.content, sc, out); return; }
    if (node.tagName === 'TEMPLATE' && node.hasAttribute('data-sc-for')) {
      var list = ev(node.getAttribute('data-sc-for').replace(/^\s*\{\{|\}\}\s*$/g, ''), sc) || [], as = node.getAttribute('data-as') || 'item';
      for (var i = 0; i < list.length; i++) { var s2 = Object.create(sc); s2[as] = list[i]; kids(node.content, s2, out); }
      return;
    }
    var el = node.cloneNode(false); el.__h = {}; el.__p = {};
    for (var a = node.attributes.length - 1; a >= 0; a--) {
      var at = node.attributes[a], n = at.name, v = at.value;
      if (n.indexOf('hint-') === 0) { el.removeAttribute(n); continue; }
      var orig = n;
      if (EVM[orig]) { el.removeAttribute(n); var f = ev(v.replace(/^\s*\{\{|\}\}\s*$/g, ''), sc); var type = EVM[orig] === 'change' ? changeType(node) : EVM[orig]; if (f) el.__h[type] = f; continue; }
      if (v.indexOf('{{') < 0) continue;
      var m = v.match(ONE);
      if (m) {
        var x = ev(m[1], sc);
        if (n === 'value' || n === 'checked' || n === 'selected' || n === 'disabled') el.__p[n] = n === 'value' ? (x == null ? '' : String(x)) : !!x;
        if (/^(aria-|data-)/.test(n)) { if (x == null) el.removeAttribute(n); else el.setAttribute(n, String(x)); }
        else if (x === false || x == null) el.removeAttribute(n);
        else el.setAttribute(n, x === true ? '' : String(x));
      } else el.setAttribute(n, interp(v, sc));
    }
    kids(node, sc, el.__kids = []);
    out.push(el);
  }
  function kids(parent, sc, out){ for (var c = parent.firstChild; c; c = c.nextSibling) build(c, sc, out); }
  function props(el, p){
    if ('value' in p && el.value !== p.value) el.value = p.value;
    if ('checked' in p) el.checked = p.checked;
    if ('selected' in p) el.selected = p.selected;
    if ('disabled' in p) el.disabled = p.disabled;
  }
  function fresh(n){ if (n.nodeType === 1) { var k = n.__kids || []; for (var i = 0; i < k.length; i++) n.appendChild(fresh(k[i])); bind(n); } return n; }
  function finish(n){ if (n.nodeType === 1) { var k = n.__kids || []; for (var i = 0; i < k.length; i++) finish(k[i]); props(n, n.__p); } }
  function patch(parent, list){
    for (var i = 0; i < list.length; i++) {
      var nw = list[i], old = parent.childNodes[i];
      if (old && old.nodeType === nw.nodeType && old.nodeName === nw.nodeName && (nw.nodeType !== 1 || old.namespaceURI === nw.namespaceURI)) {
        if (nw.nodeType === 3) { if (old.data !== nw.data) old.data = nw.data; continue; }
        var na = nw.attributes, oa = old.attributes, j;
        for (j = oa.length - 1; j >= 0; j--) if (!nw.hasAttribute(oa[j].name)) old.removeAttribute(oa[j].name);
        for (j = 0; j < na.length; j++) if (old.getAttribute(na[j].name) !== na[j].value) old.setAttribute(na[j].name, na[j].value);
        old.__h = nw.__h; bind(old);
        patch(old, nw.__kids || []);
        props(old, nw.__p);
      } else {
        var f = fresh(nw); finish(f);
        if (old) parent.replaceChild(f, old); else parent.appendChild(f);
      }
    }
    while (parent.childNodes.length > list.length) parent.removeChild(parent.lastChild);
  }
  window.DCLogic = function(props){ this.props = props || {}; this.state = {}; };
  window.DCLogic.prototype.setState = function(p){
    var self = this; Object.assign(self.state, typeof p === 'function' ? p(self.state) : p);
    if (!self.__q) { self.__q = true; Promise.resolve().then(function(){ self.__q = false; self.__render(); }); }
  };
  window.DCMount = function(Comp, tpl, root, props){
    var c = new Comp(props);
    c.__render = function(){ var out = []; kids(tpl.content, c.renderVals() || {}, out); patch(root, out); };
    c.__render();
    if (c.componentDidMount) c.componentDidMount();
    return c;
  };
})();
