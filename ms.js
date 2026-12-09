/* My Search · ms.js — generado por build.sh, no editar a mano. */

/* ---- nuevo-flag.js ---- */
try {
/* Versión nueva (sin Wigy) para todos desde el 09/12/2026.
   ?nuevo=0 vuelve a la anterior en este navegador por 24 h (para comparar); ?nuevo=1 vuelve a la nueva.
   Con la nueva, build.sh deja afuera los scripts viejos que dependen de Wigy. */
!function () {
  var q = location.search.match(/[?&]nuevo=([01])/), on = true, DIA = 864e5;
  try {
    if (q) { if (q[1] === '0') localStorage.setItem('msnuevo', '0:' + Date.now()); else localStorage.removeItem('msnuevo'); }
    var t = localStorage.getItem('msnuevo');
    if (t && t.indexOf('0:') === 0 && Date.now() - +t.slice(2) < DIA) on = false;
    else if (t) localStorage.removeItem('msnuevo');
  } catch (e) {}
  window.msNuevo = on;
  if (on) { document.documentElement.classList.add('msnuevo'); return; }
  var poner = function () {
    if (!document.body || document.getElementById('msnuevo-tag')) return;
    var a = document.createElement('a');
    a.id = 'msnuevo-tag'; a.href = '?nuevo=1'; a.textContent = 'Versión anterior · volver a la nueva';
    a.style.cssText = 'position:fixed;left:8px;top:100px;z-index:2147483000;background:#13294b;color:#fff;font:600 11px Inter,sans-serif;padding:4px 8px;border-radius:6px;opacity:.85;text-decoration:none';
    document.body.appendChild(a);
  };
  if (document.body) poner(); else document.addEventListener('DOMContentLoaded', poner);
}();

} catch (e) { if (window.console) console.error('ms.js: nuevo-flag.js', e); }

/* ---- sin-popup.js ---- */
try {
/* My Search · Sin el popup de $3.000 (Perfit / Marketing Nube) en las fichas y en el carrito.
   Decisión de los dueños (07/12/2026): tapa la compra. En la home y el resto sigue igual. */
!function () {
  var d = document, b = d.body;
  if (!b || !/\btemplate-(product|cart)\b/.test(b.className)) return;
  var st = d.createElement('style');
  st.textContent = '.p-layer{display:none!important}body.p-popup-open{overflow:auto!important}';
  d.head.appendChild(st);
}();

} catch (e) { if (window.console) console.error('ms.js: sin-popup.js', e); }

/* ---- huecos.js ---- */
try {
/* My Search · Sin huecos en las fichas.
   El CSS avanzado reserva alto fijo (min-height de 224 a 4.450 px) en los espacios donde dibuja Wigy, para que la
   página no salte mientras carga. Cuando lo de adentro es más bajo que la reserva queda un hueco en blanco (en PC,
   hasta 2.700 px en la Funda). Con lo nuevo (sin Wigy) la reserva no hace falta; con lo viejo se suelta apenas el
   contenido ya se dibujó y dejó de cambiar de alto. */
!function () {
  var d = document;
  if (!d.querySelector('[data-store^="product-info-"]')) return;
  if (window.msNuevo) {
    var st = d.createElement('style');
    st.textContent = '[data-nubesdk-slot]{min-height:0!important}';
    d.head.appendChild(st);
    return;
  }
  var alto = {}, vueltas = 0;
  function contenido(s) {
    var h = 0;
    for (var i = 0; i < s.children.length; i++) h += s.children[i].getBoundingClientRect().height;
    return Math.round(h);
  }
  var t = setInterval(function () {
    var slots = d.querySelectorAll('[data-nubesdk-slot]'), pendientes = 0;
    for (var i = 0; i < slots.length; i++) {
      var s = slots[i], k = s.getAttribute('data-nubesdk-slot');
      if (s.style.minHeight === '0px') continue;
      if (parseFloat(getComputedStyle(s).minHeight) < 1) continue;
      var h = contenido(s);
      if (h > 40 && alto[k] === h) s.style.minHeight = '0px';
      else { alto[k] = h; pendientes++; }
    }
    if (!pendientes || ++vueltas > 60) clearInterval(t);
  }, 700);
}();

} catch (e) { if (window.console) console.error('ms.js: huecos.js', e); }

/* ---- faq-plegable.js ---- */
try {
/* My Search · Preguntas frecuentes plegables.
   El editor de páginas de Tiendanube borra <details>, así que la página trae cada pregunta como
   <h3 class="msfaq-q"> seguida de su respuesta (<p>). Acá se arman las tarjetas plegables.
   Sin este script la página se lee igual, con todas las respuestas a la vista. */
!function () {
  var d = document, qs = d.querySelectorAll('h3.msfaq-q');
  if (!qs.length) return;
  var st = d.createElement('style');
  st.textContent =
    '.msfaq{background:#fff;border:1px solid #e2e2dc;border-radius:12px;margin:0 0 10px;padding:0 16px}' +
    '.msfaq h3.msfaq-q{margin:0!important;padding:15px 28px 15px 0!important;cursor:pointer;position:relative;font-size:16px!important}' +
    '.msfaq h3.msfaq-q:after{content:"";position:absolute;right:4px;top:50%;width:9px;height:9px;margin-top:-7px;border-right:2px solid #13294b;border-bottom:2px solid #13294b;transform:rotate(45deg);transition:transform .2s}' +
    '.msfaq.on h3.msfaq-q:after{transform:rotate(-135deg);margin-top:-2px}' +
    '.msfaq .msfaq-a{display:none;padding:0 0 15px}.msfaq.on .msfaq-a{display:block}' +
    '.msfaq .msfaq-a p{margin:0!important}';
  d.head.appendChild(st);
  [].forEach.call(qs, function (q) {
    var a = q.nextElementSibling;
    if (!a || a.tagName !== 'P') return;
    var box = d.createElement('div'); box.className = 'msfaq';
    var cuerpo = d.createElement('div'); cuerpo.className = 'msfaq-a';
    q.parentNode.insertBefore(box, q);
    box.appendChild(q); cuerpo.appendChild(a); box.appendChild(cuerpo);
    q.setAttribute('role', 'button'); q.setAttribute('tabindex', '0'); q.setAttribute('aria-expanded', 'false');
    function cambiar() { var on = box.classList.toggle('on'); q.setAttribute('aria-expanded', on ? 'true' : 'false'); }
    q.addEventListener('click', cambiar);
    q.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cambiar(); } });
    if (q.id && location.hash === '#' + q.id) { box.classList.add('on'); q.setAttribute('aria-expanded', 'true'); }
  });
}();

} catch (e) { if (window.console) console.error('ms.js: faq-plegable.js', e); }

/* ---- paginas.js ---- */
try {
/* My Search · Arreglos de las páginas de contenido (Preguntas frecuentes, ¿Quiénes somos?).
   El editor de páginas de Tiendanube borra display, box-sizing y object-fit de los estilos inline:
   los botones con fondo quedaban en línea y encimados. */
!function () {
  var d = document;
  if (!d.body || !/template-page/.test(d.body.className)) return;
  var st = d.createElement('style');
  st.textContent =
    '.template-page .user-content a[style*="background"]{display:block!important;box-sizing:border-box;max-width:100%;text-align:center;border-radius:12px}' +
    '.template-page .user-content ul[style*="background"]{border-radius:12px}' +
    '.template-page .user-content img[width][height]{object-fit:cover;object-position:center 30%}';
  d.head.appendChild(st);
}();

} catch (e) { if (window.console) console.error('ms.js: paginas.js', e); }

/* ---- contacto.js ---- */
try {
/* My Search · Contacto: WhatsApp grande primero, horario, Instagram, mail, despacho y links a FAQ y garantía.
   El texto de la página lo arma Tiendanube desde la configuración (solo texto plano): acá se reemplaza el párrafo de arriba.
   Abajo sigue lo nativo (teléfonos, mail, dirección y el formulario). */
!function () {
  var d = document;
  if (!d.body || !/template-contact/.test(d.body.className)) return;
  var p = d.querySelector('.contact-page p.mb-4');
  if (!p) return;
  var box = d.createElement('div');
  box.id = 'mscontacto';
  box.innerHTML = "<div style=\"max-width:720px;margin:0 auto;box-sizing:border-box;overflow-wrap:break-word;\">\n<p style=\"margin:0 0 16px;font-size:16px;line-height:1.55;color:#181818;\">Escribinos y te contestamos nosotros, Matías y Franco. Del otro lado no hay un bot.</p>\n<a href=\"https://wa.me/5493816155468?text=Hola%21%20Tengo%20una%20consulta\" target=\"_blank\" rel=\"noopener\" style=\"display:block;box-sizing:border-box;max-width:100%;text-align:center;background:#1a9e4f;color:#ffffff;text-decoration:none;font-weight:700;font-size:19px;padding:20px 18px;border-radius:12px;margin:0 0 12px;\">Escribinos por WhatsApp<br><span style=\"font-weight:400;font-size:14px;\">+54 9 381 615-5468</span></a>\n<ul style=\"list-style:none;margin:18px 0 8px;padding:0;\">\n<li style=\"margin:0 0 12px;font-size:16px;line-height:1.45;color:#181818;\"><b>Horario:</b> todos los días de 8 a 20 h.</li>\n<li style=\"margin:0 0 12px;font-size:16px;line-height:1.45;color:#181818;\"><b>Instagram:</b> <a href=\"https://www.instagram.com/mysearchoficial/\" target=\"_blank\" rel=\"noopener\" style=\"color:#13294b;\">@mysearchoficial</a></li>\n<li style=\"margin:0 0 12px;font-size:16px;line-height:1.45;color:#181818;\"><b>Mail:</b> <a href=\"mailto:mysearchoficial@gmail.com\" style=\"color:#13294b;word-break:break-all;\">mysearchoficial@gmail.com</a></li>\n<li style=\"margin:0 0 12px;font-size:16px;line-height:1.45;color:#181818;\"><b>Envíos:</b> despachamos de lunes a viernes. Si comprás antes de las 13 h, sale ese mismo día.</li>\n</ul>\n<h2 style=\"margin:26px 0 10px;font-size:22px;line-height:1.25;color:#13294b;\">Antes de escribir</h2>\n<a href=\"/preguntas-frecuentes/\" style=\"display:block;box-sizing:border-box;max-width:100%;text-align:center;background:#d6f367;color:#13294b;text-decoration:none;font-weight:700;font-size:16px;padding:14px 18px;border-radius:12px;margin:0 0 12px;\">Preguntas frecuentes</a>\n<a href=\"/preguntas-frecuentes/#garantia\" style=\"display:block;box-sizing:border-box;max-width:100%;text-align:center;background:#d6f367;color:#13294b;text-decoration:none;font-weight:700;font-size:16px;padding:14px 18px;border-radius:12px;margin:0 0 12px;\">Garantía de 30 días</a>\n<h2 style=\"margin:26px 0 10px;font-size:22px;line-height:1.25;color:#13294b;\">¿Preferís dejar un mensaje?</h2>\n<p style=\"margin:0 0 15px;font-size:15px;line-height:1.55;color:#181818;\">Completá el formulario y te respondemos por mail.</p>\n</div>";
  p.parentNode.replaceChild(box, p);
}();

} catch (e) { if (window.console) console.error('ms.js: contacto.js', e); }

