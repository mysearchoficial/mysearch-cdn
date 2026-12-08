/* My Search · Carrito nuevo (carrito lateral y /comprar/), sin Wigy. Corre solo con window.msNuevo.
   Meta en texto, transferencia con "lo elegís al pagar", renglones legibles, rótulo del kit, UNA sugerencia con razón,
   carrito vacío con salida y botón "Ir a pagar". Lee el DOM del carrito del tema y los precios/stock de la ficha de cada
   producto (data-variants). Agrega con window.msCarrito. No toca el checkout.
   Falla abierta: todo lo que se oculta depende de html.msn-on, que se pone al terminar de dibujar; si algo tira excepción
   se borra lo dibujado, se saca la clase y el carrito queda como hoy. */
!function () {
  if (!window.msNuevo) return;
  var d = document, de = d.documentElement;

  var CFG = {
    envio: 95000, cuotas: 145000, transf: 0.10,
    ids: { L: 334471967, T: 375874883, P3: 383780051, KT: 383743858, K: 334472124, F: 375889757, C: 375890360, P: 334472039, G: 334472089 },
    slugs: { L: 'localizador-mysearch', T: 'tarjeta-localizadora-mysearch-1pxep', K: 'key-tag', F: 'funda-imantada-para-localizador-mysearch-1rekf',
      C: 'cargador-inalambrico-mysearch-83pei', P: 'collar-perro', G: 'collar-gato' },
    nombres: { L: 'Localizador MySearch', T: 'Tarjeta localizadora', K: 'Key Tag', F: 'Funda imantada', C: 'Cargador inalámbrico', P: 'Collar para perro', G: 'Collar para gato' },
    razones: {
      F: 'Para el auto: la funda imantada se pega al metal y el localizador no se mueve.',
      K: 'Para tus llaves: un Key Tag para colgarlo.',
      P: 'Para tu perro: collar con lugar para el localizador.',
      G: 'Para tu gato: collar con lugar para el localizador.',
      C: 'Para cargar la tarjeta sin cables.',
      T: 'Para tu billetera: la tarjeta entra en cualquier billetera.',
      L: 'Los accesorios se usan con un localizador.'
    },
    porUso: { auto: 'F', llaves: 'K', 'mascota-perro': 'P', 'mascota-gato': 'G', billetera: 'T' },
    preferida: { K: 'Negro' },
    vaciosVer: [['Ver el localizador', '/productos/localizador-mysearch/'], ['Ver la tarjeta', '/productos/tarjeta-localizadora-mysearch-1pxep/']]
  };
  var AZ = '#13294b', LIMA = '#d6f367';

  var css = 'html.msn-on .ms-meta,html.msn-on .ms-transf,html.msn-on .js-payment-discount-price-cart-container,html.msn-on .js-ship-free-rest,html.msn-on .mscx,html.msn-on .js-empty-ajax-cart .alert,.msn-h{display:none!important}' +
    '.msn-meta,.msn-transf,.msn-sug,.msn-kit,.msn-vacio{box-sizing:border-box;max-width:100%;font-family:Inter,sans-serif;color:#181818;overflow-wrap:anywhere}' +
    '.msn-meta{background:#fff;border-radius:12px;padding:10px 14px;margin:10px 0;font-size:13px;line-height:1.4}' +
    '.msn-meta p{margin:0}.msn-meta .m2{margin-top:2px;font-size:12px;color:#5b6270}.msn-meta b{color:' + AZ + '}' +
    '.msn-meta.ok p:first-child{display:flex;align-items:center;gap:8px}.msn-meta.ok p:first-child:before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:' + LIMA + ';box-shadow:0 0 0 2px ' + AZ + '}' +
    '.msn-transf{margin:2px 0 8px;font-size:13px;text-align:right;line-height:1.35}.msn-transf b{color:' + AZ + '}' +
    '.msn-kit{display:inline-block;margin:6px 0;padding:4px 10px;border-radius:99px;background:#E3262F;color:#fff;font-size:12px;font-weight:700}' +
    '.msn-nom{display:block;font-weight:600;color:inherit;text-decoration:none}' +
    '.msn-sug{background:#f7f5ef;border-radius:14px;padding:12px;margin:12px 0}' +
    '.msn-sug .s-r{margin:0 0 10px;font-size:13px;line-height:1.4;font-weight:600;color:' + AZ + '}' +
    '.msn-sug .s-f{display:flex;align-items:center;gap:10px;min-width:0}' +
    '.msn-sug img{flex:none;width:52px;height:52px;border-radius:10px;object-fit:cover;background:#fff}' +
    '.msn-sug .s-t{flex:1 1 auto;min-width:0;font-size:13px;line-height:1.3}.msn-sug .s-t b{display:block}.msn-sug .s-t span{color:#5b6270;font-size:12px}' +
    '.msn-sug select{max-width:100%;margin-top:4px;font:12px Inter,sans-serif;padding:3px 4px;border:1px solid #d9d6cc;border-radius:8px;background:#fff}' +
    '.msn-sug button{flex:none;border:0;border-radius:99px;background:' + AZ + ';color:#fff;font:600 13px Inter,sans-serif;padding:9px 14px;cursor:pointer;white-space:nowrap}' +
    '.msn-sug button[disabled]{opacity:.55;cursor:default}' +
    '.msn-vacio{text-align:center;padding:24px 8px}.msn-vacio p{margin:0 0 14px;font-size:16px;font-weight:700;color:' + AZ + '}' +
    '.msn-vacio a{display:block;margin:8px auto 0;max-width:260px;padding:11px 14px;border-radius:99px;background:' + AZ + ';color:#fff;font:600 14px Inter,sans-serif;text-decoration:none}' +
    '.msn-vacio a+a{background:#fff;color:' + AZ + ';border:1.5px solid ' + AZ + '}' +
    '@media(max-width:380px){.msn-sug .s-f{flex-wrap:wrap}.msn-sug button{width:100%}}';
  var st = d.createElement('style'); st.textContent = css; (d.head || de).appendChild(st);

  function num(t) {
    var m = (t || '').replace(/\s/g, '').match(/\$([\d.]+)(,(\d{1,2}))?/);
    return m ? +m[1].replace(/\./g, '') + (m[3] ? +('0.' + m[3]) : 0) : 0;
  }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function visible(el) { return !!(el && el.getClientRects().length); }
  function uso() { try { return localStorage.getItem('msuso') || ''; } catch (e) { return ''; } }
  function cel(v) { return v === 'iOS' ? 'iPhone' : v; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* Lectura del carrito (DOM del tema) */
  function claveDe(pid) {
    for (var k in CFG.ids) if (CFG.ids[k] === pid) return k;
    return null;
  }
  function lineas(ctx) {
    return [].map.call(ctx.querySelectorAll('.js-cart-item'), function (el) {
      var h = el.getAttribute('data-store') ? el : (el.querySelector('[data-store^="cart-item-"]') || el.closest('[data-store^="cart-item-"]'));
      var m = h && (h.getAttribute('data-store') || '').match(/cart-item-(\d+)/);
      var qi = el.querySelector('.js-cart-quantity-input');
      var txt = el.textContent || '';
      var v = /\b(ios|iphone)\b/i.test(txt) ? 'iOS' : /\bandroid\b/i.test(txt) ? 'Android' : '';
      return { el: el, pid: m ? +m[1] : 0, k: m ? claveDe(+m[1]) : null, q: Math.max(1, parseInt(qi && qi.value, 10) || 1), v: v };
    });
  }
  function estado(ls) {
    var S = { L: 0, T: 0, P3: 0, KT: 0, K: 0, F: 0, C: 0, P: 0, G: 0, v: { iOS: 0, Android: 0, '': 0 }, ult: '' };
    ls.forEach(function (l) {
      if (!l.k) return;
      S[l.k] += l.q;
      if (l.k === 'L') { S.v[l.v] += l.q; S.ult = l.v; }
    });
    S.kit = S.L >= 3 && S.KT >= 1 && S.K >= 2;
    S.tarjeta = S.T + S.P3 + S.KT > 0;
    return S;
  }

  /* Datos de la ficha (precio y stock), una sola vez por producto */
  var fichas = {};
  function ficha(k) {
    if (fichas[k]) return fichas[k];
    fichas[k] = fetch('/productos/' + CFG.slugs[k] + '/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var a = new DOMParser().parseFromString(h, 'text/html').querySelector('[data-variants]');
      return JSON.parse(a.getAttribute('data-variants'));
    }).catch(function () { delete fichas[k]; return []; });
    return fichas[k];
  }
  function disponibles(vs) { return vs.filter(function (v) { return v.available; }); }
  function precio(v) { return (v.price_number_raw || 0) / 100; }

  /* Qué sugerir: lista ordenada de candidatos; se ofrece el primero con stock */
  function candidatos(S, u) {
    var c = [], acc = CFG.porUso[u];
    // El Key Tag se ofrece siempre (con el kit o si ya tiene uno): el cliente decide si quiere más.
    function acce(k) { if (k && (k === 'K' || !S[k]) && !(k === 'T' && S.tarjeta)) c.push({ t: 'acc', k: k }); }
    if (S.L > 0 && S.L < 3 && !S.kit) {
      var v = S.v.iOS > S.v.Android ? 'iOS' : S.v.Android > S.v.iOS ? 'Android' : (S.ult || 'Android');
      c.push({ t: 'x2', v: v, falta: 3 - S.L });
      c.push({ t: 'x2', v: v === 'iOS' ? 'Android' : 'iOS', falta: 3 - S.L });
      return c;
    }
    if (S.L >= 3) {
      if (u === 'billetera' && S.tarjeta) { if (!S.C) c.push({ t: 'acc', k: 'C' }); } else acce(acc);
      acce('F'); acce('K'); if (S.tarjeta) acce('C'); acce('T');
      return c;
    }
    if (S.tarjeta) { acce('C'); return c; }
    if (S.K + S.F + S.C + S.P + S.G > 0) c.push({ t: 'acc', k: 'L' });
    return c;
  }
  function resolver(c, S) {
    var i = 0;
    function sig() {
      var x = c[i++];
      if (!x) return Promise.resolve(null);
      var k = x.t === 'x2' ? 'L' : x.k;
      return ficha(k).then(function (vs) {
        var ok = disponibles(vs);
        if (x.t === 'x2') {
          var v = ok.filter(function (z) { return z.option0 === x.v; })[0];
          if (!v || (v.stock != null && v.stock < x.falta)) return sig();
          return { t: 'x2', v: v, falta: x.falta, total: precio(v) * 2 };
        }
        if (!ok.length) return sig();
        return { t: 'acc', k: k, vs: ok };
      });
    }
    return sig();
  }

  /* Dibujo */
  function sacar(ctx, sel) { [].forEach.call(ctx.querySelectorAll(sel), function (e) { e.remove(); }); }
  function boton(ctx) {
    return [].slice.call(ctx.querySelectorAll('input[type=submit],button')).filter(function (b) {
      return /iniciar compra|finalizar compra|ir a pagar/i.test(b.value || b.textContent);
    })[0];
  }
  function texto(b, t) { if (b.tagName === 'INPUT') { if (b.value !== t) b.value = t; } else if (b.textContent.trim() !== t) b.textContent = t; }

  function pintarLlena(ctx, ls, S) {
    var tot = ctx.querySelector('.js-cart-total');
    var fila = tot.closest('.cart-total') || tot.parentNode;
    var caja = fila.parentNode;
    var total = num(tot.textContent);
    var envio = typeof window.msEnvioCarrito === 'function' ? window.msEnvioCarrito(tot) : 0;
    var prod = total - envio;

    var meta = caja.querySelector('.msn-meta');
    if (!meta) { meta = d.createElement('div'); meta.className = 'msn-meta'; caja.insertBefore(meta, fila); }
    var l1, l2 = '';
    if (prod < CFG.envio) l1 = 'Te faltan <b>' + plata(CFG.envio - prod) + '</b> para el envío gratis';
    else {
      l1 = 'Tenés <b>envío gratis</b>';
      l2 = prod < CFG.cuotas ? '3 cuotas sin interés desde ' + plata(CFG.cuotas) : 'Podés pagar en 3 cuotas sin interés';
    }
    var h = '<p>' + l1 + '</p>' + (l2 ? '<p class="m2">' + l2 + '</p>' : '');
    if (meta.innerHTML !== h) meta.innerHTML = h;
    meta.classList.toggle('ok', prod >= CFG.envio);

    var tr = caja.querySelector('.msn-transf');
    if (!tr) { tr = d.createElement('div'); tr.className = 'msn-transf'; fila.parentNode.insertBefore(tr, fila.nextSibling); }
    var ht = 'Con transferencia: <b>' + plata(prod * (1 - CFG.transf) + envio) + '</b> (lo elegís al pagar)';
    if (tr.innerHTML !== ht) tr.innerHTML = ht;

    ls.forEach(function (l) {
      if (l.k !== 'L') return;
      var a = [].filter.call(l.el.querySelectorAll('a'), function (x) { return x.textContent.trim() && !x.querySelector('img') && !x.classList.contains('msn-nom'); })[0];
      var lab = CFG.nombres.L + (l.v ? ' · ' + cel(l.v) : '');
      var n = l.el.querySelector('.msn-nom');
      if (!n && a) { n = a.cloneNode(false); n.className = 'msn-nom'; a.parentNode.insertBefore(n, a); }
      if (n) { n.textContent = lab; a.classList.add('msn-h'); }
      [].forEach.call(l.el.querySelectorAll('*'), function (x) {
        if (!x.children.length && /^\(?\s*(android|ios|iphone)\s*\)?$/i.test(x.textContent.trim()) && !x.classList.contains('msn-nom')) x.classList.add('msn-h');
      });
    });

    sacar(ctx, '.msn-kit');
    if (S.kit) {
      var p = ls.filter(function (l) { return l.k === 'L'; })[0].el;
      var chip = d.createElement('div'); chip.className = 'msn-kit'; chip.textContent = 'Kit Black Friday';
      p.parentNode.insertBefore(chip, p);
    }

    var b = boton(ctx);
    if (b) { if (!b.hasAttribute('data-msn-orig')) b.setAttribute('data-msn-orig', b.value || b.textContent); texto(b, 'Ir a pagar'); }
    return b;
  }

  var ultimaSug = '';
  function pintarSug(ctx, S, b) {
    var u = uso(), c = candidatos(S, u), key = JSON.stringify(c) + '|' + S.L;
    var hay = ctx.querySelector('.msn-sug');
    if (hay && hay.getAttribute('data-key') === key) return;
    if (!c.length || typeof window.msCarrito !== 'function') { if (hay) hay.remove(); return; }
    ultimaSug = key;
    resolver(c, S).then(function (r) {
      if (ultimaSug !== key) return;
      sacar(ctx, '.msn-sug');
      if (!r) return;
      var el = d.createElement('div'), razon, nom, sub, img = '', sel = '';
      el.className = 'msn-sug'; el.setAttribute('data-key', key);
      if (r.t === 'x2') {
        var envioOk = r.total >= CFG.envio;
        razon = 'Llevá 3 y pagás 2: ' + plata(r.total) + (envioOk ? ', envío gratis' : '');
        nom = 'Sumá ' + r.falta + (r.falta > 1 ? ' localizadores ' : ' localizador ') + cel(r.v.option0);
        sub = 'Los 3 por ' + plata(r.total);
        img = r.v.image_url;
        el.setAttribute('data-post', JSON.stringify([['add_to_cart', CFG.ids.L], ['variation[0]', r.v.option0], ['quantity', r.falta]]));
      } else {
        var vs = r.vs, pref = CFG.preferida[r.k], v0 = vs.filter(function (z) { return z.option0 === pref; })[0] || vs[0];
        razon = CFG.razones[r.k]; nom = CFG.nombres[r.k]; sub = plata(precio(v0)); img = v0.image_url;
        if (vs.length > 1) sel = '<select aria-label="Opción">' + vs.map(function (z, i) {
          var t = (z.option0 ? cel(z.option0) : '') + (z.option1 ? ' / ' + z.option1 : '');
          return '<option value="' + i + '"' + (z === v0 ? ' selected' : '') + '>' + esc(t) + '</option>';
        }).join('') + '</select>';
        el._vs = vs;
      }
      if (img) img = '<img alt="" src="' + esc(String(img).replace(/^\/\//, 'https://')) + '">';
      el.innerHTML = '<p class="s-r">' + esc(razon) + '</p><div class="s-f">' + img + '<div class="s-t"><b>' + esc(nom) + '</b><span>' + esc(sub) + '</span>' + sel +
        '</div><button type="button">' + (r.t === 'x2' ? 'Sumar' : 'Agregar') + '</button></div>';
      if (r.t === 'acc') el.setAttribute('data-k', r.k);
      var ancla = (b && b.parentNode) || null;
      if (ancla && ancla.parentNode) ancla.parentNode.insertBefore(el, ancla); else ctx.appendChild(el);
    });
  }

  d.addEventListener('click', function (e) {
    var bt = e.target.closest && e.target.closest('.msn-sug button');
    if (!bt || bt.disabled) return;
    var el = bt.closest('.msn-sug'), pasos;
    if (el.getAttribute('data-post')) pasos = JSON.parse(el.getAttribute('data-post'));
    else {
      var s = el.querySelector('select'), vs = el._vs, v = vs[s ? +s.value : Math.max(0, vs.indexOf(vs.filter(function (z) { return z.option0 === CFG.preferida[el.getAttribute('data-k')]; })[0]))];
      pasos = [['add_to_cart', CFG.ids[el.getAttribute('data-k')]]];
      [0, 1, 2].forEach(function (i) { if (v['option' + i]) pasos.push(['variation[' + i + ']', v['option' + i]]); });
      pasos.push(['quantity', 1]);
    }
    bt.disabled = true; bt.textContent = 'Agregando…';
    window.msCarrito([pasos.map(function (p) { return [p[0], String(p[1])]; })]);
  });

  function pintarVacio(ctx) {
    var v = ctx.querySelector('.js-empty-ajax-cart');
    if (!v || !visible(v)) return;
    if (v.querySelector('.msn-vacio')) return;
    var el = d.createElement('div'); el.className = 'msn-vacio';
    el.innerHTML = '<p>Tu carrito está vacío</p>' + CFG.vaciosVer.map(function (x) { return '<a href="' + x[1] + '">' + x[0] + '</a>'; }).join('');
    v.appendChild(el);
  }

  // /comprar/ vacío: el tema pone solo un aviso, sin contenedor propio.
  function pintarVaciaPagina() {
    var a = [].filter.call(d.querySelectorAll('.alert'), function (x) {
      return !x.closest('#modal-cart') && visible(x) && /carrito.*vac[ií]o/i.test(x.textContent);
    })[0];
    if (!a) return false;
    if (!a.parentNode.querySelector('.msn-vacio')) {
      var el = d.createElement('div'); el.className = 'msn-vacio';
      el.innerHTML = '<p>Tu carrito está vacío</p>' + CFG.vaciosVer.map(function (x) { return '<a href="' + x[1] + '">' + x[0] + '</a>'; }).join('');
      a.parentNode.insertBefore(el, a.nextSibling);
    }
    a.classList.add('msn-h');
    return true;
  }

  function limpiar() {
    [].forEach.call(d.querySelectorAll('.msn-meta,.msn-transf,.msn-sug,.msn-kit,.msn-vacio,.msn-nom'), function (e) { e.remove(); });
    [].forEach.call(d.querySelectorAll('.msn-h'), function (e) { e.classList.remove('msn-h'); });
    [].forEach.call(d.querySelectorAll('[data-msn-orig]'), function (b) { texto(b, b.getAttribute('data-msn-orig')); b.removeAttribute('data-msn-orig'); });
    de.classList.remove('msn-on');
  }

  var fallas = 0;
  function tick() {
    try {
      var ctxs = [].slice.call(d.querySelectorAll('form[data-store="cart-form"]'));
      var m = d.getElementById('modal-cart');
      if (m && !ctxs.some(function (c) { return m.contains(c); })) ctxs.push(m);
      var algo = false;
      ctxs.forEach(function (ctx) {
        if (!visible(ctx)) return;
        var ls = lineas(ctx), tot = ctx.querySelector('.js-cart-total');
        if (ls.length && tot && visible(tot) && num(tot.textContent)) {
          var S = estado(ls);
          var b = pintarLlena(ctx, ls, S);
          pintarSug(ctx, S, b);
          algo = true;
        } else {
          ['.msn-meta', '.msn-transf', '.msn-sug', '.msn-kit'].forEach(function (s) { sacar(ctx, s); });
          pintarVacio(ctx);
          if (ctx.querySelector('.msn-vacio')) algo = true;
        }
      });
      if (pintarVaciaPagina()) algo = true;
      if (algo) de.classList.add('msn-on'); else de.classList.remove('msn-on');
      fallas = 0;
    } catch (e) {
      limpiar();
      if (++fallas >= 3) { clearInterval(iv); if (window.console) console.error('carrito-nuevo', e); }
    }
  }
  var iv = setInterval(tick, 700);
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', tick); else tick();
}();
