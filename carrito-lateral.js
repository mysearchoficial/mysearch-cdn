/* My Search · Agregar al carrito y abrir el carrito lateral (desde el 26/11/2026).
   window.msCarrito(pasos): agrega varios productos y, en vez de ir a /comprar/, abre el carrito lateral.
   Cada paso es una lista de campos del formulario de compra, ej. [['add_to_cart','383780051'],['quantity','1']].
   Todos los pasos menos el último se mandan directo; el último pasa por la función del tema
   (LS.addToCartEnhanced), que devuelve el carrito completo y redibuja el carrito lateral con todo.
   Si algo falla, va a /comprar/ como antes.
   También reemplaza, en el carrito, la barra de Wigy "Envío gratis / 3 Cuotas sin intereses" (169380):
   Wigy la calcula mal cuando hay un pack (kit nativo) y el carrito cambia sin recargar (resta dos veces
   el descuento del pack), y sus etiquetas se pisaban. La nuestra usa el Total real del carrito
   (sin el envío para la meta de envío gratis, desde el 29/11),
   con las mismas metas ($95.000 envío gratis, $145.000 tres cuotas) y etiquetas alineadas a su marca. */
!function () {
  var d = document, META_ENVIO = 95000, META_CUOTAS = 145000;
  var AZ = '#13294b', LIMA = '#d6f367';

  var css = '[data-component-id^="wigy-bp-169380"]{display:none!important}' +
    '.ms-meta{background:#fff;border-radius:12px;padding:12px 14px 6px;margin:10px 0;font-family:Inter,sans-serif;color:#181818}' +
    '.ms-meta .mm-t{margin:0 0 10px;font-size:13px;line-height:1.4}' +
    '.ms-meta .mm-t b{color:' + AZ + '}' +
    '.ms-meta .mm-bar{position:relative;height:8px;border-radius:99px;background:#eeeee9;margin:0 8px 0 0}' +
    '.ms-meta .mm-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:' + LIMA + ';transition:width .3s}' +
    '.ms-meta .mm-dot{position:absolute;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#eeeee9;border:2px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.08)}' +
    '.ms-meta .mm-dot.ok{background:' + LIMA + '}' +
    '.ms-meta .mm-lab{position:relative;height:56px;margin:6px 8px 0 0;font-size:10px;line-height:1.3}' +
    '.ms-meta .mm-lab span{position:absolute;top:0;width:96px;text-align:right;transform:translateX(-100%)}' +
    // La 2.ª etiqueta va angosta para que entre entre las dos marcas aun en celular (el tramo es ~21% del ancho).
    '.ms-meta .mm-lab span:last-child{width:60px}' +
    '.ms-meta .mm-lab span b{display:block;color:' + AZ + ';font-weight:700}';
  var st = d.createElement('style'); st.textContent = css; (d.head || d.documentElement).appendChild(st);

  function num(t) {
    var m = (t || '').replace(/\s/g, '').match(/\$([\d.]+)(,(\d{1,2}))?/);
    return m ? +m[1].replace(/\./g, '') + (m[3] ? +('0.' + m[3]) : 0) : 0;
  }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  var POS_ENVIO = (META_ENVIO / META_CUOTAS * 100).toFixed(2);
  // Costo de envío que está sumando el Total (0 si es gratis o no se calculó). El envío gratis se gana
  // con el monto de los productos, así que la barra lo descuenta; transf-carrito.js también lo usa.
  function envioDe(tot) {
    var modal = tot.closest('#modal-cart');
    var els = [].filter.call(d.querySelectorAll('#shipping-cost, .js-shipping-cost'), function (e) {
      return !!e.closest('#modal-cart') === !!modal && (!modal || modal.contains(e));
    });
    for (var i = 0; i < els.length; i++) {
      if (els[i].offsetParent === null) continue;
      var v = num(els[i].textContent);
      if (v) return v;
    }
    return 0;
  }
  window.msEnvioCarrito = envioDe;

  function metas() {
    [].forEach.call(d.querySelectorAll('.js-cart-total'), function (tot) {
      if (tot.offsetParent === null) return;
      var fila = tot.closest('.cart-total') || tot.parentNode;
      var caja = fila.parentNode;
      var total = num(tot.textContent);
      var el = caja.querySelector('.ms-meta');
      if (!total) { if (el) el.remove(); return; }
      if (!el) {
        el = d.createElement('div'); el.className = 'ms-meta';
        el.innerHTML = '<p class="mm-t"></p><div class="mm-bar"><i></i><span class="mm-dot e" style="left:' + POS_ENVIO + '%"></span><span class="mm-dot c" style="left:100%"></span></div>' +
          '<div class="mm-lab"><span style="left:' + POS_ENVIO + '%"><b>Envío gratis</b>' + plata(META_ENVIO) + '</span><span style="left:100%"><b>3 Cuotas sin intereses</b>' + plata(META_CUOTAS) + '</span></div>';
        caja.insertBefore(el, fila);
      }
      var prod = total - envioDe(tot);
      var t = prod < META_ENVIO ? 'Te faltan <b>' + plata(META_ENVIO - prod) + '</b> para Envío gratis'
        : total < META_CUOTAS ? 'Te faltan <b>' + plata(META_CUOTAS - total) + '</b> para 3 Cuotas sin intereses'
        : '¡<b>3 Cuotas sin intereses</b> desbloqueado! 🎉';
      var p = el.querySelector('.mm-t'); if (p.innerHTML !== t) p.innerHTML = t;
      el.querySelector('.mm-bar i').style.width = Math.min(100, prod / META_CUOTAS * 100).toFixed(1) + '%';
      el.querySelector('.mm-dot.e').classList.toggle('ok', prod >= META_ENVIO);
      el.querySelector('.mm-dot.c').classList.toggle('ok', total >= META_CUOTAS);
    });
  }
  metas(); setInterval(metas, 600);

  function abierto() { var m = d.getElementById('modal-cart'); return !!(m && m.classList.contains('modal-show')); }
  function abrir() {
    if (abierto()) return true;
    var bs = [].slice.call(d.querySelectorAll('a.js-modal-open[data-toggle="#modal-cart"]'));
    var b = bs.filter(function (a) { return a.offsetParent; })[0] || bs[0];
    if (!b) return false;
    b.click(); return true;
  }
  window.msAbrirCarrito = abrir;

  function fd(c) { var f = new FormData(); c.forEach(function (x) { f.append(x[0], x[1]); }); return f; }
  function items() { try { return JSON.stringify((window.LS && LS.cart && LS.cart.items || []).map(function (i) { return i.item_id + ':' + i.quantity; })); } catch (e) { return ''; } }

  function avisar(n) { try { d.dispatchEvent(new CustomEvent(n)); } catch (e) {} }
  // El carrito lateral se abre al tocar (con "Agregando…", lo dibuja carrito-nuevo.js) y los pasos intermedios
  // no siguen la redirección a /comprar/: el pedido ya agregó el producto y bajar la página entera costaba ~0,5 s por paso.
  window.msCarrito = function (pasos) {
    var resto = pasos.slice(0, -1), ult = pasos[pasos.length - 1];
    var p = Promise.resolve();
    avisar('ms:agregando');
    if (window.msNuevo) abrir();
    resto.forEach(function (c) {
      p = p.then(function () { return fetch('/comprar/', { method: 'POST', body: fd(c), credentials: 'same-origin', redirect: 'manual' }).catch(function () {}); });
    });
    return p.then(function () {
      var J = window.jQueryNuvem, L = window.LS;
      if (!ult) throw new Error('sin pasos');
      // En /comprar/ no hay carrito lateral: se agrega igual y el catch recarga la página.
      if (!J || !L || typeof L.addToCartEnhanced !== 'function' || !d.getElementById('modal-cart')) {
        return fetch('/comprar/', { method: 'POST', body: fd(ult), credentials: 'same-origin', redirect: 'manual' })
          .then(function () { throw new Error('sin carrito lateral'); });
      }
      var f = d.createElement('form');
      f.action = '/comprar/'; f.method = 'post'; f.style.display = 'none';
      ult.forEach(function (x) { var i = d.createElement('input'); i.type = 'hidden'; i.name = x[0]; i.value = x[1]; f.appendChild(i); });
      d.body.appendChild(f);
      var antes = items();
      L.addToCartEnhanced(J(f));
      return new Promise(function (ok, ko) {
        var t0 = Date.now();
        (function esperar() {
          if (items() !== antes) { f.remove(); return ok(); }
          if (Date.now() - t0 > 8000) { f.remove(); return ko(new Error('sin respuesta')); }
          setTimeout(esperar, 200);
        })();
      });
    }).then(function () {
      avisar('ms:agregado');
      if (!abrir()) location.href = '/comprar/';
    }).catch(function () { avisar('ms:agregado'); location.href = '/comprar/'; });
  };
}();