/* ---- sello-wigy.js ---- */
try {
if (!window.msNuevo) {
/* Scripts del sello que dependen de Wigy (07/12/2026)
   Movidos del sello del diseño a este repo con las clases de Wigy con el prefijo app-23370_ que pone NubeSDK.
   El sello no se podía guardar más grande (el servidor rechaza el cambio). Copia fiel del sello salvo el prefijo,
   en el mismo orden. Las reglas de CSS de Wigy del «CSS avanzado» del diseño van al principio, también con el prefijo.
   Se van con la migración fuera de Wigy. */
!function(){if(document.getElementById('mssw-css'))return;var s=document.createElement('style');s.id='mssw-css';s.textContent="html.mspk .app-23370_wigy-bundle-cantidad-producto{overflow:hidden!important}html.msl [style*=\"background-color: rgb(26, 142, 69)\"], html.msl .app-23370_wigy-bundle-cantidad-savings-badge, html.msl [style*=\"background-color: rgb(214, 243, 103)\"] { background-color: rgb(207, 224, 90) !important; color: rgb(19, 41, 75) !important; font-weight: 800 !important; }html.msl .app-23370_wigy-bundle-cantidad-savings-badge { width: fit-content; border-radius: 8px !important; padding: 3px 7px !important; font-size: 11px !important; line-height: 1.25 !important; margin-top: 4px !important; }html.msl .app-23370_wigy-bundle-cantidad-producto { padding: 10px 12px !important; margin-bottom: 8px !important; border-radius: 14px !important; }html.msl .app-23370_wigy-bundle-cantidad-unit-image { object-fit: contain; width: 44px !important; height: 32px !important; }html.msl .app-23370_wigy-bundle-cantidad-label, html.msl .app-23370_wigy-precio-total, html.msl .app-23370_wigy-precio-prom:only-child { font-size: 0px !important; line-height: 1.2 !important; }html.msl .app-23370_wigy-bundle-cantidad-label::after { content: attr(data-t); font: 800 15px \"Plus Jakarta Sans\", sans-serif; color: rgb(19, 41, 75); }html.msl .app-23370_wigy-precio-total::after, html.msl .app-23370_wigy-precio-prom:only-child::after { content: attr(data-t); font: 800 17px \"Plus Jakarta Sans\", sans-serif; color: rgb(17, 17, 17); }html.msl .app-23370_wigy-bundle-cantidad-producto-precio { flex-direction: column-reverse; align-items: flex-end; display: flex !important; }html.msl .app-23370_wigy-precio-prom:not(:only-child) { font: 400 11px Inter, sans-serif !important; color: rgb(107, 114, 128) !important; }html.msl .app-23370_wigy-bundle-cantidad-badge-free-shipping { background: rgb(207, 224, 90) !important; }html.msl .app-23370_wigy-bundle-cantidad-badge-free-shipping p { color: rgb(19, 41, 75) !important; }html.msl .app-23370_wigy-gift-product-row { padding-top: 6px !important; margin-top: 8px !important; }html.msl .app-23370_wigy-gift-product-row img { width: 28px !important; height: 28px !important; }html.msl .app-23370_wigy-bundle-cantidad-variantes { display: none !important; }html.msl .app-23370_wigy-bundle-cantidad-producto { position: relative !important; }html.msl .app-23370_wigy-bundle-cantidad-badges-container { top: -11px; right: 10px; position: absolute !important; margin: 0px !important; width: auto !important; }html.msl .app-23370_wigy-bundle-cantidad-indicator-wrap { width: auto !important; min-width: 0px !important; height: auto !important; gap: 8px !important; align-items: center !important; }html.msl .app-23370_wigy-bundle-cantidad-indicator-wrap img { position: static !important; width: 44px !important; min-width: 44px !important; height: 32px !important; object-fit: contain !important; background: transparent !important; margin: 0px !important; }html.msl .app-23370_wigy-bundle-cantidad-radio { flex: 0 0 auto !important; position: static !important; margin: 0px !important; }html.msl .app-23370_wigy-bundle-cantidad-regalo { padding: 0px !important; margin: 0px !important; }#nube-sdk-slot-after_cart_summary .app-23370_wigy-widget-bundle-complementarios { display: none !important; }html.mst .app-23370_wigy-bundle-cantidad-boton[data-mst-total]::after { font-weight: 800; content: \" · \"attr(data-mst-total) !important; color: rgb(255, 255, 255) !important; white-space: pre !important; background: none !important; }html.mst form[data-store=\"product-form-375874883\"] #nube-sdk-slot-after_product_detail_add_to_cart button.nube-button:not(.app-23370_wigy-bundle-cantidad-boton)::after { content: none !important; display: none !important; }.app-23370_wigy-bundle-cantidad-boton[data-msfx-total]::after { font-weight: 800; content: \"  · \"attr(data-msfx-total) !important; color: rgb(255, 255, 255) !important; white-space: pre !important; background: none !important; }html.mspk .app-23370_wigy-bundle-cantidad-badges-container, html.mspk .app-23370_wigy-bundle-cantidad-unit-image, html.mspk .app-23370_wigy-bundle-cantidad-savings-badge, html.mspk .app-23370_wigy-bundle-cantidad-regalo, html.mspk .msfx-units, html.mspk .msfx-for, html.mspk #msl-uno { display: none !important; }html.mspk .app-23370_wigy-bundle-cantidad-producto { overflow: hidden; position: relative; padding: 14px !important; margin-bottom: 10px !important; border-radius: 14px !important; }html.mspk .app-23370_wigy-bundle-cantidad-main-row { width: 100%; display: flex !important; align-items: center !important; gap: 12px !important; }html.mspk .app-23370_wigy-bundle-cantidad-producto-detalles { flex: 1 1 0% !important; text-align: left !important; }html.mspk .app-23370_wigy-bundle-cantidad-producto-precio { opacity: 0; position: absolute !important; width: 1px !important; height: 1px !important; overflow: hidden !important; }html.mspk .app-23370_wigy-bundle-cantidad-boton[data-mspk-tr]::after { font-weight: 800; content: \" · \"attr(data-mspk-tr) !important; white-space: pre !important; }";(document.head||document.documentElement).appendChild(s);}();

/* -- MS Ficha Localizador v6 -- */
/*MS Ficha Localizador v6*/!function(){if(!window.__msFx&&/^\/productos\/localizador-mysearch\/?$/.test(location.pathname)){window.__msFx=1;var t=document,e=[],n={iPhone:"https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-app-findmy.png",Android:"https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-app-findhub.png"},a={iPhone:"iOS",Android:"Android"},i='',o={g:'<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',e:'<svg viewBox="0 0 24 24"><path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/></svg>',w:'<svg viewBox="0 0 24 24"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L4 20.5l1.2-4.2A8.5 8.5 0 1 1 21 12z"/></svg>'};t.addEventListener("click",(function(n){var a=n.target,i=a.closest&&a.closest("[data-msfx-os]");if(i){var o=i.getAttribute("data-msfx-os"),s=Math.max(d().length,1);e=[];for(var r=0;r<s;r++)e.push(o);var m=t.getElementById("msfx-os");m&&m.classList.remove("err");var u=t.getElementById("msfx-units");return u&&u.classList.remove("err"),p("","ok"),void c()}var x=a.closest&&a.closest("[data-msfx-u]");if(x){n.preventDefault(),n.stopPropagation(),e[+x.getAttribute("data-msfx-u")]=x.getAttribute("data-o");var g=t.getElementById("msfx-units");g&&g.classList.remove("err");var h=t.getElementById("msfx-os");return h&&h.classList.remove("err"),p("","ok"),void c()}var b=l();if(b&&(a===b||a.closest&&a.closest("input[type=submit],button")===b)){var v=f();if("iPhone"===v||"Android"===v||"mix"===v)return;n.preventDefault(),n.stopImmediatePropagation();var y="partial"===v&&t.getElementById("msfx-units")||t.getElementById("msfx-os");y&&(y.classList.add("err"),y.scrollIntoView({behavior:"smooth",block:"center"})),p("partial"===v?"Elegí iPhone o Android para cada localizador.":"Elegí iPhone o Android para seguir.","err")}}),!0),t.addEventListener("click",(function(t){t.target.closest&&t.target.closest(".app-23370_wigy-bundle-cantidad")&&(setTimeout(m,250),setTimeout(m,900))})),u();var s=new MutationObserver((function(){clearTimeout(s._t),s._t=setTimeout(u,200)}));s.observe(t.body,{childList:!0,subtree:!0})}function r(t){return t&&null!==t.offsetParent}function l(){for(var e=t.querySelectorAll("input[type=submit],button"),n=0;n<e.length;n++){var a=e[n];if(r(a)&&/Agregar al carrito/i.test(a.value||a.innerText||""))return a}return null}function d(){return[].slice.call(t.querySelectorAll('select[name^="dc_dim_334471967"]'))}function f(){var t=e.filter(Boolean);return t.length?t.length===e.length&&t.every((function(e){return e===t[0]}))?t[0]:t.length===e.length?"mix":"partial":null}function c(){var n=d();if(n.forEach((function(t){var e=t.closest(".nube-row")||t.parentElement;e&&!e.classList.contains("msfx-unit")&&e.classList.add("msfx-unit")})),[].forEach.call(t.querySelectorAll(".app-23370_wigy-bundle-cantidad p,.app-23370_wigy-bundle-cantidad span,.app-23370_wigy-bundle-cantidad div"),(function(t){!t.childElementCount&&/^SISTEMA OPERATIVO$/i.test((t.textContent||"").trim())&&t.classList.add("msfx-unit")})),e.length!==n.length){for(var i=f(),o="iPhone"===i||"Android"===i?i:null,s=[],r=0;r<n.length;r++)s.push(void 0!==e[r]&&"iPhone"!==i&&"Android"!==i?e[r]:o);e=s}n.forEach((function(t,n){e[n]&&t.value!==a[e[n]]&&(t.value=a[e[n]],t.dispatchEvent(new Event("change",{bubbles:!0})))}));var l=f(),c=t.querySelector('form#product_form select[name="variation[0]"]');c&&e[0]&&c.value!==a[e[0]]&&(c.value=a[e[0]],c.dispatchEvent(new Event("change",{bubbles:!0}))),[].forEach.call(t.querySelectorAll("[data-msfx-os]"),(function(t){t.classList.toggle("on",t.getAttribute("data-msfx-os")===l)}));var p=t.getElementById("msfx-units");if(n.length>1){var m=n[0].closest(".app-23370_wigy-bundle-cantidad"),u=m&&(m.querySelector("button .nube-column")||m),x="<p>¿Para qué celular es cada uno?</p>"+n.map((function(t,n){return'<div class="msfx-u"><span>Localizador '+(n+1)+'</span><span class="p">'+["iPhone","Android"].map((function(t){return'<em data-msfx-u="'+n+'" data-o="'+t+'" class="'+(e[n]===t?"on":"")+'">'+t+"</em>"})).join("")+"</span></div>"})).join("");p&&p.parentElement!==u&&(p.remove(),p=null),!p&&u&&((p=t.createElement("div")).id="msfx-units",p.className="msfx-units",u.appendChild(p)),p&&p.getAttribute("data-h")!==x&&(p.innerHTML=x,p.setAttribute("data-h",x))}else p&&p.remove();var g="iPhone"===l||"Android"===l?"para "+l:"mix"===l?"combinás iPhone y Android":"",h=n.length?n[0].closest(".app-23370_wigy-bundle-cantidad"):null;[].forEach.call(t.querySelectorAll(".app-23370_wigy-bundle-cantidad > button"),(function(e){var n=e.querySelector(".msfx-for"),a="mix"===l&&e.parentElement!==h?"":g;a?(n||((n=t.createElement("div")).className="msfx-for",(e.querySelector(".nube-column")||e).appendChild(n)),n.textContent!==a&&(n.textContent=a)):n&&n.remove()}));var b=t.querySelector("[data-msfx-msg]");b&&!b.classList.contains("err")&&(b.className="msfx-msg ok",b.textContent="iPhone"===l||"Android"===l?"Listo: tus localizadores van para "+l+".":"mix"===l?"Listo: combinás iPhone y Android.":"")}function p(e,n){var a=t.querySelector("[data-msfx-msg]");a&&(a.textContent=e,a.className="msfx-msg "+(n||""))}function m(){var e=l();if(e){var n=[].slice.call(t.querySelectorAll(".app-23370_wigy-bundle-cantidad > button")).filter((function(t){return(t.getAttribute("style")||"").indexOf("19, 41, 75")>=0}))[0],a="";if(n){var i=(n.innerText||"").replace(/\s+/g," "),o=i.match(/Total:\s*\$\s*([\d.]+)/)||i.match(/\$\s*([\d.]+)\s*c\/u/);o&&(a="$"+o[1])}a?e.getAttribute("data-msfx-total")!==a&&e.setAttribute("data-msfx-total",a):e.hasAttribute("data-msfx-total")&&e.removeAttribute("data-msfx-total")}}function u(){try{!function(){if(!t.getElementById("msfx-css")){var e=t.createElement("style");e.id="msfx-css",e.textContent=i,t.head.appendChild(e)}}(),function(){if(!t.getElementById("msfx-trust")){var e=l();if(e){for(var n=e,a=0;a<4&&n.parentElement&&n.parentElement.offsetWidth<=n.offsetWidth+40;a++)n=n.parentElement;var i=t.createElement("div");i.id="msfx-trust",i.className="msfx-trust",i.innerHTML='<div class="msfx-r"><div class="msfx-i">'+o.g+'</div><div><b>30 días de garantía</b><span>Si no te gusta, lo devolvés y te reintegramos el total.</span></div></div><div class="msfx-r"><div class="msfx-i">'+o.e+'</div><div><b>Envío a todo el país</b><span>Gratis desde $95.000. Despachamos de lunes a viernes.</span></div></div><div class="msfx-r"><div class="msfx-i">'+o.w+"</div><div><b>Te ayudamos a vincularlo</b><span>Por WhatsApp, con una persona del equipo.</span></div></div>",n.parentElement.insertBefore(i,n.nextSibling)}}}(),function(){if(!t.getElementById("msfx-os")){var e=[].slice.call(t.querySelectorAll(".app-23370_wigy-bundle-cantidad-title")).filter(r)[0];if(e){var a=t.createElement("div");a.id="msfx-os",a.className="msfx-os",a.innerHTML='<p class="l">Funciona con tu celular:</p><div class="msfx-seg" role="group" aria-label="Elegí tu celular"><button type="button" data-msfx-os="iPhone"><img src="'+n.iPhone+'" alt=""><span><b>iPhone</b><small>App Encontrar (Find My)</small></span></button><button type="button" data-msfx-os="Android"><img src="'+n.Android+'" alt=""><span><b>Android</b><small>App Localizador (Find Hub)</small></span></button></div><p class="msfx-hint">¿En casa hay de los dos? Cambiá el de cada localizador en tu pack.</p><div class="msfx-msg" data-msfx-msg></div>',e.parentElement.insertBefore(a,e)}}}(),c(),function(){var e=t.getElementById("nube-sdk-slot-after_product_detail_shipping_options");if(e){var n=e.querySelector(".nube-column");if(n){var a=[].slice.call(n.children),i=x(/^Te faltan/),o=x(/^Completá tu localizador/),s=x(/^Así lo usan/),r=x(/^Se conecta en 3 pasos/),l=x(/^¿Localizador o GPS/),d=x(/^Preguntas frecuentes/),f=x(/^🛡️ Garantía/),c=x(/^COMPRA 2 LOCALIZADORES/);if(f&&"none"!==f.style.display&&(f.style.display="none"),c&&"none"!==c.style.display&&(c.style.display="none"),i){var p=i.parentElement,m=[o,r,l,d].filter(Boolean),u=[].slice.call(p.children).filter((function(t){return m.indexOf(t)>=0}));u.length===m.length&&u.every((function(t,e){return t===m[e]}))||m.forEach((function(t){p.appendChild(t)})),s&&4&i.compareDocumentPosition(s)&&p.insertBefore(s,i)}}}function x(t){for(var e=0;e<a.length;e++)if(t.test((a[e].innerText||"").trim()))return a[e];return null}}(),m()}catch(t){}}}();

/* -- MS ficha Localizador v2 -- */
/*MS ficha Localizador v2*/!function(){if(document.querySelector('[data-store^="product-image-334471967"]')){var e=document,t=e.documentElement;t.classList.add("msl");var a,n={p:'<path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',k:'<circle cx="12" cy="12" r="8"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',c:'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',b:'<rect x="3" y="8" width="15" height="8" rx="2"/><path d="M21 11v2M6.5 11v2M9.5 11v2"/>'},o=[["p","Encontrá tus cosas","desde tu celular, en el mapa."],["k","Sin abono mensual:","lo pagás una sola vez."],["c","iPhone o Android:","elegís la versión de tu celular."],["b","Pila de 10 a 12 meses:","no hay que cargarlo."]],r=[["¿Lo veo en tiempo real?","Se actualiza cada vez que pasa cerca un celular. Siempre ves el último lugar y hace cuánto."],["¿Cuándo me llega?","Si pagás antes de las 13 h, sale ese día por Andreani. A CABA y GBA en 2 días hábiles; al resto, 2 o 3 (Patagonia, 3 a 5)."],["¿Es difícil de configurar?","Son 3 pasos, y si te trabás te ayudamos por WhatsApp de 8 a 20 h."]],s=Date.now();new MutationObserver(function(){clearTimeout(a),a=setTimeout(m,150)}).observe(e.body,{childList:!0,subtree:!0}),m(),setTimeout(m,15500)}function i(t,a){return(a||e).querySelector(t)}function l(t,a){return[].slice.call((a||e).querySelectorAll(t))}function c(t,a,n){var o=e.createElement(t);return o.id=a,o.innerHTML=n,o}function u(e,t){e&&e.getAttribute("data-t")!==t&&e.setAttribute("data-t",t)}function d(){return l("button").filter(function(e){return!e.closest("#msl-bar")&&/Agregar al carrito/.test(e.textContent)&&e.offsetHeight})[0]}function p(){var e=i("#msl-bar"),a=d();if(e&&a){var n=a.getBoundingClientRect().bottom<0;e.classList.toggle("on",n),t.classList.toggle("msl-bon",n);var o=i(".app-23370_wigy-bundle-cantidad-producto.app-23370_wigy-selected"),r=o&&((i(".app-23370_wigy-bundle-cantidad-label",o)||{}).textContent||"").replace(/\D/g,"")||"1",s=o&&i(".app-23370_wigy-precio-total",o),l=i("#msfx-os button.on b"),c=a.getAttribute("data-msfx-total")||(a.textContent.match(/\$[\d.]+/)||[])[0]||s&&(s.textContent.match(/\$[\d.]+/)||[])[0]||((i(".js-price-display")||{}).textContent||"").trim();void function(x,y){x.textContent!==y&&(x.textContent=y)}(e.querySelector("small"),(r>1?"Pack x"+r:"1 localizador")+" · "+(l?l.textContent.trim():"iPhone y Android")),function(x,y){x.textContent!==y&&(x.textContent=y)}(e.querySelector("span"),c),e.classList.toggle("eg",+c.replace(/\D/g,"")>=95e3)}}function m(){var a;(a=function(){var x=[].filter.call(document.querySelectorAll("button"),function(b){return/Encontrá tus cosas/.test(b.textContent)&&/Pila de/.test(b.textContent)})[0];return x&&(x.style.display="none"),x}())&&!i("#msl-ben")&&a.parentNode.insertBefore(c("div","msl-ben",o.map(function(e){return'<div><i><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#FAF8F3" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+n[e[0]]+"</svg></i><p><b>"+e[1]+"</b> "+e[2]+"</p></div>"}).join("")),a.nextSibling),function(){var e=i("#button-23370-1lux4q");if(e&&!i("#msl-pasos")){var t=(i("a.btn-whatsapp")||{}).href||"";e.parentNode.insertBefore(c("section","msl-pasos",'<h2 class="msl-t">Se conecta en un minuto</h2><p class="msl-s">Con la app que ya tenés: Encontrar en iPhone o Localizador en Android.</p><ol><li><b>1</b>Abrí la app</li><li><b>2</b>Prendelo y acercalo</li><li><b>3</b>Ponele nombre</li></ol><div class="msl-v"><iframe src="https://customer-nupyy2ilucqme8tt.cloudflarestream.com/d816a3f239dc11d97b432edb038d4258/iframe" loading="lazy" allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture" allowfullscreen title="Cómo lo conecto"></iframe></div><p class="msl-w">¿Te trabás? '+(t?'<a href="'+t.split("?")[0]+"?text="+encodeURIComponent("Hola! Necesito ayuda para vincular mi localizador")+'" target="_blank" rel="noopener">Escribinos por WhatsApp</a>':"Escribinos por WhatsApp")+" y lo hacemos juntos.</p>"),e.nextSibling)}}(),l('select[name^="dc_gift_"]').forEach(function(e){var t=[].filter.call(e.options,function(e){return/Negro/.test(e.textContent)})[0];t&&e.value!=t.value&&(e.value=t.value,e.dispatchEvent(new Event("change",{bubbles:!0}))),(e.closest(".select-container")||e.parentNode).style.display="none"}),l(".js-price-display,.js-compare-price-display,.js-payment-discount-price-product").forEach(function(e){var t=e.textContent;/,00\s*$/.test(t)&&(e.textContent=t.replace(/,00\s*$/,"").trim())}),l("h5.font-big").forEach(function(e){"Descripción"==e.textContent.trim()&&e.classList.add("msl-t")}),function(){u(i("#txt-23370-13pb2st"),"Elegí tu pack"),u(i("#msfx-os>p"),"¿Qué celular tenés?"),l(".app-23370_wigy-bundle-cantidad-label").forEach(function(e){var t=(e.textContent.match(/\d+/)||["1"])[0];u(e,t+(t>1?" localizadores":" localizador"))}),l(".app-23370_wigy-precio-total").forEach(function(e){u(e,(e.textContent.match(/\$[\d.]+/)||[""])[0])}),l(".app-23370_wigy-precio-prom").forEach(function(e){u(e,e.textContent.replace(/\s*c\/u/,""))});var e=i("#button-23370-1ctwjki");if(e&&!i("#msl-uno")){var a=c("a","msl-uno","¿En casa hay iPhone y Android? Elegí uno por uno ›");a.href="#",a.onclick=function(e){e.preventDefault(),a.textContent=t.classList.toggle("msl-u")?"Listo, ocultar ‹":"¿En casa hay iPhone y Android? Elegí uno por uno ›"},e.parentNode.insertBefore(a,e)}var n=i("#msfx-trust");if(n&&!i("#msl-after")){var o=c("div","msl-after",'<div class="msl-rv"><div class="st">★★★★★ <span>4,8 · 467 reseñas</span></div><p>“Funciona excelente, la verdad estoy muy conforme. Gracias”</p><div class="w"><span>Ramón G. · comentario en Instagram</span><a href="#">Ver más ›</a></div></div><div class="msl-faq"><h4>Lo que más nos preguntan</h4>'+r.map(function(e){return"<div><b>"+e[0]+"</b>"+e[1]+"</div>"}).join("")+'</div><div class="msl-ch"><span>30 días de garantía</span><span>Devolución del total</span><span>Ayuda por WhatsApp</span></div>');o.querySelector(".w a").onclick=function(e){e.preventDefault();var t=i(".msrv");t&&t.scrollIntoView({behavior:"smooth",block:"start"})},n.parentNode.insertBefore(o,n)}}(),(i(".msft")&&i("#msfx-os")||Date.now()-s>15e3)&&(function(){var e=i("#msfx-os");if(e&&!e.getAttribute("data-msl")&&(e.setAttribute("data-msl",1),!i("button.on",e))){var t=l("button",e).filter(function(e){return/^Android/.test(e.textContent.trim())})[0];t&&t.click()}}(),function(){if(!i("#msl-bar")&&d()){var t=c("div","msl-bar",'<div><small></small><b><span></span><em>ENVÍO GRATIS</em></b></div><a href="#" role="button">Agregar al carrito</a>');e.body.appendChild(t),t.querySelector("a").onclick=function(e){e.preventDefault();var t=d();t&&t.scrollIntoView({behavior:"smooth",block:"center"})},addEventListener("scroll",p,{passive:!0})}}()),p()}}();

/* -- MS ficha Tarjeta -- */
/*MS ficha Tarjeta*/!function(){var t=document;if(t.querySelector('[data-store^="product-image-375874883"]')){t.documentElement.classList.add("msl","mst");var e,a=[['<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M3 11h18"/>',"Encontrá tu billetera","desde el celular, en el mapa."],['<circle cx="12" cy="12" r="8"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',"Sin abono mensual:","la pagás una sola vez."],['<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',"Dual:","la misma tarjeta sirve para iPhone y Android."],['<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',"Recargable:","de 3 a 6 meses por carga, sin pilas."]],n=[["¿Entra en mi billetera?","Sí: mide como una tarjeta de crédito y tiene 1,8 mm de espesor."],["¿Con qué la cargo?","Con el cargador MySearch o con cualquier cargador inalámbrico de celular."],["¿La veo en tiempo real?","Se actualiza cada vez que pasa cerca un celular. Ves el último lugar y hace cuánto."]];new MutationObserver(function(){clearTimeout(e),e=setTimeout(s,150)}).observe(t.body,{childList:!0,subtree:!0}),s()}function r(e,a){return(a||t).querySelector(e)}function i(e,a){return[].slice.call((a||t).querySelectorAll(e))}function o(e,a,n){var r=t.createElement(e);return r.id=a,r.innerHTML=n,r}function c(t,e){t&&t.getAttribute("data-t")!==e&&t.setAttribute("data-t",e)}function s(){i(".js-price-display,.js-compare-price-display,.js-payment-discount-price-product").forEach(function(t){var e=t.textContent;/,00\s*$/.test(e)&&(t.textContent=e.replace(/,00\s*$/,"").trim())}),i("p").forEach(function(t){!t.children.length&&"¡Aprovechá las promociones!"==t.textContent.trim()&&(t.classList.add("mst-t"),c(t,"Elegí tu pack"))}),i(".app-23370_wigy-bundle-cantidad-label").forEach(function(t){var e=(t.textContent.match(/\d+/)||[1])[0];c(t,e+(e>1?" tarjetas":" tarjeta"))}),i(".app-23370_wigy-precio-total").forEach(function(t){c(t,(t.textContent.match(/\$[\d.]+/)||[""])[0])}),i(".app-23370_wigy-precio-prom").forEach(function(t){c(t,t.textContent.replace(/\s*c\/u/,""))});var t=i(".app-23370_wigy-bundle-cantidad-producto").filter(function(t){return/10, 39, 130|19, 41, 75/.test(t.getAttribute("style")||"")})[0],e=t&&((r(".app-23370_wigy-precio-total",t)||r(".app-23370_wigy-precio-prom",t)||{}).textContent||"").match(/\$[\d.]+/),s=i(".app-23370_wigy-bundle-cantidad-boton").filter(function(t){return t.offsetHeight})[0];s&&e&&s.getAttribute("data-mst-total")!==e[0]&&s.setAttribute("data-mst-total",e[0]);var l=i("button").filter(function(t){return/Encontrá tu billetera/.test(t.textContent)&&/Recargable/.test(t.textContent)})[0];l&&!r("#msl-ben")&&(l.style.display="none",l.parentNode.insertBefore(o("div","msl-ben",a.map(function(t){return'<div><i><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#FAF8F3" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+t[0]+"</svg></i><p><b>"+t[1]+"</b> "+t[2]+"</p></div>"}).join("")),l.nextSibling));var d=r(".msfi");d&&!r("#msl-after")&&d.parentNode.insertBefore(o("div","msl-after",'<div class="msl-rv"><div class="st">★★★★★ <span>4,8 · 467 reseñas</span></div><p>“Funciona excelente, la verdad estoy muy conforme. Gracias”</p><div class="w"><span>Ramón G. · comentario en Instagram</span><a href="#" onclick="var v=document.querySelector(\'.msrv\');v&&v.scrollIntoView({behavior:\'smooth\'});return false">Ver más ›</a></div></div><div class="msl-faq"><h4>Lo que más nos preguntan</h4>'+n.map(function(t){return"<div><b>"+t[0]+"</b>"+t[1]+"</div>"}).join("")+'</div><div class="msl-ch"><span>30 días de garantía</span><span>Devolución del total</span><span>Ayuda por WhatsApp</span></div>'),d)}}();

/* -- MS packs premium -- */
/*MS packs premium*/!function(t){var e=t.querySelector('[data-store^="product-image-334471967"]'),n=t.querySelector('[data-store^="product-image-375874883"]');if(e||n){t.documentElement.classList.add("mspk");var M,a,r=!1,i=function(){return""},o="<span>MÁS ELEGIDO</span><span>"+(e?"<em>3x2</em>":"")+"<em>ENVÍO GRATIS</em></span>";(M=new MutationObserver(function(){b(),M.takeRecords()})).observe(t.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["style","class"]}),b()}function s(e,n){return(n||t).querySelector(e)}function u(e,n){return[].slice.call((n||t).querySelectorAll(e))}function c(t){var e=(t||"").match(/\$\s*([\d.]+)/);return e?+e[1].replace(/\./g,""):0}function d(t){return"$"+Math.round(t).toLocaleString("es-AR")}function l(t,e){t.getAttribute("data-h")!==e&&(t.innerHTML=e,t.setAttribute("data-h",e))}function p(e,n,a,r){var i=t.createElement(e);return i.className=n,r?a.insertBefore(i,r):a.appendChild(i),i}function m(){return u(".app-23370_wigy-bundle-cantidad-producto").filter(function(t){return/10, 39, 130|19, 41, 75/.test(t.getAttribute("style")||"")})[0]}function f(){var t=s("#msfx-os");if(e&&t){var n=s("#mspk-mix");n||((n=p("div","",t.parentNode,t.nextSibling)).id="mspk-mix",n.innerHTML='<a href="#" class="l"></a><div class="u"></div>',n.addEventListener("click",function(t){var e=t.target.closest(".l"),n=t.target.closest("[data-i]");if(e||n){if(t.preventDefault(),e)r=!r;else{var a=m(),i=a&&u(".msfx-u",a)[+n.getAttribute("data-i")],o=i&&u("em",i).filter(function(t){return t.getAttribute("data-o")==n.getAttribute("data-o")})[0];o&&o.click()}setTimeout(f,60)}}));var a=m(),i=a?u(".msfx-u",a):[];n.style.display=i.length?"":"none",l(n.firstChild,r?"Listo, ocultar ‹":"¿En casa hay iPhone y Android? Elegí uno por uno ›");var o=n.lastChild;o.style.display=r&&i.length?"":"none",l(o,"<p>Elegí el celular de cada uno. Se ajusta al pack que elijas.</p>"+i.map(function(t,e){return'<div class="r"><span>Localizador '+(e+1)+"</span><span>"+["iPhone","Android"].map(function(n){var a=u("em",t).some(function(t){return t.getAttribute("data-o")==n&&t.classList.contains("on")});return'<button type="button" data-i="'+e+'" data-o="'+n+'" class="'+(a?"on":"")+'">'+n+"</button>"}).join("")+"</span></div>"}).join(""))}}function b(){u(".app-23370_wigy-bundle-cantidad-producto").forEach(function(t,e){var n=+(s(".app-23370_wigy-bundle-cantidad-label",t)||{textContent:""}).textContent.replace(/\D/g,"")||e+1,a=s(".app-23370_wigy-precio-total",t),r=s(".app-23370_wigy-precio-prom",t),u=a&&c(a.textContent)||r&&c(r.textContent)*n;if(u){var m=s(".app-23370_wigy-bundle-cantidad-main-row",t),f=s(".mspk-pr",t)||m&&p("div","mspk-pr",m);f&&l(f,"<small>por transferencia</small><b>"+d(.9*u)+"</b><s>"+d(u)+(/3x2/.test(o)?" con tarjeta":" precio de lista")+"</s>");var b=s(".app-23370_wigy-bundle-cantidad-producto-detalles",t),g=i(n),v=s(".mspk-g",t)||g&&b&&p("p","mspk-g",b);v&&l(v,g),3==n&&!s(".mspk-band",t)&&l(p("div","mspk-band",t,t.firstChild),o)}}),function(){var t=m(),e=u(".app-23370_wigy-bundle-cantidad-boton").filter(function(t){return t.offsetHeight})[0];if(t&&e){var n=s(".mspk-pr b",t),a=s(".mspk-pr s",t);n&&e.getAttribute("data-mspk-tr")!==n.textContent&&e.setAttribute("data-mspk-tr",n.textContent)}}(),/3x2/.test(o)&&!s(".mspk-nt")&&function(b){b&&l(p("p","mspk-nt",b.parentNode,b),"El ahorro compara con comprar los localizadores sueltos y pagar por transferencia.")}(u(".app-23370_wigy-bundle-cantidad-boton").filter(function(t){return t.offsetHeight})[0]),f()}}(document);

/* -- MS packs miniaturas -- */
/*MS packs miniaturas*/!function(e){var t=e.querySelector('[data-store^="product-image-334471967"]'),r=e.querySelector('[data-store^="product-image-375874883"]');if(t||r){var N,a,o="https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/ms-th-",c=o+(t?"keytag":"cargador")+".jpg";(N=new MutationObserver((function(e){e.every((function(e){return e.target.closest&&e.target.closest(".msfx-msg,.mspk-th,.mspk-ah")}))||(s(),N.takeRecords())}))).observe(e.body,{childList:!0,subtree:!0}),s()}function n(e){var t=(e||"").match(/\$\s*([\d.]+)/);return t?+t[1].replace(/\./g,""):0}function s(){var a=[].slice.call(e.querySelectorAll(".app-23370_wigy-bundle-cantidad-producto")),s=a[0]&&a[0].querySelector(".mspk-pr s"),u=s&&n(s.textContent);u&&a.forEach((function(a,s){var l=+(a.querySelector(".app-23370_wigy-bundle-cantidad-label")||{textContent:""}).textContent.replace(/\D/g,"")||s+1,i=a.querySelector(".mspk-pr b"),d=i&&n(i.textContent),m=a.querySelector(".app-23370_wigy-bundle-cantidad-producto-detalles"),p=a.querySelector(".mspk-pr"),g=a.querySelector('img[alt^="Imagen unidad"]');if(d&&m&&g){var h,y=0,b='<i class="u" style="background-image:url('+(r&&l>2?o+"tarjeta3.jpg":g.currentSrc||g.src)+')"></i>';if(y)for(b+="<b>+</b>",h=0;h<y;h++)b+='<i class="g" style="background-image:url('+c+')"></i>';var f=l*u-d,v="Ahorrás $"+f.toLocaleString("es-AR")+(l>1?" · "+Math.round(f/(l*u)*100)+"%":""),k=a.querySelector(".mspk-th")||m.appendChild(e.createElement("div"));k.className="mspk-th",k.getAttribute("data-h")!==b&&(k.innerHTML=b,k.setAttribute("data-h",b));var S=a.querySelector(".mspk-ah")||p.appendChild(e.createElement("em"));S.className="mspk-ah",S.textContent!==v&&(S.textContent=v)}}))}}(document);

}

} catch (e) { if (window.console) console.error('ms.js: sello-wigy.js', e); }

/* ---- wigy-clases.js ---- */
try {
/* Wigy · selectores con y sin prefijo (07/12/2026)
   Desde diciembre de 2026 NubeSDK le antepone «app-23370_» a cada clase de Wigy («wigy-selected» pasa a ser
   «app-23370_wigy-selected») y renombra cualquier clase sin prefijo que se le agregue, así que no se
   pueden copiar. window.msW(sel) devuelve el selector en las dos formas; los scripts de este repo lo
   usan en querySelector, closest y CSS. Va primero en ms.js. */
window.msW = function (sel) {
  var p = sel.replace(/\.wigy-/g, '.app-23370_wigy-');
  return p === sel ? sel : sel + ',' + p;
};

} catch (e) { if (window.console) console.error('ms.js: wigy-clases.js', e); }

/* ---- wigy-caja.js ---- */
try {
if (!window.msNuevo) {
/* Wigy · caja del botón «Agregar al carrito» (30/11/2026)
   Wigy empezó a envolver el botón en una caja propia con display:flex en fila. Los bloques que el sello
   agrega después del botón (nota del ahorro, reseñas, videos, FAQ, ficha técnica) quedaban adentro de esa
   caja y se veían en columnas angostas, una al lado de la otra. Esto la vuelve una columna. */
(function () {
  var d = document;
  if (d.getElementById('mswc-css')) return;
  var st = d.createElement('style');
  st.id = 'mswc-css';
  st.textContent =
    msW('.wigy-widget-bundle-cantidad .nube-box:has(> .wigy-bundle-cantidad-boton)') + '{display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;align-items:stretch!important}' +
    msW('.wigy-widget-bundle-cantidad .nube-box:has(> .wigy-bundle-cantidad-boton)>*') + '{width:auto!important;max-width:100%!important;flex:none!important}';
  (d.head || d.documentElement).appendChild(st);
})();

}

} catch (e) { if (window.console) console.error('ms.js: wigy-caja.js', e); }

/* ---- bf-timer.js ---- */
try {
/* My Search · Black Friday: barra negra con cuenta regresiva arriba de todo.
   Va dentro del encabezado fijo del tema, así que acompaña al bajar (celular y computadora).
   Mientras está, se oculta la barra de anuncios (slot before_main_content de NubeSDK, 53px).
   NO se apaga sola (decisión de Matías, 29/11): se apaga a mano con window.msBF = 0 en el sello, antes de la línea de ms.js.
   Pasado el 01/12/2026 00:00 deja de mostrar la cuenta regresiva y queda «BLACK FRIDAY · Ver el kit · 40% OFF» hasta el 31/12/2026 23:59 (después se apaga sola).
   Para probar antes de fecha: ?msbt=1 */
!function () {
  var d = document, html = d.documentElement;
  var INI = new Date('2026-11-25T00:00:00-03:00').getTime();
  var FIN = new Date('2026-12-01T00:00:00-03:00').getTime();
  var forzar = /[?&]msbt=1/.test(location.search);
  var ahora = Date.now();
  if (window.msBF === 0 || window.msBF === false || Date.now() > Date.parse('2026-12-31T23:59:59-03:00')) return;
  if (!forzar && ahora < INI) return;
  if (d.getElementById('msbt')) return;

  var LOC = '/productos/localizador-mysearch/';
  var SLOT = '[data-nubesdk-slot="before_main_content"]';

  var css =
    'html.msbt-on ' + SLOT + '{display:none!important}' +
    'header.js-head-main>#msbt{flex:0 0 100%;width:100%}' +
    '#msbt{font-family:Inter,sans-serif;color:#fff;background:#0b0b0c;height:53px;display:flex;align-items:center;justify-content:center;gap:22px;padding:0 16px;border-bottom:2px solid #E3262F;box-sizing:border-box;text-decoration:none;position:relative;z-index:2}' +
    '#msbt *{box-sizing:border-box}' +
    '#msbt .t{background:#E3262F;color:#fff;font-weight:800;font-size:13px;letter-spacing:.08em;padding:5px 10px;border-radius:4px;white-space:nowrap}' +
    '#msbt .l{font-size:13px;letter-spacing:.06em;color:#b9bdc6;text-transform:uppercase;white-space:nowrap}' +
    '#msbt .c{display:flex;gap:6px;align-items:center}' +
    '#msbt .b{background:#1c1d21;border:1px solid #3a3d44;border-radius:5px;padding:3px 7px;font-size:16px;font-weight:800;min-width:44px;text-align:center;font-variant-numeric:tabular-nums;color:#fff;line-height:1.3}' +
    '#msbt .b small{font-size:10px;color:#9aa0ab;font-weight:600;margin-left:2px}' +
    '#msbt .cta{color:#fff;font-weight:700;font-size:13px;border-bottom:1px solid #E3262F;padding-bottom:1px;white-space:nowrap}' +
    '#msbt.fin .l,#msbt.fin .c{display:none!important}#msbt.fin .cta{display:inline!important}' +
    '@media(max-width:767px){#msbt{height:46px;gap:8px;padding:0 10px}#msbt .l,#msbt .cta{display:none}#msbt .t{font-size:11px;padding:4px 7px}#msbt .b{min-width:0;font-size:14px;padding:3px 5px}#msbt .c{gap:4px}}' +
    '@media(max-width:340px){#msbt .t{font-size:10px;padding:3px 5px}#msbt .b{font-size:13px;padding:2px 4px}#msbt .b small{font-size:9px}}';

  var st = d.createElement('style'); st.id = 'msbt-css'; st.textContent = css; d.head.appendChild(st);

  var bar = d.createElement('a');
  bar.id = 'msbt'; bar.href = LOC;
  bar.setAttribute('aria-label', 'Black Friday: ver el Kit Black Friday');
  bar.innerHTML = '<span class="t">BLACK FRIDAY</span><span class="l">Termina en</span>' +
    '<span class="c" role="timer"><span class="b" data-u="d"></span><span class="b" data-u="h"></span><span class="b" data-u="m"></span><span class="b" data-u="s"></span></span>' +
    '<span class="cta">Ver el kit · 40% OFF →</span>';

  // En las fichas que ya muestran el kit (Localizador y Tarjeta), en vez de cambiar de página, baja hasta el kit.
  bar.addEventListener('click', function (e) {
    var kit = d.getElementById('msbf');
    if (kit) { e.preventDefault(); kit.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  });

  function cabecera() { return d.querySelector('header.js-head-main'); }
  function poner() {
    if (!d.body) return false;
    var hd = cabecera();
    if (hd) { if (hd.firstChild !== bar) hd.insertBefore(bar, hd.firstChild); }
    else if (!bar.parentNode) d.body.insertBefore(bar, d.body.firstChild);
    html.classList.add('msbt-on');
    return true;
  }

  function p(n) { return (n < 10 ? '0' : '') + n; }
  var celdas, timer;
  function tick() {
    var r = FIN - Date.now();
    if (r <= 0 && !forzar) { bar.classList.add('fin'); clearInterval(timer); return; }
    r = Math.max(0, r);
    var s = Math.floor(r / 1e3), D = Math.floor(s / 86400), H = Math.floor(s % 86400 / 3600), M = Math.floor(s % 3600 / 60), S = s % 60;
    celdas = celdas || bar.querySelectorAll('[data-u]');
    var v = { d: D + '<small>d</small>', h: p(H) + '<small>h</small>', m: p(M) + '<small>m</small>', s: p(S) + '<small>s</small>' };
    for (var i = 0; i < celdas.length; i++) celdas[i].innerHTML = v[celdas[i].getAttribute('data-u')];
  }
  function sacar() {
    clearInterval(timer);
    html.classList.remove('msbt-on');
    bar.parentNode && bar.parentNode.removeChild(bar);
  }

  tick();
  if (!poner()) d.addEventListener('DOMContentLoaded', poner);
  timer = setInterval(tick, 1000);
  // Si el tema o una app vuelve a dibujar el principio de la página, la barra vuelve a su lugar.
  var t;
  new MutationObserver(function () {
    clearTimeout(t);
    t = setTimeout(function () { var hd = cabecera(); if (html.classList.contains('msbt-on') && (!bar.parentNode || (hd && hd.firstChild !== bar))) poner(); }, 100);
  }).observe(cabecera() || d.body || html, { childList: true });
}();
} catch (e) { if (window.console) console.error('ms.js: bf-timer.js', e); }

/* ---- combo-os.js ---- */
try {
if (!window.msNuevo) {
/* My Search · Selector de celular (iPhone / Android) al pie del combo elegido.
   Estilos compartidos (.mso) para las fichas del Localizador y la Tarjeta; el kit Black Friday
   (kit-bf.js) arma su propio pie con estas mismas clases.
   En la ficha del Localizador reemplaza el selector de arriba («¿Qué celular tenés?») por uno al pie
   del pack elegido de Wigy. Usa los atributos data-msfx-os / data-msfx-u del script «MS Ficha Localizador v6»
   del sello, que es el que guarda la elección y la pasa a los selectores de Wigy. */
!function () {
  var d = document, H = d.documentElement;
  var esLoc = !!d.querySelector('[data-store^="product-image-334471967"]');
  var esTarj = !!d.querySelector('[data-store^="product-image-375874883"]');
  if (!esLoc && !esTarj) return;

  var IMG = {
    iPhone: 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-app-findmy.png',
    Android: 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-app-findhub.png'
  };
  var OS = ['iPhone', 'Android'];

  var css =
    '#msfx-os,#mspk-mix,#msfx-units,.msfx-for{display:none!important}' +
    '.mso{display:block;background:#fff;color:#13294b;font-family:Inter,sans-serif;text-align:left;white-space:normal;cursor:default;line-height:1.3}' +
    msW('.wigy-bundle-cantidad-producto .mso') + '{border-top:1px solid #e6e8ee;margin:12px -14px -14px;padding:12px 14px 14px;border-radius:0 0 12px 12px}' +
    '#msbf .mso{padding:12px 14px 14px}#msbf:not(.on) .mso{display:none}' +
    '.mso .h{margin:0 0 8px;padding:0;font:700 13px Inter,sans-serif!important;color:#13294b;text-transform:none;letter-spacing:0}' +
    '.mso .h b{font-weight:700}.mso .h .t2,.mso.mix .h .t1{display:none}.mso.mix .h .t2{display:inline}' +
    '.mso .seg{display:grid;grid-template-columns:1fr 1fr;gap:8px}.mso.mix .seg{display:none}' +
    '.mso .seg span{display:flex;align-items:center;justify-content:center;gap:8px;height:46px;border:1.5px solid #d5d9e2;border-radius:10px;background:#fff;font:700 15px Inter,sans-serif;color:#13294b;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.mso .seg img{width:22px;height:22px}' +
    '.mso .seg span.on{background:#13294b;border-color:#13294b;color:#fff}' +
    '#msbf .mso .seg span.on,#msbf .mso .pl em.on{background:#0b0b0c;border-color:#0b0b0c;color:#fff}' +
    '.mso .uu{display:none}.mso.mix .uu{display:block}' +
    '.mso .u{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:6px 0;border-top:1px solid #f0f1f4}.mso .u:first-child{border-top:0}' +
    '.mso .u>span:first-child{font:600 13.5px Inter,sans-serif}' +
    '.mso .pl{display:inline-flex;background:#f1f3f7;border-radius:999px;padding:3px}' +
    '.mso .pl em{font:700 13px Inter,sans-serif;font-style:normal;padding:7px 14px;border-radius:999px;color:#13294b;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.mso .pl em.on{background:#13294b;color:#fff}' +
    '.mso .mix{display:inline-block;margin-top:10px;font:600 12.5px Inter,sans-serif;color:#13294b;text-decoration:underline;cursor:pointer}' +
    '.mso .mix .m2,.mso.mix .mix .m1{display:none}.mso.mix .mix .m2{display:inline}' +
    '.mso.err{box-shadow:inset 0 0 0 2px #E3262F}' +
    '@media(max-width:360px){.mso .pl em{padding:6px 11px}.mso .seg span{font-size:14px}}';
  var st = d.createElement('style'); st.id = 'mso-css'; st.textContent = css; d.head.appendChild(st);

  /* Arma el pie. a = atributo para "todos" (p. ej. data-msfx-os), u = atributo por unidad (data-msfx-u).
     oss = sistema de cada localizador ("iPhone"/"Android"/null). */
  window.msoHTML = function (n, oss, a, u, mix) {
    var todos = oss.every(function (x) { return x && x === oss[0]; }) ? oss[0] : null;
    var h = '<p class="h"><span class="t1">¿Para qué tipo de celular buscás el localizador?</span><span class="t2">¿Para qué celular es cada uno?</span></p>' +
      '<div class="seg">' + OS.map(function (o) {
        return '<span role="button" tabindex="0" ' + a + '="' + o + '" class="' + (todos === o ? 'on' : '') + '"><img src="' + IMG[o] + '" alt="">' + o + '</span>';
      }).join('') + '</div>';
    if (n > 1) {
      h += '<div class="uu">';
      for (var i = 0; i < n; i++) {
        h += '<div class="u"><span>Localizador ' + (i + 1) + '</span><span class="pl">' + OS.map(function (o) {
          return '<em role="button" tabindex="0" ' + u + '="' + i + '" data-o="' + o + '" class="' + (oss[i] === o ? 'on' : '') + '">' + o + '</em>';
        }).join('') + '</span></div>';
      }
      h += '</div><a class="mix" role="button" tabindex="0"><span class="m1">¿En casa hay iPhone y Android? Elegí uno por uno ›</span><span class="m2">‹ Mismo celular para todos</span></a>';
    }
    return h;
  };

  d.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('.mso [role=button]')) { e.preventDefault(); e.target.click(); }
  });

  if (!esLoc) return;

  /* ---- Ficha del Localizador: pie de los packs de Wigy ---- */
  var mix = false, firma = '';
  function selects() { return [].slice.call(d.querySelectorAll('select[name^="dc_dim_334471967"]')); }
  function estado() { return selects().map(function (s) { return s.value === 'iOS' ? 'iPhone' : s.value === 'Android' ? 'Android' : null; }); }
  function pintar() {
    var viejo = d.querySelector(msW('.wigy-bundle-cantidad-producto .mso'));
    var card = H.classList.contains('msbf-on') ? null : d.querySelector(msW('.wigy-bundle-cantidad-producto.wigy-selected'));
    if (!card) { if (viejo) viejo.remove(); firma = ''; return; }
    var oss = estado(), n = Math.max(oss.length, 1);
    if (n < 2) mix = false;
    var f = n + '|' + oss.join(',') + '|' + mix;
    var pie = card.querySelector('.mso');
    if (viejo && viejo !== pie) viejo.remove();
    if (pie && f === firma) return;
    if (!pie) { pie = d.createElement('div'); pie.className = 'mso'; pie.addEventListener('click', tocar); }
    pie.classList.toggle('mix', mix);
    pie.innerHTML = window.msoHTML(n, oss, 'data-msfx-os', 'data-msfx-u', mix);
    if (pie.parentNode !== card) card.appendChild(pie);
    firma = f;
  }
  // Toques dentro del pie: el script v6 del sello ya guardó la elección (escucha en captura);
  // acá se corta el clic para que no vuelva a elegir el pack, y se repinta.
  function tocar(e) {
    e.stopPropagation(); e.preventDefault();
    if (e.target.closest('.mix')) mix = !mix;
    firma = ''; setTimeout(pintar, 20);
  }
  d.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest(msW('.wigy-bundle-cantidad,#msbf'))) { setTimeout(pintar, 120); setTimeout(pintar, 500); }
  }, true);
  setInterval(pintar, 700);
  // Desde diciembre de 2026 el script v6 del sello no encuentra el título de Wigy (clases con prefijo) y no arma su
  // selector #msfx-os; sin una elección guardada, frena «Agregar al carrito» sin avisar. Si falta, se pone
  // uno oculto con los mismos atributos para que v6 guarde la elección.
  function sostenV6() {
    if (d.getElementById('msfx-os') || !d.body) return;
    var s = d.createElement('div'); s.id = 'msfx-os'; s.hidden = true;
    s.innerHTML = OS.map(function (o) { return '<button type="button" data-msfx-os="' + o + '"></button>'; }).join('');
    d.body.appendChild(s);
  }
  // v6 guarda la elección solo cuando se toca un [data-msfx-os] y la pierde cuando Wigy redibuja los packs.
  // Antes de que v6 mire el clic en «Agregar al carrito» (escucha en document), se le pasa lo que muestran los selects.
  window.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest(msW('.wigy-bundle-cantidad-boton'))) return;
    var oss = estado(), todos = oss.length && oss.every(function (x) { return x && x === oss[0]; }) ? oss[0] : null;
    sostenV6();
    var b = todos && d.querySelector('#msfx-os [data-msfx-os="' + todos + '"]');
    if (b) { b.click(); return; }
    oss.forEach(function (o, i) {
      var u = o && d.querySelector('.mso [data-msfx-u="' + i + '"][data-o="' + o + '"]');
      if (u) u.click();
    });
  }, true);
  // Si nadie eligió todavía, arranca en Android (como hasta ahora).
  function iniciar() {
    sostenV6();
    if (!d.querySelector('#msfx-os [data-msfx-os].on')) {
      var b = d.querySelector('#msfx-os [data-msfx-os="Android"]'); if (b) b.click();
    }
    pintar();
  }
  var t;
  new MutationObserver(function () { clearTimeout(t); t = setTimeout(pintar, 120); })
    .observe(d.body, { childList: true, subtree: true });
  setTimeout(iniciar, 300);
  iniciar();
}();

}

} catch (e) { if (window.console) console.error('ms.js: combo-os.js', e); }

/* ---- carrito-lateral.js ---- */
try {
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

  window.msCarrito = function (pasos) {
    var resto = pasos.slice(0, -1), ult = pasos[pasos.length - 1];
    var p = Promise.resolve();
    resto.forEach(function (c) {
      p = p.then(function () { return fetch('/comprar/', { method: 'POST', body: fd(c), credentials: 'same-origin' }).catch(function () {}); });
    });
    return p.then(function () {
      var J = window.jQueryNuvem, L = window.LS;
      if (!ult || !J || !L || typeof L.addToCartEnhanced !== 'function' || !d.getElementById('modal-cart')) throw new Error('sin carrito lateral');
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
      if (!abrir()) location.href = '/comprar/';
    }).catch(function () { location.href = '/comprar/'; });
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

} catch (e) { if (window.console) console.error('ms.js: carrito-lateral.js', e); }

/* ---- kit-bf.js ---- */
try {
if (!window.msNuevo) {
/* My Search · "Kit Black Friday" como opción elegible dentro del selector de packs
   de las fichas del Localizador y la Tarjeta. Viene elegido de entrada; con él elegido,
   "Agregar al carrito" carga los productos por separado (3 localizadores, 1 tarjeta y 2 Key Tag negros)
   y lleva al carrito. El precio del kit sale de dos descuentos: el 3x2 de Wigy en localizadores y la
   promoción de Tiendanube "Black Friday kit" ($39.510 fijos solo sobre la "Tarjeta Localizadora MySearch (Kit Black Friday)", carrito desde $173.500).
   Se muestra desde el 25/11/2026 y NO se apaga sola (decisión de Matías, 29/11): se apaga a mano con window.msBF = 0
   en el sello. Ojo: el precio depende de la promoción «Black Friday kit» de Tiendanube; si esa promo vence o se
   desactiva con el kit todavía visible, el carrito no aplica el descuento.
   Para verlo fuera de fecha: ?msbf=1 en la URL de la ficha (queda guardado en ese navegador; ?msbf=0 lo apaga). */
!function () {
  var d = document, H = d.documentElement, IDS = ['334471967', '375874883'];
  var P_LOC = '334471967', P_TARJ = '375874883', P_KT = '334472124';
  // Tarjeta exclusiva del kit (sin listar): la promo "Black Friday kit" aplica solo a este producto.
  var P_TARJ_KIT = '383743858';
  var DESDE = Date.parse('2026-11-25T00:00:00-03:00'), HASTA = Date.parse('2026-12-01T00:00:00-03:00');
  var q = location.search.match(/[?&]msbf=([01])/);
  try { if (q) localStorage.setItem('msbf', q[1]); } catch (e) {}
  var forzado = false;
  try { forzado = localStorage.getItem('msbf') === '1'; } catch (e) {}
  var ahora = Date.now();
  if (!forzado && (ahora < DESDE || ahora > Date.parse('2026-12-31T23:59:59-03:00') || window.msBF === 0 || window.msBF === false)) return;
  if (!IDS.some(function (id) { return d.querySelector('[data-store^="product-image-' + id + '"]'); })) return;
  var esTarjeta = !!d.querySelector('[data-store^="product-image-375874883"]');

  var IMG_LOC3 = 'https://wigy.nyc3.digitaloceanspaces.com/images/widgets/store_1301_Wja2pv8yGTFQK7kyiDza_1793132085.webp';
  var IMG_TARJ = 'https://wigy.nyc3.digitaloceanspaces.com/images/widgets/store_1301_QKNwJfJZctGhiyu5JMS1_1793132207.webp';
  var IMG_KT = 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/ms-th-keytag.jpg';
  var R = '#E3262F', R2 = '#FF5A5F';
  var estado = { on: true, oss: ['Android', 'Android', 'Android'], mix: false, tocado: false };

  var S = '#msbf.mbf';
  var css = '' +
    S + '{display:block;position:relative;margin:0 0 10px;border:2px solid #3a2224;border-radius:14px;overflow:hidden;background:#0b0b0c;color:#fff;cursor:pointer;font-family:Inter,sans-serif;text-align:left;-webkit-tap-highlight-color:transparent}' +
    S + '.on{border-color:' + R + ';box-shadow:0 6px 18px rgba(227,38,47,.25)}' +
    S + ' .mbf-band{display:flex;justify-content:space-between;align-items:center;gap:6px;background:' + R + ';padding:7px 10px;white-space:nowrap}' +
    S + ' .mbf-band b{font:800 11px Inter,sans-serif;letter-spacing:.6px}' +
    S + ' .mbf-band span{display:flex;gap:4px}' +
    S + ' .mbf-band em{font:800 9.5px Inter,sans-serif;font-style:normal;background:#0b0b0c;color:#fff;border-radius:99px;padding:3px 6px;letter-spacing:.1px}' +
    S + ' .mbf-in{display:flex;gap:9px;padding:12px 12px 13px;align-items:center}' +
    S + ' .mbf-rd{flex:none;width:20px;height:20px;border-radius:50%;border:1.5px solid #6b6f78;background:transparent;display:flex;align-items:center;justify-content:center}' +
    S + '.on .mbf-rd{border-color:' + R + '}' +
    S + '.on .mbf-rd:after{content:"";width:10px;height:10px;border-radius:50%;background:' + R + '}' +
    S + ' .mbf-l{flex:1;min-width:0}' +
    S + ' .mbf-l p{margin:0;font:700 14px "Plus Jakarta Sans",Inter,sans-serif;line-height:1.35;color:#fff}' +
    S + ' .mbf-l small{display:block;margin:4px 0 8px;color:' + R2 + ';font:700 12px Inter,sans-serif}' +
    S + ' .mbf-th{display:flex;align-items:center;flex-wrap:nowrap}' +
    S + ' .mbf-th i{display:block;flex:none;position:relative;overflow:hidden;width:36px;height:32px;border-radius:9px;border:1px solid #2a2c31;background:#fff center/contain no-repeat}' +
    S + ' .mbf-th b{color:#fff;margin:0 2px;font-size:12px}' +
    S + ' .mbf-th i span{position:absolute;top:0;width:32px;height:32px;background:url(' + IMG_KT + ') center/contain no-repeat;mix-blend-mode:multiply}' +
    S + ' .mbf-r{flex:none;text-align:right;line-height:1.15}' +
    S + ' .mbf-r small{display:block;font:500 11px Inter,sans-serif;color:#b9bdc6;margin-bottom:2px}' +
    S + ' .mbf-r strong{display:block;font:800 20px "Plus Jakarta Sans",sans-serif;color:#fff}' +
    S + ' .mbf-r s{display:block;text-decoration:none;font:500 11px Inter,sans-serif;color:#9aa0ab;margin-top:3px}' +
    S + ' .mbf-r u{display:block;text-decoration:none;margin:4px 0 5px;color:' + R2 + ';font:700 11.5px Inter,sans-serif;line-height:1.25}' +
    S + ' .mbf-r em{display:inline-block;font:800 11px Inter,sans-serif;font-style:normal;background:' + R + ';color:#fff;border-radius:99px;padding:3px 8px}' +
    '@media (max-width:374px){' + S + ' .mbf-band em:last-child{display:none}' + S + ' .mbf-in{gap:7px;padding:11px 9px 12px}' + S + ' .mbf-l p{font-size:13px}' + S + ' .mbf-l small{font-size:11px}' + S + ' .mbf-th{display:none}' + S + ' .mbf-l small{margin-bottom:0}' + S + ' .mbf-r strong{font-size:18px}}' +
    msW('html.msbf-on .wigy-bundle-cantidad-producto.wigy-selected') + '{border-color:#ddd!important}' +
    msW('html.msbf-on .wigy-bundle-cantidad-radio.wigy-checked') + '{border-color:#ccc!important}' +
    msW('html.msbf-on .wigy-bundle-cantidad-radio-dot') + '{display:none!important}' +
    msW('html.msbf-on.msbf-on .wigy-widget-bundle-cantidad .wigy-bundle-cantidad-boton::after') + '{content:" · $120.636"!important}' +
    // Orden visual fijo, aunque Wigy reordene el bloque al redibujarlo (por ejemplo, mientras agrega al carrito):
    // packs, kit, nota del ahorro y botón. Va con !important porque Wigy pone estilos en línea («order: unset»).
    msW('.wigy-widget-bundle-cantidad .nube-column:has(> #msbf)') + '{display:flex!important;flex-direction:column!important;align-items:stretch!important}' +
    '.nube-column:has(> #msbf) > *{order:0!important}.nube-column:has(> #msbf) > #msbf{order:1!important}' +
    '.nube-column:has(> #msbf) > .mspk-nt{order:2!important}' + msW('.nube-column:has(> #msbf) > .wigy-bundle-cantidad-boton') + '{order:3!important}' +
    // Desde el 30/11 Wigy mete el botón dentro de su propia caja: esa caja va debajo del kit.
    msW('.nube-column:has(> #msbf) > .nube-box:has(> .wigy-bundle-cantidad-boton)') + '{order:3!important}';

  var html = '<div class="mbf" id="msbf" role="radio" tabindex="0">' +
    '<div class="mbf-band"><b>KIT BLACK FRIDAY</b><span><em>ENVÍO GRATIS</em></span></div>' +
    '<div class="mbf-in"><i class="mbf-rd"></i><div class="mbf-l">' +
    '<p>3 localizadores<br>+ 1 tarjeta<br>+ 2 Key Tag</p>' +
    (ahora < HASTA ? '<small>Solo válido hasta el 30/11</small>' : '') +
    '<div class="mbf-th"><i style="background-image:url(' + IMG_LOC3 + ')"></i><b>+</b><i style="background-image:url(' + IMG_TARJ + ')"></i><b>+</b><i><span style="left:-6px"></span><span style="left:9px"></span></i></div>' +
    '</div><div class="mbf-r">' +
    '<small>por transferencia</small><strong>$120.636</strong><s>$134.040 con tarjeta</s>' +
    '<em>Ahorrás $80.424 · 40%</em>' +
    '</div></div>' +
    '<div class="mso"></div></div>';

  var st = d.createElement('style'); st.id = 'msbf-css'; st.textContent = css; d.head.appendChild(st);

  // Sistema de cada uno de los 3 localizadores: el elegido al pie del kit (todos iguales o uno por uno).
  function sistemas() {
    return estado.oss.map(function (o) { return o === 'iPhone' ? 'iOS' : 'Android'; });
  }
  // En el Localizador, si todavía no se tocó el pie del kit, arranca con lo elegido en los packs de Wigy.
  function desdeWigy() {
    if (esTarjeta || estado.tocado) return;
    var v = [].map.call(d.querySelectorAll('select[name^="dc_dim_334471967"]'), function (s) { return s.value === 'iOS' ? 'iPhone' : 'Android'; });
    if (v.length && v.every(function (x) { return x === v[0]; })) estado.oss = [v[0], v[0], v[0]];
  }
  function pie() {
    var m = d.querySelector('#msbf .mso');
    if (!m || !window.msoHTML) return;
    m.classList.toggle('mix', estado.mix);
    var h = window.msoHTML(3, estado.oss, 'data-k-os', 'data-k-u');
    if (m.getAttribute('data-h') !== h) { m.innerHTML = h; m.setAttribute('data-h', h); }
  }
  function pintar() {
    var c = d.getElementById('msbf');
    H.classList.toggle('msbf-on', estado.on);
    if (!c) return;
    c.classList.toggle('on', estado.on);
    c.setAttribute('aria-checked', estado.on ? 'true' : 'false');
    pie();
  }
  function sumar(prod, opcion, cant) {
    var fd = new FormData();
    fd.append('add_to_cart', prod);
    if (opcion) fd.append('variation[0]', opcion);
    fd.append('quantity', String(cant));
    return fetch('/comprar/', { method: 'POST', body: fd, credentials: 'same-origin' }).catch(function () {});
  }
  function agregarKit(btn) {
    if (btn) { btn.disabled = true; btn.style.opacity = '.7'; }
    var cuenta = {};
    sistemas().forEach(function (os) { cuenta[os] = (cuenta[os] || 0) + 1; });
    var pasos = Object.keys(cuenta).map(function (os) { return [P_LOC, os, cuenta[os]]; })
      .concat([[P_TARJ_KIT, null, 1], [P_KT, 'Negro', 2]]);
    // Abre el carrito lateral con todo cargado (carrito-lateral.js). Si no está, va a /comprar/ como antes.
    if (window.msCarrito) {
      window.msCarrito(pasos.map(function (x) {
        var c = [['add_to_cart', x[0]]]; if (x[1]) c.push(['variation[0]', x[1]]); c.push(['quantity', String(x[2])]); return c;
      })).then(function () { if (btn) { btn.disabled = false; btn.style.opacity = ''; } });
      return;
    }
    var p = Promise.resolve();
    pasos.forEach(function (x) { p = p.then(function () { return sumar(x[0], x[1], x[2]); }); });
    p.then(function () { location.href = '/comprar/'; });
  }

  d.addEventListener('click', function (e) {
    var t = e.target;
    var c = t.closest && t.closest('#msbf');
    if (c) {
      var o = t.closest('[data-k-os]'), u = t.closest('[data-k-u]'), mx = t.closest('.mso .mix');
      if (o) {
        var os = o.getAttribute('data-k-os');
        estado.oss = [os, os, os]; estado.tocado = true;
        // En el Localizador, que los packs de Wigy queden con el mismo celular.
        var w = d.querySelector('#msfx-os [data-msfx-os="' + os + '"]'); if (w) w.click();
      } else if (u) {
        estado.oss[+u.getAttribute('data-k-u')] = u.getAttribute('data-o'); estado.tocado = true;
      } else if (mx) {
        e.preventDefault(); estado.mix = !estado.mix;
      } else if (!estado.on) desdeWigy();
      estado.on = true; pintar(); return;
    }
    if (estado.on && t.closest && t.closest(msW('.wigy-widget-bundle-cantidad .wigy-bundle-cantidad-boton'))) {
      e.preventDefault(); e.stopImmediatePropagation();
      agregarKit(t.closest(msW('.wigy-bundle-cantidad-boton'))); return;
    }
    if (t.closest && t.closest(msW('.wigy-bundle-cantidad-producto'))) { estado.on = false; pintar(); }
  }, true);
  d.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.id === 'msbf') { e.preventDefault(); estado.on = true; pintar(); }
  });

  function poner() {
    var cards = d.querySelectorAll(msW('.wigy-widget-bundle-cantidad .wigy-bundle-cantidad'));
    var ult = cards[cards.length - 1];
    if (!ult || !ult.parentNode) return;
    var k = d.getElementById('msbf');
    if (!k) { ult.insertAdjacentHTML('afterend', html); pintar(); return; }
    // Wigy redibuja el bloque (por ejemplo, después de agregar al carrito) y deja su botón
    // arriba del kit. Se vuelve a ordenar: packs, kit, nota del ahorro y botón.
    if (k.previousElementSibling !== ult) ult.parentNode.insertBefore(k, ult.nextSibling);
    var btn = ult.parentNode.querySelector(msW(':scope > .wigy-bundle-cantidad-boton'));
    var nt = ult.parentNode.querySelector(':scope > .mspk-nt');
    if (btn && nt && (nt.compareDocumentPosition(btn) & 2 || k.compareDocumentPosition(nt) & 2)) ult.parentNode.insertBefore(nt, btn);
  }
  var t;
  new MutationObserver(function () {
    clearTimeout(t); t = setTimeout(poner, 60);
  }).observe(d.body, { childList: true, subtree: true });
  pintar(); poner();
}();
}

} catch (e) { if (window.console) console.error('ms.js: kit-bf.js', e); }

/* ---- pack3-tarjeta.js ---- */
try {
if (!window.msNuevo) {
/* My Search · Pack de 3 tarjetas como kit nativo de Tiendanube (desde el 26/11/2026).
   En la ficha de la Tarjeta, con "Lleva 3" elegido en el bundle de Wigy (197758), "Agregar al carrito"
   agrega el kit nativo "Pack 3 Tarjetas Localizadoras MySearch" (producto 383780051: 3 tarjetas, 23% sobre
   el precio promocional = $138.369) en lugar de 3 tarjetas sueltas, más los complementarios tildados (cargador).
   Así el descuento es solo del pack: 4 tarjetas = pack + 1 suelta. Después abre el carrito lateral.
   La promo automática de Wigy en la tarjeta está apagada: el precio lo pone el kit.
   Con el Kit Black Friday elegido (html.msbf-on) no hace nada: lo maneja kit-bf.js. */
!function () {
  var d = document, H = d.documentElement;
  if (!d.querySelector('[data-store^="product-image-375874883"]')) return;
  var KIT = '383780051', COMP = 71589, TARJ_V = 1624006946;
  // Complementarios del bundle de la tarjeta: título → producto.
  var EXTRA = [[/cargador/i, '375890360']];

  function post(campos) {
    var f = new FormData();
    campos.forEach(function (c) { f.append(c[0], c[1]); });
    return fetch('/comprar/', { method: 'POST', body: f, credentials: 'same-origin' }).catch(function () {});
  }

  d.addEventListener('click', function (e) {
    var t = e.target;
    var btn = t.closest && t.closest(msW('.wigy-widget-bundle-cantidad .wigy-bundle-cantidad-boton'));
    if (!btn || H.classList.contains('msbf-on')) return;
    var card = d.querySelector(msW('.wigy-bundle-cantidad-producto.wigy-selected'));
    var tx = card ? (card.innerText || card.textContent || '').replace(/\s+/g, ' ') : '';
    if (+((tx.match(/Lleva (\d+)/) || [])[1] || 1) !== 3) return;
    e.preventDefault(); e.stopImmediatePropagation();
    btn.disabled = true; btn.style.opacity = '.7';
    var pasos = [[['add_to_cart', KIT],
      ['kit_selections', JSON.stringify([{ kit_component_id: COMP, variant_id: TARJ_V, quantity: 3 }])],
      ['quantity', '1']]];
    [].forEach.call(card.querySelectorAll(msW('.wigy-complementary-check.wigy-checked')), function (ck) {
      var w = ck.closest(msW('.wigy-complementary-product')) || ck.parentNode;
      var ti = ((w && w.querySelector(msW('.wigy-complementary-title'))) || {}).textContent || '';
      EXTRA.forEach(function (x) { if (x[0].test(ti)) pasos.push([['add_to_cart', x[1]], ['quantity', '1']]); });
    });
    // Abre el carrito lateral con el pack (carrito-lateral.js). Si no está, va a /comprar/ como antes.
    if (window.msCarrito) {
      window.msCarrito(pasos).then(function () { btn.disabled = false; btn.style.opacity = ''; });
      return;
    }
    var p = Promise.resolve();
    pasos.forEach(function (c) { p = p.then(function () { return post(c); }); });
    p.then(function () { location.href = '/comprar/'; });
  }, true);
}();

}

} catch (e) { if (window.console) console.error('ms.js: pack3-tarjeta.js', e); }

/* ---- autopack-tarjeta.js ---- */
try {
/* My Search · Armado automático del pack de tarjetas (desde el 26/11/2026).
   Si el carrito tiene 3 o más Tarjetas Localizadoras sueltas (producto 375874883, fuera de un kit),
   cambia cada 3 por un "Pack 3 Tarjetas Localizadoras MySearch" (kit nativo 383780051) y muestra el aviso
   "Armamos tu pack de 3". En la tienda abre el carrito lateral (carrito-lateral.js); en /comprar/ recarga.
   Ej.: 3 sueltas → 1 pack; 4 → pack + 1; 6 → 2 packs.
   Se dispara al cargar la página y cada vez que cambia el total del carrito (lateral o /comprar/). */
!function () {
  var d = document, TARJ = 375874883, KIT = '383780051', COMP = 71589, TARJ_V = 1624006946, AHORRO = 41331;
  var K_MSG = 'ms_autopack_msg', K_BUSY = 'ms_autopack_busy';
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) {} }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }

  // Aviso en la página del carrito después del cambio.
  function aviso() {
    // El mensaje queda 20 s: la página del carrito se redibuja al cargar y puede borrar el aviso,
    // así que se vuelve a poner mientras dure.
    var m = ss(K_MSG); if (!m) return;
    var partes = m.split('|'), n = +partes[0] || 1, ts = +partes[1] || 0;
    if (Date.now() - ts > 20000) { ss(K_MSG, null); return; }
    var f = /^\/comprar\/?$/.test(location.pathname)
      ? (d.querySelector('[data-store="cart-form"]') || d.querySelector('#shoppingCartPage') || d.querySelector('main'))
      : d.querySelector('#modal-cart .js-ajax-cart-list');
    if (!f || d.getElementById('ms-autopack')) return;
    var el = d.createElement('div');
    el.id = 'ms-autopack';
    el.style.cssText = 'background:#e8f6ee;border:1px solid #1a8e45;color:#0f5c2c;border-radius:12px;padding:12px 14px;margin:0 0 14px;font:600 14px Inter,sans-serif;line-height:1.35';
    el.textContent = '✔ Armamos ' + (n > 1 ? 'tus ' + n + ' packs de 3 tarjetas' : 'tu pack de 3 tarjetas') + ': ahorrás ' + plata(AHORRO * n) + '.';
    f.parentNode.insertBefore(el, f);
  }

  function post(url, body, json) {
    return fetch(url, { method: 'POST', body: body, credentials: 'same-origin',
      headers: json ? { 'Content-Type': 'application/x-www-form-urlencoded' } : undefined }).catch(function () {});
  }

  // El carrito real del servidor: /comprar/ trae "LS.cart = {...}". LS.cart en la página puede quedar
  // desactualizado después de agregar sin recargar, y con eso se armaban packs de más.
  function carritoServidor() {
    return fetch('/comprar/', { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (h) {
      var i = h.indexOf('LS.cart = '); if (i < 0) return null;
      var s = h.slice(i + 10), prof = 0, str = false, esc = false, fin = -1;
      for (var k = 0; k < s.length; k++) {
        var ch = s[k];
        if (str) { if (esc) esc = false; else if (ch === '\\') esc = true; else if (ch === '"') str = false; continue; }
        if (ch === '"') str = true; else if (ch === '{') prof++; else if (ch === '}') { prof--; if (!prof) { fin = k + 1; break; } }
      }
      return fin > 0 ? JSON.parse(s.slice(0, fin)) : null;
    }).catch(function () { return null; });
  }
  function sueltasDe(c) { return (c && c.items || []).filter(function (i) { return +i.product_id === TARJ && !i.is_part_of_kit; }); }
  function cuantas(l) { return l.reduce(function (s, i) { return s + (+i.quantity || 0); }, 0); }

  function revisar() {
    var c = window.LS && LS.cart; if (!c || !c.items) return;
    if (cuantas(sueltasDe(c)) < 3) return;
    // Bloqueo de 15 s (no se libera antes): evita que se dispare dos veces seguidas.
    var b = +ss(K_BUSY) || 0; if (Date.now() - b < 15000) return;
    ss(K_BUSY, String(Date.now()));
    carritoServidor().then(function (srv) {
      var sueltas = sueltasDe(srv), q = cuantas(sueltas);
      if (q < 3) return;
      convertir(sueltas, q);
    });
  }

  function convertir(sueltas, q) {
    var packs = Math.floor(q / 3), resto = q % 3;
    // Deja "resto" en la primera línea suelta y saca las demás.
    var p = Promise.resolve();
    sueltas.forEach(function (it, k) {
      var nueva = k === 0 ? resto : 0;
      p = p.then(function () { return post('/cart/update/', 'quantity%5B' + it.item_id + '%5D=' + nueva + '&cart_page=0', true); });
    });
    var kit = [['add_to_cart', KIT],
      ['kit_selections', JSON.stringify([{ kit_component_id: COMP, variant_id: TARJ_V, quantity: 3 }])],
      ['quantity', String(packs)]];
    var enCarrito = /^\/comprar\/?$/.test(location.pathname);
    p.then(function () {
      if (!enCarrito && window.msCarrito) {
        // Agrega el pack con la función del tema y abre el carrito lateral con el aviso adentro.
        ss(K_MSG, packs + '|' + Date.now());
        return window.msCarrito([kit]).then(function () { aviso(); });
      }
      var f = new FormData(); kit.forEach(function (x) { f.append(x[0], x[1]); });
      return post('/comprar/', f).then(function () {
        ss(K_MSG, packs + '|' + Date.now());
        if (enCarrito) location.reload(); else location.href = '/comprar/';
      });
    });
  }

  // Cada 0,7 s mira si cambió el carrito (LS.cart se actualiza al tocar +/− o agregar productos).
  var ultimo = '';
  function mirar() {
    var c = window.LS && LS.cart;
    var k = c && c.items ? c.items.map(function (i) { return i.item_id + ':' + i.quantity; }).join(',') : '';
    if (k !== ultimo) { ultimo = k; revisar(); }
    aviso();
  }
  function arrancar() { mirar(); setInterval(mirar, 700); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', arrancar); else arrancar();
}();

} catch (e) { if (window.console) console.error('ms.js: autopack-tarjeta.js', e); }

/* ---- transf-carrito.js ---- */
try {
/* My Search · Línea "O $X con Transferencia" en el carrito (desde el 26/11/2026).
   El tema oculta su línea de precio por transferencia cuando el carrito tiene promociones
   (Kit Black Friday, 3x2 de localizadores). En ese caso agregamos la nuestra, con el Total del
   carrito menos 10% de los productos (el envío no tiene descuento), y la recalculamos cada vez que cambia el Total. Si la línea del tema está
   visible, la nuestra no aparece. */
!function () {
  var d = document, DESC = 0.10;
  function num(t) {
    var m = (t || '').replace(/\s/g, '').match(/\$([\d.]+)(,(\d{1,2}))?/);
    return m ? +m[1].replace(/\./g, '') + (m[3] ? +('0.' + m[3]) : 0) : 0;
  }
  function plata(n) { return '$' + n.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function visible(el) { return !!(el && el.offsetParent !== null && getComputedStyle(el).display !== 'none'); }

  function pintar() {
    [].forEach.call(d.querySelectorAll('.js-cart-total'), function (tot) {
      var caja = tot.closest('.js-ajax-cart-panel, .js-cart-totals, form, [data-store="cart-form"]') || tot.parentNode.parentNode;
      var tema = caja.querySelector('.js-payment-discount-price-cart-container');
      var precioTema = tema && tema.querySelector('.js-payment-discount-price-cart');
      var temaOk = visible(tema) && num(precioTema && precioTema.textContent) > 0;
      var mia = caja.querySelector('.ms-transf');
      var total = num(tot.textContent);
      if (temaOk || !total || !visible(tot)) { if (mia) mia.remove(); return; }
      // El 10% es solo sobre los productos: el envío se cobra entero (igual que la checkout).
      var envio = typeof window.msEnvioCarrito === 'function' ? window.msEnvioCarrito(tot) : 0;
      var txt = 'O ' + plata(Math.round(((total - envio) * (1 - DESC) + envio) * 100) / 100) + ' con Transferencia';
      if (!mia) {
        mia = d.createElement('div');
        mia.className = 'ms-transf font-small text-right';
        mia.style.cssText = 'margin-top:2px';
        var fila = tot.closest('.cart-total') || tot.parentNode;
        fila.parentNode.insertBefore(mia, fila.nextSibling);
      }
      if (mia.textContent !== txt) mia.textContent = txt;
    });
  }
  // La página cambia todo el tiempo (contador, animaciones): en vez de esperar a que se calme,
  // se recalcula cada 0,6 s. Es liviano: solo lee el Total y escribe si cambió.
  function arrancar() { pintar(); setInterval(pintar, 600); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', arrancar); else arrancar();
}();

} catch (e) { if (window.console) console.error('ms.js: transf-carrito.js', e); }

/* ---- barra-compra.js ---- */
try {
if (!window.msNuevo) {
/* My Search · Barra de compra fija abajo, en celular, en las fichas del Localizador y la Tarjeta.
   Muestra lo que está elegido (pack de Wigy o Kit Black Friday) con su precio por transferencia, y el botón
   «Agregar al carrito» toca el botón principal del pack, así que la compra sigue el mismo camino.
   Reemplaza a la barra vieja del Localizador (#msl-bar). Se oculta con el carrito o el menú abiertos.
   También suma al total los productos complementarios tildados en el pack (p. ej. el cargador en la Tarjeta):
   en la barra y en el botón «Agregar al carrito · $X», que Wigy no actualiza. */
!function () {
  var d = document, H = d.documentElement;
  var esLoc = !!d.querySelector('[data-store^="product-image-334471967"]');
  var esTarj = !!d.querySelector('[data-store^="product-image-375874883"]');
  if (!esLoc && !esTarj) return;

  var css =
    msW('html:not(.msbf-on) .wigy-widget-bundle-cantidad .wigy-bundle-cantidad-boton[data-ms-tot]::after') + '{content:" · " attr(data-ms-tot)!important}' +
    '#msl-bar{display:none!important}#msbar{display:none}' +
    '@media(max-width:767px){' +
    '#msbar{position:fixed;left:0;right:0;bottom:0;z-index:1000;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px calc(12px + env(safe-area-inset-bottom,0px));background:#faf8f3;border-top:2px solid #13294b;box-shadow:0 -6px 20px rgba(19,41,75,.08);font-family:Inter,sans-serif;box-sizing:border-box}' +
    '#msbar.k{background:#0b0b0c;border-top-color:#E3262F}' +
    '#msbar>div{min-width:0}' +
    '#msbar small{display:block;font:700 12px Inter,sans-serif;color:#13294b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#msbar.k small{color:#fff}' +
    '#msbar small i{font-style:normal;background:#E3262F;color:#fff;border-radius:4px;padding:2px 5px;font-size:10px;letter-spacing:.04em;margin-right:4px}' +
    '#msbar b{display:flex;align-items:center;gap:7px;margin-top:3px;font:800 20px "Plus Jakarta Sans",Inter,sans-serif;color:#13294b;white-space:nowrap}#msbar.k b{color:#fff}' +
    '#msbar b em{font:800 10px Inter,sans-serif;font-style:normal;background:#cfe05a;color:#13294b;border-radius:999px;padding:3px 7px}#msbar.k b em{background:#E3262F;color:#fff}' +
    '#msbar a{flex:none;display:flex;align-items:center;height:48px;padding:0 16px;border-radius:14px;background:#13294b;color:#fff;font:700 15px Inter,sans-serif;text-decoration:none;white-space:nowrap}#msbar.k a{background:#E3262F}' +
    'body.overflow-none #msbar{display:none}' +
    'body{padding-bottom:84px}.btn-whatsapp{bottom:96px!important}' +
    '}' +
    '@media(max-width:374px){#msbar{gap:8px;padding-left:12px;padding-right:12px}#msbar b{font-size:18px}#msbar a{padding:0 12px;font-size:14px}}';
  var st = d.createElement('style'); st.id = 'msbar-css'; st.textContent = css; d.head.appendChild(st);

  var bar = d.createElement('div'); bar.id = 'msbar';
  bar.innerHTML = '<div><small></small><b></b></div><a href="#" role="button">Agregar al carrito</a>';
  var sm = bar.querySelector('small'), pr = bar.querySelector('b');

  function principal() { return d.querySelector(msW('.wigy-widget-bundle-cantidad .wigy-bundle-cantidad-boton')); }
  function os() {
    var v = [].map.call(d.querySelectorAll('select[name^="dc_dim_334471967"]'), function (s) { return s.value === 'iOS' ? 'iPhone' : 'Android'; });
    if (!v.length) return '';
    return v.every(function (x) { return x === v[0]; }) ? v[0] : 'iPhone y Android';
  }
  function num(t) { var m = (t || '').match(/\$\s*([\d.]+)/); return m ? +m[1].replace(/\./g, '') : 0; }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  // Complementarios tildados en el pack: precio y nombre corto ("cargador").
  function extras(card) {
    var tot = 0, nombres = [];
    [].forEach.call(card.querySelectorAll(msW('.wigy-complementary-check.wigy-checked')), function (ck) {
      var w = ck.closest(msW('.wigy-complementary-product')) || ck.parentNode;
      var p = w && w.querySelector(msW('.wigy-price-promo'));
      var t = w && w.querySelector(msW('.wigy-complementary-title'));
      if (p) { tot += num(p.textContent); nombres.push(((t && t.textContent) || 'extra').trim().split(/\s+/)[0].toLowerCase()); }
    });
    return { tot: tot, nombres: nombres };
  }
  function boton(valor) {
    var btn = principal(); if (!btn) return;
    if (valor) { if (btn.getAttribute('data-ms-tot') !== valor) btn.setAttribute('data-ms-tot', valor); }
    else if (btn.hasAttribute('data-ms-tot')) btn.removeAttribute('data-ms-tot');
  }
  var antes = '';
  function pintar() {
    if (!bar.parentNode && d.body) d.body.appendChild(bar);
    var kit = H.classList.contains('msbf-on'), cl = '', a, b;
    if (kit) {
      boton('');
      cl = 'k'; a = '<i>BLACK FRIDAY</i>Kit completo'; b = '$120.636<em>40% OFF</em>';
    } else {
      var card = d.querySelector(msW('.wigy-bundle-cantidad-producto.wigy-selected'));
      if (!card) { bar.style.display = 'none'; boton(''); return; }
      var tx = (card.innerText || card.textContent).replace(/\s+/g, ' ');
      var n = +((tx.match(/Lleva (\d+)/) || [])[1] || 1);
      var p = (tx.match(/por transferencia\s*\$\s*([\d.]+)/) || [])[1];
      var nombre = esLoc ? (n === 1 ? '1 localizador' : n + ' localizadores') : (n === 1 ? '1 tarjeta' : n + ' tarjetas');
      var o = esLoc ? os() : '';
      // Total por transferencia: el del pack más los complementarios tildados con el 10% de transferencia.
      var ex = extras(card), tr = p ? +p.replace(/\./g, '') + ex.tot * 0.9 : 0;
      boton(ex.tot && tr ? plata(tr) : '');
      a = nombre + (ex.nombres.length ? ' + ' + ex.nombres.join(' + ') : '') + (o ? ' · ' + o : '');
      b = tr ? plata(tr) + (n > 1 && /ENV[IÍ]O GRATIS/i.test(tx) ? '<em>ENVÍO GRATIS</em>' : '') : '';
    }
    bar.style.display = '';
    var f = cl + a + b;
    if (f === antes) return;
    antes = f; bar.className = cl; sm.innerHTML = a; pr.innerHTML = b;
  }
  bar.querySelector('a').addEventListener('click', function (e) {
    e.preventDefault();
    var btn = principal(); if (btn) btn.click();
  });
  // En captura: Wigy corta la propagación de los clics en sus packs.
  d.addEventListener('click', function () { setTimeout(pintar, 150); setTimeout(pintar, 600); }, true);
  setInterval(pintar, 700);
  d.addEventListener('change', function () { setTimeout(pintar, 50); });
  var t;
  new MutationObserver(function () { clearTimeout(t); t = setTimeout(pintar, 200); })
    .observe(d.body, { childList: true, subtree: true });
  pintar();
}();

}

} catch (e) { if (window.console) console.error('ms.js: barra-compra.js', e); }

/* ---- videos-arriba.js ---- */
try {
if (!window.msNuevo) {
/* My Search · Ficha del Localizador: sube el slider de videos "Así lo usan" (Wigy) abajo de la reseña escrita.
   El SDK de Tiendanube escribe los estilos del widget atados al contenedor original
   (#nube-sdk-slot-after_product_detail_shipping_options), así que se copian esas reglas
   al contenedor nuevo (#msvid) antes de mover el bloque. */
!function () {
  var d = document, SLOT = '#nube-sdk-slot-after_product_detail_shipping_options';
  if (!d.querySelector('[data-store^="product-image-334471967"]')) return;
  var hechas = {}, st;

  function copiarReglas() {
    if (!st) { st = d.createElement('style'); st.id = 'msvid-css'; d.head.appendChild(st); }
    var nuevas = '';
    function recorrer(lista, envolver) {
      for (var i = 0; i < lista.length; i++) {
        var r = lista[i];
        if (r.cssRules && r.media) { recorrer(r.cssRules, '@media ' + r.media.mediaText); continue; }
        var t = r.cssText;
        if (!t || t.indexOf(SLOT) < 0) continue;
        var k = (envolver || '') + t;
        if (hechas[k]) continue;
        hechas[k] = 1;
        var c = t.split(SLOT).join('#msvid');
        nuevas += envolver ? envolver + '{' + c + '}' : c;
      }
    }
    [].forEach.call(d.styleSheets, function (s) {
      if (s.ownerNode === st) return;
      try { recorrer(s.cssRules, ''); } catch (e) {}
    });
    if (nuevas) st.appendChild(d.createTextNode(nuevas));
  }

  function slider() {
    return [].filter.call(d.querySelectorAll(SLOT + ' .nube-column'), function (c) {
      var p = c.querySelector(':scope > .nube-column > p.nube-text');
      return p && p.textContent.trim() === 'Así lo usan';
    })[0];
  }

  function mover() {
    var rv = d.querySelector('#msl-after .msl-rv');
    var col = slider();
    if (!rv || !col) return;
    copiarReglas();
    var box = d.getElementById('msvid');
    if (!box) { box = d.createElement('div'); box.id = 'msvid'; }
    if (rv.nextSibling !== box) rv.parentNode.insertBefore(box, rv.nextSibling);
    while (box.firstChild) box.removeChild(box.firstChild);
    box.appendChild(col);
  }

  var t;
  new MutationObserver(function () {
    clearTimeout(t);
    t = setTimeout(function () { copiarReglas(); if (slider()) mover(); }, 80);
  }).observe(d.documentElement, { childList: true, subtree: true });
  mover();
}();

}

} catch (e) { if (window.console) console.error('ms.js: videos-arriba.js', e); }

/* ---- accesorios.js ---- */
try {
/* My Search · Zona de compra de los accesorios (Collar Perro, Collar Gato, Key Tag, Funda y Cargador).
   Mismo formato que el Localizador y la Tarjeta: checks marinos, tarjeta del producto con miniatura,
   precio por transferencia, «Ahorrás $X», selectores de color/talle, botón con el total y, debajo,
   reseña, «Lo que más nos preguntan», garantía y «Completá tu …».
   No depende de Wigy: se dibuja apenas carga la página y agrega al carrito por el camino nativo
   (window.msCarrito de carrito-lateral.js, que abre el carrito lateral). Oculta, solo en estas 5 fichas,
   el bundle de Wigy, sus checks de arriba, el botón nativo y el bloque de complementarios de Wigy. */
!function () {
  var d = document, H = d.documentElement;
  var IMG = 'https://cdn.jsdelivr.net/gh/mysearchoficial/mysearch-cdn@9d907284a173b61a90116dd5981011a382d68a72/img/acc/';
  var RTE = 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/';
  var LLEGA = ['¿Cuándo me llega?', 'Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente, por Andreani. Tarda 2 a 3 días hábiles; a la Patagonia, 3 a 5.'];
  var TRAE = ['¿Trae el localizador?', 'No, se compra aparte. Lo podés sumar acá abajo.'];
  var LOC = { id: '334471967', url: '/productos/localizador-mysearch/', nombre: 'Localizador MySearch', th: RTE + 'ms-th-localizador.jpg', os: true };
  var TARJ = { id: '375874883', url: '/productos/tarjeta-localizadora-mysearch-1pxep/', nombre: 'Tarjeta Localizadora', th: RTE + 'ms-th-tarjeta.jpg' };

  var P = {
    '334472039': {
      nombre: 'Collar Perro', nota: 'Localizador no incluido', titulo: 'Elegí tu talle', props: ['Color', 'Talle'],
      th: { _: 'ms-th-collar-perro.jpg' },
      checks: ['Soporte con tornillo: el localizador no se sale', 'Acolchado y con franja reflectante', 'Localizador no incluido: lo comprás aparte', '30 días de garantía'],
      faq: [['¿Trae el localizador?', 'No, se compra aparte. El collar tiene el soporte con tornillo.'], ['¿Qué talle elijo?', 'Mirá la tabla de talles en la galería. Si dudás, escribinos.'], LLEGA],
      comp: 'Completá tu collar', con: LOC
    },
    '334472089': {
      nombre: 'Collar Gato', nota: 'Localizador no incluido', titulo: 'Elegí tu color', props: ['Color'],
      th: { Negro: 'ms-th-collar-gato-negro.jpg', Rosa: 'ms-th-collar-gato-rosa.jpg', _: 'ms-th-collar-gato-negro.jpg' },
      checks: ['Soporte para tu localizador MySearch', 'Reflectante, con cascabel y hebilla de seguridad', 'Localizador no incluido: lo comprás aparte', '30 días de garantía'],
      faq: [TRAE, ['¿Le va a quedar a mi gato?', 'Es de nylon de 1 cm, mide 32,5 cm y se regula. Si dudás, escribinos.'], LLEGA],
      comp: 'Completá tu collar', con: LOC
    },
    '334472124': {
      nombre: 'Key Tag', nota: 'Localizador no incluido', titulo: 'Elegí tu color', props: ['Color'],
      th: { Negro: 'ms-th-keytag-negro.jpg', Azul: 'ms-th-keytag-azul.jpg', _: 'ms-th-keytag-negro.jpg' },
      checks: ['Estuche que protege tu localizador MySearch', 'Va en las llaves, la mochila, la cartera o la valija', 'Localizador no incluido: lo comprás aparte', '30 días de garantía'],
      faq: [TRAE, ['¿Dónde lo puedo usar?', 'En tus llaves, la mochila, la cartera o la valija.'], LLEGA],
      comp: 'Completá tu Key Tag', con: LOC
    },
    '375889757': {
      nombre: 'Funda imantada', nota: 'Localizador no incluido', titulo: '', props: [],
      th: { _: 'ms-th-funda.jpg' },
      checks: ['Se pega sola a cualquier metal: auto, moto o camioneta', 'Trae 2 chapitas adhesivas para plástico', 'Localizador no incluido: lo comprás aparte', '30 días de garantía'],
      faq: [TRAE, ['¿Y si no es de metal?', 'Pegás una de las 2 chapitas que vienen incluidas y la funda se agarra con el imán.'], LLEGA],
      comp: 'Completá tu funda', con: LOC
    },
    '375890360': {
      nombre: 'Cargador inalámbrico', nota: 'Cable incluido', titulo: '', props: [],
      th: { _: 'ms-th-cargador.jpg' },
      checks: ['Hasta 15 W de carga rápida', 'Carga tu Tarjeta Localizadora: la apoyás y listo', 'También carga tu celular si tiene carga inalámbrica', 'Conector USB-C y USB-A: lo enchufás donde quieras'],
      faq: [['¿Qué puedo cargar?', 'Tu Tarjeta, iPhone 8 en adelante, Android con carga inalámbrica y auriculares. Uno por vez.'], ['¿Con qué lo enchufo?', 'Trae el cable, con USB-C y USB-A. Para los 15 W, usá un cabezal de carga rápida.'], LLEGA],
      comp: '¿Todavía no tenés tu Tarjeta?', con: TARJ
    }
  };

  var id = null;
  for (var k in P) if (d.querySelector('[data-store^="product-image-' + k + '"]')) { id = k; break; }
  if (!id) return;
  var C = P[id];
  H.classList.add('msac');

  var css =
    'html.msac #single-product .col>.mb-4~.js-nubesdk-slot,html.msac #product_form>.js-nubesdk-slot,html.msac #product_form>.form-row,' +
    'html.msac #product_form>.js-product-variants,html.msac #product_form>.js-last-product,html.msac #product_form>.text-accent,' +
    (window.msW || function (s) { return s; })('html.msac .wigy-widget-bundle-complementarios:not(.wigy-widget-bundle-complementarios-cart)') + '{display:none!important}' +
    '.msac-z,.msac-a{font-family:Inter,sans-serif;color:#13294b;text-align:left}' +
    '.msac-a{margin:4px 0 22px}' +
    '.msac-env{display:inline-flex;align-items:center;gap:8px;background:#13294b;color:#fff;border-radius:999px;padding:9px 16px;font:600 14px Inter,sans-serif;margin-bottom:16px}' +
    '.msac-env svg{width:18px;height:18px}' +
    '.msac-ck{display:grid;gap:11px}' +
    '.msac-ck div{display:flex;align-items:center;gap:12px;font-size:15px;line-height:1.35}' +
    '.msac-ck i{flex:none;width:24px;height:24px;border-radius:50%;background:#13294b;display:flex;align-items:center;justify-content:center}' +
    '.msac-ck i:after{content:"";width:8px;height:4px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:rotate(-45deg) translate(1px,-1px)}' +
    '.msac-z{margin:0 0 24px}' +
    '.msac-h{font:800 24px "Plus Jakarta Sans",Inter,sans-serif!important;letter-spacing:-.02em;margin:0 0 12px!important;color:#13294b!important;text-transform:none!important}' +
    '.msac-card{background:#fff;border:2px solid #13294b;border-radius:16px;padding:14px}' +
    '.msac-top{display:flex;gap:12px;align-items:flex-start}' +
    '.msac-th{flex:none;width:72px;height:72px;border-radius:12px;background:#faf8f3 center/cover;border:1px solid #eceae4}' +
    '.msac-nm{flex:1;min-width:0}.msac-nm b{display:block;font:700 16px Inter,sans-serif}.msac-nm span{font-size:13px;color:#5d6472}' +
    '.msac-pr{text-align:right;white-space:nowrap}.msac-pr small{display:block;font-size:11.5px;color:#5d6472}' +
    '.msac-pr strong{display:block;font:800 22px "Plus Jakarta Sans",Inter,sans-serif;line-height:1.1}' +
    '.msac-pr em{display:block;font-style:normal;font-size:12px;color:#5d6472;margin-top:2px}' +
    '.msac-pr u{display:inline-block;text-decoration:none;margin-top:6px;background:#cfe05a;color:#13294b;font:700 12px Inter,sans-serif;padding:3px 9px;border-radius:999px}' +
    '.msac-sel{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin-top:14px;border-top:1px solid #eceae4;padding-top:12px}' +
    '.msac-sel label{display:block;font:700 11px Inter,sans-serif;letter-spacing:.06em;color:#8a90a0;text-transform:uppercase;margin:0}' +
    '.msac-sel select{display:block;width:100%;margin-top:5px;height:44px;border:1.5px solid #d5d9e2;border-radius:10px;padding:0 10px;font:600 15px Inter,sans-serif;color:#13294b;background:#fff}' +
    '.msac-btn{display:flex;align-items:center;justify-content:center;width:100%;height:54px;margin:14px 0 18px;border:0;border-radius:14px;background:#13294b;color:#fff;font:700 17px Inter,sans-serif;cursor:pointer}' +
    '.msac-btn[disabled]{opacity:.6;cursor:default}' +
    '.msac-box{background:#fff;border:1px solid #e6e8ee;border-radius:14px;padding:13px 14px;margin-bottom:10px}' +
    '.msac-rv .s{color:#f5a623;letter-spacing:1px}.msac-rv p{font-style:italic;margin:4px 0;font-size:14.5px}' +
    '.msac-rv small{display:flex;justify-content:space-between;gap:8px;color:#5d6472;font-size:12.5px}.msac-rv a{color:#13294b;font-weight:700;cursor:pointer;white-space:nowrap}' +
    '.msac-fq b{display:block;font-size:15px;margin:0 0 2px}.msac-fq p{margin:8px 0 0;font-size:14px;color:#5d6472;line-height:1.4}' +
    '.msac-fq p strong{display:block;color:#13294b;font-weight:700}' +
    '.msac-ch{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 20px}.msac-ch span{background:#eef1f7;border-radius:999px;padding:6px 12px;font-size:13px}' +
    '.msac-co{display:flex;gap:12px;align-items:center}' +
    '.msac-co .th{flex:none;width:60px;height:60px;border-radius:12px;background:#faf8f3 center/cover}' +
    '.msac-co .tx{flex:1;min-width:0;font-size:14px}.msac-co .tx b{display:block;font-size:15px}.msac-co s{color:#8a90a0;margin-left:4px}' +
    '.msac-co select{margin-top:6px;height:36px;border:1.5px solid #d5d9e2;border-radius:8px;padding:0 8px;font:600 14px Inter,sans-serif;color:#13294b;background:#fff}' +
    '.msac-co button{flex:none;border:0;background:#13294b;color:#fff;border-radius:999px;padding:10px 16px;font:700 14px Inter,sans-serif;cursor:pointer}' +
    '.msac-co button[disabled]{opacity:.6}';
  var st = d.createElement('style'); st.id = 'msac-css'; st.textContent = css; d.head.appendChild(st);

  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function num(s) { var m = String(s || '').match(/[\d.]+(,\d+)?/); return m ? +m[0].replace(/\./g, '').replace(',', '.') : 0; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function variantes(doc) {
    var c = (doc || d).querySelector('[data-variants]');
    try { return JSON.parse(c.getAttribute('data-variants')) || []; } catch (e) { return []; }
  }
  function transf(v) { return v.price_with_payment_discount_short ? num(v.price_with_payment_discount_short) : v.price_number * 0.9; }

  var VS = variantes();
  if (!VS.length) return;
  // Valores de cada propiedad en el orden de la tienda; "sin stock" si ninguna variante con ese valor está disponible.
  var opciones = C.props.map(function (_, i) {
    var vals = [];
    VS.forEach(function (v) { var x = v['option' + i]; if (x && vals.indexOf(x) < 0) vals.push(x); });
    return vals;
  });
  // Propiedades con un solo valor (p. ej. el Collar Perro, que solo viene en Negro) no muestran selector.
  function elegida() {
    var sel = {};
    [].forEach.call(d.querySelectorAll('#msac-z .msac-sel select'), function (s) { sel[s.getAttribute('data-i')] = s.value; });
    return VS.filter(function (v) { return Object.keys(sel).every(function (i) { return v['option' + i] === sel[i]; }) && v.available; })[0] ||
      VS.filter(function (v) { return Object.keys(sel).every(function (i) { return v['option' + i] === sel[i]; }); })[0] || VS[0];
  }
  var CAMION = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 7h13v9H1zM14 10h4l3 3v3h-7"/><circle cx="5.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>';

  function arriba() {
    return '<div class="msac-env">' + CAMION + 'Envío gratis a partir de $95.000</div>' +
      '<div class="msac-ck">' + C.checks.map(function (t) { return '<div><i></i>' + esc(t) + '</div>'; }).join('') + '</div>';
  }
  function zona() {
    var v0 = VS.filter(function (v) { return v.available; })[0] || VS[0];
    var vis = C.props.filter(function (_, i) { return opciones[i].length > 1; });
    var sel = vis.length ? '<div class="msac-sel">' + C.props.map(function (p, i) {
      if (opciones[i].length < 2) return '';
      return '<div><label>' + esc(p) + '</label><select data-i="' + i + '">' + opciones[i].map(function (x) {
        var ok = VS.some(function (v) { return v['option' + i] === x && v.available; });
        return '<option value="' + esc(x) + '"' + (x === v0['option' + i] ? ' selected' : '') + (ok ? '' : ' disabled') + '>' + esc(x) + (ok ? '' : ' (sin stock)') + '</option>';
      }).join('') + '</select></div>';
    }).join('') + '</div>' : '';
    var c = C.con;
    return (C.titulo ? '<p class="msac-h">' + esc(C.titulo) + '</p>' : '') +
      '<div class="msac-card"><div class="msac-top"><div class="msac-th"></div>' +
      '<div class="msac-nm"><b>' + esc(C.nombre) + '</b><span>' + esc(C.nota) + '</span></div>' +
      '<div class="msac-pr"><small>por transferencia</small><strong></strong><em></em><u></u></div></div>' + sel + '</div>' +
      '<button type="button" class="msac-btn">Agregar al carrito</button>' +
      '<div class="msac-box msac-rv"><span class="s">★★★★★</span> 4,8 · 467 reseñas<p>Funciona excelente, la verdad estoy muy conforme. Gracias</p>' +
      '<small><span>Ramón G. · comentario en Instagram</span><a role="button" tabindex="0" class="msac-vm">Ver más ›</a></small></div>' +
      '<div class="msac-box msac-fq"><b>Lo que más nos preguntan</b>' + C.faq.map(function (q) { return '<p><strong>' + esc(q[0]) + '</strong>' + esc(q[1]) + '</p>'; }).join('') + '</div>' +
      '<div class="msac-ch"><span>30 días de garantía</span><span>Cambios y devoluciones</span><span>Ayuda por WhatsApp</span></div>' +
      '<p class="msac-h">' + esc(C.comp) + '</p>' +
      '<div class="msac-box msac-co"><span class="th" style="background-image:url(' + c.th + ')"></span>' +
      '<div class="tx"><b>' + esc(c.nombre) + '</b><span class="cp">&nbsp;</span>' +
      (c.os ? '<br><select class="msac-os" aria-label="Tipo de celular"><option value="Android">Android</option><option value="iOS">iPhone</option></select>' : '') +
      '</div><button type="button" class="msac-add">Agregar</button></div>';
  }
  function pintar() {
    var z = d.getElementById('msac-z'); if (!z) return;
    var v = elegida(), tr = transf(v), lista = v.price_number;
    var col = v.option0 || '_';
    z.querySelector('.msac-th').style.backgroundImage = 'url(' + IMG + (C.th[col] || C.th._) + ')';
    z.querySelector('.msac-pr strong').textContent = plata(tr);
    z.querySelector('.msac-pr em').textContent = plata(lista) + ' con tarjeta';
    z.querySelector('.msac-pr u').textContent = 'Ahorrás ' + plata(lista - tr);
    var b = z.querySelector('.msac-btn');
    if (!b.hasAttribute('data-busy')) {
      b.disabled = !v.available;
      b.textContent = v.available ? 'Agregar al carrito · ' + plata(lista) : 'Sin stock';
    }
  }
  // Precio del producto de «Completá»: se lee de su ficha una vez por sesión.
  function precioCompl() {
    var c = C.con, k = 'msac-p-' + c.id, z = d.getElementById('msac-z');
    function poner(t) { var e = z && z.querySelector('.msac-co .cp'); if (e && t) e.innerHTML = t; }
    try { var g = sessionStorage.getItem(k); if (g) return poner(g); } catch (e) {}
    fetch(c.url, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var doc = new DOMParser().parseFromString(h, 'text/html'), v = variantes(doc)[0];
      if (!v) return;
      var t = plata(v.price_number) + (v.compare_at_price_number > v.price_number ? '<s>' + plata(v.compare_at_price_number) + '</s>' : '');
      try { sessionStorage.setItem(k, t); } catch (e) {}
      poner(t);
    }).catch(function () {});
  }
  function agregar(pasos, btn, txt) {
    btn.disabled = true; btn.setAttribute('data-busy', ''); btn.textContent = 'Agregando…';
    function fin() { btn.removeAttribute('data-busy'); btn.disabled = false; btn.textContent = txt; pintar(); }
    if (window.msCarrito) { window.msCarrito(pasos).then(fin, fin); return; }
    var f = d.createElement('form'); f.action = '/comprar/'; f.method = 'post'; f.style.display = 'none';
    pasos[0].forEach(function (x) { var i = d.createElement('input'); i.type = 'hidden'; i.name = x[0]; i.value = x[1]; f.appendChild(i); });
    d.body.appendChild(f); f.submit();
  }

  function poner() {
    var precio = d.querySelector('#single-product .col>.mb-4'), form = d.getElementById('product_form');
    if (!precio || !form) return false;
    if (!d.getElementById('msac-a')) {
      var a = d.createElement('div'); a.id = 'msac-a'; a.className = 'msac-a'; a.innerHTML = arriba();
      precio.parentNode.insertBefore(a, precio.nextSibling);
    }
    if (!d.getElementById('msac-z')) {
      var z = d.createElement('div'); z.id = 'msac-z'; z.className = 'msac-z'; z.innerHTML = zona();
      var ref = form.querySelector(':scope>.row') || null;
      form.insertBefore(z, ref);
      z.addEventListener('change', function (e) { if (e.target.closest('.msac-sel')) pintar(); });
      z.addEventListener('click', function (e) {
        var b = e.target.closest('.msac-btn, .msac-add, .msac-vm'); if (!b) return;
        e.preventDefault(); e.stopPropagation();
        if (b.classList.contains('msac-vm')) {
          var r = [].filter.call(d.querySelectorAll('h1,h2,h3,h4,p,span,div'), function (x) { return x.childElementCount === 0 && /^Lo que nos escriben/.test(x.textContent.trim()); })[0];
          if (r) r.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        if (b.classList.contains('msac-btn')) {
          var v = elegida(); if (!v.available) return;
          var paso = [['add_to_cart', id]];
          C.props.forEach(function (_, i) { paso.push(['variation[' + i + ']', v['option' + i]]); });
          paso.push(['quantity', '1']);
          agregar([paso], b, 'Agregar al carrito');
        } else {
          var c = C.con, p2 = [['add_to_cart', c.id]];
          if (c.os) p2.push(['variation[0]', z.querySelector('.msac-os').value]);
          p2.push(['quantity', '1']);
          agregar([p2], b, 'Agregar');
        }
      });
      pintar(); precioCompl();
    }
    return true;
  }
  if (!poner()) d.addEventListener('DOMContentLoaded', poner);
  // Si el tema redibuja la ficha, se vuelve a poner.
  var t;
  new MutationObserver(function () { clearTimeout(t); t = setTimeout(poner, 150); })
    .observe(d.getElementById('single-product') || d.body, { childList: true, subtree: false });
}();

} catch (e) { if (window.console) console.error('ms.js: accesorios.js', e); }

/* ---- encabezado.js ---- */
try {
/* My Search · encabezado compacto, barra de aviso y ficha en dos columnas (versión nueva, sin Wigy).
   Corre solo con window.msNuevo (html.msnuevo). Solo CSS sobre el tema Lima y una barra propia; no mueve #msp ni los bloques.
   - Celular y tablet (hasta 1023 px): barra de 32 px + encabezado de 56 px (menú, logo de 28 px, carrito con cantidad).
   - Escritorio (desde 1024 px): barra de 32 px + una sola fila de 64 px (logo de 32 px, menú en línea, carrito).
   - Barra de aviso de una línea, sin contador. Reemplaza a #msbt de bf-timer.js (que queda oculto por CSS).
   - Ficha desde 1024 px: galería 58 % y columna de compra 42 % (queda fija mientras dura la galería).
   - Aviso de cookies en una línea.
   Para probar fechas: window.msAhora = <ms> antes del script. */
!function () {
  if (!window.msNuevo) return;
  var d = document, H = d.documentElement;
  if (d.getElementById('msenc-css')) return;

  var AZ = '#13294b', LIMA = '#d6f367', R = '#E3262F';
  var LOC = '/productos/localizador-mysearch/';
  var DESDE = Date.parse('2027-01-01T00:00:00-03:00');
  var ahora = +window.msAhora || Date.now();

  var HD = 'header.js-head-main';
  var ROW = HD + '>.container-fluid>.row';
  var css =
    /* barra de aviso */
    'html.msenc-bar #msbt{display:none!important}' +
    'html.msnuevo [data-nubesdk-slot="before_main_content"]{display:none!important}' +
    '#msnb{display:flex;align-items:center;justify-content:center;height:32px;padding:0 12px;box-sizing:border-box;background:#0b0b0c;border-bottom:2px solid ' + R + ';color:#fff;font:600 12.5px/1 Inter,sans-serif;text-decoration:none;white-space:nowrap;overflow:hidden;position:relative;z-index:1041}' +
    '#msnb b{font-weight:800;letter-spacing:.02em}' +
    '#msnb u{text-decoration:none;margin-left:6px;color:' + LIMA + ';font-weight:700}' +
    '#msnb span{overflow:hidden;text-overflow:ellipsis}' +
    /* carrito: cantidad visible en todos los anchos, sin paréntesis */
    'html.msnuevo #ajax-cart .btn>span.d-md-inline-block:not(.js-cart-widget-amount){display:none!important}' +
    'html.msnuevo #ajax-cart .js-cart-widget-amount{display:inline-flex!important;position:absolute;top:-2px;right:-4px;min-width:17px;height:17px;margin:0;padding:0 4px;box-sizing:border-box;border-radius:9px;background:' + LIMA + ';color:' + AZ + ';font:800 10.5px/17px Inter,sans-serif;align-items:center;justify-content:center}' +
    'html.msnuevo #ajax-cart .btn-utility{position:relative;padding:8px!important;display:inline-flex!important;align-items:center}' +
    /* cookies: una línea */
    'html.msnuevo .js-notification-cookie-banner{padding:6px 12px}' +
    'html.msnuevo .js-notification-cookie-banner .row{flex-wrap:nowrap;margin:0}' +
    'html.msnuevo .js-notification-cookie-banner .col{padding-right:8px;font-size:12px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    'html.msnuevo .js-notification-cookie-banner .btn{white-space:nowrap;padding:5px 12px;font-size:12px;letter-spacing:0}' +

    /* celular y tablet: 56 px */
    '@media(max-width:1023px){' +
      'html.msnuevo ' + HD + '{display:block}' +
      'html.msnuevo body.template-product ' + HD + '{position:static}' +
      'html.msnuevo ' + HD + '>.container-fluid{padding:0}' +
      'html.msnuevo ' + ROW + '{margin:0;height:56px;flex-wrap:nowrap;align-items:center}' +
      '}@media(max-width:767px){html.msnuevo ' + ROW + '{height:55px}}@media(max-width:1023px){' +
      'html.msnuevo ' + ROW + '>.col-utility.d-md-none{display:flex!important;flex:0 0 56px;max-width:56px;padding:0 0 0 6px!important;align-items:center}' +
      'html.msnuevo ' + ROW + '>.col-utility.order-1{display:none!important}' +
      'html.msnuevo ' + ROW + '>.col.text-center{flex:1 1 auto;min-width:0;margin:0;padding:0;max-width:none;text-align:center}' +
      'html.msnuevo ' + ROW + '>.col-utility-cart{flex:0 0 56px;max-width:56px;width:56px;padding:0 8px 0 0!important;text-align:right}' +
      'html.msnuevo ' + ROW + '>.col-utility-cart .utilities-container{display:block}' +
      'html.msnuevo #logo{display:block;height:auto;width:100%;max-width:none}' +
      'html.msnuevo #logo img.logo-img{height:28px!important;width:auto!important;max-width:none!important;max-height:28px!important;margin:0!important;padding:0!important}' +
      'html.msnuevo ' + HD + ' .js-menu-and-banners-row{display:none!important}' +
    '}' +

    /* escritorio: una fila de 64 px */
    '@media(min-width:1024px){' +
      'html.msnuevo ' + HD + '>.container-fluid{display:flex;flex-wrap:nowrap;align-items:center;height:64px;padding:0 24px;max-width:1400px;margin:0 auto}' +
      'html.msnuevo ' + ROW + '{display:contents}' +
      'html.msnuevo ' + ROW + '>.col-utility.order-1{display:none!important}' +
      'html.msnuevo ' + ROW + '>.col.text-center{order:1;flex:0 0 auto;width:auto;max-width:none;margin:0 28px 0 0;padding:0;text-align:left}' +
      'html.msnuevo #logo{display:block;height:auto;width:auto;max-width:none}' +
      'html.msnuevo #logo img.logo-img{height:32px!important;width:auto!important;max-width:none!important;max-height:32px!important;margin:0!important;display:block}' +
      'html.msnuevo ' + ROW + '>.col-utility-cart{order:3;flex:0 0 auto;width:auto;max-width:none;padding:0;margin-left:auto}' +
      'html.msnuevo ' + HD + ' .js-menu-and-banners-row{order:2;flex:1 1 auto;min-width:0;margin:0;border:0;height:64px;align-items:stretch}' +
      'html.msnuevo ' + HD + ' .js-desktop-nav-col{padding:0;text-align:left;flex:1 1 auto;max-width:none}' +
      'html.msnuevo ' + HD + ' .nav-desktop{height:64px}' +
      'html.msnuevo ' + HD + ' .nav-desktop-list{display:flex;align-items:stretch;height:64px;padding:0;margin:0!important;overflow:visible}' +
      'html.msnuevo ' + HD + ' .nav-desktop-list-arrow{display:none!important}' +
      'html.msnuevo ' + HD + ' .nav-desktop-list>.nav-main-item{display:flex;align-items:center;height:64px;padding:0 13px;position:relative}' +
      'html.msnuevo ' + HD + ' .nav-desktop-list .nav-item-container{display:flex;align-items:center;height:64px}' +
      'html.msnuevo ' + HD + ' .nav-desktop-list>.nav-main-item>a,html.msnuevo ' + HD + ' .nav-desktop-list .nav-item-container>a{display:flex;align-items:center;height:64px;padding:0;font-size:14px;line-height:1;white-space:nowrap}' +
      'html.msnuevo ' + HD + ' .nav-desktop-list>.nav-main-item:hover>a,html.msnuevo ' + HD + ' .nav-desktop-list>.nav-main-item:hover .nav-item-container>a{color:' + LIMA + '!important}' +
      'html.msnuevo ' + HD + ' .nav-dropdown .desktop-dropdown{top:100%;left:0;width:max-content;min-width:230px;max-width:320px;padding:8px;background:' + AZ + ';border-radius:0 0 12px 12px;box-shadow:0 14px 30px rgba(11,22,43,.35)}' +
      'html.msnuevo ' + HD + ' .desktop-list-subitems{margin:0;padding:0;list-style:none;column-count:1!important;border:0}' +
      'html.msnuevo ' + HD + ' .desktop-list-subitems .nav-item{display:block;float:none!important;width:auto!important;padding:0;margin:0}' +
      'html.msnuevo ' + HD + ' .desktop-list-subitems .nav-list-link{display:block;padding:10px 12px;border-radius:8px;white-space:nowrap;font-size:14px}' +
      'html.msnuevo ' + HD + ' .desktop-list-subitems .nav-list-link:hover{background:rgba(255,255,255,.08)}' +

      /* con muchos ítems (el menú de hoy tiene 8) se aprieta hasta 1199 px */
      '}@media(min-width:1024px) and (max-width:1199px){' +
      'html.msenc-m ' + HD + '>.container-fluid{padding:0 16px}' +
      'html.msenc-m ' + ROW + '>.col.text-center{margin-right:18px}' +
      'html.msenc-m ' + HD + ' .nav-desktop-list>.nav-main-item{padding:0 8px}' +
      'html.msenc-m ' + HD + ' .nav-desktop-list>.nav-main-item>a,html.msenc-m ' + HD + ' .nav-desktop-list .nav-item-container>a{font-size:13px}' +
      '}@media(min-width:1200px){' +
      'html.msnuevo ' + HD + '>.container-fluid{max-width:1140px;padding:0 15px}' +
      '}@media(min-width:1400px){' +
      'html.msnuevo ' + HD + '>.container-fluid{max-width:1300px}' +
      '}@media(min-width:1024px){' +
      /* ficha en dos columnas */
      'html.msnuevo .section-single-product{display:grid;grid-template-columns:minmax(0,58fr) minmax(0,42fr);align-items:start}' +
      'html.msnuevo .section-single-product>*{grid-column:1/-1}' +
      'html.msnuevo .section-single-product>.col-md-8{grid-column:1;grid-row:1;max-width:none;width:auto;min-width:0;padding-right:20px;align-self:stretch}' +
      'html.msnuevo .section-single-product>.col{grid-column:2;grid-row:1;max-width:none;width:auto;min-width:0;padding-top:0;align-self:start}' +
      'html.msnuevo .section-single-product>#product-description{grid-column:1/-1;grid-row:2}' +
      /* si la columna de compra es más corta que la galería, queda fija; si es más larga, queda fija la galería (regla del sello, html.msl) */
      'html.msenc-colfija .section-single-product>.col{position:sticky;top:112px}' +
      'html.msenc-colfija .section-single-product>#product-description{position:relative;z-index:2;background:#faf8f3}' +
      'html.msenc-colfija.msl .section-single-product>.col-md-8>[data-store^="product-image"]{position:static}' +
      'html.msnuevo .section-single-product>.col>.page-header{padding-top:0}' +
      'html.msnuevo.msl .section-single-product>.col-md-8>[data-store^="product-image"]{top:112px}' +
      /* con la caja de compra propia (html.msp-on) se saca de arriba lo que ella ya dice */
      'html.msnuevo.msp-on .section-single-product>.col>.labels{display:none}' +
      'html.msnuevo.msp-on .section-single-product [data-store^="product-price-"],html.msnuevo.msp-on .section-single-product [data-nubesdk-slot="after_product_detail_price"]{display:none}' +
      'html.msnuevo.msp-on #mspx .b{display:none}' +
      'html.msnuevo.msp-on #mspx{margin:0 0 4px;padding:0;border:0;box-shadow:none;background:none;max-width:none}' +
      'html.msnuevo.msp-on #mspx .t{justify-content:flex-start;gap:14px}' +
      'html.msnuevo.msp-on #mspx .t>div{display:flex;align-items:center;gap:8px}' +
      'html.msnuevo.msp-on #mspx small{margin:0}' +
      'html.msnuevo #single-product{padding-top:16px!important}' +
      'html.msnuevo.msp-on .section-single-product .breadcrumbs{display:none}' +
      'html.msnuevo .section-single-product h1.js-product-name{font-size:22px;line-height:1.15;margin:0 0 4px}' +
    '}';

  var st = d.createElement('style'); st.id = 'msenc-css'; st.textContent = css; (d.head || H).appendChild(st);

  /* Barra de aviso */
  var path = location.pathname;
  var soloEnvio = /\/productos\/(funda|cargador)/.test(path);
  function texto() {
    if (ahora < DESDE) return { href: LOC, html: '<span><b>Kit Black Friday</b> · <u>Ver el kit →</u></span>' };
    if (soloEnvio) return { href: '', html: '<span>Envío gratis desde $95.000</span>' };
    return { href: LOC, html: '<span><b>3x2 en localizadores</b> · Envío gratis desde $95.000</span>' };
  }
  var t = texto();
  var bar = null;
  if (t) {
    bar = d.createElement(t.href ? 'a' : 'div');
    bar.id = 'msnb';
    if (t.href) {
      bar.href = t.href;
      bar.addEventListener('click', function (e) {
        var p = d.getElementById('msp');
        if (p && path.indexOf('/productos/localizador-mysearch') === 0) { e.preventDefault(); p.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      });
    }
    bar.innerHTML = t.html;
  }

  function poner() {
    var hd = d.querySelector(HD);
    if (bar && hd && hd.parentNode && !d.getElementById('msnb')) { hd.parentNode.insertBefore(bar, hd); H.classList.add('msenc-bar'); }
    if (d.querySelectorAll(HD + ' .js-nav-desktop-list>.nav-main-item').length > 6) H.classList.add('msenc-m');
    var ck = d.querySelector('.js-notification-cookie-banner .col');
    if (ck && !ck.getAttribute('data-ms')) { ck.setAttribute('data-ms', '1'); ck.textContent = 'Usamos cookies para que la tienda funcione.'; }
  }
  // Nada queda fijo al bajar (ni fotos ni columna de compra): al dueño no le gusta que se muevan solas.
  function arrancar() { poner(); }
  if (d.body) arrancar(); else d.addEventListener('DOMContentLoaded', arrancar);
}();

} catch (e) { if (window.console) console.error('ms.js: encabezado.js', e); }

/* ---- ficha-packs.js ---- */
try {
/* My Search · Selector de packs propio de las fichas del Localizador y la Tarjeta (versión 3, 08/12/2026).
   Reemplaza el widget de packs de Wigy. Corre solo con window.msNuevo. Dibuja #msp antes del formulario nativo
   del producto y, recién cuando terminó bien, pone html.msp-on (que oculta el formulario nativo y el widget de Wigy).
   Si algo tira excepción se deshace todo y queda el formulario nativo. No lee el DOM de Wigy.
   Lo externo: LS / data-variants de la página, las fichas de los accesorios (fetch) y window.msCarrito (carrito-lateral.js).
   Precios y stock salen de la página; lo que no está va en CFG. */
!function () {
  if (!window.msNuevo) return;
  var d = document, H = d.documentElement;

  var CFG = {
    loc: '334471967', tarj: '375874883',
    transf: 0.10,
    // Precios de venta (con tarjeta). La ficha pisa los de su propio producto con LS.variants.
    precios: { loc: { lista: 54900, precio: 49900 }, tarj: { lista: 79900, precio: 59900 } },
    keytag: { id: '334472124', variante: 'Negro', precio: 6900, cant: 2 },
    cargador: { id: '375890360', precio: 19900 },
    pack3Tarj: { id: '383780051', componente: 71589, variante: 1624006946, precio: 138369 },
    kit: { hasta: '2026-12-31T23:59:59-03:00', tarjeta: '383743858', precio: 134040 },
    // Valores reales de la variante del Localizador y cómo se muestran.
    os: [['iOS', 'iPhone'], ['Android', 'Android']],
    locUrl: '/productos/localizador-mysearch/',
    // Accesorios ofrecidos como renglones dentro de la tarjeta elegida (en: en qué ficha; fila: cuántos se ven de entrada;
    // hoja: si salen en la hoja "¿Le sumás algo?"). Precio, variantes, stock e imagen se leen de su ficha.
    acc: [
      { k: 'funda', en: 'loc', id: '375889757', url: '/productos/funda-imantada-para-localizador-mysearch-1rekf/', nombre: 'Funda imantada', corto: 'funda', uso: 'auto', props: [], hoja: 1 },
      { k: 'keytag', en: 'loc', id: '334472124', url: '/productos/key-tag/', nombre: 'Key Tag', corto: 'Key Tag', uso: 'llaves', props: ['Color'], pref: 'Negro', hoja: 2 },
      { k: 'perro', en: 'loc', id: '334472039', url: '/productos/collar-perro/', nombre: 'Collar para perro', corto: 'collar', uso: 'mascota-perro', props: ['Color', 'Talle'], hoja: 3 },
      { k: 'gato', en: 'loc', id: '334472089', url: '/productos/collar-gato/', nombre: 'Collar para gato', corto: 'collar', uso: 'mascota-gato', props: ['Color'] },
      { k: 'tarjeta', en: 'loc', id: '375874883', url: '/productos/tarjeta-localizadora-mysearch-1pxep/', nombre: 'Tarjeta Localizadora', corto: 'tarjeta', uso: 'billetera', props: [] },
      { k: 'cargador', en: 'tarj', id: '375890360', url: '/productos/cargador-inalambrico-mysearch-83pei/', nombre: 'Cargador inalámbrico', corto: 'cargador', props: [], hoja: 1, respaldo: { lista: 23900, precio: 19900 } },
      { k: 'loc1', en: 'tarj', id: '334471967', url: '/productos/localizador-mysearch/', nombre: 'Localizador MySearch', corto: 'localizador', props: ['Celular'], os: true, soloHoja: true, hoja: 2 }
    ],
    img: {
      loc: 'https://media.mysearchoficial.com/packs/loc-1.webp',
      loc3: 'https://media.mysearchoficial.com/packs/loc-3.webp',
      tarj: 'https://media.mysearchoficial.com/packs/tarj-1.webp',
      tarj3: 'https://media.mysearchoficial.com/packs/tarj-3.webp',
      key: 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/ms-th-keytag.jpg',
      app: { iOS: 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-app-findmy.png', Android: 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-app-findhub.png' }
    },
    cacheMin: 10
  };

  var esLoc = !!d.querySelector('[data-store^="product-image-' + CFG.loc + '"]');
  var esTarj = !esLoc && !!d.querySelector('[data-store^="product-image-' + CFG.tarj + '"]');
  if (!esLoc && !esTarj) return;
  var ID = esLoc ? CFG.loc : CFG.tarj;
  var OSV = CFG.os.map(function (x) { return x[0]; });
  function osNombre(o) { for (var i = 0; i < CFG.os.length; i++) if (CFG.os[i][0] === o) return CFG.os[i][1]; return o; }

  var root, bar, st;

  function caer(e) {
    try { if (window.console) console.error('ficha-packs: se deja el formulario nativo', e); } catch (x) {}
    H.classList.remove('msp-on', 'msp-bar-on', 'msp-sel', 'msp-hoja');
    [root, bar, st, d.getElementById('msp-hoja')].forEach(function (n) { if (n && n.parentNode) n.parentNode.removeChild(n); });
    // La página oculta con su propio CSS el botón, la cantidad y las variantes del formulario nativo (el sello de
    // Wigy); acá se vuelven a mostrar para que la ficha siga siendo comprable.
    if (!d.getElementById('msp-fallback')) {
      var f = 'html form[data-store="product-form-' + ID + '"] ', fb = d.createElement('style');
      fb.id = 'msp-fallback';
      fb.textContent = f + '.js-addtocart,' + f + '.btn-add-to-cart,' + f + '.js-product-variants{display:block!important}';
      (d.head || H).appendChild(fb);
    }
    try { delete window.msPacks; } catch (x) { window.msPacks = undefined; }
  }

  function montar() {
    var form = d.querySelector('form[data-store="product-form-' + ID + '"]') || d.querySelector('form.js-product-form');
    if (!form || !form.parentNode || d.getElementById('msp')) return;
    var t0 = window.performance && performance.now ? performance.now() : 0;

    // ---------- datos de la página ----------
    function parseVars(doc) {
      var c = doc.querySelector('[data-variants]');
      try { return JSON.parse(c.getAttribute('data-variants')) || []; } catch (e) { return []; }
    }
    function num(s) { var m = String(s || '').match(/[\d.]+(,\d+)?/); return m ? +m[0].replace(/\./g, '').replace(',', '.') : 0; }
    function norm(vs) {
      return (vs || []).map(function (v) {
        var n = typeof v.stock === 'number' ? v.stock : null;
        var precio = +v.price_number || 0;
        return {
          id: v.id, o: [v.option0, v.option1, v.option2], stock: n,
          disp: v.available !== false && !(n !== null && n <= 0),
          precio: precio, lista: +v.compare_at_price_number || 0,
          transf: v.price_with_payment_discount_short ? num(v.price_with_payment_discount_short) : Math.round(precio * (1 - CFG.transf))
        };
      });
    }
    var propias = norm(parseVars(d));
    if (!propias.length && window.LS && LS.variants) propias = norm(LS.variants);
    var pv = propias[0];
    if (pv && pv.precio) {
      var pp = CFG.precios[esLoc ? 'loc' : 'tarj'];
      pp.precio = pv.precio;
      if (pv.lista) pp.lista = pv.lista;
    }

    // Stock por sistema del Localizador. null en n = la tienda no publica la cantidad (solo "disponible").
    var SO = {};
    OSV.forEach(function (o) { SO[o] = { disp: true, n: null }; });
    function cargarStockLoc(vs) {
      var hay = false;
      OSV.forEach(function (o) {
        var v = vs.filter(function (x) { return x.o[0] === o; })[0];
        if (v) hay = true;
        SO[o] = v ? { disp: v.disp, n: v.stock } : { disp: false, n: null };
      });
      if (!hay) OSV.forEach(function (o) { SO[o] = { disp: true, n: null }; });
      return hay;
    }
    function cap(o) { return SO[o].disp ? (SO[o].n === null ? 1e9 : SO[o].n) : 0; }

    function leerCache(k) {
      try { var c = JSON.parse(sessionStorage.getItem(k)); if (c && Date.now() - c.t < CFG.cacheMin * 6e4) return c.v; } catch (e) {}
      return null;
    }
    function guardarCache(k, v) { try { sessionStorage.setItem(k, JSON.stringify({ t: Date.now(), v: v })); } catch (e) {} }

    var kitHasta = Date.parse(CFG.kit.hasta);
    function kitVigente() { return window.msBF !== 0 && window.msBF !== false && Date.now() < kitHasta; }
    function plata(n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function tr(n) { return Math.round(n * (1 - CFG.transf)); }

    // ---------- packs ----------
    var L = CFG.precios.loc, T = CFG.precios.tarj;
    function pack(k, titulo, sub, base, precio, thumb, etiqueta) {
      var t = tr(precio), bt = tr(base);
      return { k: k, titulo: titulo, sub: sub, precio: precio, transf: t, ahorro: bt - t, pct: bt > 0 ? Math.round((bt - t) / bt * 100) : 0, etiqueta: etiqueta, thumb: thumb };
    }
    var KITB = 3 * L.precio + T.precio + CFG.keytag.cant * CFG.keytag.precio;
    var PACKS = esLoc ? [
      pack('1', '1 localizador', '', L.precio, L.precio, CFG.img.loc, ''),
      pack('3', '3 localizadores', '', 3 * L.precio, 2 * L.precio, CFG.img.loc3, ''),
      pack('kit', '3 localizadores<br>+ 1 tarjeta<br>+ 2 Key Tag', '', KITB, CFG.kit.precio, CFG.img.loc, '')
    ] : [
      pack('1', '1 tarjeta', '', T.precio, T.precio, CFG.img.tarj, ''),
      pack('3', '3 tarjetas', '', 3 * T.precio, CFG.pack3Tarj.precio, CFG.img.tarj3, ''),
      pack('kit', 'Esta tarjeta<br>+ 3 localizadores<br>+ 2 Key Tag', '', KITB, CFG.kit.precio, CFG.img.tarj, '')
    ];
    PACKS.forEach(function (x) { if (x.ahorro > 0) x.etiqueta = 'Ahorrás ' + plata(x.ahorro) + ' · ' + x.pct + '%'; });
    var RIB = { '3': '<span>MÁS ELEGIDO</span><span>' + (esLoc ? '<em>3x2</em>' : '') + '<em>ENVÍO GRATIS</em></span>', kit: '<span>KIT BLACK FRIDAY</span><span><em>ENVÍO GRATIS</em></span>' };
    if (!kitVigente()) PACKS = PACKS.filter(function (x) { return x.k !== 'kit'; });

    // ---------- estado ----------
    function detectarOs() {
      var ua = navigator.userAgent || '';
      if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'iOS';
      return 'Android';
    }
    var est = { k: kitVigente() ? 'kit' : '3', os: detectarOs(), mezcla: false, mix: [], accs: {}, mas: false, agregando: false, error: false };
    var ACC = {};

    function pk() { for (var i = 0; i < PACKS.length; i++) if (PACKS[i].k === est.k) return PACKS[i]; return PACKS[0]; }
    function visibles() { return PACKS.filter(function (x) { return x.k !== 'kit' || kitVigente(); }); }
    function nLoc(k) { return esLoc ? (k === '1' ? 1 : 3) : (k === 'kit' ? 3 : 0); }
    function unidades(k) { return k === 'kit' ? 3 : esLoc ? (k === '1' ? 1 : 3) : (k === '1' ? 1 : 3); }
    function hayTotal(n) { var s = 0; OSV.forEach(function (o) { s += Math.min(cap(o), 1e9); }); return s >= n; }
    function sinStock(k) { var n = nLoc(k); return n > 0 && !hayTotal(n); }
    function cuenta(lista) { var c = {}; OSV.forEach(function (o) { c[o] = 0; }); lista.forEach(function (o) { c[o]++; }); return c; }

    // Reparte n unidades entre los sistemas con stock, empezando por el preferido.
    function repartir(n, pref) {
      var out = [], orden = [pref].concat(OSV.filter(function (o) { return o !== pref; })), c = {};
      orden.forEach(function (o) { c[o] = 0; });
      for (var i = 0; i < n; i++) {
        var puesto = false;
        for (var j = 0; j < orden.length && !puesto; j++) {
          var o = orden[j];
          if (c[o] < cap(o)) { c[o]++; out.push(o); puesto = true; }
        }
        if (!puesto) out.push(pref);
      }
      return out;
    }
    // Deja el estado de celular coherente con el stock y el pack elegido.
    function acomodar() {
      var n = nLoc(est.k);
      if (!n) return;
      if (est.mezcla && n === 3) {
        var c = cuenta(est.mix), mal = est.mix.length !== 3;
        OSV.forEach(function (o) { if (c[o] > cap(o)) mal = true; });
        if (mal) est.mix = repartir(3, est.os);
        return;
      }
      if (cap(est.os) >= n) return;
      // Le queda stock de su sistema pero no alcanza para los 3: se muestra el reparto en vez de cambiarle el celular.
      if (n === 3 && cap(est.os) > 0 && hayTotal(3)) { est.mezcla = true; est.mix = repartir(3, est.os); return; }
      var otro = OSV.filter(function (o) { return o !== est.os && cap(o) >= n; })[0];
      if (otro) { est.os = otro; return; }
      if (n === 3 && hayTotal(3)) { est.mezcla = true; est.mix = repartir(3, est.os); }
    }
    function osLista() {
      var n = nLoc(est.k);
      if (!n) return [];
      if (est.mezcla && n === 3) return est.mix.slice(0, 3);
      var o = []; for (var i = 0; i < n; i++) o.push(est.os);
      return o;
    }
    function osTexto() {
      var l = osLista(); if (!l.length) return '';
      var c = cuenta(l), vivos = OSV.filter(function (o) { return c[o] > 0; });
      if (vivos.length === 1) return osNombre(vivos[0]);
      return vivos.map(function (o) { return c[o] + ' ' + osNombre(o); }).join(', ');
    }

    // ---------- accesorios ----------
    function lista() { return CFG.acc.filter(function (c) { return c.en === (esLoc ? 'loc' : 'tarj'); }); }
    function accCfg(k) { for (var i = 0; i < CFG.acc.length; i++) if (CFG.acc[i].k === k) return CFG.acc[i]; return null; }
    function accDisponibles(A) { return (A.vs || []).filter(function (v) { return v.disp; }); }
    function accSel(k) { return (est.accs[k] || { sel: {} }).sel; }
    function accVariante(k) {
      var A = ACC[k], c = accCfg(k);
      if (!A || A.estado !== 'ok') return null;
      var vs = accDisponibles(A);
      if (!vs.length) return null;
      var sel = accSel(k);
      var m = vs.filter(function (v) { return c.props.every(function (_, i) { return sel[i] === undefined || v.o[i] === sel[i]; }); })[0];
      var libre = c.props.every(function (_, i) { return sel[i] === undefined; });
      var pf = c.os ? est.os : c.pref;
      var p = libre && pf && vs.filter(function (v) { return v.o[0] === pf; })[0];
      return p || m || vs[0];
    }
    function accValores(k, i) {
      var A = ACC[k], c = accCfg(k), sel = accSel(k), out = [];
      accDisponibles(A).forEach(function (v) {
        var ok = c.props.every(function (_, j) { return j === i || sel[j] === undefined || v.o[j] === sel[j]; });
        if (ok && v.o[i] && out.indexOf(v.o[i]) < 0) out.push(v.o[i]);
      });
      return out;
    }
    // Los cargados que tienen alguna variante con stock, en el orden de CFG.
    function accOfrecidos() {
      var r = [];
      lista().forEach(function (c) {
        var v = accVariante(c.k);
        if (v) r.push({ clave: c.k, cfg: c, v: v, A: ACC[c.k] });
      });
      return r;
    }
    function accActivos() { return accOfrecidos().filter(function (a) { return est.accs[a.clave] && est.accs[a.clave].on; }); }
    function cargarAcc(k) {
      if (ACC[k]) return;
      var c = accCfg(k), o = ACC[k] = { estado: 'cargando' };
      var ca = leerCache('msp-acc-' + c.id);
      if (ca) { o.vs = ca.vs; o.img = ca.img; o.estado = 'ok'; return; }
      fetch(c.url, { credentials: 'same-origin' }).then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        return r.text();
      }).then(function (h) {
        var doc = new DOMParser().parseFromString(h, 'text/html'), vs = norm(parseVars(doc));
        if (!vs.length) throw new Error('sin variantes');
        var im = doc.querySelector('meta[property="og:image"]');
        o.vs = vs; o.img = im ? im.getAttribute('content') || '' : ''; o.estado = 'ok';
        guardarCache('msp-acc-' + c.id, { vs: vs, img: o.img });
      }).catch(function () {
        if (c.respaldo) { o.vs = [{ id: null, o: [null, null, null], stock: null, disp: true, precio: c.respaldo.precio, lista: c.respaldo.lista, transf: tr(c.respaldo.precio) }]; o.img = ''; o.estado = 'ok'; }
        else o.estado = 'error';
      }).then(function () { seg(pintar)(); });
    }

    // ---------- cuentas ----------
    function accTransf() { return accActivos().reduce(function (t, a) { return t + a.v.transf; }, 0); }
    function accPrecio() { return accActivos().reduce(function (t, a) { return t + a.v.precio; }, 0); }
    function total() { return pk().transf + accTransf(); }
    function totalTarjeta() { return pk().precio + accPrecio(); }
    function textoAcc() { var a = accActivos(); return a.length === 1 ? ' + ' + a[0].cfg.corto : a.length ? ' + ' + a.length + ' accesorios' : ''; }
    function etiqueta() {
      var k = est.k, n = unidades(k);
      var x = k === 'kit' ? 'el kit' : esLoc ? (n === 1 ? '1 localizador' : '3 localizadores') : (k === '1' ? '1 tarjeta' : '3 tarjetas');
      var o = osTexto();
      return 'Agregar ' + x + (o ? ' · ' + o : '') + textoAcc();
    }

    // ---------- estilos ----------
    var AZ = '#13294b', LIMA = '#d6f367', R = '#E3262F', S = '#msp';
    var css =
      'html.msp-on form[data-store="product-form-' + ID + '"],html.msp-on .wigy-widget-bundle-cantidad,html.msp-on .app-23370_wigy-widget-bundle-cantidad{display:none!important}' +
      S + '{display:block;margin:0 0 18px;font-family:Inter,sans-serif;color:' + AZ + ';text-align:left;line-height:1.3;-webkit-tap-highlight-color:transparent}' +
      S + ' *{box-sizing:border-box}' +
      S + ' .p-h{margin:0 0 10px;font:800 17px "Plus Jakarta Sans",Inter,sans-serif;color:' + AZ + ';letter-spacing:0;text-transform:none}' +
      S + ' .p-z{margin:14px 0 12px}' +
      S + ' .p-box{margin:0}' +
      S + ' .p-c{position:relative;margin:0 0 10px;border:2px solid #e3e1d8;border-radius:14px;overflow:hidden;background:#fff;color:' + AZ + '}' +
      S + ' .p-c.on{border-color:' + AZ + ';box-shadow:0 6px 18px rgba(19,41,75,.14)}' +
      S + ' .p-c.k{background:#0b0b0c;color:#fff;border-color:#3a2224}' +
      S + ' .p-c.k.on{border-color:' + R + ';box-shadow:0 6px 18px rgba(227,38,47,.25)}' +
      S + ' .p-c.g{background:#f3f2ee;color:#8a90a0;box-shadow:none}' +
      S + ' .p-c.g.on{border-color:#e3e1d8}' +
      S + ' .p-rib{display:flex;justify-content:space-between;align-items:center;gap:6px;background:' + AZ + ';color:#fff;padding:7px 12px;font:800 10.5px Inter,sans-serif;letter-spacing:.4px;text-transform:uppercase;white-space:nowrap}' +
      S + ' .p-c.k .p-rib{background:' + R + '}' +
      S + ' .p-rib span{display:flex;gap:4px}' +
      S + ' .p-rib em{font:800 10.5px Inter,sans-serif;font-style:normal;background:' + LIMA + ';color:' + AZ + ';border-radius:99px;padding:3px 8px;letter-spacing:.2px}' +
      S + ' .p-c.k .p-rib em{background:#0b0b0c;color:#fff}' +
      S + ' .p-hd{display:grid;grid-template-columns:20px 48px minmax(0,1fr) auto;column-gap:10px;row-gap:8px;align-items:center;padding:12px;cursor:pointer;outline:none}' +
      S + ' .p-c.g .p-hd{cursor:default}' +
      S + ' .p-hd:focus-visible{outline:3px solid #5b8def;outline-offset:-5px;border-radius:12px}' +
      S + ' .p-c.k .p-hd:focus-visible{outline-color:' + LIMA + '}' +
      S + ' .p-rd{width:20px;height:20px;border-radius:50%;border:1.5px solid #9aa3b5;display:flex;align-items:center;justify-content:center;background:#fff}' +
      S + ' .p-c.on .p-rd{border-color:' + AZ + '}' +
      S + ' .p-c.on .p-rd:after{content:"";width:10px;height:10px;border-radius:50%;background:' + AZ + '}' +
      S + ' .p-c.k .p-rd{border-color:#6b6f78;background:transparent}' +
      S + ' .p-c.k.on .p-rd{border-color:' + R + '}' +
      S + ' .p-c.k.on .p-rd:after{background:' + R + '}' +
      S + ' .p-c.g .p-rd{border-color:#c4c8d0}' +
      S + ' .p-c.g.on .p-rd:after{display:none}' +
      S + ' .p-im{position:relative;display:block;width:48px;height:48px;border-radius:10px;border:1px solid #e3e1d8;background:#fff center/contain no-repeat;overflow:hidden}' +
      S + ' .p-c.g .p-im{opacity:.5}' +
      S + ' .p-im b{position:absolute;right:0;bottom:0;background:' + AZ + ';color:#fff;font:800 10px Inter,sans-serif;padding:2px 5px;border-radius:7px 0 0 0}' +
      S + ' .p-m{min-width:0}' +
      S + ' .p-m b{display:block;font:700 14.5px "Plus Jakarta Sans",Inter,sans-serif;line-height:1.3}' +
      S + ' .p-c.k .p-m{grid-column:2 / 4}' +
      S + ' .p-c.k .p-m b{font-size:15px}' +
      S + ' .p-m small{display:block;margin-top:2px;font:500 12px Inter,sans-serif;color:#5d6678}' +
      S + ' .p-pr{text-align:right;line-height:1.15;white-space:nowrap}' +
      S + ' .p-pr small{display:block;font:500 11px Inter,sans-serif;color:#5d6678}' +
      S + ' .p-pr strong{display:block;font:800 22px "Plus Jakarta Sans",Inter,sans-serif;font-variant-numeric:tabular-nums;color:' + AZ + '}' +
      S + ' .p-pr s{display:block;text-decoration:none;margin-top:2px;font:500 11.5px Inter,sans-serif;font-variant-numeric:tabular-nums;color:#5d6678}' +
      S + ' .p-c.k .p-pr small,' + S + ' .p-c.k .p-pr s{color:#b9bdc6}' +
      S + ' .p-c.k .p-pr strong{color:#fff}' +
      S + ' .p-c.g .p-pr strong{font:700 14px Inter,sans-serif;color:#8a90a0}' +
      S + ' .p-fo{grid-column:2 / -1;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}' +
      S + ' .p-ah{display:inline-block;max-width:100%;margin-left:auto;background:' + LIMA + ';color:' + AZ + ';font:800 11.5px Inter,sans-serif;border-radius:99px;padding:4px 10px;white-space:nowrap}' +
      S + ' .p-c.k .p-ah{background:' + R + ';color:#fff}' +
      S + ' .p-th{display:flex;align-items:center;gap:4px}' +
      S + ' .p-th i{display:block;width:36px;height:32px;border-radius:9px;border:1px solid #2a2c31;background:#fff center/contain no-repeat}' +
      S + ' .p-th b{font-size:12px}' +
      S + ' .p-pie{display:none;background:#fff;color:' + AZ + ';border-top:1px solid #e6e8ee;padding:12px 14px 14px}' +
      S + ' .p-c.on .p-pie{display:block}' +
      S + ' .p-pie:empty{display:none!important}' +
      // celular, como combo-os.js
      S + ' .p-ql{margin:0 0 8px;font:700 13px Inter,sans-serif;color:' + AZ + '}' +
      S + ' .p-seg{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
      S + ' .p-seg button{display:flex;align-items:center;justify-content:center;gap:8px;min-width:0;height:46px;margin:0;padding:0 6px;border:1.5px solid #d5d9e2;border-radius:10px;background:#fff;color:' + AZ + ';font:700 15px Inter,sans-serif;line-height:1.1;cursor:pointer}' +
      S + ' .p-seg button img{flex:none;width:22px;height:22px}' +
      S + ' .p-seg button span{display:block;min-width:0;text-align:left}' +
      S + ' .p-seg button small{display:block;margin-top:1px;font:500 10.5px Inter,sans-serif;color:#5d6678}' +
      S + ' .p-seg button[aria-pressed=true]{background:' + AZ + ';border-color:' + AZ + ';color:#fff}' +
      S + ' .p-seg button[aria-pressed=true] small{color:#d7deea}' +
      S + ' .p-c.k .p-seg button[aria-pressed=true]{background:#0b0b0c;border-color:#0b0b0c}' +
      S + ' .p-seg button:disabled{background:#eceae4;border-color:#e3e1d8;color:#8a90a0;cursor:default}' +
      S + ' .p-seg button:disabled img{opacity:.45}' +
      S + ' .p-seg button:focus-visible,' + S + ' .p-chips button:focus-visible,' + S + ' .p-lk:focus-visible,' + S + ' .p-pl button:focus-visible{outline:3px solid #5b8def;outline-offset:2px}' +
      S + ' .p-u{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:6px 0;border-top:1px solid #f0f1f4}' +
      S + ' .p-u:first-of-type{border-top:0}' +
      S + ' .p-u>span{font:600 13.5px Inter,sans-serif;white-space:nowrap}' +
      S + ' .p-pl{display:inline-flex;background:#f1f3f7;border-radius:999px;padding:3px}' +
      S + ' .p-pl button{min-width:0;margin:0;padding:7px 14px;border:0;border-radius:999px;background:transparent;color:' + AZ + ';font:700 13px Inter,sans-serif;cursor:pointer}' +
      S + ' .p-pl button[aria-pressed=true]{background:' + AZ + ';color:#fff}' +
      S + ' .p-c.k .p-pl button[aria-pressed=true]{background:#0b0b0c}' +
      S + ' .p-pl button:disabled{color:#8a90a0;cursor:default}' +
      S + ' .p-pl button small{display:block;font:500 10px Inter,sans-serif}' +
      S + ' .p-lk{display:block;margin:10px 0 0;padding:4px 0;border:0;background:none;color:' + AZ + ';font:600 12.5px Inter,sans-serif;text-decoration:underline;text-align:left;cursor:pointer}' +
      // renglones de accesorio dentro de la tarjeta, como el cargador de la versión vieja
      S + ' .p-fs{margin:0}' +
      S + ' .p-h2{margin:0 0 8px;font:800 15px "Plus Jakarta Sans",Inter,sans-serif;color:' + AZ + '}' +
      S + ' .p-u2{margin:16px 0 0}' +
      S + ' .p-ar{display:grid;grid-template-columns:22px 40px minmax(0,1fr) auto;column-gap:10px;align-items:center;margin:0 0 8px;padding:8px 10px;border-radius:10px;background:#f7f5ef;cursor:pointer;color:' + AZ + '}' +
      S + ' .p-ar.on{box-shadow:inset 0 0 0 1.5px ' + AZ + '}' +
      S + ' .p-ar input{width:22px;height:22px;margin:0;accent-color:' + AZ + ';cursor:pointer}' +
      S + ' .p-ai{display:block;width:40px;height:40px;border-radius:8px;border:1px solid #e3e1d8;background:#fff center/contain no-repeat}' +
      S + ' .p-ld .p-ai{background:#eeece6;border-color:#eeece6}' +
      S + ' .p-an{min-width:0}' +
      S + ' .p-an b{display:block;font:600 13.5px Inter,sans-serif;line-height:1.25}' +
      S + ' .p-ap{text-align:right;white-space:nowrap;line-height:1.15}' +
      S + ' .p-ap s{display:block;font:500 11.5px Inter,sans-serif;color:#8a90a0;font-variant-numeric:tabular-nums}' +
      S + ' .p-ap strong{display:block;font:800 15px "Plus Jakarta Sans",Inter,sans-serif;font-variant-numeric:tabular-nums}' +
      S + ' .p-av{display:block;margin:6px 0 0;font:600 11px Inter,sans-serif;color:#5d6678}' +
      S + ' .p-av select{display:block;width:100%;max-width:150px;height:34px;margin-top:2px;border:1.5px solid #d5d9e2;border-radius:8px;padding:0 6px;background:#fff;color:' + AZ + ';font:600 13.5px Inter,sans-serif}' +
      S + ' .p-av select:focus-visible,' + S + ' .p-ar input:focus-visible{outline:3px solid #5b8def;outline-offset:2px}' +
      S + ' .p-ar.h{grid-template-columns:40px minmax(0,1fr) auto auto;background:#fff;border:1.5px solid #e3e1d8;cursor:default}' +
      S + ' .p-ar.h.on{border-color:' + AZ + ';box-shadow:none}' +
      // hoja
      '#msp-hoja{position:fixed;left:0;right:0;top:0;bottom:0;z-index:2147483000;font-family:Inter,sans-serif;color:' + AZ + ';opacity:0;transition:opacity .2s;pointer-events:none}' +
      '#msp-hoja.on{opacity:1;pointer-events:auto}' +
      '#msp-hoja *{box-sizing:border-box}' +
      '#msp-hoja .p-bg{position:absolute;left:0;right:0;top:0;bottom:0;background:rgba(11,11,12,.55)}' +
      '#msp-hoja .p-sh{position:absolute;left:0;right:0;bottom:0;max-height:92vh;overflow:auto;padding:18px 16px calc(16px + env(safe-area-inset-bottom,0px));background:#faf8f3;border-radius:18px 18px 0 0;box-shadow:0 -10px 30px rgba(0,0,0,.2);transform:translateY(100%);transition:transform .25s}' +
      '#msp-hoja.on .p-sh{transform:none}' +
      '#msp-hoja .p-ht{margin:0 34px 12px 0;font:800 20px "Plus Jakarta Sans",Inter,sans-serif}' +
      '#msp-hoja .p-x2{position:absolute;right:10px;top:10px;width:40px;height:40px;margin:0;border:0;border-radius:50%;background:#eceae4;color:' + AZ + ';font:400 24px/1 Inter,sans-serif;cursor:pointer}' +
      '#msp-hoja .p-ar{display:grid;grid-template-columns:40px minmax(0,1fr) auto auto;column-gap:10px;align-items:center;margin:0 0 8px;padding:8px 10px;border-radius:12px;background:#fff;border:1.5px solid #e3e1d8;cursor:default}' +
      '#msp-hoja .p-ar.on{border-color:' + AZ + '}' +
      '#msp-hoja .p-ai{display:block;width:40px;height:40px;border-radius:8px;border:1px solid #e3e1d8;background:#fff center/contain no-repeat}' +
      '#msp-hoja .p-an{min-width:0}#msp-hoja .p-an b{display:block;font:600 13.5px Inter,sans-serif;line-height:1.25}' +
      '#msp-hoja .p-ap{text-align:right;white-space:nowrap;line-height:1.15}#msp-hoja .p-ap s{display:block;font:500 11.5px Inter,sans-serif;color:#8a90a0}#msp-hoja .p-ap strong{display:block;font:800 15px "Plus Jakarta Sans",Inter,sans-serif}' +
      '#msp-hoja .p-av{display:block;margin:6px 0 0;font:600 11px Inter,sans-serif;color:#5d6678}#msp-hoja .p-av select{display:block;width:100%;max-width:150px;height:34px;margin-top:2px;border:1.5px solid #d5d9e2;border-radius:8px;padding:0 6px;background:#fff;color:' + AZ + ';font:600 13.5px Inter,sans-serif}' +
      '#msp-hoja .p-su{min-width:76px;height:36px;margin:0;padding:0 10px;border:1.5px solid ' + AZ + ';border-radius:10px;background:#fff;color:' + AZ + ';font:700 13.5px Inter,sans-serif;cursor:pointer}' +
      '#msp-hoja .p-su[aria-pressed=true]{background:' + AZ + ';color:#fff}' +
      '#msp-hoja .p-add{display:block;width:100%;min-height:54px;margin:12px 0 0;padding:8px 12px;border:0;border-radius:14px;background:' + AZ + ';color:#fff;font:700 17px Inter,sans-serif;cursor:pointer}' +
      '#msp-hoja .p-lk{display:block;width:100%;margin:6px 0 0;padding:10px 0;border:0;background:none;color:' + AZ + ';font:600 14px Inter,sans-serif;text-decoration:underline;text-align:center;cursor:pointer}' +
      '#msp-hoja button:focus-visible,#msp-hoja select:focus-visible{outline:3px solid #5b8def;outline-offset:2px}' +
      'html.msp-hoja{overflow:hidden}' +
      '@media(min-width:768px){#msp-hoja .p-sh{left:50%;right:auto;bottom:auto;top:50%;width:440px;max-width:92vw;border-radius:18px;transform:translate(-50%,-46%);opacity:0;transition:transform .2s,opacity .2s}#msp-hoja.on .p-sh{transform:translate(-50%,-50%);opacity:1}}' +
      S + ' .p-x{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:11px 12px;border:2px solid #e3e1d8;border-radius:14px;background:#fff;font:600 13.5px Inter,sans-serif;cursor:pointer}' +
      S + ' .p-x input{flex:none;width:22px;height:22px;margin:0;accent-color:' + AZ + ';cursor:pointer}' +
      S + ' .p-x span{flex:1;min-width:0}' +
      S + ' .p-x b{flex:none;font-weight:800}' +
      S + ' .p-add{display:block;width:100%;min-height:56px;margin:0;padding:8px 12px;border:0;border-radius:14px;background:' + AZ + ';color:#fff;font:700 17px Inter,sans-serif;line-height:1.2;cursor:pointer;letter-spacing:0;box-shadow:0 6px 16px rgba(19,41,75,.22)}' +
      S + ' .p-add:disabled{opacity:.65;cursor:default}' +
      S + ' .p-add:focus-visible{outline:3px solid #5b8def;outline-offset:2px}' +
      S + ' .p-err{margin:10px 0 0;padding:10px 12px;border-radius:10px;background:#fdecee;color:#a3121c;font:700 13.5px Inter,sans-serif}' +
      '@media(max-width:374px){' +
        S + ' .p-hd{column-gap:8px;padding:11px 9px}' + S + ' .p-im{width:42px;height:42px}' + S + ' .p-m b{font-size:13.5px}' +
        S + ' .p-pr strong{font-size:19px}' + S + ' .p-rib{font-size:9.5px;letter-spacing:.2px;padding:6px 9px}' + S + ' .p-rib em{font-size:9.5px;padding:3px 6px}' +
        S + ' .p-seg button{font-size:14px}' + S + ' .p-pl button{padding:6px 11px}' +
        S + ' .p-ar label{column-gap:8px;padding:9px}' + S + ' .p-vs{padding-left:9px}' +
      '}' +
      // barra fija (celular)
      '#msp-bar{display:none}' +
      '@media(max-width:767px){' +
        '#msp-bar{position:fixed;left:0;right:0;bottom:0;z-index:1000;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));background:#faf8f3;border-top:2px solid ' + AZ + ';box-shadow:0 -6px 20px rgba(19,41,75,.08);font-family:Inter,sans-serif;box-sizing:border-box;transform:translateY(120%);visibility:hidden;transition:transform .2s}' +
        '#msp-bar.on{transform:none;visibility:visible}' +
        '#msp-bar.k{background:#0b0b0c;border-top-color:' + R + '}#msp-bar.k small,#msp-bar.k strong{color:#fff}' +
        '#msp-bar>div{min-width:0}' +
        '#msp-bar small{display:block;font:700 12px Inter,sans-serif;color:' + AZ + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
        '#msp-bar strong{display:block;margin-top:2px;font:800 20px "Plus Jakarta Sans",Inter,sans-serif;color:' + AZ + ';white-space:nowrap}' +
        '#msp-bar button{flex:none;height:46px;margin:0;padding:0 18px;border:0;border-radius:14px;background:' + AZ + ';color:#fff;font:700 15px Inter,sans-serif;cursor:pointer;white-space:nowrap}#msp-bar.k button{background:' + R + '}' +
        '#msp-bar button:disabled{opacity:.65}' +
        'html.msp-bar-on .btn-whatsapp,html.msp-bar-on .js-btn-fixed-bottom{transform:translateY(calc(-1 * var(--msp-wa,0px)))}' +
        'html.msp-bar-pad body{padding-bottom:var(--msp-bh,76px)!important}' +
        'html.msp-sel:not(.msp-bar-on) .btn-whatsapp,html.msp-sel:not(.msp-bar-on) .js-btn-fixed-bottom{opacity:0;pointer-events:none}' +
      '}' +
      '@media(max-width:374px){#msp-bar{gap:8px;padding-left:12px;padding-right:12px}#msp-bar strong{font-size:18px}#msp-bar button{padding:0 12px;font-size:14px}}';
    st = d.createElement('style'); st.id = 'msp-css'; st.textContent = css; (d.head || H).appendChild(st);

    // ---------- estructura ----------
    root = d.createElement('section');
    root.id = 'msp'; root.setAttribute('aria-label', 'Elegí tu pack');
    var h = '<h3 class="p-h">Elegí tu pack</h3>';
    h += '<div class="p-box" role="radiogroup" aria-label="Pack">';
    PACKS.forEach(function (x) {
      var kit = x.k === 'kit', n = unidades(x.k);
      h += '<div class="p-c' + (kit ? ' k' : '') + '" data-c="' + x.k + '">' + (RIB[x.k] ? '<div class="p-rib">' + RIB[x.k] + '</div>' : '') +
        '<div class="p-hd" role="radio" tabindex="-1" aria-checked="false" data-r="' + x.k + '">' +
        '<i class="p-rd"></i>' +
        (kit ? '' : '<span class="p-im" style="background-image:url(' + x.thumb + ')"></span>') +
        '<div class="p-m"><b>' + x.titulo + '</b></div>' +
        '<div class="p-pr"></div>' +
        (x.etiqueta || kit ? '<div class="p-fo">' +
          (kit ? '<div class="p-th"><i style="background-image:url(' + CFG.img.loc + ')"></i><b>+</b><i style="background-image:url(' + CFG.img.tarj + ')"></i><b>+</b><i style="background-image:url(' + CFG.img.key + ')"></i></div>' : '') +
          (x.etiqueta ? '<span class="p-ah">' + x.etiqueta + '</span>' : '') + '</div>' : '') +
        '</div><div class="p-pie"></div></div>';
    });
    h += '</div>';
    h += '<button type="button" class="p-add" id="msp-add"></button><div id="msp-err" role="alert"></div><div class="p-z p-u2" id="msp-u"></div>';
    root.innerHTML = h;
    form.parentNode.insertBefore(root, form);

    bar = d.createElement('div');
    bar.id = 'msp-bar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Pack elegido');
    bar.innerHTML = '<div><small></small><strong></strong></div><button type="button">Agregar</button>';
    d.body.appendChild(bar);

    var elAdd = root.querySelector('#msp-add'), elErr = root.querySelector('#msp-err'), elU = root.querySelector('#msp-u');
    var bSm = bar.querySelector('small'), bPr = bar.querySelector('strong'), bBtn = bar.querySelector('button');

    // ---------- vistas ----------
    function ponerHtml(el, html) {
      if (!el || el._h === html) return;
      var act = d.activeElement, f = act && el.contains(act) ? act.getAttribute('data-f') : null;
      el.innerHTML = html; el._h = html;
      if (f) { var n = el.querySelector('[data-f="' + f + '"]'); if (n && !n.disabled) n.focus(); }
    }
    function botonesOs(act, valor, i) {
      var n = nLoc(est.k), otros = null;
      if (act === 'mos') { otros = est.mix.filter(function (_, j) { return j !== i; }); }
      var c = otros ? cuenta(otros) : null;
      return '<div class="' + (act === 'mos' ? 'p-pl' : 'p-seg') + '" role="group" aria-label="' + (act === 'mos' ? 'Localizador ' + (i + 1) : 'Celular') + '">' + CFG.os.map(function (x) {
        var o = x[0], nota = '', ok;
        if (otros) ok = cap(o) >= c[o] + 1; else ok = cap(o) >= n;
        if (!ok) nota = !SO[o].disp || cap(o) === 0 ? 'Sin stock' : 'Quedan ' + cap(o);
        var tx = x[1] + (nota ? '<small>' + nota + '</small>' : '');
        return '<button type="button" data-act="' + act + '" data-v="' + o + '" data-i="' + i + '" data-f="' + act + i + o + '" aria-pressed="' + (valor === o ? 'true' : 'false') + '"' + (ok ? '' : ' disabled') + '>' +
          (act === 'mos' ? tx : '<img src="' + CFG.img.app[o] + '" alt=""><span>' + tx + '</span>') + '</button>';
      }).join('') + '</div>';
    }
    function htmlCelular() {
      var n = nLoc(est.k);
      if (!n) return '';
      if (est.mezcla && n === 3) {
        var s = '<p class="p-ql">¿Para qué celular es cada uno?</p>';
        for (var i = 0; i < 3; i++) s += '<div class="p-u"><span>Localizador ' + (i + 1) + '</span>' + botonesOs('mos', est.mix[i], i) + '</div>';
        return s + '<button type="button" class="p-lk" data-act="unica" data-f="unica">‹ Mismo celular para todos</button>';
      }
      return '<p class="p-ql">¿Qué celular usás?</p>' + botonesOs('os', est.os, -1) +
        (n === 3 && hayTotal(3) && OSV.every(function (o) { return cap(o) > 0; }) ? '<button type="button" class="p-lk" data-act="cada" data-f="cada">¿En casa hay iPhone y Android? Elegí uno por uno ›</button>' : '');
    }
    function nomOpcion(c, x) { if (c.os) for (var i = 0; i < CFG.os.length; i++) if (CFG.os[i][0] === x) return CFG.os[i][1]; return x; }
    function htmlFila(a, modo) {
      var c = a.cfg, v = a.v, on = !!(est.accs[c.k] && est.accs[c.k].on), im = a.A.img ? 'background-image:url(' + esc(a.A.img) + ')' : '';
      var pr = (v.lista > v.precio ? '<s>' + plata(v.lista) + '</s>' : '') + '<strong>' + plata(v.precio) + '</strong>';
      var sel = '';
      if (on) c.props.forEach(function (nom, i) {
        var vals = accValores(c.k, i);
        if (vals.length < 2) return;
        sel += '<label class="p-av">' + esc(nom) + '<select data-act="var" data-k="' + c.k + '" data-i="' + i + '" data-f="' + modo + 'var' + c.k + i + '">' + vals.map(function (x) {
          return '<option value="' + esc(x) + '"' + (v.o[i] === x ? ' selected' : '') + '>' + esc(nomOpcion(c, x)) + '</option>';
        }).join('') + '</select></label>';
      });
      var ctl = modo === 'hoja'
        ? '<button type="button" class="p-su" data-act="sumar" data-k="' + c.k + '" data-f="hs' + c.k + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + (on ? '✓ Sumado' : 'Sumar') + '</button>'
        : '<input type="checkbox" data-act="tilde" data-k="' + c.k + '" data-f="t' + c.k + '"' + (on ? ' checked' : '') + ' aria-label="Sumar ' + esc(c.nombre) + '">';
      return '<div class="p-ar' + (on ? ' on' : '') + (modo === 'hoja' ? ' h' : '') + '">' +
        (modo === 'hoja' ? '' : ctl) + '<span class="p-ai" style="' + im + '"></span>' +
        '<span class="p-an"><b>' + esc(c.nombre) + '</b>' + sel + '</span><span class="p-ap">' + pr + '</span>' + (modo === 'hoja' ? ctl : '') + '</div>';
    }
    // Renglones dentro de la tarjeta elegida: los 3 primeros y "Ver más accesorios ›".
    function htmlFilas() {
      var of = accOfrecidos().filter(function (a) { return !a.cfg.soloHoja; }), s = '';
      var cargando = lista().some(function (c) { return !c.soloHoja && (!ACC[c.k] || ACC[c.k].estado === 'cargando'); });
      if (!of.length) {
        if (!cargando) return '';
        for (var q = 0; q < (esLoc ? 3 : 1); q++) s += '<div class="p-ar p-ld"><span class="p-ai"></span><span class="p-an"><b>&nbsp;</b></span></div>';
        return '<div class="p-fs"><p class="p-h2">Sumale a tu pedido</p>' + s + '</div>';
      }
      var tope = esLoc ? 3 : of.length;
      of.forEach(function (a, i) { if (i < tope || est.mas) s += htmlFila(a, 'fila'); });
      if (of.length > tope) s += '<button type="button" class="p-lk" data-act="mas" data-f="mas">' + (est.mas ? '‹ Ver menos' : 'Ver más accesorios ›') + '</button>';
      return '<div class="p-fs"><p class="p-h2">Sumale a tu pedido</p>' + s + '</div>';
    }
    function htmlPrecio(x) {
      if (sinStock(x.k)) return '<strong>Sin stock</strong>';
      return '<small>por transferencia</small><strong>' + plata(x.transf) + '</strong><s>' + plata(x.precio) + ' con tarjeta</s>';
    }

    // ---------- pintar ----------
    var ultimo = '', ultimoEl = '';
    function pintar() {
      acomodar();
      var libres = visibles().filter(function (x) { return !sinStock(x.k); });
      if (sinStock(est.k) && libres.length) est.k = libres[0].k;
      var sel = pk(), sinActual = sinStock(est.k);
      [].forEach.call(root.querySelectorAll('.p-c'), function (c) {
        var k = c.getAttribute('data-c'), x = null, on = k === est.k, g = sinStock(k);
        PACKS.forEach(function (p) { if (p.k === k) x = p; });
        c.classList.toggle('on', on); c.classList.toggle('g', g);
        var r = c.querySelector('.p-hd');
        r.setAttribute('aria-checked', on ? 'true' : 'false'); r.setAttribute('aria-disabled', g ? 'true' : 'false'); r.tabIndex = on ? 0 : -1;
        ponerHtml(c.querySelector('.p-pr'), htmlPrecio(x));
        var pie = c.querySelector('.p-pie');
        ponerHtml(pie, on && !g ? htmlCelular() : '');
      });
      root.classList.toggle('k', est.k === 'kit');
      var tot = total();
      elAdd.disabled = est.agregando || sinActual; elAdd.setAttribute('aria-busy', est.agregando ? 'true' : 'false');
      elAdd.textContent = sinActual ? 'Sin stock' : est.agregando ? 'Agregando…' : etiqueta();
      var msg = est.error ? '<p class="p-err">' + (est.error === 'kit' ? 'No pudimos agregar todo el kit, revisá el carrito' : 'No pudimos agregarlo, probá de nuevo') + '</p>' : '';
      ponerHtml(elErr, msg);
      ponerHtml(elU, htmlFilas());
      var nom = (est.k === 'kit' ? 'Kit' : sel.titulo) + (osTexto() ? ' · ' + osTexto() : '') + textoAcc();
      var fb = est.k + nom + tot + est.agregando + sinActual;
      if (fb !== ultimo) {
        ultimo = fb;
        bar.className = (est.k === 'kit' ? 'k ' : '') + (bar.className.indexOf('on') > -1 ? 'on' : '');
        bSm.textContent = nom; bPr.textContent = plata(tot);
        bBtn.disabled = est.agregando || sinActual; bBtn.textContent = est.agregando ? 'Agregando…' : sinActual ? 'Sin stock' : 'Agregar';
      }
      var e = JSON.stringify(elegidoBase());
      if (e !== ultimoEl) { var primera = !ultimoEl; ultimoEl = e; if (!primera) emitir('cambio', elegido()); }
    }

    // ---------- contrato ----------
    var oyentes = { cambio: [], agregado: [] };
    function emitir(ev, dato) { (oyentes[ev] || []).forEach(function (f) { try { f(dato); } catch (e) {} }); }
    function elegidoBase() {
      var a = accActivos(), u = a.filter(function (x) { return x.cfg.uso; })[0];
      return { producto: esLoc ? 'localizador' : 'tarjeta', pack: est.k, unidades: unidades(est.k), os: cuenta(osLista()),
        uso: u ? u.cfg.uso : null,
        accesorios: a.map(function (x) { return { id: x.cfg.id, variante: x.v.id }; }), cargador: a.some(function (x) { return x.clave === 'cargador'; }),
        total: total(), totalTarjeta: totalTarjeta() };
    }
    function elegido() { var e = elegidoBase(); e.pasos = pasos(); return e; }

    // ---------- acciones ----------
    function elegir(k) {
      if (est.k === k || sinStock(k)) return;
      est.k = k; est.error = false;
      pintar();
    }
    function guardarUso() {
      var u = accActivos().filter(function (x) { return x.cfg.uso; })[0];
      try { if (u) localStorage.setItem('msuso', u.cfg.uso); else localStorage.removeItem('msuso'); } catch (e) {}
    }
    function conmutar(k, on) {
      est.accs[k] = est.accs[k] || { on: false, sel: {} };
      est.accs[k].on = on === undefined ? !est.accs[k].on : on;
      guardarUso();
    }
    function fijarVar(k, i2, valor) {
      var st2 = est.accs[k].sel, c2 = accCfg(k);
      st2[i2] = valor;
      c2.props.forEach(function (_, j) {
        if (j !== i2 && st2[j] !== undefined && !accDisponibles(ACC[k]).some(function (v) { return v.o[i2] === valor && v.o[j] === st2[j]; })) delete st2[j];
      });
    }
    root.addEventListener('click', seg(function (e) {
      var t = e.target, b = t.closest && t.closest('[data-act]');
      if (b && root.contains(b)) {
        var a = b.getAttribute('data-act'), v = b.getAttribute('data-v'), i = +b.getAttribute('data-i');
        if (b.disabled) return;
        if (a === 'os') { est.os = v; est.mezcla = false; }
        else if (a === 'mos') { est.mix[i] = v; }
        else if (a === 'cada') { est.mezcla = true; est.mix = repartir(3, est.os); }
        else if (a === 'unica') { est.mezcla = false; est.os = est.mix[0] || est.os; }
        else if (a === 'mas') { est.mas = !est.mas; }
        else return;
        est.error = false; pintar(); return;
      }
      var ar = t.closest && t.closest('.p-ar');
      if (ar && !t.closest('select,input,.p-av')) { var ck = ar.querySelector('[data-act="tilde"]'); if (ck) { conmutar(ck.getAttribute('data-k')); pintar(); } return; }
      var r = t.closest && t.closest('.p-c');
      if (r && !t.closest('.p-pie')) elegir(r.getAttribute('data-c'));
    }));
    root.addEventListener('change', seg(function (e) {
      var t = e.target;
      if (t.getAttribute('data-act') === 'tilde') { conmutar(t.getAttribute('data-k'), t.checked); pintar(); }
      else if (t.getAttribute('data-act') === 'var') { fijarVar(t.getAttribute('data-k'), +t.getAttribute('data-i'), t.value); pintar(); }
    }));
    root.addEventListener('keydown', seg(function (e) {
      var r = e.target.closest && e.target.closest('[role="radio"]');
      if (!r || e.target !== r) return;
      var k = r.getAttribute('data-r');
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(k); return; }
      var dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (!dir) return;
      e.preventDefault();
      var vs = visibles().filter(function (x) { return !sinStock(x.k); }), i = -1;
      vs.forEach(function (x, j) { if (x.k === k) i = j; });
      if (!vs.length) return;
      var nx = vs[(i + dir + vs.length) % vs.length];
      elegir(nx.k);
      root.querySelector('[data-r="' + nx.k + '"]').focus();
    }));

    function pasosLoc() {
      var c = cuenta(osLista());
      return OSV.filter(function (o) { return c[o] > 0; }).map(function (o) {
        return [['add_to_cart', CFG.loc], ['variation[0]', o], ['quantity', String(c[o])]];
      });
    }
    function pasos() {
      var p;
      if (est.k === 'kit') {
        p = pasosLoc().concat([[['add_to_cart', CFG.kit.tarjeta], ['quantity', '1']],
          [['add_to_cart', CFG.keytag.id], ['variation[0]', CFG.keytag.variante], ['quantity', String(CFG.keytag.cant)]]]);
      } else if (esLoc) {
        p = pasosLoc();
      } else if (est.k === '1') {
        p = [[['add_to_cart', CFG.tarj], ['quantity', '1']]];
      } else {
        p = [[['add_to_cart', CFG.pack3Tarj.id],
          ['kit_selections', JSON.stringify([{ kit_component_id: CFG.pack3Tarj.componente, variant_id: CFG.pack3Tarj.variante, quantity: 3 }])],
          ['quantity', '1']]];
      }
      accActivos().forEach(function (a) {
        var s = [['add_to_cart', a.cfg.id]];
        a.v.o.forEach(function (x, i) { if (x) s.push(['variation[' + i + ']', x]); });
        s.push(['quantity', '1']);
        p.push(s);
      });
      return p;
    }
    function post(campos) {
      var f = new FormData();
      campos.forEach(function (c) { f.append(c[0], c[1]); });
      return fetch('/comprar/', { method: 'POST', body: f, credentials: 'same-origin' }).then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
      });
    }
    // Carrito real del servidor: /comprar/ trae "LS.cart = {...}" (como autopack-tarjeta.js). null si no se pudo leer.
    function carritoServidor() {
      return fetch('/comprar/', { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (t) {
        var i = t.indexOf('LS.cart = '); if (i < 0) return null;
        var x = t.slice(i + 10), prof = 0, str = false, esc2 = false, fin = -1;
        for (var k = 0; k < x.length; k++) {
          var ch = x[k];
          if (str) { if (esc2) esc2 = false; else if (ch === '\\') esc2 = true; else if (ch === '"') str = false; continue; }
          if (ch === '"') str = true; else if (ch === '{') prof++; else if (ch === '}') { prof--; if (!prof) { fin = k + 1; break; } }
        }
        if (fin < 0) return null;
        var c = JSON.parse(x.slice(0, fin)), cuentaP = {};
        (c.items || []).forEach(function (it) { cuentaP[it.product_id] = (cuentaP[it.product_id] || 0) + (+it.quantity || 0); });
        return cuentaP;
      }).catch(function () { return null; });
    }
    function esperado(ps) {
      var e = {};
      ps.forEach(function (c) {
        var id, q = 1;
        c.forEach(function (f) { if (f[0] === 'add_to_cart') id = f[1]; if (f[0] === 'quantity') q = +f[1]; });
        e[id] = (e[id] || 0) + q;
      });
      return e;
    }
    function completo(antes, despues, ps) {
      if (!antes || !despues) return true;
      var e = esperado(ps), ok = true;
      Object.keys(e).forEach(function (id) {
        var dl = (despues[id] || 0) - (antes[id] || 0);
        // El pack de 3 tarjetas puede figurar como el kit o como 3 tarjetas dentro de él.
        if (id === CFG.pack3Tarj.id && (despues[CFG.tarj] || 0) - (antes[CFG.tarj] || 0) >= 3 * e[id]) return;
        if (dl < e[id]) ok = false;
      });
      return ok;
    }
    function pixel(ps, valor) {
      if (typeof window.fbq !== 'function') return;
      var ids = [];
      ps.forEach(function (c) { c.forEach(function (f) { if (f[0] === 'add_to_cart' && ids.indexOf(f[1]) < 0) ids.push(f[1]); }); });
      try { window.fbq('track', 'AddToCart', { value: valor, currency: 'ARS', content_ids: ids, content_type: 'product' }); } catch (e) {}
    }
    function agregar() {
      if (est.agregando || sinStock(est.k)) return;
      if (est.k === 'kit' && !kitVigente()) {
        var kc = root.querySelector('[data-c="kit"]'); if (kc) kc.remove();
        PACKS = PACKS.filter(function (x) { return x.k !== 'kit'; }); est.k = '3'; pintar(); return;
      }
      var abrio = false;
      try { abrio = ofrecerHoja(); } catch (e) { abrio = false; cerrarHoja(true); }
      if (!abrio) agregarYa();
    }
    function agregarYa() {
      if (est.agregando || sinStock(est.k)) return;
      var ps = pasos(), kit = est.k === 'kit', antes = null, nativo = typeof window.msCarrito === 'function', ev = elegido(), val = totalTarjeta();
      est.agregando = true; est.error = false; pintar();
      carritoServidor().then(function (a) {
        antes = a;
        if (nativo) return window.msCarrito(ps);
        var pr = Promise.resolve();
        ps.forEach(function (c) { pr = pr.then(function () { return post(c); }); });
        return pr;
      }).then(function () { return carritoServidor(); }).then(function (despues) {
        if (!completo(antes, despues, ps)) throw new Error('faltan pasos');
        pixel(ps, val);
        est.agregando = false; pintar(); emitir('agregado', ev);
        if (!nativo) location.href = '/comprar/';
      }).catch(function () { est.agregando = false; est.error = kit ? 'kit' : 'gen'; try { pintar(); } catch (e) { caer(e); } });
    }

    // ---------- hoja "¿Le sumás algo?" (una vez por sesión, solo si no sumó ningún accesorio) ----------
    var hoja = null, hojaPrev = null;
    function hojaVista() {
      return accOfrecidos().filter(function (a) { return a.cfg.hoja; }).sort(function (x, y) { return x.cfg.hoja - y.cfg.hoja; }).slice(0, 3);
    }
    function pintarHoja() {
      if (!hoja) return;
      ponerHtml(hoja.querySelector('.p-hl'), hojaVista().map(function (a) { return htmlFila(a, 'hoja'); }).join(''));
    }
    function cerrarHoja(sinAgregar) {
      if (!hoja) return;
      var h = hoja; hoja = null;
      H.classList.remove('msp-hoja');
      h.classList.remove('on');
      setTimeout(function () { if (h.parentNode) h.parentNode.removeChild(h); }, 220);
      d.removeEventListener('keydown', teclaHoja, true);
      try { if (hojaPrev && hojaPrev.focus) hojaPrev.focus(); } catch (e) {}
    }
    function teclaHoja(e) { if (e.key === 'Escape') { e.preventDefault(); salirHoja(); } }
    function salirHoja() { // "No, gracias": agrega solo el pack
      try { Object.keys(est.accs).forEach(function (k) { est.accs[k].on = false; }); guardarUso(); } catch (e) {}
      cerrarHoja(); agregarYa();
    }
    function sumarHoja() { cerrarHoja(); agregarYa(); }
    function ofrecerHoja() {
      var ya = false;
      try { ya = !!sessionStorage.getItem('msp-hoja'); } catch (e) {}
      if (ya || hoja || accActivos().length) return false;
      var vs = hojaVista();
      if (!vs.length) return false;
      try { sessionStorage.setItem('msp-hoja', '1'); } catch (e) {}
      hojaPrev = d.activeElement;
      hoja = d.createElement('div');
      hoja.id = 'msp-hoja'; hoja.setAttribute('role', 'dialog'); hoja.setAttribute('aria-modal', 'true'); hoja.setAttribute('aria-label', '¿Le sumás algo?');
      hoja.innerHTML = '<div class="p-bg" data-hoja="no"></div><div class="p-sh"><button type="button" class="p-x2" data-hoja="no" aria-label="Cerrar">×</button>' +
        '<p class="p-ht">¿Le sumás algo?</p><div class="p-hl"></div>' +
        '<button type="button" class="p-add" data-hoja="si">Agregar al carrito</button><button type="button" class="p-lk p-no" data-hoja="no">No, gracias</button></div>';
      hoja.addEventListener('click', function (e) {
        var t = e.target, b = t.closest && t.closest('[data-hoja],[data-act]');
        if (!b) return;
        try {
          var h2 = b.getAttribute('data-hoja');
          if (h2 === 'si') { sumarHoja(); return; }
          if (h2 === 'no') { salirHoja(); return; }
          if (b.getAttribute('data-act') === 'sumar') { conmutar(b.getAttribute('data-k')); pintar(); pintarHoja(); }
        } catch (err) { if (hoja) sumarHoja(); }
      });
      hoja.addEventListener('change', function (e) {
        var t = e.target;
        try { if (t.getAttribute('data-act') === 'var') { fijarVar(t.getAttribute('data-k'), +t.getAttribute('data-i'), t.value); pintar(); pintarHoja(); } } catch (err) {}
      });
      d.body.appendChild(hoja);
      pintarHoja();
      H.classList.add('msp-hoja');
      d.addEventListener('keydown', teclaHoja, true);
      setTimeout(function () { if (hoja) { hoja.classList.add('on'); var pb = hoja.querySelector('[data-hoja="si"]'); if (pb) pb.focus(); } }, 10);
      return true;
    }
    elAdd.addEventListener('click', seg(agregar));
    bBtn.addEventListener('click', seg(agregar));

    // ---------- barra fija ----------
    function cookies() {
      var c = d.querySelector('.js-notification-cookie-banner');
      if (!c || c.offsetParent === null && getComputedStyle(c).position !== 'fixed') return 0;
      var cs = getComputedStyle(c);
      return cs.display === 'none' || cs.visibility === 'hidden' ? 0 : c.offsetHeight;
    }
    // En celular la barra está desde que carga; solo se esconde mientras el botón principal se ve entero (nunca falta un botón).
    var btnVisible = false;
    function barra() {
      if (!bar.parentNode) return;
      var movil = window.matchMedia('(max-width:767px)').matches;
      var mostrar = movil && !btnVisible, ck = movil ? cookies() : 0;
      bar.classList.toggle('on', mostrar);
      H.classList.toggle('msp-bar-on', mostrar);
      H.classList.toggle('msp-bar-pad', movil);
      if (movil) {
        var bh = bar.offsetHeight + ck;
        bar.style.bottom = ck + 'px';
        H.style.setProperty('--msp-bh', bh + 'px');
        // El WhatsApp flotante sube solo lo que falta para quedar por encima de la barra.
        var wa = d.querySelector('.btn-whatsapp');
        if (wa) {
          var dy = parseFloat(H.style.getPropertyValue('--msp-wa')) || 0, nat = wa.getBoundingClientRect().bottom + (H.classList.contains('msp-bar-on') ? dy : 0);
          H.style.setProperty('--msp-wa', mostrar ? Math.max(0, Math.round(nat - (window.innerHeight - bh - 8))) + 'px' : '0px');
        }
      }
    }
    var rafB = 0;
    function barraRaf() { if (!rafB) rafB = requestAnimationFrame(function () { rafB = 0; try { barra(); } catch (e) {} }); }
    window.addEventListener('scroll', barraRaf, { passive: true });
    [400, 1200, 2500].forEach(function (t) { setTimeout(function () { try { barra(); } catch (e) {} }, t); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        var r = es[es.length - 1];
        btnVisible = r.isIntersecting && r.intersectionRatio >= 0.98;
        barra();
      }, { threshold: [0, 0.98, 1] }).observe(elAdd);
      new IntersectionObserver(function (es) { if (root.parentNode) H.classList.toggle('msp-sel', es[es.length - 1].isIntersecting); }).observe(root);
    }
    window.addEventListener('resize', barra);
    d.addEventListener('click', function () { setTimeout(barra, 80); }, true);

    // ---------- stock del Localizador ----------
    if (esLoc) {
      if (!cargarStockLoc(propias)) throw new Error('el Localizador no tiene variantes ' + OSV.join('/'));
    } else {
      var cl = leerCache('msp-loc');
      if (cl) cargarStockLoc(cl);
      else fetch(CFG.locUrl, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error('http'); return r.text(); }).then(function (t) {
        var vs = norm(parseVars(new DOMParser().parseFromString(t, 'text/html')));
        if (!vs.length || !cargarStockLoc(vs)) return;
        guardarCache('msp-loc', vs);
        seg(pintar)();
      }).catch(function () {});
    }

    pintar(); barra();
    lista().forEach(function (c) { cargarAcc(c.k); });
    pintar();
    window.msPacks = { el: root, elegido: elegido, on: function (ev, fn) { if (oyentes[ev] && typeof fn === 'function') oyentes[ev].push(fn); }, montadoMs: Math.round(t0) };
    H.classList.add('msp-on');
  }

  // Cualquier excepción posterior (clic, fetch, repintado) devuelve el formulario nativo.
  function seg(f) { return function () { try { return f.apply(this, arguments); } catch (e) { caer(e); } }; }

  function arrancar() {
    try { montar(); } catch (e) { caer(e); }
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', arrancar);
  else arrancar();
}();

} catch (e) { if (window.console) console.error('ms.js: ficha-packs.js', e); }