/* Envío del carrito siempre al día (desde el 29/11/2026).
   El tema guarda 30 minutos las opciones de envío que calculó (sessionStorage "shippingData") y, cada
   vez que se carga una página, las vuelve a mostrar sin fijarse si el carrito cambió. Ejemplo: el
   cliente calcula el envío con 1 localizador ($11.082,96), suma el pack y el carrito sigue cobrando
   envío aunque la checkout lo da gratis; o al revés, promete "Gratis" y la checkout cobra el envío.
   Anotamos para qué carrito se calculó cada envío; si al cargar la página el carrito es otro, borramos
   lo guardado y le pedimos al tema que recalcule con el mismo código postal. */
!function () {
  var d = document, CACHE = 'shippingData', NOTA = 'ms_envio_carrito';
  function leer(k) { try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function anotar(v) { try { sessionStorage.setItem(NOTA, JSON.stringify(v)); } catch (e) {} }
  function firma() {
    var c = window.LS && window.LS.cart;
    if (!c || !c.items) return null;
    return c.items.map(function (i) { return i.id + ':' + i.quantity; }).sort().join(',') + '|' + c.subtotal;
  }
  function conCodigoPostal() {
    var i = d.querySelector('#cart-shipping-container .js-shipping-input, #shipping-zipcode');
    if (!i) return false;
    if (i.value && i.value.trim()) return true;
    var m = d.cookie.match(/(?:^|;\s*)(?:calculator_zipcode|ns-zipcode)=([^;]+)/);
    if (!m) return false;
    i.value = decodeURIComponent(m[1]);
    return true;
  }
  // El tema arma el Total con LS.data.cart.total, que se completa recién cuando terminó de cargar.
  // Si se recalcula antes, el Total queda solo con el envío (pasó en vivo el 29/11 17:44, se volvió atrás).
  // Por eso se espera a que la página esté completa y ese dato tenga el monto, y después se controla.
  function temaListo() {
    var L = window.LS;
    return d.readyState === 'complete' && L && typeof L.calculateShippingOnCart === 'function' &&
      L.data && L.data.cart && L.data.cart.total > 0;
  }
  function totalMostrado() {
    var t = d.querySelector('.js-cart-total');
    var m = t && (t.textContent || '').replace(/\s/g, '').match(/\$([\d.]+)(,(\d{1,2}))?/);
    return m ? +m[1].replace(/\./g, '') + (m[3] ? +('0.' + m[3]) : 0) : 0;
  }
  function recalcular(intentos) {
    if (temaListo() && conCodigoPostal()) {
      setTimeout(function () {
        try { window.LS.calculateShippingOnCart(); } catch (e) {}
        // Control: el Total nunca puede ser menor que los productos.
        setTimeout(function () {
          var prod = window.LS.data.cart.total / 100, tot = totalMostrado();
          if (tot && tot + 1 < prod) { try { window.LS.calculateShippingOnCart(); } catch (e) {} }
        }, 5000);
      }, 1200);
      return;
    }
    if (intentos > 0) setTimeout(function () { recalcular(intentos - 1); }, 500);
  }
  var revisado = false;
  function revisar() {
    var f = firma();
    if (!f) return;
    var g = leer(CACHE), n = leer(NOTA);
    if (!g) { revisado = true; if (n) sessionStorage.removeItem(NOTA); return; }
    if (!revisado) {
      revisado = true;
      // Al cargar la página: si el envío guardado es de otro carrito (o no sabemos de cuál), se recalcula.
      if (!n || n.exp !== g.expiresAt || n.firma !== f) {
        sessionStorage.removeItem(CACHE);
        sessionStorage.removeItem(NOTA);
        recalcular(40);
        return;
      }
    }
    // Envío nuevo calculado por el tema: anotamos para qué carrito fue.
    if (!n || n.exp !== g.expiresAt) anotar({ exp: g.expiresAt, firma: f });
  }
  function arrancar() { revisar(); setInterval(revisar, 1000); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', arrancar); else arrancar();
}();