/* ---- ficha-bloques.js ---- */
try {
/* My Search · Bloques de contenido de las fichas (reemplazan a los de Wigy).
   Beneficios y envío gratis (Localizador y Tarjeta), preguntas frecuentes, garantía, cinta de promos, comparador,
   pasos, estadísticas y aviso del Cargador. Los textos están en CFG, por producto (id), con "global" por defecto.
   Corre solo con window.msNuevo. No depende de Wigy: se dibuja apenas está el DOM y, si Wigy todavía está,
   esconde sus bloques equivalentes. Anclas del tema: precio, acordeón "Medios de pago", descripción y migas. */
!function () {
  if (!window.msNuevo || window.__msBl || !/^\/productos\//.test(location.pathname)) return;
  window.__msBl = 1;
  var d = document, H = d.documentElement;
  var CFG = {
 "envio": 95000,
 "cargador": "$19.900",
 "img": "https://media.mysearchoficial.com/pasos/",
 "ben": {
  "loc": [
   [
    "p",
    "Encontrá tus cosas",
    "desde tu celular, en el mapa."
   ],
   [
    "k",
    "Sin abono mensual:",
    "lo pagás una sola vez."
   ],
   [
    "c",
    "iPhone o Android:",
    "elegís la versión de tu celular."
   ],
   [
    "b",
    "Pila de 10 a 12 meses:",
    "no hay que cargarlo."
   ]
  ],
  "tar": [
   [
    "t",
    "Encontrá tu billetera",
    "desde el celular, en el mapa."
   ],
   [
    "k",
    "Sin abono mensual:",
    "la pagás una sola vez."
   ],
   [
    "c",
    "Dual:",
    "la misma tarjeta sirve para iPhone y Android."
   ],
   [
    "z",
    "Recargable:",
    "de 3 a 6 meses por carga, sin pilas."
   ]
  ]
 },
 "faq": {
  "loc": [
   {
    "q": "¿Lo veo en tiempo real y en cualquier lugar?",
    "i": "info",
    "a": "<p>No es un GPS con chip que lo sigue minuto a minuto. Su ubicación se actualiza cada vez que pasa cerca un celular compatible. En la ciudad eso pasa todo el tiempo; en el campo o en una ruta vacía, menos.</p><p>📍 Siempre ves el último lugar donde lo detectaron y hace cuánto.</p>"
   },
   {
    "q": "¿Pago algo por mes?",
    "i": "check",
    "a": "<p>No. Lo pagás una sola vez. Funciona con la red de Apple (app Encontrar) o de Google (app Localizador), así que no necesita chip ni abono.</p>"
   },
   {
    "q": "¿Cómo funciona? ¿Usa Bluetooth?",
    "i": "info",
    "a": "<p>Sí. El localizador emite una señal Bluetooth de muy bajo consumo; por eso la pila dura de 10 a 12 meses.</p><p>Cerca tuyo, tu celular lo detecta y lo hacés sonar. Lejos, cualquier celular compatible que pase cerca capta esa señal y le informa la ubicación a Apple o a Google, de forma anónima y cifrada. Vos la ves en tu mapa. Nadie más sabe que pasó por ahí.</p>"
   },
   {
    "q": "¿Con cuántas personas lo puedo compartir?",
    "i": "heart",
    "a": "<p>Hasta 6 personas en total: vos y 5 más. Cada una lo ve desde su celular, siempre que use el mismo sistema que vos (iPhone con iPhone, Android con Android).</p><p>Ideal para las llaves del auto de la casa o la mascota de todos.</p>"
   },
   {
    "q": "En casa hay iPhone y Android, ¿cuál compro?",
    "i": "phone",
    "a": "<p>Cada localizador se vincula con un tipo de celular: iPhone (app Encontrar) o Android (app Localizador).</p><p>Si en casa hay de los dos, al comprar elegís uno por uno: por ejemplo, 2 para iPhone y 1 para Android en el pack de 3. El descuento aplica igual.</p>"
   },
   {
    "q": "¿Es difícil de configurar?",
    "i": "check",
    "a": "<p>Son 3 pasos: abrís la app, presionás dos veces el botón del localizador y lo acercás al celular. La caja trae el instructivo y, si te trabás, te ayudamos por WhatsApp todos los días de 8 a 20 h.</p>"
   },
   {
    "q": "¿Sirve si me roban el auto, la moto o la mochila?",
    "i": "lock",
    "a": "<p>Te ayuda a saber dónde quedó, sobre todo si lo escondés con la funda imantada. Pero no reemplaza a un GPS con chip: la ubicación depende de que pasen celulares cerca.</p><p>Si te roban algo, no vayas a buscarlo solo: pasale la ubicación a la policía.</p>"
   },
   {
    "q": "¿Cuánto tarda en llegar?",
    "i": "package",
    "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente, por Andreani a tu casa o a sucursal. A CABA y GBA llega en 2 días hábiles; al resto del país, en 2 o 3 (Patagonia, de 3 a 5).</p>"
   }
  ],
  "tar": [
   {
    "q": "¿Con qué la cargo?",
    "i": "info",
    "a": "<p>Con cualquier cargador inalámbrico, como el del celular: la apoyás encima y carga sola, sin cables.</p><p>🔌 Si no tenés, el cargador MySearch lo sumás por %CARGADOR%.</p>"
   },
   {
    "q": "¿Cuánto dura la batería?",
    "i": "check",
    "a": "<p>Entre 3 y 6 meses por carga, según cuánto la uses.</p><p>🔋 No lleva pilas: cuando se descarga, la volvés a apoyar en el cargador.</p>"
   },
   {
    "q": "En casa hay iPhone y Android, ¿sirve para los dos?",
    "i": "phone",
    "a": "<p>Sí, es la misma tarjeta para los dos sistemas, pero funciona con uno por vez: la vinculás al celular de quien la va a usar.</p><p>🍎 Con iPhone la ves en la app Encontrar.<br>🤖 Con Android, en la app Localizador.</p>"
   },
   {
    "q": "¿Con cuántas personas la comparto?",
    "i": "heart",
    "a": "<p>Hasta 6 personas en total: vos y 5 más. Cada una la ve desde su celular.</p><p>👨‍👩‍👧 Eso sí: todos tienen que usar el mismo sistema con el que vinculaste la tarjeta.</p>"
   },
   {
    "q": "¿La veo en tiempo real y en cualquier lugar?",
    "i": "info",
    "a": "<p>No es un GPS con chip que la sigue minuto a minuto. Su ubicación se actualiza cada vez que pasa cerca un celular compatible.</p><p>En la ciudad eso pasa todo el tiempo; en el campo o en una ruta vacía, menos.</p><p>📍 Siempre ves el último lugar donde la detectaron, y si está cerca la hacés sonar.</p>"
   },
   {
    "q": "¿Entra en mi billetera?",
    "i": "package",
    "a": "<p>Sí: mide 82,6 × 51 mm, como una tarjeta de crédito, y tiene 1,8 mm de espesor.</p><p>💳 También va en el porta documentos, la valija o la mochila.</p>"
   },
   {
    "q": "¿Cuánto tarda en llegar?",
    "i": "return",
    "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente. Según tu zona, llega entre 2 y 4 días hábiles después de acreditado el pago.</p><p>🚚 Envío gratis desde $95.000.</p>"
   },
   {
    "q": "¿Y si no me convence?",
    "i": "lock",
    "a": "<p>🛡️ Tenés 30 días para probarla: si no te gusta, la devolvés y te reintegramos el total de tu compra.</p><p>Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
   }
  ],
  "fun": [
   {
    "q": "¿La funda imantada trae el localizador?",
    "i": "package",
    "a": "No. La funda se vende sola y el localizador se compra aparte.<div>🧲 Está hecha para el Localizador MySearch redondo: entra justo.</div>"
   },
   {
    "q": "¿Dónde se pega la funda imantada?",
    "i": "info",
    "a": "En cualquier parte de metal del auto, la moto o la camioneta: portón del baúl, debajo del capó o el chasis.<div>📌 En plástico u otras superficies, pegás una de las 2 chapitas adhesivas que trae y el imán se agarra ahí.</div><div>🚲 En bici, solo si el cuadro es de acero. En capó o techo, apoyala sin arrastrarla para no rayar la pintura.</div>"
   },
   {
    "q": "¿El metal del auto tapa la señal del localizador?",
    "i": "check",
    "a": "Algunos rincones muy encerrados en metal pueden taparla.<div>✅ Antes de dejarlo fijo, hacelo sonar desde la app y fijate que aparezca en el mapa. Si suena y lo ves, ese lugar sirve.</div>"
   },
   {
    "q": "¿Cuánto tarda en llegar?",
    "i": "return",
    "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente. Según tu zona, llega entre 2 y 4 días hábiles después de acreditado el pago.</p><p>🚚 Envío gratis desde $95.000.</p>"
   },
   {
    "q": "¿Y si no me convence?",
    "i": "lock",
    "a": "<p>🛡️ Tenés 30 días para probarlo: si no te gusta, lo devolvés y te reintegramos el total de tu compra.</p><p>Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
   }
  ],
  "car": [
   {
    "q": "¿El cargador funciona con mi celular?",
    "i": "phone",
    "a": "Sí, si tu celular tiene carga inalámbrica (Qi): iPhone 8 en adelante, Samsung Galaxy S, Note y Z, Google Pixel y muchos más.<div>⚠️ Ojo: muchos Moto G y Samsung Galaxy A no la traen. Si no estás seguro, escribinos y te decimos.</div>"
   },
   {
    "q": "¿Puedo cargar la tarjeta y el celular a la vez?",
    "i": "info",
    "a": "No, el cargador carga un dispositivo por vez. Primero uno y después el otro."
   },
   {
    "q": "¿El cargador carga con la funda puesta?",
    "i": "check",
    "a": "Sí, si la funda es fina y no tiene partes de metal.<div>Si tiene anillo, placa de metal o tarjetero, sacala para cargar.</div>"
   },
   {
    "q": "¿Con qué enchufo el cargador?",
    "i": "info",
    "a": "Trae conector USB-C y USB-A: lo enchufás en un cabezal de pared o en la notebook.<div>⚡ Para cargar a 15 W usá un cabezal de carga rápida. Con la notebook también carga, más lento.</div>"
   },
   {
    "q": "¿Cuánto tarda en llegar?",
    "i": "return",
    "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente. Según tu zona, llega entre 2 y 4 días hábiles después de acreditado el pago.</p><p>🚚 Envío gratis desde $95.000.</p>"
   },
   {
    "q": "¿Y si no me convence?",
    "i": "lock",
    "a": "<p>🛡️ Tenés 30 días para probarlo: si no te gusta, lo devolvés y te reintegramos el total de tu compra.</p><p>Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
   }
  ],
  "gen": [
   {
    "q": "¿Cuánto tarda en llegar?",
    "i": "return",
    "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente. Según tu zona, llega entre 2 y 4 días hábiles después de acreditado el pago.</p><p>🚚 Envío gratis desde $95.000.</p>"
   },
   {
    "q": "¿Y si no me convence?",
    "i": "lock",
    "a": "<p>🛡️ Tenés 30 días para probarlo: si no te gusta, lo devolvés y te reintegramos el total de tu compra.</p><p>Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
   }
  ],
  "kt": [
   {
    "q": "¿Trae el localizador?",
    "i": "info",
    "a": "<p>No, el localizador se compra aparte. El Key Tag es el estuche que lo protege y te deja llevarlo en tus llaves, la mochila o la valija.</p>"
   },
   {
    "q": "¿Dónde lo puedo usar?",
    "i": "info",
    "a": "<p>En tus llaves, la mochila, la cartera o la valija.</p><p>Si la valija no aparece en la cinta del aeropuerto, ves en el mapa el último lugar donde la detectaron.</p>"
   },
   {
    "q": "¿Cómo encuentro mis llaves?",
    "i": "info",
    "a": "<p>Si están cerca, las hacés sonar desde la app Encontrar (iPhone) o Localizador (Android).</p><p>Si quedaron lejos, ves en el mapa dónde están y hace cuánto se actualizó la ubicación.</p>"
   },
   {
    "q": "¿Con cuántas personas lo comparto?",
    "i": "info",
    "a": "<p>Hasta 6 personas pueden ver dónde está, cada una desde su celular, si usan el mismo sistema que vos. Ideal para las llaves del auto que usa toda la familia.</p>"
   },
   {
    "q": "¿Cuánto tarda en llegar?",
    "i": "return",
    "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente. Según tu zona, llega entre 2 y 4 días hábiles después de acreditado el pago.</p><p>🚚 Envío gratis desde $95.000.</p>"
   },
   {
    "q": "¿Y si no me convence?",
    "i": "lock",
    "a": "<p>🛡️ Tenés 30 días para probarlo: si no te gusta, lo devolvés y te reintegramos el total de tu compra.</p><p>Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
   }
  ],
  "cp": [
   {
    "q": "¿Trae el localizador?",
    "i": "info",
    "a": "<p>No: el localizador no viene incluido y se compra aparte, en versión iPhone o Android. El collar trae el soporte donde va.</p>"
   },
   {
    "q": "¿Qué talle elijo?",
    "i": "info",
    "a": "<p>Hay tres talles: S (30 a 37 cm), M (38 a 45 cm) y L (43 a 50 cm).</p><p>Medí la parte más ancha del cuello y sumale 1 a 2 cm.</p>"
   },
   {
    "q": "¿Se sale el localizador si corre o se revuelca?",
    "i": "info",
    "a": "<p>No: va en un soporte que se cierra con tornillo. Resiste la lluvia y las salpicaduras del día a día.</p>"
   },
   {
    "q": "¿Cómo lo encuentro si se escapa?",
    "i": "info",
    "a": "<p>Abrís la app Encontrar (iPhone) o Localizador (Android) y ves dónde está y hace cuánto se actualizó la ubicación. En el campo o en lugares con poca gente puede tardar más.</p><p>Hasta 6 personas pueden verlo, cada una desde su celular.</p>"
   },
   {
    "q": "¿Cuánto tarda en llegar?",
    "i": "return",
    "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente. Según tu zona, llega entre 2 y 4 días hábiles después de acreditado el pago.</p><p>🚚 Envío gratis desde $95.000.</p>"
   },
   {
    "q": "¿Y si no me convence?",
    "i": "lock",
    "a": "<p>🛡️ Tenés 30 días para probarlo: si no te gusta, lo devolvés y te reintegramos el total de tu compra.</p><p>Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
   }
  ],
  "cg": [
   {
    "q": "¿Trae el localizador?",
    "i": "info",
    "a": "<p>No: el localizador no viene incluido y se compra aparte, en versión iPhone o Android. El collar trae el soporte donde va.</p>"
   },
   {
    "q": "¿Le va a quedar a mi gato?",
    "i": "info",
    "a": "<p>Es un talle único ajustable: 32,5 cm de largo y 1 cm de ancho, de nylon. Casi no lo siente.</p><p>Si dudás, escribinos por WhatsApp.</p>"
   },
   {
    "q": "¿Qué trae el collar?",
    "i": "info",
    "a": "<p>Hebilla de seguridad, cascabel para escucharlo cuando anda cerca y franja reflectante para que lo vean de noche. Viene en negro o rosa.</p>"
   },
   {
    "q": "¿Cómo lo encuentro si no vuelve?",
    "i": "info",
    "a": "<p>Abrís la app Encontrar (iPhone) o Localizador (Android) y ves dónde está y hace cuánto se actualizó la ubicación. Si se mete en un techo, un baldío o un lugar donde no pasa gente, puede tardar más.</p><p>Hasta 6 personas pueden verlo, cada una desde su celular.</p>"
   },
   {
    "q": "¿Cuánto tarda en llegar?",
    "i": "return",
    "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente. Según tu zona, llega entre 2 y 4 días hábiles después de acreditado el pago.</p><p>🚚 Envío gratis desde $95.000.</p>"
   },
   {
    "q": "¿Y si no me convence?",
    "i": "lock",
    "a": "<p>🛡️ Tenés 30 días para probarlo: si no te gusta, lo devolvés y te reintegramos el total de tu compra.</p><p>Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
   }
  ]
 },
 "corta": {
  "tel": "5493816155468",
  "horario": "de 8 a 20 h",
  "despacho": "Sale el mismo día si comprás antes de las 13 h (lun. a vie.)",
  "garantiaLinea": "si no te sirve, te devolvemos la plata",
  "falla": "Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.",
  "waProducto": {
   "loc": "Hola! Necesito ayuda para vincular mi localizador MySearch",
   "tar": "Hola! Necesito ayuda para vincular mi tarjeta localizadora MySearch"
  },
  "linea": {
   "loc": "Para llaves, auto, mochila o mascota. Sin abono, pila de 10 a 12 meses.",
   "tar": "Para la billetera o la valija. Finita como una tarjeta, sin abono, se carga sin cables."
  },
  "cuotas": {
   "n": 3,
   "desde": 145000
  },
  "transf": 10,
  "medios": "Pagás con Mercado Pago, tarjetas de crédito y débito, o transferencia.",
  "envios": [
   "Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente, por Andreani a tu casa o a sucursal.",
   "A CABA y GBA llega en 2 días hábiles; al resto del país, en 2 o 3 (Patagonia, de 3 a 5)."
  ],
  "gps": {
   "loc": [
    "No es un GPS con chip. Tu localizador emite una señal Bluetooth de muy bajo consumo. Cuando pasa cerca de un celular compatible (iPhone o Android, según tu versión), ese celular informa la ubicación de forma anónima y cifrada, y vos la ves en tu mapa. Por eso no lleva chip ni abono y la pila dura de 10 a 12 meses."
   ],
   "tar": [
    "No es un GPS con chip. La tarjeta usa la red de celulares que hay alrededor: cuando tu billetera pasa cerca de un iPhone (o de un Android, según cómo la vinculaste), ese celular informa la ubicación de forma anónima y vos la ves en tu mapa. En la ciudad se actualiza seguido; en el campo o en lugares con poca gente puede tardar más.",
    "Modo perdido: activalo desde la app y, si alguien la encuentra, ve desde su celular los datos de contacto que vos elijas y te la puede devolver."
   ]
  },
  "cmp": {
   "loc": {
    "marca": "MySearch",
    "otros": "GPS con chip",
    "items": [
     [
      "Sin abono mensual",
      true,
      false
     ],
     [
      "Pila de 10 a 12 meses, sin cargarlo",
      true,
      false
     ],
     [
      "Usás la app de tu celular (Encontrar o Localizador)",
      true,
      false
     ],
     [
      "Del tamaño de una tapita: entra en cualquier lado",
      true,
      false
     ],
     [
      "Ubicación en tiempo real, minuto a minuto",
      false,
      true
     ]
    ]
   },
   "tar": {
    "marca": "MySearch",
    "otros": "GPS con chip",
    "items": [
     [
      "Sin abono mensual",
      true,
      false
     ],
     [
      "Fina como una tarjeta: entra en la billetera",
      true,
      false
     ],
     [
      "Usás la app de tu celular (Encontrar o Localizador)",
      true,
      false
     ],
     [
      "Ubicación en tiempo real, minuto a minuto",
      false,
      true
     ]
    ]
   }
  },
  "tl": [
   [
    "Forma",
    "Fina como una tarjeta de crédito: 82,6 × 51 mm y 1,8 mm de espesor.",
    "Del tamaño de una tapita: 32 mm."
   ],
   [
    "Dónde va",
    "Billetera, porta documentos, valija, mochila o la carpeta de los papeles del auto.",
    "Llaves, auto, mochila o mascota."
   ],
   [
    "Energía",
    "Recargable sin cables: de 3 a 6 meses por carga.",
    "Pila reemplazable: de 10 a 12 meses."
   ],
   [
    "Celular",
    "Dual: la misma tarjeta sirve para iPhone y Android.",
    "Versión iPhone o Android: se vincula con un tipo de celular."
   ]
  ],
  "tec": {
   "loc": [
    [
     "Tamaño",
     "32 mm · 7,9 mm de espesor"
    ],
    [
     "Batería",
     "10 a 12 meses · pila reemplazable"
    ],
    [
     "Agua",
     "Resistente al agua"
    ],
    [
     "Sonido",
     "90 a 105 dB para encontrarlo cerca"
    ],
    [
     "Compatible con",
     "iPhone (app Encontrar) o Android (app Localizador), según la versión"
    ],
    [
     "Personas",
     "Hasta 6: vos y 5 más"
    ]
   ],
   "tar": [
    [
     "Tamaño",
     "82,6 × 51 mm · 1,8 mm de espesor"
    ],
    [
     "Batería",
     "3 a 6 meses · recargable, sin pilas"
    ],
    [
     "Agua",
     "Resistente al agua"
    ],
    [
     "Peso",
     "9,5 g"
    ],
    [
     "Compatible con",
     "iPhone y Android (la misma tarjeta sirve para los dos)"
    ],
    [
     "Personas",
     "Hasta 6: vos y 5 más"
    ]
   ]
  },
  "nota": "4,8",
  "cant": "467",
  "res": {
   "loc": [
    [
     "Lo estoy probando espectacular, anda muy bien",
     "WhatsApp",
     "oct 2026"
    ],
    [
     "Lo tengo en mi camioneta y súper funciona",
     "Instagram",
     "oct 2026"
    ],
    [
     "Excelente! Ya la usamos en el arnés de la gatita de mi hija!",
     "Instagram",
     "oct 2026"
    ]
   ],
   "tar": [
    [
     "Lo estoy probando espectacular, anda muy bien",
     "WhatsApp",
     "oct 2026"
    ],
    [
     "Me llegaron los dispositivos. Están muy buenos, muchas gracias!",
     "WhatsApp",
     "sep 2026"
    ],
    [
     "Ya funciona todo perfecto",
     "WhatsApp",
     "sep 2026"
    ]
   ]
  },
  "pasosTitulo": {
   "loc": "Se vincula en 3 pasos",
   "tar": "Cómo se usa, en 3 pasos"
  },
  "faq": {
   "loc": [
    {
     "q": "En casa hay iPhone y Android, ¿cuál compro?",
     "i": "phone",
     "a": "<p>Cada localizador se vincula con un tipo de celular: iPhone (app Encontrar) o Android (app Localizador).</p><p>Si en casa hay de los dos, al comprar elegís uno por uno: por ejemplo, 2 para iPhone y 1 para Android en el pack de 3. El descuento aplica igual.</p>"
    },
    {
     "q": "¿Lo veo en tiempo real y en cualquier lugar?",
     "i": "info",
     "a": "<p>No es un GPS con chip que lo sigue minuto a minuto. Su ubicación se actualiza cada vez que pasa cerca un celular compatible. En la ciudad eso pasa todo el tiempo; en el campo o en una ruta vacía, menos.</p><p>Siempre ves el último lugar donde lo detectaron y hace cuánto.</p>"
    },
    {
     "q": "¿Pago algo por mes?",
     "i": "check",
     "a": "<p>No. Lo pagás una sola vez. Funciona con la red de Apple (app Encontrar) o de Google (app Localizador), así que no necesita chip ni abono.</p>"
    },
    {
     "q": "¿Con cuántas personas lo puedo compartir?",
     "i": "heart",
     "a": "<p>Hasta 6 personas en total: vos y 5 más. Cada una lo ve desde su celular, siempre que use el mismo sistema que vos (iPhone con iPhone, Android con Android).</p><p>Ideal para las llaves del auto de la casa o la mascota de todos.</p>"
    },
    {
     "q": "¿Sirve si me roban el auto, la moto o la mochila?",
     "i": "lock",
     "a": "<p>Te ayuda a saber dónde quedó, sobre todo si lo escondés con la funda imantada. Pero no reemplaza a un GPS con chip: la ubicación depende de que pasen celulares cerca.</p><p>Si te roban algo, no vayas a buscarlo solo: pasale la ubicación a la policía.</p>"
    }
   ],
   "tar": [
    {
     "q": "¿Con qué la cargo?",
     "i": "info",
     "a": "<p>Con cualquier cargador inalámbrico, como el del celular: la apoyás encima y carga sola, sin cables.</p><p>Si no tenés, el cargador MySearch lo sumás por %CARGADOR%.</p>"
    },
    {
     "q": "En casa hay iPhone y Android, ¿sirve para los dos?",
     "i": "phone",
     "a": "<p>Sí, es la misma tarjeta para los dos sistemas, pero funciona con uno por vez: la vinculás al celular de quien la va a usar.</p><p>Con iPhone la ves en la app Encontrar.<br>Con Android, en la app Localizador.</p>"
    },
    {
     "q": "¿Con cuántas personas la comparto?",
     "i": "heart",
     "a": "<p>Hasta 6 personas en total: vos y 5 más. Cada una la ve desde su celular.</p><p>Eso sí: todos tienen que usar el mismo sistema con el que vinculaste la tarjeta.</p>"
    },
    {
     "q": "¿La veo en tiempo real y en cualquier lugar?",
     "i": "info",
     "a": "<p>No es un GPS con chip que la sigue minuto a minuto. Su ubicación se actualiza cada vez que pasa cerca un celular compatible.</p><p>En la ciudad eso pasa todo el tiempo; en el campo o en una ruta vacía, menos.</p><p>Siempre ves el último lugar donde la detectaron, y si está cerca la hacés sonar.</p>"
    },
    {
     "q": "¿Entra en mi billetera?",
     "i": "package",
     "a": "<p>Sí: mide 82,6 × 51 mm, como una tarjeta de crédito, y tiene 1,8 mm de espesor.</p><p>También va en el porta documentos, la valija o la mochila.</p>"
    }
   ]
  },
  "duenos": "Armamos cada pedido en Tucumán. Si te trabás al vincularlo, lo hacemos juntos por WhatsApp.",
  "foto": "https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-matias-franco.jpg"
 },
 "comp": {
  "loc": {
   "t": "¿Localizador o GPS?",
   "s": "Depende de qué necesitás.",
   "marca": "MySearch",
   "otros": "GPS con chip",
   "items": [
    [
     "Sin abono mensual",
     true,
     false
    ],
    [
     "Pila de 10 a 12 meses, sin cargarlo",
     true,
     false
    ],
    [
     "Usás la app de tu celular (Encontrar o Localizador)",
     true,
     false
    ],
    [
     "Del tamaño de una tapita: entra en cualquier lado",
     true,
     false
    ],
    [
     "Ubicación en tiempo real, minuto a minuto",
     false,
     true
    ]
   ]
  }
 },
 "pasos": {
  "loc": {
   "t": "Se conecta en 3 pasos",
   "s": "Sin cables ni chip. Así se ve en tu celular.",
   "p": [
    {
     "e": "Paso 1",
     "t": "Abrí la app",
     "x": "Encontrar en iPhone o Localizador en Android.",
     "img": "loc-1.webp"
    },
    {
     "e": "Paso 2",
     "t": "Encendelo y acercalo",
     "x": "Presioná dos veces el botón. Aparece en la pantalla: tocá \"Agregar\".",
     "img": "loc-2.webp"
    },
    {
     "e": "Paso 3",
     "t": "Ponele un nombre y listo",
     "x": "Ya lo ves en el mapa. Si te trabás, te ayudamos por WhatsApp.",
     "img": "loc-3.webp"
    }
   ]
  },
  "tar": {
   "t": "¿Cómo se usa?",
   "s": "Lista en 3 pasos, desde tu celular.",
   "p": [
    {
     "e": "Paso 1",
     "t": "La vinculás",
     "x": "Abrís Encontrar (iPhone) o Localizador (Android), tocás \"Agregar\" y la acercás al celular.",
     "img": "tar-1.webp"
    },
    {
     "e": "Paso 2",
     "t": "La guardás",
     "x": "En la billetera, el porta documentos o la valija. Entra donde entra una tarjeta.",
     "img": "tar-2.webp"
    },
    {
     "e": "Paso 3",
     "t": "La encontrás",
     "x": "Si está cerca la hacés sonar; si quedó lejos, la ves en el mapa.",
     "img": "tar-3.webp"
    }
   ]
  },
  "fun": {
   "t": "¿Cómo se usa?",
   "s": "Listo en 3 pasos, sin herramientas ni cables.",
   "p": [
    {
     "e": "Paso 1",
     "t": "Metés tu localizador",
     "x": "Entra justo en la funda de silicona.",
     "img": "fun-1.webp"
    },
    {
     "e": "Paso 2",
     "t": "Queda protegido",
     "x": "La silicona lo cubre de golpes y rayones, y no anda rodando ni haciendo ruido.",
     "img": "fun-2.webp"
    },
    {
     "e": "Paso 3",
     "t": "Lo apoyás y listo",
     "x": "En metal se pega solo. En plástico, pegás primero una de las chapitas adhesivas.",
     "img": "fun-3.webp"
    }
   ]
  },
  "car": {
   "t": "¿Cómo se usa?",
   "s": "Listo en 3 pasos, sin vueltas.",
   "p": [
    {
     "e": "Paso 1",
     "t": "Enchufalo",
     "x": "Usá el conector USB-C o USB-A: va en un cabezal de pared o en la notebook.",
     "img": "car-1.webp"
    },
    {
     "e": "Paso 2",
     "t": "Apoyá la tarjeta",
     "x": "O tu celular, en el centro del cargador. No hay que conectarle nada.",
     "img": "car-2.webp"
    },
    {
     "e": "Paso 3",
     "t": "Carga sola",
     "x": "Se prende la luz de la tarjeta y queda cargando. Una carga te dura de 3 a 6 meses.",
     "img": "car-3.webp"
    }
   ]
  }
 },
 "stats": {
  "loc": {
   "t": "Números que lo demuestran",
   "s": [
    {
     "i": "package",
     "n": "+450",
     "l": "Pedidos enviados",
     "t": "Desde que comenzamos"
    },
    {
     "i": "star",
     "n": "4,8",
     "l": "Puntaje promedio",
     "t": "Establecido por nuestras reseñas"
    },
    {
     "i": "truck",
     "n": "24hs",
     "l": "Despacho",
     "t": "Mismo día si comprás antes de las 13 h"
    }
   ]
  },
  "car": {
   "t": "Lo que tenés que saber",
   "s": [
    {
     "i": "zap",
     "n": "15 W",
     "l": "Potencia máxima",
     "t": "Carga rápida"
    },
    {
     "i": "check",
     "n": "2",
     "l": "Conectores",
     "t": "USB-C y USB-A"
    },
    {
     "i": "phone",
     "n": "Qi",
     "l": "Carga inalámbrica",
     "t": "Para celulares compatibles"
    },
    {
     "i": "card",
     "n": "1",
     "l": "Dispositivo por vez",
     "t": "Tarjeta o celular"
    }
   ]
  }
 },
 "garantia": {
  "t": "Garantía de 30 días",
  "s": "Confiamos en los resultados del producto. Si no te gusta podés devolverlo y te reintegramos el total de tu compra."
 },
 "cinta": {
  "loc": [
   "LLEVÁ 3, PAGÁS 2",
   "ENVÍO GRATIS DESDE %ENVIO%",
   "10% OFF POR TRANSFERENCIA"
  ],
  "otros": [
   "ENVÍO GRATIS DESDE %ENVIO%",
   "10% OFF POR TRANSFERENCIA"
  ]
 },
 "alerta": {
  "car": {
   "t": "Funciona con celulares con carga inalámbrica",
   "s": "Muchos Moto G y Galaxy A no la traen. ¿Dudás? Escribinos."
  }
 },
 "productos": {
  "334471967": {
   "nombre": "Localizador",
   "fuera": true,
   "rvAntes": true,
   "envio": true,
   "corta": "loc",
   "ben": "loc",
   "a": [
    "faq:loc",
    "cinta:loc",
    "comp:loc",
    "pasos:loc"
   ],
   "c": [
    "stats:loc"
   ]
  },
  "375874883": {
   "nombre": "Tarjeta",
   "fuera": true,
   "envio": true,
   "corta": "tar",
   "ben": "tar",
   "a": [
    "faq:tar",
    "garantia",
    "cinta:otros",
    "pasos:tar"
   ]
  },
  "375889757": {
   "nombre": "Funda",
   "a": [
    "faq:fun",
    "garantia",
    "cinta:otros"
   ],
   "c": [
    "pasos:fun"
   ]
  },
  "375890360": {
   "nombre": "Cargador",
   "alerta": "car",
   "a": [
    "faq:car",
    "garantia",
    "cinta:otros"
   ],
   "c": [
    "pasos:car",
    "stats:car"
   ]
  },
  "334472124": {
   "nombre": "Key Tag",
   "a": [
    "faq:kt",
    "garantia",
    "cinta:otros"
   ]
  },
  "334472039": {
   "nombre": "Collar Perro",
   "a": [
    "faq:cp",
    "garantia",
    "cinta:otros"
   ]
  },
  "334472089": {
   "nombre": "Collar Gato",
   "a": [
    "faq:cg",
    "garantia",
    "cinta:otros"
   ]
  },
  "global": {
   "nombre": "Otros productos",
   "a": [
    "faq:gen",
    "garantia",
    "cinta:otros"
   ]
  }
 }
};
  H.classList.add('msnuevo');
  var W = window.msW || function (s) { return s; };

  var info = d.querySelector('[data-store^="product-info-"]');
  var id = info ? info.getAttribute('data-store').replace('product-info-', '') : '';
  var P = CFG.productos[id] || CFG.productos.global;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function plata(n) { return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function sub(s) { return String(s).replace(/%ENVIO%/g, plata(CFG.envio)).replace(/%CARGADOR%/g, CFG.cargador); }

  var IC = {
    pin: '<path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
    k: '<circle cx="12" cy="12" r="8"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    c: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    b: '<rect x="3" y="8" width="15" height="8" rx="2"/><path d="M21 11v2M6.5 11v2M9.5 11v2"/>',
    t: '<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M3 11h18"/>',
    z: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    p: '<path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
    truck: '<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>',
    shield: '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
    package: '<path d="M12 3 4 7v10l8 4 8-4V7z"/><path d="M4 7l8 4 8-4M12 11v10"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    check: '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10.5h18"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    return: '<path d="M4 8v5h5"/><path d="M5 13a8 8 0 1 0 2-6"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    x: '<path d="M7 7l10 10M17 7 7 17"/>',
    ok: '<path d="m6 12.5 4 4 8-9"/>'
  };
  function svg(k, s, w) {
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[k] || IC.info) + '</svg>';
  }

  var css =
    '.msb,.msb *{box-sizing:border-box}' +
    '.msb{font-family:Inter,sans-serif;color:#13294b;text-align:left;max-width:100%;margin:0 0 24px}' +
    '.msb svg{flex:none}' +
    '.msb-h{font:800 22px/1.2 "Plus Jakarta Sans",Inter,sans-serif!important;letter-spacing:-.02em;margin:0 0 12px!important;color:#13294b!important;text-transform:none!important}' +
    '.msb-h.c{text-align:center}' +
    '#msb-a,#msb-b{margin-top:20px}' +
    '#msb-p{margin:0 0 4px}' +
    /* envío gratis */
    '.msb-env{display:inline-flex;align-items:center;gap:8px;background:#13294b;color:#fff;border-radius:999px;padding:9px 16px;font:600 14px/1.2 Inter,sans-serif;margin:0 0 16px}' +
    '.msb-env svg{width:18px;height:18px}' +
    /* beneficios */
    '.msb-ben{display:grid;margin:0 0 22px}' +
    '.msb-ben>div{display:flex;align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid #e9e6de}' +
    '.msb-ben>div:last-child{border-bottom:0}' +
    '.msb-ben i{flex:none;width:30px;height:30px;border-radius:50%;background:#13294b;color:#faf8f3;display:flex;align-items:center;justify-content:center}' +
    '.msb-ben i svg{width:16px;height:16px}' +
    '.msb-ben p{margin:0;font-size:15px;line-height:1.35}' +
    /* preguntas frecuentes */
    '.msb-faq details{background:#fff;border:1px solid #e6e8ee;border-radius:12px;margin:0 0 8px;overflow:hidden}' +
    '.msb-faq summary{display:flex;align-items:center;gap:10px;min-height:48px;padding:12px 14px;cursor:pointer;list-style:none;font:600 15px/1.3 Inter,sans-serif;color:#13294b}' +
    '.msb-faq summary::-webkit-details-marker{display:none}' +
    '.msb-faq summary svg{width:16px;height:16px;color:#5d6472}' +
    '.msb-faq summary span{flex:1;min-width:0}' +
    '.msb-faq summary:after{content:"";flex:none;width:8px;height:8px;border-right:2px solid #13294b;border-bottom:2px solid #13294b;transform:rotate(45deg) translateY(-2px);transition:transform .15s}' +
    '.msb-faq details[open] summary:after{transform:rotate(-135deg) translateY(-2px)}' +
    '.msb-faq .a{padding:0 14px 14px 40px;font-size:14px;line-height:1.5;color:#4a5160}' +
    '.msb-faq .a p{margin:0 0 8px}.msb-faq .a p:last-child{margin:0}.msb-faq .a div{margin-top:8px}' +
    /* garantía */
    '.msb-gar{display:flex;gap:14px;align-items:flex-start;background:#fff9f3;border:1px solid #e7ded6;border-radius:12px;padding:18px}' +
    '.msb-gar svg{width:28px;height:28px;color:#13294b;margin-top:1px}' +
    '.msb-gar b{display:block;font:700 17px/1.3 Inter,sans-serif;margin:0 0 4px}' +
    '.msb-gar p{margin:0;font-size:14.5px;line-height:1.5;color:#333}' +
    /* cinta */
    '.msb-cin{background:#fff;border-radius:10px;overflow:hidden;padding:12px 0;border:1px solid #eceae4}' +
    '.msb-cin .tr{display:flex;width:max-content;animation:msb-mq 40s linear infinite}' +
    '.msb-cin span{flex:none;margin-right:50px;font:700 13.5px/1.2 Inter,sans-serif;color:#000e55;white-space:nowrap}' +
    '@keyframes msb-mq{to{transform:translateX(-25%)}}' +
    '@media(prefers-reduced-motion:reduce){.msb-cin .tr{animation:none;width:auto;flex-wrap:wrap;padding:0 14px;row-gap:6px}.msb-cin span[aria-hidden]{display:none}}' +
    /* comparador */
    '.msb-cmp{background:#fff;border:1px solid #e6e8ee;border-radius:14px;padding:18px 14px}' +
    '.msb-cmp .hd{margin:0 0 14px}.msb-cmp .hd p{margin:0;font-size:14.5px;color:#5d6472}' +
    '.msb-cmp .tb{display:grid;grid-template-columns:minmax(0,1fr) 76px 76px;align-items:stretch}' +
    '.msb-cmp .tb>div{display:flex;align-items:center;padding:10px 6px;border-top:1px solid #eef0f4;font-size:14px;line-height:1.3}' +
    '.msb-cmp .tb>.th{border-top:0;font:700 13px/1.2 Inter,sans-serif;justify-content:center;text-align:center;color:#8a90a0}' +
    '.msb-cmp .tb>.m{justify-content:center;background:#13294b;color:#fff;border-top-color:#2a3f63}' +
    '.msb-cmp .tb>.th.m{border-radius:12px 12px 0 0;color:#fff;font-size:14px}' +
    '.msb-cmp .tb>.m:last-of-type{border-radius:0 0 12px 12px}' +
    '.msb-cmp .tb>.o{justify-content:center;color:#8a90a0}' +
    '.msb-cmp .tb svg{width:20px;height:20px}' +
    '.msb-cmp .no{opacity:.55}' +
    /* pasos */
    '.msb-pas .sub{text-align:center;margin:-4px 0 18px;font-size:15px;color:#5d6472}' +
    '.msb-pas ol{list-style:none;margin:0;padding:0;display:grid;gap:14px}' +
    '.msb-pas li{background:#fff;border:1px solid #e6e8ee;border-radius:14px;padding:14px;margin:0}' +
    '.msb-pas .e{display:inline-block;background:#13294b;color:#fff;border-radius:999px;padding:4px 12px;font:700 12.5px/1.3 Inter,sans-serif;margin:0 0 8px}' +
    '.msb-pas h4{font:700 17px/1.25 Inter,sans-serif!important;margin:0 0 4px!important;color:#13294b;text-transform:none!important}' +
    '.msb-pas li p{margin:0 0 12px;font-size:14.5px;line-height:1.45;color:#4a5160}' +
    '.msb-pas img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:10px;background:#eceae4}' +
    /* estadísticas */
    '.msb-sta .g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 8px;background:#fff;border:1px solid #13294b;border-radius:14px;padding:20px 10px}' +
    '.msb-sta .g.n4{grid-template-columns:repeat(2,minmax(0,1fr))}' +
    '.msb-sta .s{text-align:center;padding:0 4px}' +
    '.msb-sta .s svg{width:26px;height:26px}' +
    '.msb-sta .n{display:block;font:800 24px/1.15 Inter,sans-serif;margin-top:4px}' +
    '.msb-sta .l{display:block;font:700 13.5px/1.25 Inter,sans-serif;margin-top:2px}' +
    '.msb-sta .t{display:block;font-size:12.5px;line-height:1.3;color:#5d6472;margin-top:2px}' +
    /* aviso */
    '.msb-ale{background:#fff4d6;border:1px solid #efd58a;border-radius:12px;padding:12px 14px;margin:0 0 14px}' +
    '.msb-ale b{display:block;font:700 15px/1.3 Inter,sans-serif}.msb-ale span{display:block;font-size:13.5px;color:#5a4a1a;margin-top:2px}' +
    '@media(min-width:768px){' +
    '.msb-sta .g.n4{grid-template-columns:repeat(4,minmax(0,1fr))}' +
    '.msb-pas ol{grid-template-columns:repeat(3,minmax(0,1fr))}' +
    '.msb-cmp{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:24px;align-items:center;padding:24px}' +
    '.msb-cmp .hd{margin:0}.msb-cmp .tb{grid-template-columns:minmax(0,1fr) 96px 96px}' +
    '.msb-sta .n{font-size:28px}' +
    '}' +
    /* esconde lo de Wigy y del sello que ahora hace esto */
    'html.msbh-env ' + W('.wigy-envio-gratis-tracker') + ',html.msbh-ben ' + W('.wigy-beneficios-click-tracker') + ',html.msbh-ben #msl-ben,.msb-x{display:none!important}';
  var st = d.createElement('style'); st.id = 'msb-css'; st.textContent = css; d.head.appendChild(st);
  if (P.envio) H.classList.add('msbh-env');
  if (P.ben) H.classList.add('msbh-ben');

  function envio() { return '<div class="msb msb-env">' + svg('truck', 18, 2) + 'Envío gratis a partir de ' + plata(CFG.envio) + '</div>'; }
  function ben(k) {
    return '<div class="msb msb-ben">' + CFG.ben[k].map(function (b) {
      return '<div><i>' + svg(b[0], 16, 1.8) + '</i><p><b>' + esc(b[1]) + '</b> ' + esc(b[2]) + '</p></div>';
    }).join('') + '</div>';
  }
  function faq(k) {
    return '<section class="msb msb-faq"><h3 class="msb-h">Preguntas frecuentes</h3>' + CFG.faq[k].map(function (x, i) {
      return '<details' + (i ? '' : ' open') + '><summary>' + svg(x.i, 16, 1.8) + '<span>' + esc(x.q) + '</span></summary><div class="a">' + sub(x.a) + '</div></details>';
    }).join('') + '</section>';
  }
  function garantia() { return '<section class="msb msb-gar">' + svg('shield', 28, 1.7) + '<div><b>' + esc(CFG.garantia.t) + '</b><p>' + esc(CFG.garantia.s) + '</p></div></section>'; }
  function cinta(k) {
    var set = CFG.cinta[k].map(function (m) { return '<span>' + esc(sub(m)) + '</span>'; }).join(''), h = '';
    for (var i = 0; i < 4; i++) h += i ? set.replace(/<span>/g, '<span aria-hidden="true">') : set;
    return '<div class="msb msb-cin" role="marquee" aria-label="Promociones"><div class="tr">' + h + '</div></div>';
  }
  function comp(k) {
    var c = CFG.comp[k];
    return '<section class="msb msb-cmp"><div class="hd"><h3 class="msb-h" style="margin-bottom:4px!important">' + esc(c.t) + '</h3><p>' + esc(c.s) + '</p></div><div class="tb">' +
      '<div class="th"></div><div class="th m">' + esc(c.marca) + '</div><div class="th o">' + esc(c.otros) + '</div>' +
      c.items.map(function (r) {
        return '<div>' + esc(r[0]) + '</div><div class="m">' + (r[1] ? svg('ok', 20, 2.4) : '<span class="no">' + svg('x', 20, 2.2) + '</span>') + '</div><div class="o">' + (r[2] ? svg('ok', 20, 2.4) : svg('x', 20, 2.2)) + '</div>';
      }).join('') + '</div></section>';
  }
  function pasos(k) {
    var p = CFG.pasos[k];
    return '<section class="msb msb-pas"><h3 class="msb-h c">' + esc(p.t) + '</h3><p class="sub">' + esc(p.s) + '</p><ol>' + p.p.map(function (s) {
      return '<li><span class="e">' + esc(s.e) + '</span><h4>' + esc(s.t) + '</h4><p>' + s.x + '</p><img loading="lazy" decoding="async" width="720" height="540" alt="' + esc(s.t) + '" src="' + CFG.img + s.img + '"></li>';
    }).join('') + '</ol></section>';
  }
  function stats(k) {
    var s = CFG.stats[k];
    return '<section class="msb msb-sta"><h3 class="msb-h c">' + esc(s.t) + '</h3><div class="g' + (s.s.length > 3 ? ' n4' : '') + '">' + s.s.map(function (x) {
      return '<div class="s">' + svg(x.i, 26, 1.7) + '<span class="n">' + esc(x.n) + '</span><span class="l">' + esc(x.l) + '</span><span class="t">' + esc(x.t) + '</span></div>';
    }).join('') + '</div></section>';
  }
  var R = { faq: faq, garantia: garantia, cinta: cinta, comp: comp, pasos: pasos, stats: stats };
  function lista(l) { return (l || []).map(function (e) { var p = e.split(':'); return R[p[0]](p[1]); }).join(''); }

  // Ficha corta (Localizador y Tarjeta): una línea bajo el título, tres líneas de confianza bajo la caja de compra y, abajo,
  // acordeones, videos, reseñas, pasos, preguntas y dueños. Todo se esconde/dibuja solo si termina bien (html.msb-corta);
  // si algo tira excepción se limpia y queda lo de siempre (formulario nativo + bloques de la versión anterior).
  var K = CFG.corta, kFallo = false;
  function kWa(t) { return 'https://wa.me/' + K.tel + '?text=' + encodeURIComponent(t); }
  function kLinea() { return '<p class="msb-lin">' + esc(K.linea[P.corta]) + '</p>'; }
  function kConfianza() {
    function li(ic, h) { return '<li>' + svg(ic, 20, 1.7) + '<span>' + h + '</span></li>'; }
    return '<ul class="msb-tr">' +
      li('truck', '<b>' + esc(K.despacho) + '</b> · Envío gratis desde ' + plata(CFG.envio)) +
      li('shield', '<b>30 días de garantía:</b> ' + esc(K.garantiaLinea)) +
      li('chat', '<a href="' + kWa(K.waProducto[P.corta]) + '" target="_blank" rel="noopener"><b>Te ayudamos a vincularlo por WhatsApp</b></a>, ' + esc(K.horario)) + '</ul>';
  }
  function kAcc(t, body) { return '<details><summary><span>' + esc(t) + '</span></summary><div class="b">' + body + '</div></details>'; }
  function kP(l) { return l.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join(''); }
  function kTabla(c) {
    return '<div class="msb-cmp"><div class="tb"><div class="th"></div><div class="th m">' + esc(c.marca) + '</div><div class="th o">' + esc(c.otros) + '</div>' +
      c.items.map(function (r) {
        return '<div>' + esc(r[0]) + '</div><div class="m">' + (r[1] ? svg('ok', 20, 2.4) : '<span class="no">' + svg('x', 20, 2.2) + '</span>') + '</div><div class="o">' + (r[2] ? svg('ok', 20, 2.4) : svg('x', 20, 2.2)) + '</div>';
      }).join('') + '</div></div>';
  }
  function kTL() {
    return '<dl class="msb-tl">' + K.tl.map(function (r) {
      return '<div><dt>' + esc(r[0]) + '</dt><dd><span>Tarjeta</span>' + esc(r[1]) + '</dd><dd><span>Localizador</span>' + esc(r[2]) + '</dd></div>';
    }).join('') + '</dl>';
  }
  function kTec() {
    return '<dl class="msb-tec">' + K.tec[P.corta].map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>';
  }
  function kAcordeones() {
    var k = P.corta, h = '';
    h += kAcc('¿Localizador o GPS?', kP(K.gps[k]) + kTabla(K.cmp[k]));
    if (k == 'tar') h += kAcc('¿Tarjeta o localizador?', kTL());
    h += kAcc('Cuotas y formas de pago', kP([K.cuotas.n + ' cuotas sin interés en compras desde ' + plata(K.cuotas.desde) + '.', K.transf + '% de descuento pagando por transferencia.', K.medios]));
    h += kAcc('Envíos y despacho', kP(K.envios.concat(['Envío gratis desde ' + plata(CFG.envio) + '.'])));
    h += kAcc('Garantía de 30 días', kP([CFG.garantia.s.replace('devolverlo', k == 'tar' ? 'devolverla' : 'devolverlo'), K.falla]));
    h += kAcc('Ficha técnica', kTec());
    return '<section class="msb msb-acc">' + h + '</section>';
  }
  function kResenas() {
    return '<section class="msb msb-rvc" data-msb-rv="c"><h3 class="msb-h">Lo que dicen</h3><p class="top"><span class="st" aria-hidden="true">★★★★★</span> <b>' + esc(K.nota) + '</b> · ' + esc(K.cant) + ' reseñas</p><div class="rv">' +
      K.res[P.corta].map(function (r) { return '<figure><blockquote>“' + esc(r[0]) + '”</blockquote><figcaption>Cliente · ' + esc(r[1]) + ' · ' + esc(r[2]) + '</figcaption></figure>'; }).join('') +
      '</div><button class="msb-bt" type="button" data-msb-all>Ver las ' + esc(K.cant) + '</button></section>';
  }
  function kPasos() {
    var p = CFG.pasos[P.corta];
    return '<section class="msb msb-st"><h3 class="msb-h">' + esc(K.pasosTitulo[P.corta]) + '</h3><ol>' + p.p.map(function (s, i) {
      return '<li><i>' + (i + 1) + '</i><div><b>' + esc(s.t) + '</b><span>' + s.x + '</span></div></li>';
    }).join('') + '</ol></section>';
  }
  function kFaq() {
    return '<section class="msb msb-faq msb-faqk"><h3 class="msb-h">Preguntas frecuentes</h3><div class="g">' + K.faq[P.corta].map(function (x) {
      return '<details><summary><span>' + esc(x.q) + '</span></summary><div class="a">' + sub(x.a) + '</div></details>';
    }).join('') + '</div></section>';
  }
  function kDuenos() {
    return '<section class="msb msb-due"><img src="' + K.foto + '" alt="Matías y Franco, de MySearch" width="64" height="64" loading="lazy" decoding="async"><div><h3>Somos Matías y Franco</h3><p>' + esc(K.duenos) + '</p>' +
      '<a class="msb-wa" href="' + kWa('Hola Matías y Franco! Tengo una consulta sobre ' + CFG.productos[id].nombre + ' MySearch') + '" target="_blank" rel="noopener">' + svg('chat', 18, 1.9) + 'WhatsApp</a></div></section>';
  }
  function kLimpiar() {
    H.classList.remove('msb-corta');
    [].forEach.call(d.querySelectorAll('.msb-xk'), function (e) { e.classList.remove('msb-x', 'msb-xk'); });
    ['msb-l', 'msb-t', 'msb-a', 'msb-w', 'msb-r'].forEach(function (i) { var e = d.getElementById(i); if (e && e.parentNode) e.parentNode.removeChild(e); });
  }
  var kCss = d.createElement('style'); kCss.id = 'msb-kcss'; kCss.textContent = "#msb-l,#msb-t{margin:0}.msb-lin{margin:0 0 8px;font:500 15px/1.4 Inter,sans-serif;color:#4a5160}.msb-tr{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:10px}.msb-tr li{display:flex;gap:10px;align-items:flex-start;margin:0;font-size:14px;line-height:1.4;color:#4a5160}.msb-tr svg{color:#13294b;margin-top:1px}.msb-tr b{color:#13294b;font-weight:600}.msb-tr a{color:#13294b;text-decoration:underline;text-underline-offset:2px}.msb-acc{border:1px solid #e6e8ee;border-radius:12px;background:#fff;overflow:hidden;margin:0 0 20px}.msb-acc details+details{border-top:1px solid #eef0f4}.msb-acc summary,.msb-faqk summary{display:flex;align-items:center;gap:10px;min-height:48px;padding:12px 16px;cursor:pointer;list-style:none;font:600 15px/1.3 Inter,sans-serif;color:#13294b}.msb-acc summary::-webkit-details-marker,.msb-faqk summary::-webkit-details-marker{display:none}.msb-acc summary span,.msb-faqk summary span{flex:1;min-width:0}.msb-acc summary:after,.msb-faqk summary:after{content:\"\";flex:none;width:8px;height:8px;border-right:2px solid #13294b;border-bottom:2px solid #13294b;transform:rotate(45deg) translateY(-2px);transition:transform .15s}.msb-acc details[open] summary:after,.msb-faqk details[open] summary:after{transform:rotate(-135deg) translateY(-2px)}.msb-acc .b{padding:0 16px 16px;font-size:14.5px;line-height:1.5;color:#4a5160}.msb-acc .b p{margin:0 0 8px}.msb-acc .b p:last-child{margin:0}.msb-acc .msb-cmp{display:block;border:0;border-radius:0;background:none;padding:0;margin:12px 0 0}.msb-tec div{display:flex;justify-content:space-between;gap:16px;padding:9px 0;border-top:1px solid #eef0f4;font-size:14.5px}.msb-tec div:first-child{border-top:0}.msb-tec,.msb-tl{margin:0}.msb-tec dt{font-weight:600;color:#13294b;flex:none}.msb-tec dd{margin:0;text-align:right}.msb-tl>div{padding:10px 0;border-top:1px solid #eef0f4}.msb-tl>div:first-child{border-top:0;padding-top:0}.msb-tl dt{font:700 12.5px/1.2 Inter,sans-serif;text-transform:uppercase;letter-spacing:.04em;color:#8a90a0}.msb-tl dd{margin:5px 0 0;font-size:14.5px;line-height:1.4}.msb-tl dd span{display:block;font:700 12.5px/1.2 Inter,sans-serif;color:#13294b;margin-bottom:1px}.msb-rvc .top{margin:-4px 0 12px;font-size:14.5px;color:#4a5160}.msb-rvc .st{color:#e3a008;letter-spacing:1px}.msb-rvc .top b{color:#13294b}.msb-rvc figure{margin:0 0 8px;background:#fff;border:1px solid #e6e8ee;border-radius:12px;padding:10px 14px}.msb-rvc blockquote{margin:0 0 6px;padding:0;border:0;quotes:none;font:500 15.5px/1.4 Inter,sans-serif;color:#13294b}.msb-rvc figcaption{font-size:12.5px;color:#8a90a0}.msb-bt{display:flex;align-items:center;justify-content:center;width:100%;min-height:48px;margin:0;padding:0 16px;border:1.5px solid #13294b;background:#fff;color:#13294b;border-radius:12px;font:700 15px/1 Inter,sans-serif;cursor:pointer}.msb-st ol{list-style:none;margin:0;padding:0;display:grid;gap:14px}.msb-st li{display:flex;gap:14px;align-items:flex-start;margin:0;padding:0}.msb-st i{flex:none;width:30px;font:800 32px/1 \"Plus Jakarta Sans\",Inter,sans-serif;font-style:normal;color:#13294b}.msb-st b{display:block;font:700 16px/1.3 Inter,sans-serif;color:#13294b}.msb-st span{display:block;margin-top:2px;font-size:14.5px;line-height:1.45;color:#4a5160}.msb-faqk .g{display:grid;gap:8px}.msb-faqk details{margin:0}.msb-faqk .a{padding:0 16px 14px}.msb-due{display:flex;gap:14px;align-items:center;background:#fff;border:1px solid #e6e8ee;border-radius:14px;padding:14px}.msb-due img{flex:none;width:64px;height:64px;border-radius:50%;object-fit:cover}.msb-due h3{margin:0 0 4px!important;font:800 18px/1.2 \"Plus Jakarta Sans\",Inter,sans-serif!important;color:#13294b!important;text-transform:none!important}.msb-due p{margin:0 0 10px;font-size:14px;line-height:1.45;color:#4a5160}.msb-wa{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 14px;border:1.5px solid #13294b;border-radius:999px;font:700 14px/1 Inter,sans-serif;color:#13294b!important;text-decoration:none!important}#msb-vid:empty{display:none}#msb-vid .msv{margin:0 0 20px;min-height:0}@media(max-width:767px){#msb-vid .msv-c{flex-basis:140px}#msb-vid .msv{min-height:330px}}@media(min-width:768px){#msb-w{max-width:1080px;margin:0 auto;width:100%;box-sizing:border-box;padding:0}#msb-w>.msb:last-child{margin-bottom:0}.msb-izq{margin-top:20px}.msb-izq .msb-acc{margin-bottom:0}.msb-st ol{grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.msb-faqk .g{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}.msb-rvc .rv{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}}html.msp-on.msb-corta [data-store^=\"product-price-\"],html.msp-on.msb-corta [data-store^=\"product-info-\"]>.labels,html.msp-on.msb-corta #mspx .b,html.msp-on.msb-corta #nube-sdk-slot-after_product_detail_add_to_cart,html.msb-corta #product-description,html.msb-corta #msl-after,html.msb-corta #msfx-trust,html.msb-corta .msfi,html.msb-corta .msft,html.msb-corta #msl-pasos,html.msb-corta .mspk-nt{display:none!important}@media(max-width:767px){html.msb-corta .page-header .breadcrumbs{display:none!important}}#msb-a .msb{margin-bottom:20px}#msb-a .msb-h{margin-bottom:10px!important}@media(max-width:767px){html.msp-on.msb-corta #mspx{padding:6px 12px!important;margin-bottom:8px!important}html.msp-on.msb-corta #mspx .t>div{display:flex;align-items:center;flex-wrap:wrap;gap:0 8px}html.msp-on.msb-corta #mspx .t small{font-size:12.5px}html.msp-on.msb-corta #mspx .go{font-size:13px}}@media(min-width:1024px){html.msb-corta .section-single-product{margin-bottom:0!important}html.msb-corta #complementary-products{padding-top:40px!important}}"; d.head.appendChild(kCss);
  function ponerCorta() {
    var fm = d.getElementById('product_form'), pr = d.querySelector('[data-store^="product-price-"]') || d.querySelector('h1.js-product-name');
    var ref = d.getElementById('msp') || fm;
    if (!fm && !ref) return;
    if (pr) caja('msb-l', 'msb', pr, kLinea());
    if (fm && !d.getElementById('msb-a')) {
      var abajo = '<div id="msb-vid"></div><div id="msb-r">' + kResenas() + '</div>' + kPasos() + kFaq() + kDuenos() + (P.corta == 'loc' ? cinta('loc') : '');
      var sec = innerWidth >= 1024 ? d.querySelector('.section-single-product') : null;
      var izq = sec && sec.querySelector(':scope>.col-md-8');
      if (sec) {
        // PC: los acordeones van en la columna de las fotos (debajo de la galería); el resto, a todo el ancho debajo de las dos columnas
        if (izq) { var a = d.createElement('div'); a.id = 'msb-a'; a.className = 'msb-izq'; a.innerHTML = kAcordeones(); izq.appendChild(a); }
        else caja('msb-a', '', fm, kAcordeones());
        var w = d.createElement('div'); w.id = 'msb-w'; w.innerHTML = abajo; sec.appendChild(w);
      } else caja('msb-a', '', fm, kAcordeones() + abajo);
    }
    if (ref) {
      caja('msb-t', 'msb', ref, kConfianza());
      var t = d.getElementById('msb-t');
      if (t && t.previousElementSibling !== ref) ref.parentNode.insertBefore(t, ref.nextSibling);
    }
    // huecos que el tema reserva para los slots de apps (min-height ~291 px debajo del precio, 80 px antes de los relacionados):
    // se esconden los slots altos y vacíos, o el que Wigy usó para su cápsula; con o sin Wigy
    var inf = d.querySelector('[data-store^="product-info-"]');
    if (inf && d.getElementById('msp')) [].forEach.call(inf.querySelectorAll('.js-nubesdk-slot'), function (e) {
      if (e.closest('form') || e.classList.contains('msb-xk')) return;
      if (e.offsetHeight > 60 && (!(e.textContent || '').trim() || e.querySelector('#nube-sdk-slot-after_product_detail_price'))) e.classList.add('msb-x', 'msb-xk');
    });
    var cp = d.getElementById('complementary-products'), pv = cp && cp.previousElementSibling;
    if (pv && pv.classList.contains('js-nubesdk-slot') && !(pv.textContent || '').trim()) pv.classList.add('msb-x', 'msb-xk');
    if (d.getElementById('msb-a')) H.classList.add('msb-corta');
  }

  function caja(id, cls, antes, html, despues) {
    if (d.getElementById(id)) return;
    var e = d.createElement('div'); e.id = id; e.className = cls; e.innerHTML = html;
    if (antes) antes.parentNode.insertBefore(e, antes.nextSibling);
    else if (despues) despues.parentNode.insertBefore(e, despues);
  }
  function poner() {
    if (P.corta && !kFallo) {
      try { ponerCorta(); return; } catch (e) { kFallo = true; kLimpiar(); }
    }
    var pr = d.querySelector('[data-store^="product-price-"]');
    var fm = d.getElementById('product_form');
    var ac = d.querySelector('#product_form .js-accordion-container');
    var ds = d.getElementById('product-description');
    var mg = d.querySelector('.breadcrumbs');
    if ((P.envio || P.ben) && pr) caja('msb-p', '', pr, (P.envio ? envio() : '') + (P.ben ? ben(P.ben) : ''));
    if (P.alerta && mg) {
      var al = CFG.alerta[P.alerta];
      caja('msb-al', 'msb msb-ale', mg, '<b>' + esc(al.t) + '</b><span>' + esc(al.s) + '</span>');
    }
    if (P.a) {
      // Localizador y Tarjeta: el selector de packs oculta el formulario entero (el acordeón va adentro), así que se ancla afuera.
      if (P.fuera && fm) caja('msb-a', '', fm, lista(P.a));
      else if (ac || ds) caja('msb-a', 'w-100 px-3', ac, lista(P.a), ac ? null : ds);
    }
    if (P.c && ds) caja('msb-b', 'w-100 px-3', ds, lista(P.c));
  }

  // Esconde los bloques de Wigy que ya dibujamos nosotros (se reconocen por el título; Wigy no les pone clase propia).
  var OCULTAR = [/^(🛡️\s*)?Garantía de 30 días/, /^Preguntas frecuentes/, /^(LLEVÁ 3, PAGÁS 2|ENVIOS GRATIS)/, /^¿Localizador o GPS\?/,
    /^(Se conecta en 3 pasos|¿Cómo se usa\?)/, /^Números que lo demuestran/, /^Lo que tenés que saber/, /^Funciona con celulares con carga inalámbrica/];
  var OCULTAR_C = [/^Completá tu/, /^¡Aprovechá las promociones/, /^Lo que más nos preguntan/];
  function ocultar() {
    var slots = d.querySelectorAll('.js-nubesdk-slot');
    for (var i = 0; i < slots.length; i++) {
      var top = slots[i].querySelector('.nube-column');
      if (!top) continue;
      for (var k = 0; k < top.children.length; k++) {
        var c = top.children[k];
        if (c.classList.contains('msb-x')) continue;
        var t = (c.textContent || '').trim();
        if (P.corta && !kFallo) for (var q = 0; q < OCULTAR_C.length; q++) if (OCULTAR_C[q].test(t)) c.classList.add('msb-x');
        for (var j = 0; j < OCULTAR.length; j++) if (OCULTAR[j].test(t)) {
          c.classList.add('msb-x');
          if (j === 5 && c.nextElementSibling) c.nextElementSibling.classList.add('msb-x');
          break;
        }
      }
    }
  }
  // Reseñas "Lo que nos escriben" (port del script del sello "MS Reseñas v2", solo la ficha). Usa las clases .msrv* para
  // el estilo (el CSS va en RVCSS) y atributos data-msb-* propios para el comportamiento, así no choca con el del sello.
  var RV = (function () {
    var e=[[["s-015","ig","nov 2026",377,186]],[["s-016","ig","oct 2026",351,58]],[["s-022","ig","oct 2026",406,196]],[["s-017","ig","oct 2026",345,58],["s-021","ig","oct 2026",351,58]],[["s-002","wa","oct 2026",399,48],["s-004","wa","sep 2026",399,32],["s-005","wa","oct 2026",399,32]],[["s-020","ig","oct 2026",426,56],["s-018","ig","oct 2026",489,54]],[["s-019","ig","oct 2026",396,54],["s-003","wa","sep 2026",528,50]]],t=[{t:"img",k:"s-015",s:"ig",d:"nov 2026"},{t:"pair",it:[["s-016","ig","oct 2026",100],["c-004","wa","sep 2026",85]]},{t:"img",k:"s-019",s:"ig",d:"oct 2026"},{t:"pair",it:[["s-021","ig","oct 2026",100],["c-002","wa","oct 2026",90.2]]},{t:"img",k:"s-020",s:"ig",d:"oct 2026"},{t:"pair",it:[["s-017","ig","oct 2026",98.3],["c-005","wa","oct 2026",100]]},{t:"img",k:"s-018",s:"ig",d:"oct 2026"},{t:"img",k:"s-022",s:"ig",d:"oct 2026"},{t:"img",k:"s-003",s:"wa",d:"sep 2026"}],s=[["s-015","ig","nov 2026"],["s-003","wa","sep 2026"],["s-016","ig","oct 2026"],["s-017","ig","oct 2026"],["s-018","ig","oct 2026"],["s-019","ig","oct 2026"],["s-020","ig","oct 2026"],["s-021","ig","oct 2026"],["s-022","ig","oct 2026"],["s-002","wa","oct 2026"],["s-004","wa","sep 2026"],["s-005","wa","oct 2026"]];
    var ic={ig:'<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="msrvg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#feda75"/><stop offset=".3" stop-color="#fa7e1e"/><stop offset=".55" stop-color="#d62976"/><stop offset=".8" stop-color="#962fbf"/><stop offset="1" stop-color="#4f5bd5"/></linearGradient></defs><rect width="24" height="24" rx="6.5" fill="url(#msrvg)"/><rect x="5.2" y="5.2" width="13.6" height="13.6" rx="4" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="16.1" cy="7.9" r="1" fill="#fff"/></svg>',wa:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#25D366"/><path d="M12 4.6a7.4 7.4 0 0 0-6.3 11.2L4.6 19.6l3.9-1a7.4 7.4 0 1 0 3.5-14z" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.3 8.6c.3-.4.7-.3.9 0l.7 1.1c.2.3.1.6-.1.8l-.4.5c.5 1 1.3 1.8 2.4 2.4l.5-.4c.2-.2.6-.3.8-.1l1.1.7c.3.2.4.6.1.9-.7.9-1.7 1.1-2.7.7-2.2-.8-3.6-2.3-4.3-4.3-.2-.8.2-1.5 1-2.3z" fill="#fff"/></svg>'};
    // se saca la conversación de WhatsApp con nombre y apellido del cliente (s-000 y s-001)
    var X = { 's-000': 1, 's-001': 1 };
    e = e.map(function (col) { return col.filter(function (x) { return !X[x[0]]; }); }).filter(function (col) { return col.length; });
    t = t.filter(function (x) { return !X[x.k]; });
    s = s.filter(function (x) { return !X[x[0]]; });
    return { e: e, t: t, s: s, i: ic };
  })();
  var RVCSS = ".msrv{padding:36px 0 30px;clear:both;width:100%;max-width:100vw;contain:inline-size}.msrv-in{max-width:min(1166px,100vw);margin:0 auto;padding:0 15px}.msrv-head{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:16px}.msrv-cta{display:flex;gap:10px;flex-wrap:wrap}.msrv-strip{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:2px 0}.msrv-col{flex:0 0 auto;max-width:100%;display:flex;flex-direction:column;gap:10px;justify-content:center;align-items:center;scroll-snap-align:start;background:#fff;border-radius:12px;padding:14px}.msrv-src{display:inline-flex;align-items:center;gap:5px;font-size:11px;color:#444;padding-top:5px;line-height:1.2}.msrv.n .msrv-strip{gap:10px;scroll-snap-type:x mandatory}.msrv.n .msrv-card{flex:0 0 100%;scroll-snap-align:start;background:#fff;border-radius:10px;padding:12px;display:flex;flex-direction:column;justify-content:center;gap:10px}.msrv-nav{display:flex;justify-content:center;align-items:center;gap:14px;margin:10px 0 2px}.msrv-wb{background:#1f2c34;color:#e9edef;border-radius:8px;padding:7px 9px 15px;font-size:var(--msrv-fs,11px);line-height:1.38;position:relative;font-family:\"Segoe UI\",Helvetica,Arial,sans-serif;word-wrap:break-word}.msrv-ig{display:flex;gap:7px;padding:4px 2px;font-size:var(--msrv-fs,11px);line-height:1.38;color:#262626;font-family:-apple-system,\"Segoe UI\",Helvetica,Arial,sans-serif}.msrv-m{position:fixed;inset:0;background:rgba(20,23,31,.6);z-index:100000;display:none;align-items:flex-start;justify-content:center;overflow-y:auto;padding:24px 12px}html.msl .msrv h2{text-align:left!important;font-size:24px!important;color:#13294b!important}html.msl .msrv h2+p{text-align:left!important}.msrv *{box-sizing:border-box}.msrv-head h2{margin:0 0 4px}.msrv-head p{margin:0;color:#444;font-size:15px}.msrv-b{font:inherit;font-weight:600;font-size:14px;border-radius:99px;padding:11px 22px;cursor:pointer;border:2px solid #13294a;text-decoration:none!important;display:inline-flex;align-items:center;justify-content:center;line-height:1.2}.msrv-b.f{background:#13294a;color:#fff!important}.msrv-b.o{background:transparent;color:#13294a!important}.msrv-hs{position:relative;padding:0 50px}.msrv-arr{position:absolute;top:50%;transform:translateY(-50%);width:38px;height:38px;border-radius:50%;border:0;background:#13294a;color:#fff;font-size:20px;line-height:1;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.25);padding:0;display:flex;align-items:center;justify-content:center}.msrv-arr.l{left:0}.msrv-arr.r{right:0}.msrv-c{max-width:100%}.msrv-c img{display:block;width:100%;height:auto;border-radius:6px}.msrv-src svg{width:14px;height:14px;flex:0 0 auto}.msrv-src b{font-weight:600;color:#14171f}.msrv-dt{color:#777}.msrv-dt:before{content:\"·\";margin-right:5px}.msrv.c .msrv-head{flex-direction:column;align-items:center;text-align:center}.msrv.c .msrv-head p{margin-bottom:4px}.msrv-note{text-align:center;font-size:13px;color:#444;margin:12px 0 0}.msrv.n{padding:20px 0 18px}.msrv.n .msrv-head{display:block;text-align:center;margin-bottom:12px}.msrv.n .msrv-head p{font-size:13.5px;color:#555}.msrv.n .msrv-hs{padding:0}.msrv.n .msrv-src{font-size:10.5px}.msrv.n .msrv-src svg{width:13px;height:13px}.msrv-nav .msrv-arr{position:static;transform:none;width:32px;height:32px;font-size:17px}.msrv-nav span{font-size:12px;color:#666}.msrv.n .msrv-cta{justify-content:center;margin-top:12px}.msrv.n .msrv-b{padding:9px 16px;font-size:13px}.msrv-wb .tm{position:absolute;right:7px;bottom:3px;font-size:.78em;color:#8696a0}.msrv-ig+.msrv-ig{margin-top:6px}.msrv-ig .av{flex:0 0 2em;height:2em;border-radius:50%;background:#c7c7c7}.msrv-ig b{font-weight:600}.msrv-ig .mt{color:#8e8e8e;font-size:.85em}.msrv-tr{font-size:10.5px;color:#777;margin-top:2px}.msrv-lk{font:inherit;font-size:inherit;color:#13294a;background:none;border:0;padding:0;text-decoration:underline;cursor:pointer}.msrv-shot{display:none;width:100%;border-radius:6px;margin-top:4px}.msrv-card.open .msrv-shot{display:block}.msrv-m.on{display:flex}.msrv-mb{background:#ebebe9;border-radius:16px;max-width:600px;width:100%;padding:20px;position:relative}.msrv-mb h3{margin:0 0 12px;color:#13294a}.msrv-mb .it{background:#fff;border-radius:10px;padding:10px;margin-bottom:10px}.msrv-mb .it img{display:block;width:100%;border-radius:6px}.msrv-x{position:absolute;right:12px;top:10px;width:34px;height:34px;border-radius:50%;border:0;background:#fff;font-size:20px;cursor:pointer;line-height:1}";
  var RVWA = 'https://wa.me/5493816155468?text=' + encodeURIComponent('Hola! Quiero contarles cómo me fue con mi localizador MySearch 🙂');
  function rvU(k) { return 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-resena-' + k + '.webp'; }
  function rvB(s) { return esc(s).replace(/\n/g, '<br>'); }
  function rvS(a, t) { return '<span class="msrv-src">' + RV.i[a] + '<b>' + (a == 'ig' ? 'Instagram' : 'WhatsApp') + '</b><span class="msrv-dt">' + t + '</span></span>'; }
  function rvHtml(m) {
    var h = '<h2 style="font-family:\'Plus Jakarta Sans\',Inter,sans-serif;font-size:24px;color:#13294b;font-weight:800;text-transform:none;letter-spacing:-.02em">Lo que nos escriben</h2><p>' +
      (m == 'n' ? 'Mensajes y comentarios reales.' : 'Mensajes de WhatsApp y comentarios de Instagram, tal cual llegaron. Deslizá para ver más →') + '</p>';
    var cta = '<div class="msrv-cta"><button class="msrv-b o" type="button" data-msb-all>Ver todas</button><a class="msrv-b f" href="' + RVWA + '" target="_blank" rel="noopener">Escribí tu reseña</a></div>';
    if (m == 'w') {
      return '<div class="msrv-in"><div class="msrv-head"><div>' + h + '</div>' + cta + '</div><div class="msrv-hs"><button class="msrv-arr l" type="button" data-msb-sc="-1" aria-label="Anterior">‹</button><div class="msrv-strip">' +
        RV.e.map(function (col) {
          return '<div class="msrv-col">' + col.map(function (x) {
            return '<div class="msrv-c" style="width:' + x[3] + 'px"><img src="' + rvU(x[0]) + '" alt="Mensaje de un cliente por ' + (x[1] == 'ig' ? 'Instagram' : 'WhatsApp') + '" width="' + x[3] + '" height="' + x[4] + '" loading="lazy">' + rvS(x[1], x[2]) + '</div>';
          }).join('') + '</div>';
        }).join('') + '</div><button class="msrv-arr r" type="button" data-msb-sc="1" aria-label="Siguiente">›</button></div><p class="msrv-note">Los publicamos todos, también los críticos.</p></div>';
    }
    return '<div class="msrv-in"><div class="msrv-head">' + h + '</div><div class="msrv-hs"><div class="msrv-strip">' + RV.t.map(function (x) {
      if (x.t == 'img') return '<div class="msrv-card"><div><img src="' + rvU(x.k) + '" alt="Mensaje de un cliente" style="width:100%;display:block;border-radius:6px" loading="lazy"><div>' + rvS(x.s, x.d) + '</div></div></div>';
      if (x.t == 'pair') return '<div class="msrv-card">' + x.it.map(function (y) { return '<div><img src="' + rvU(y[0]) + '" alt="" style="width:' + y[3] + '%;display:block;border-radius:6px" loading="lazy"><div>' + rvS(y[1], y[2]) + '</div></div>'; }).join('') + '</div>';
      return '<div class="msrv-card"><div>' + (x.t == 'wa' ? '<div class="msrv-wb">' + rvB(x.tx) + '<span class="tm">' + x.time + '</span></div>' :
        x.cs.map(function (c) { return '<div class="msrv-ig"><span class="av"></span><div><b>' + rvB(c[0]) + '</b> <span class="mt">' + c[1] + '</span><div>' + rvB(c[2]) + '</div><div class="mt">Responder</div></div></div>'; }).join('')) +
        '<div>' + rvS(x.t == 'wa' ? 'wa' : 'ig', x.d) + '</div><div class="msrv-tr">Texto copiado tal cual del mensaje original · <button class="msrv-lk" type="button" data-msb-shot>ver captura</button></div><img class="msrv-shot" src="' + rvU(x.k) + '" alt="Captura original" loading="lazy"></div></div>';
    }).join('') + '</div><div class="msrv-nav"><button class="msrv-arr" type="button" data-msb-sc="-1" aria-label="Anterior">‹</button><span>Deslizá</span><button class="msrv-arr" type="button" data-msb-sc="1" aria-label="Siguiente">›</button></div></div>' + cta + '</div>';
  }
  function rvModal() {
    var e = d.getElementById('msb-rm');
    if (!e) {
      e = d.createElement('div'); e.id = 'msb-rm'; e.className = 'msrv-m';
      e.innerHTML = '<div class="msrv-mb"><button class="msrv-x" type="button" aria-label="Cerrar" data-msb-close>×</button><h3>Lo que nos escriben</h3>' + RV.s.map(function (x) {
        return '<div class="it"><img src="' + rvU(x[0]) + '" alt="" loading="lazy">' + rvS(x[1], x[2]) + '</div>';
      }).join('') + '<p class="msrv-note">Los publicamos todos, también los críticos.</p></div>';
      d.body.appendChild(e);
    }
    return e;
  }
  function rvFs(s) {
    if (!s.classList.contains('n')) return;
    var st = s.querySelector('.msrv-strip'), w = st ? st.clientWidth - 24 : 0;
    if (w > 0) s.style.setProperty('--msrv-fs', Math.max(10, Math.min(15, w / 458 * 15)).toFixed(2) + 'px');
  }
  var rvSt = d.createElement('style'); rvSt.id = 'msb-rcss'; rvSt.textContent = RVCSS + 'html.msnuevo section.msrv[data-msrv-at="ficha"]{display:none!important}'; d.head.appendChild(rvSt);
  d.addEventListener('click', function (ev) {
    var t = ev.target; if (!t || !t.closest) return;
    var sc = t.closest('[data-msb-sc]');
    if (sc) { var st = sc.closest('.msrv-hs').querySelector('.msrv-strip'); st.scrollBy({ left: +sc.getAttribute('data-msb-sc') * st.clientWidth * .85, behavior: 'smooth' }); return; }
    var sh = t.closest('[data-msb-shot]');
    if (sh) { var c = sh.closest('.msrv-card'); c.classList.toggle('open'); sh.textContent = c.classList.contains('open') ? 'ocultar captura' : 'ver captura'; return; }
    if (t.closest('[data-msb-all]')) { rvModal().classList.add('on'); return; }
    if (t.closest('[data-msb-close]') || t.id === 'msb-rm') { var m = d.getElementById('msb-rm'); if (m) m.classList.remove('on'); return; }
    // "Ver qué dicen" de "MS prueba social": lleva a esta sección
    if (t.closest('#mspx .go')) {
      var s = d.querySelector('[data-msb-rv]');
      if (s) { ev.preventDefault(); ev.stopImmediatePropagation(); s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }
  }, true);
  function resenas() {
    if (P.corta && !kFallo) { var g = d.querySelector('#mspx .go[data-msrv-all]'); if (g) g.removeAttribute('data-msrv-all'); return; }
    var A = d.getElementById('msb-a'), ds = d.getElementById('product-description');
    var w = d.getElementById('msb-r');
    if (!w && !A && !ds) return;
    if (!w) {
      w = d.createElement('div'); w.id = 'msb-r'; w.className = P.fuera ? '' : 'w-100 px-3';
      // Localizador: antes de las preguntas (los videos van antes que esto); resto: después de ellas, antes de la descripción.
      if (A && P.rvAntes) A.parentNode.insertBefore(w, A);
      else if (A) A.parentNode.insertBefore(w, A.nextSibling);
      else ds.parentNode.insertBefore(w, ds);
    }
    var m = w.clientWidth >= 700 ? 'w' : 'n';
    if (w.clientWidth && w.getAttribute('data-m') !== m) {
      w.setAttribute('data-m', m);
      w.innerHTML = '<section class="msrv' + (m == 'n' ? ' n' : '') + ' c" data-msrv="' + m + '" data-msb-rv="' + m + '" style="background:transparent">' + rvHtml(m) + '</section>';
    }
    var s = w.firstChild; if (s && s.nodeType === 1) rvFs(s);
    var go = d.querySelector('#mspx .go[data-msrv-all]'); if (go) go.removeAttribute('data-msrv-all');
  }
  addEventListener('resize', function () { try { resenas(); } catch (e) {} });

  function todo() { try { poner(); resenas(); ocultar(); } catch (e) {} }
  todo();
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', todo);
  var t;
  new MutationObserver(function (m) {
    var fuera = false;
    for (var i = 0; i < m.length; i++) if (!(m[i].target.closest && m[i].target.closest('#msb-a,#msb-b,#msb-p,#msb-al,#msb-r,#msb-rm,#msb-l,#msb-t,#msb-w'))) { fuera = true; break; }
    if (!fuera) return;
    clearTimeout(t); t = setTimeout(todo, 120);
  }).observe(d.body || H, { childList: true, subtree: true });
}();

} catch (e) { if (window.console) console.error('ms.js: ficha-bloques.js', e); }

/* ---- ficha-videos.js ---- */
try {
/* My Search · Videos de la ficha: «Así lo usan» (Localizador, 9 videos) y «Mirala en acción» (Tarjeta, 5).
   Reemplaza el slider_video de Wigy. Tira con scroll-snap, miniatura webp y el mp4 recién al tocar
   (nada de autoplay: ni un byte de video hasta que la persona elige uno). Sin iframes.
   Corre solo con window.msNuevo. Los mp4 y las miniaturas webp salen de Cloudflare R2 (BASE, termina en /; IMG puede apuntar a otro lado). Si existe #msb-vid (ficha corta, ficha-bloques.js) va ahí. */
!function () {
  if (!window.msNuevo) return;
  var d = document, H = d.documentElement;
  var BASE = 'https://media.mysearchoficial.com/videos/';
  var IMG = BASE;

  var PROD = {
    funda: { n: 'Funda imantada', u: '/productos/funda-imantada-para-localizador-mysearch-1rekf/' },
    collar: { n: 'Collar Perro', u: '/productos/collar-perro/' },
    keytag: { n: 'Key Tag', u: '/productos/key-tag/' }
  };
  var FICHAS = {
    '334471967': {
      titulo: 'Así lo usan',
      antes: ['.msfi'], despues: ['.msl-rv'],
      videos: [
        ['video-emi-web'], ['video-aeropuerto'], ['video-interactivo'],
        ['1-funda-en-la-carroceria', 'funda'], ['2-funda-en-el-porton-del-baul', 'funda'],
        ['3-collar-en-el-perro', 'collar'], ['4-key-tag-en-las-llaves', 'keytag'],
        ['5-key-tag-en-la-mochila', 'keytag'], ['6-key-tag-llaves-de-casa', 'keytag']
      ]
    },
    '375874883': {
      titulo: 'Mirala en acción',
      antes: [], despues: ['.msft', '.msl-rv'],
      videos: [
        ['tarjeta-1-en-tu-billetera'], ['tarjeta-5-la-haces-sonar'], ['tarjeta-2-papeles-del-auto'],
        ['tarjeta-3-en-la-valija'], ['tarjeta-4-se-carga-apoyandola']
      ]
    }
  };

  var F, id;
  for (id in FICHAS) if (d.querySelector('[data-store^="product-image-' + id + '"]')) { F = FICHAS[id]; break; }
  if (!F) return;
  H.classList.add('msv-on');

  var css = d.createElement('style');
  css.id = 'msv-css';
  css.textContent =
    'html.msnuevo .msv-wigy,html.msnuevo #msvid{display:none!important}' +
    '.msv{font-family:Inter,sans-serif;color:#13294b;background:#f7f5ef;border-radius:14px;padding:16px 0 14px;margin:0 0 16px;overflow:hidden;box-sizing:border-box;max-width:100%;min-height:340px}' +
    '.msv *{box-sizing:border-box}' +
    '.msv-h{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 16px;margin:0 0 12px}' +
    '.msv-t{font:800 20px "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.01em;word-spacing:.06em;margin:0!important;color:#13294b!important;text-transform:none!important;line-height:1.15}' +
    '.msv-ar{display:none;gap:8px}' +
    '.msv-a{width:36px;height:36px;border-radius:50%;border:1px solid #d9d5c8;background:#fff;color:#13294b;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;box-shadow:0 2px 6px rgba(19,41,75,.08)}' +
    '.msv-ns .msv-ar{display:none!important}' +
    '.msv-a:disabled{opacity:.35;cursor:default}' +
    '.msv-a svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}' +
    '.msv-tr{list-style:none;margin:0;padding:0 16px 4px;display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 16px;-webkit-overflow-scrolling:touch;scrollbar-width:none;overscroll-behavior-x:contain}' +
    '.msv-tr::-webkit-scrollbar{display:none}' +
    '.msv-c{flex:0 0 158px;scroll-snap-align:start;margin:0;padding:0;list-style:none}' +
    '.msv-m{position:relative;width:100%;aspect-ratio:9/16;border-radius:14px;overflow:hidden;background:#13294b;box-shadow:0 6px 16px rgba(19,41,75,.14)}' +
    '.msv-p{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;margin:0;background:transparent;cursor:pointer;display:block}' +
    '.msv-p img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.msv-pl{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(255,255,255,.94);box-shadow:0 4px 12px rgba(0,0,0,.28);display:flex;align-items:center;justify-content:center}' +
    '.msv-pl:after{content:"";margin-left:3px;border-style:solid;border-width:8px 0 8px 13px;border-color:transparent transparent transparent #13294b}' +
    '.msv-p:focus-visible,.msv-ch:focus-visible,.msv-a:focus-visible{outline:3px solid #d6f367;outline-offset:2px}' +
    '.msv-m video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000}' +
    '.msv-ch{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:8px;padding:8px 11px;border-radius:999px;background:#13294b;color:#fff!important;font:700 12.5px Inter,sans-serif;text-decoration:none!important;white-space:nowrap}' +
    '.msv-ch span{overflow:hidden;text-overflow:ellipsis}' +
    '.msv-ch i{font-style:normal;color:#d6f367;flex:none}' +
    '@media (min-width:768px){.msv{padding:20px 0 16px;min-height:420px}.msv-h{padding:0 20px}.msv-t{font-size:24px}.msv-tr{padding:0 20px 4px;scroll-padding:0 20px;gap:14px;scrollbar-width:thin}.msv-c{flex-basis:190px}}' +
    '@media (min-width:768px) and (hover:hover){.msv-ar{display:flex}}';
  d.head.appendChild(css);

  var box = d.createElement('section');
  box.id = 'msv';
  box.className = 'msv';
  box.setAttribute('aria-label', F.titulo);
  var h = d.createElement('div');
  h.className = 'msv-h';
  h.innerHTML = '<h2 class="msv-t"></h2><div class="msv-ar"><button type="button" class="msv-a" data-d="-1" aria-label="Anteriores"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><button type="button" class="msv-a" data-d="1" aria-label="Siguientes"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button></div>';
  h.firstChild.textContent = F.titulo;
  box.appendChild(h);
  var tr = d.createElement('ul');
  tr.className = 'msv-tr';
  box.appendChild(tr);

  var imgs = [];
  F.videos.forEach(function (v, i) {
    var li = d.createElement('li'), m = d.createElement('div'), b = d.createElement('button'), im = d.createElement('img');
    li.className = 'msv-c';
    m.className = 'msv-m';
    b.type = 'button';
    b.className = 'msv-p';
    b.setAttribute('aria-label', 'Ver video ' + (i + 1) + ' de ' + F.videos.length);
    im.alt = '';
    im.width = 360; im.height = 640;
    im.decoding = 'async';
    im.setAttribute('loading', 'lazy');
    im.setAttribute('data-s', IMG + v[0] + '.webp');
    imgs.push(im);
    b.appendChild(im);
    b.insertAdjacentHTML('beforeend', '<span class="msv-pl"></span>');
    m.appendChild(b);
    li.appendChild(m);
    var p = v[1] && PROD[v[1]];
    if (p) {
      var a = d.createElement('a');
      a.className = 'msv-ch';
      a.href = p.u;
      a.innerHTML = '<span></span><i>›</i>';
      a.firstChild.textContent = p.n;
      li.appendChild(a);
    }
    li._f = v[0];
    tr.appendChild(li);
  });

  var actual;
  function cerrar() {
    if (!actual) return;
    var m = actual.querySelector('.msv-m'), v = m.querySelector('video');
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); m.removeChild(v); }
    m.querySelector('.msv-p').style.display = '';
    actual = null;
  }
  function reproducir(li) {
    if (actual === li) return;
    cerrar();
    var m = li.querySelector('.msv-m'), b = m.querySelector('.msv-p'), v = d.createElement('video');
    v.setAttribute('playsinline', '');
    v.playsInline = true;
    v.controls = true;
    v.loop = true;
    v.preload = 'auto';
    v.poster = IMG + li._f + '.webp';
    v.src = BASE + li._f + '.mp4';
    m.appendChild(v);
    b.style.display = 'none';
    actual = li;
    var pr = v.play();
    if (pr && pr.catch) pr.catch(function () {});
    if (window.IntersectionObserver) {
      var o = new IntersectionObserver(function (e) {
        if (!e[0].isIntersecting) { o.disconnect(); if (actual === li) cerrar(); }
      }, { threshold: 0.25 });
      o.observe(m);
    }
  }
  tr.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.msv-p') : null;
    if (b) reproducir(b.parentNode.parentNode);
  });

  var ar = h.querySelectorAll('.msv-a');
  function flechas() {
    box.classList.toggle('msv-ns', tr.scrollWidth <= tr.clientWidth + 4);
    ar[0].disabled = tr.scrollLeft < 4;
    ar[1].disabled = tr.scrollLeft + tr.clientWidth > tr.scrollWidth - 4;
  }
  var raf;
  tr.addEventListener('scroll', function () {
    if (!raf) raf = requestAnimationFrame(function () { raf = 0; flechas(); });
  }, { passive: true });
  [].forEach.call(ar, function (a) {
    a.addEventListener('click', function () {
      tr.scrollBy({ left: a.getAttribute('data-d') * tr.clientWidth * 0.8, behavior: 'smooth' });
    });
  });
  addEventListener('resize', flechas);
  if (window.ResizeObserver) new ResizeObserver(flechas).observe(tr);

  function cargarImgs() {
    imgs.forEach(function (im) { if (!im.src) im.src = im.getAttribute('data-s'); });
  }
  if (window.IntersectionObserver) {
    var io = new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) { io.disconnect(); cargarImgs(); }
    }, { rootMargin: '700px 0px' });
    io.observe(box);
  } else cargarImgs();

  // Ficha corta: dentro de #msb-vid. Si no existe, el mismo lugar que hoy: Localizador, entre la reseña y la firma; Tarjeta, después de la ficha técnica.
  function ubicar() {
    var a = null, i, sl = d.getElementById('msb-vid');
    if (sl) {
      if (box.parentNode !== sl) sl.appendChild(box);
      return true;
    }
    for (i = 0; i < F.antes.length && !a; i++) a = d.querySelector(F.antes[i]);
    if (a) {
      if (a.previousSibling !== box) a.parentNode.insertBefore(box, a);
      return true;
    }
    for (i = 0; i < F.despues.length && !a; i++) a = d.querySelector(F.despues[i]);
    if (!a) return false;
    if (a.nextSibling !== box) a.parentNode.insertBefore(box, a.nextSibling);
    return true;
  }

  // El sello arma la reseña y la ficha técnica un rato después de cargar: se reubica hasta que se asienta.
  var t, fin = Date.now() + 8000;
  function ocultarWigy() {
    var ifs = d.querySelectorAll('iframe[src*="video-player"],iframe[data-ms*="video-player"]');
    [].forEach.call(ifs, function (f) {
      var e = f, s;
      while (e && e.parentElement) {
        var pp = e.parentElement, gp = pp.parentElement;
        if (pp.id === 'msvid' || (gp && /^nube-sdk-slot-/.test(gp.id || ''))) { s = e; break; }
        e = pp;
      }
      if (s) s.classList.add('msv-wigy');
      if (f.getAttribute('src') !== 'about:blank') { f.setAttribute('data-ms', f.getAttribute('src') || f.getAttribute('data-ms')); f.src = 'about:blank'; }
    });
  }
  function tick() {
    t = 0;
    if (!box.isConnected || !ubicar()) {
      if (!box.isConnected && Date.now() > fin - 4600) {
        var fm = d.querySelector('.js-product-form');
        if (fm) fm.parentNode.insertBefore(box, fm.nextSibling);
      }
    }
    ocultarWigy();
    flechas();
  }
  var mo = new MutationObserver(function () {
    if (!t) t = setTimeout(tick, 120);
    if (Date.now() > fin) { mo.disconnect(); }
  });
  mo.observe(d.documentElement, { childList: true, subtree: true });
  tick();
  setTimeout(tick, 3600);
  setTimeout(tick, 7500);
}();

} catch (e) { if (window.console) console.error('ms.js: ficha-videos.js', e); }

/* ---- carrito-nuevo.js ---- */
try {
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

} catch (e) { if (window.console) console.error('ms.js: carrito-nuevo.js', e); }
