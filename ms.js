/* My Search · ms.js — generado por build.sh, no editar a mano. */

/* ---- nuevo-flag.js ---- */
try {
/* Bandera de lo nuevo, sin Wigy: ?nuevo=1 lo prende en este navegador por 24 h, ?nuevo=0 lo apaga.
   Con la bandera, build.sh deja afuera los scripts viejos que dependen de Wigy y se ve una etiqueta para salir. */
!function () {
  var q = location.search.match(/[?&]nuevo=([01])/), on = false, DIA = 864e5;
  try {
    if (q) { if (q[1] === '1') localStorage.setItem('msnuevo', String(Date.now())); else localStorage.removeItem('msnuevo'); }
    var t = +localStorage.getItem('msnuevo');
    on = t > 0 && Date.now() - t < DIA;
    if (!on) localStorage.removeItem('msnuevo');
  } catch (e) {}
  window.msNuevo = on;
  if (!on) return;
  document.documentElement.classList.add('msnuevo');
  var poner = function () {
    if (!document.body || document.getElementById('msnuevo-tag')) return;
    var a = document.createElement('a');
    a.id = 'msnuevo-tag'; a.href = '?nuevo=0'; a.textContent = 'Versión nueva · salir';
    a.style.cssText = 'position:fixed;left:8px;top:8px;z-index:2147483647;background:#13294b;color:#fff;font:600 11px Inter,sans-serif;padding:4px 8px;border-radius:6px;opacity:.85;text-decoration:none';
    document.body.appendChild(a);
  };
  if (document.body) poner(); else document.addEventListener('DOMContentLoaded', poner);
}();

} catch (e) { if (window.console) console.error('ms.js: nuevo-flag.js', e); }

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
  var LLEGA = ['¿Cuándo me llega?', 'Despachamos dentro de las 24 h hábiles de tu compra, por Andreani. Tarda 2 a 3 días hábiles; a la Patagonia, 3 a 5.'];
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
      checks: ['Para llevar tu localizador MySearch con la argolla', 'Va en las llaves, la mochila, la cartera o la valija', 'Localizador no incluido: lo comprás aparte', '30 días de garantía'],
      faq: [TRAE, ['¿Dónde lo puedo usar?', 'En las llaves, la mochila, la cartera o la valija: donde entre la argolla.'], LLEGA],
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

/* ---- ficha-packs.js ---- */
try {
/* My Search · Selector de packs propio de las fichas del Localizador y la Tarjeta (desde el 07/12/2026).
   Reemplaza el widget de packs de Wigy (descuento_cantidad) y los scripts que lo retocaban. Corre solo con
   window.msNuevo. Se dibuja apenas está el DOM, antes del formulario nativo del producto (que queda oculto)
   y no depende de Wigy. Lo único externo es window.msCarrito (carrito-lateral.js); si no está, POST a /comprar/.
   Precios: salen de LS.variants de la ficha; lo que no está en la página va en CFG. */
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
    kit: {
      hasta: '2026-12-31T23:59:59-03:00',
      tarjeta: '383743858', precio: 134040
    },
    // El localizador es dual; en Tiendanube la variante sigue existiendo y siempre se manda esta.
    variante: 'Android',
    img: {
      loc: 'https://acdn-us.mitiendanube.com/stores/007/481/104/products/pieza-1-portada-17a2c5d753519ee10417946976935073-240-0.webp',
      tarj: 'https://acdn-us.mitiendanube.com/stores/007/481/104/products/uc-7f9e7136cfdaa32cfe17949304044449-240-0.webp',
      key: 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/ms-th-keytag.jpg'
    }
  };

  var esLoc = !!d.querySelector('[data-store^="product-image-' + CFG.loc + '"]');
  var esTarj = !d.querySelector('[data-store^="product-image-' + CFG.loc + '"]') && !!d.querySelector('[data-store^="product-image-' + CFG.tarj + '"]');
  if (!esLoc && !esTarj) return;
  var ID = esLoc ? CFG.loc : CFG.tarj;
  var KITT = '3 localizadores<br>+ 1 tarjeta<br>+ 2 Key Tag';

  function montar() {
    var form = d.querySelector('form[data-store="product-form-' + ID + '"]') || d.querySelector('form.js-product-form');
    if (!form || !form.parentNode || d.getElementById('msp')) return !!d.getElementById('msp');
    var t0 = window.performance && performance.now ? performance.now() : 0;

    // Precios de la ficha.
    try {
      var v = window.LS && LS.variants && LS.variants[0];
      if (v && v.price_number) {
        var p = CFG.precios[esLoc ? 'loc' : 'tarj'];
        p.precio = v.price_number;
        if (v.compare_at_price_number) p.lista = v.compare_at_price_number;
      }
    } catch (e) {}

    var kitHasta = Date.parse(CFG.kit.hasta);
    function kitVigente() { return window.msBF !== 0 && window.msBF !== false && Date.now() < kitHasta; }
    function plata(n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

    var L = CFG.precios.loc, T = CFG.precios.tarj;
    // Ahorro: lo mismo comprado de a uno (base, con tarjeta), pagado igual que el precio grande (transferencia).
    function pack(k, titulo, sub, base, precio, thumbs, ids) {
      var tr = Math.round(precio * (1 - CFG.transf)), bt = Math.round(base * (1 - CFG.transf));
      return { k: k, titulo: titulo, sub: sub, precio: precio, transf: tr, ahorro: bt - tr, pct: Math.round((bt - tr) / bt * 100), thumbs: thumbs, ids: ids };
    }
    var KITB = 3 * L.precio + T.precio + CFG.keytag.cant * CFG.keytag.precio;
    var KITI = [CFG.loc, CFG.kit.tarjeta, CFG.keytag.id];
    var PACKS = esLoc ? [
      pack('1', '1 localizador', '', L.precio, L.precio, [CFG.img.loc], [CFG.loc]),
      pack('3', '3 localizadores', 'Llevás 3, pagás 2', 3 * L.precio, 2 * L.precio, [CFG.img.loc], [CFG.loc]),
      pack('kit', KITT, '', KITB, CFG.kit.precio, [CFG.img.loc, CFG.img.tarj, CFG.img.key], KITI)
    ] : [
      pack('1', '1 tarjeta', '', T.precio, T.precio, [CFG.img.tarj], [CFG.tarj]),
      pack('3', '3 tarjetas', 'Pack de 3 tarjetas', 3 * T.precio, CFG.pack3Tarj.precio, [CFG.img.tarj], [CFG.pack3Tarj.id]),
      pack('kit', KITT, '', KITB, CFG.kit.precio, [CFG.img.loc, CFG.img.tarj, CFG.img.key], KITI)
    ];
    if (!kitVigente()) PACKS = PACKS.filter(function (x) { return x.k !== 'kit'; });
    var RIB = { '3': esLoc ? 'MÁS ELEGIDO · 3x2 · ENVÍO GRATIS' : 'MÁS ELEGIDO · ENVÍO GRATIS' };

    var est = { k: kitVigente() ? 'kit' : '3', extra: false, agregando: false, error: false };
    function pk() { for (var i = 0; i < PACKS.length; i++) if (PACKS[i].k === est.k) return PACKS[i]; return PACKS[0]; }
    function visibles() { return PACKS.filter(function (x) { return x.k !== 'kit' || kitVigente(); }); }
    function conLoc(k) { return esLoc ? k !== 'tarj' : k === 'kit'; }
    function unidades(k) { return k === 'kit' || (esLoc && k === '3') ? 3 : 1; }
    function totalTarjeta() { return pk().precio + (esTarj && est.extra ? CFG.cargador.precio : 0); }
    function etiqueta() {
      var k = est.k, n = unidades(k), x = k === 'kit' ? 'el kit' : esLoc ? (n === 1 ? '1 localizador' : '3 localizadores') : (k === '1' ? '1 tarjeta' : '3 tarjetas');
      return 'Agregar ' + x + (esTarj && est.extra ? ' + cargador' : '');
    }
    function total() { var x = pk(); return x.transf + (esTarj && est.extra ? Math.round(CFG.cargador.precio * (1 - CFG.transf)) : 0); }

    // ---------- estilos ----------
    var AZ = '#13294b', LIMA = '#d6f367', R = '#E3262F';
    var S = '#msp';
    var css =
      'html.msp-on form[data-store="product-form-' + ID + '"],html.msp-on .wigy-widget-bundle-cantidad,html.msp-on .app-23370_wigy-widget-bundle-cantidad{display:none!important}' +
      S + '{display:block;margin:0 0 18px;font-family:Inter,sans-serif;color:' + AZ + ';text-align:left;line-height:1.3;-webkit-tap-highlight-color:transparent}' +
      S + ' *{box-sizing:border-box}' +
      S + ' .p-h{margin:0 0 10px;font:800 17px "Plus Jakarta Sans",Inter,sans-serif;color:' + AZ + ';letter-spacing:0;text-transform:none}' +
      S + ' .p-c{position:relative;margin:0 0 10px;border:2px solid #e3e1d8;border-radius:14px;overflow:hidden;background:#fff;color:' + AZ + '}' +
      S + ' .p-c.on{border-color:' + AZ + ';box-shadow:0 6px 18px rgba(19,41,75,.14)}' +
      S + ' .p-c.k{background:#0b0b0c;color:#fff;border-color:#3a2224}' +
      S + ' .p-c.k.on{border-color:' + R + ';box-shadow:0 6px 18px rgba(227,38,47,.25)}' +
      S + ' .p-rib{display:flex;justify-content:space-between;align-items:center;gap:6px;background:' + LIMA + ';color:' + AZ + ';padding:6px 12px;font:800 10.5px Inter,sans-serif;letter-spacing:.4px;text-transform:uppercase;white-space:nowrap}' +
      S + ' .p-c.k .p-rib{background:' + R + ';color:#fff}' +
      S + ' .p-rib span{display:flex;gap:4px}' +
      S + ' .p-rib em{font:800 9.5px Inter,sans-serif;font-style:normal;background:#0b0b0c;color:#fff;border-radius:99px;padding:3px 7px;letter-spacing:.1px}' +
      S + ' .p-hd{display:grid;grid-template-columns:20px auto minmax(0,1fr) auto;column-gap:10px;row-gap:8px;align-items:center;padding:12px;cursor:pointer;outline:none}' +
      S + ' .p-hd:focus-visible{outline:3px solid ' + AZ + ';outline-offset:-5px;border-radius:12px}' +
      S + ' .p-c.k .p-hd:focus-visible{outline-color:' + LIMA + '}' +
      S + ' .p-rd{width:20px;height:20px;border-radius:50%;border:1.5px solid #9aa3b5;display:flex;align-items:center;justify-content:center}' +
      S + ' .p-c.on .p-rd{border-color:' + AZ + '}' +
      S + ' .p-c.on .p-rd:after{content:"";width:10px;height:10px;border-radius:50%;background:' + AZ + '}' +
      S + ' .p-c.k .p-rd{border-color:#6b6f78}' +
      S + ' .p-c.k.on .p-rd{border-color:' + R + '}' +
      S + ' .p-c.k.on .p-rd:after{background:' + R + '}' +
      S + ' .p-im{position:relative;display:block;width:52px;height:52px;border-radius:10px;border:1px solid #e3e1d8;background:#fff center/contain no-repeat;overflow:hidden}' +
      S + ' .p-im b{position:absolute;right:0;bottom:0;background:' + AZ + ';color:#fff;font:800 10px Inter,sans-serif;padding:2px 5px;border-radius:7px 0 0 0}' +
      S + ' .p-m{min-width:0}' +
      S + ' .p-m b{display:block;font:700 14.5px "Plus Jakarta Sans",Inter,sans-serif;line-height:1.3}' +
      S + ' .p-c.k .p-m b{font-size:13.5px}' +
      S + ' .p-m small{display:block;margin-top:2px;font:500 12px Inter,sans-serif;color:#5d6678}' +
      S + ' .p-c.k .p-m small{color:#b9bdc6}' +
      S + ' .p-pr{text-align:right;line-height:1.15;white-space:nowrap}' +
      S + ' .p-pr small{display:block;font:500 10.5px Inter,sans-serif;color:#5d6678}' +
      S + ' .p-pr strong{display:block;font:800 21px "Plus Jakarta Sans",Inter,sans-serif;color:' + AZ + '}' +
      S + ' .p-pr s{display:block;text-decoration:none;margin-top:2px;font:500 11.5px Inter,sans-serif;color:#5d6678}' +
      S + ' .p-c.k .p-pr small,' + S + ' .p-c.k .p-pr s{color:#b9bdc6}' +
      S + ' .p-c.k .p-pr strong{color:#fff}' +
      S + ' .p-ah{grid-column:2 / -1;justify-self:start;display:inline-block;max-width:100%;background:' + LIMA + ';color:' + AZ + ';font:800 11.5px Inter,sans-serif;border-radius:99px;padding:4px 10px;white-space:nowrap}' +
      S + ' .p-c.k .p-ah{background:' + R + ';color:#fff}' +
      S + ' .p-th{grid-column:2 / -1;display:flex;align-items:center;gap:4px}' +
      S + ' .p-th i{display:block;width:36px;height:32px;border-radius:9px;border:1px solid #2a2c31;background:#fff center/contain no-repeat}' +
      S + ' .p-th b{font-size:12px}' +
      S + ' .p-pie{display:none;background:#fff;color:' + AZ + ';border-top:1px solid #e6e8ee;padding:12px 14px 14px}' +
      S + ' .p-c.on .p-pie{display:block}' +
      S + ' .p-pie p{margin:0;font:600 12.5px Inter,sans-serif;color:' + AZ + '}' +
      S + ' .p-x{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:11px 12px;border:1.5px dashed #c9ccd6;border-radius:12px;background:#fff;font:600 13.5px Inter,sans-serif;cursor:pointer}' +
      S + ' .p-x input{flex:none;width:22px;height:22px;margin:0;accent-color:' + AZ + ';cursor:pointer}' +
      S + ' .p-x span{flex:1;min-width:0}' +
      S + ' .p-x b{flex:none;font-weight:800}' +
      S + ' .p-add{display:block;width:100%;height:56px;margin:0;border:0;border-radius:14px;background:' + AZ + ';color:#fff;font:700 17px Inter,sans-serif;cursor:pointer;letter-spacing:0;box-shadow:0 6px 16px rgba(19,41,75,.22)}' +
      S + '.k .p-add{background:' + R + ';box-shadow:0 6px 16px rgba(227,38,47,.28)}' +
      S + ' .p-add:disabled{opacity:.65;cursor:default}' +
      S + ' .p-add:focus-visible{outline:3px solid #5b8def;outline-offset:2px}' +
      S + ' .p-err{margin:10px 0 0;padding:10px 12px;border-radius:10px;background:#fdecee;color:#a3121c;font:700 13.5px Inter,sans-serif}' +
      '@media(max-width:374px){' +
        S + ' .p-hd{column-gap:8px;padding:11px 9px}' + S + ' .p-im{width:42px;height:42px}' + S + ' .p-m b{font-size:13.5px}' +
        S + ' .p-pr strong{font-size:19px}' + S + ' .p-rib{font-size:9.5px;letter-spacing:.2px;padding:6px 9px}' + S + ' .p-rib em:last-child{display:none}' +
      '}' +
      // barra fija (celular)
      '#msp-bar{display:none}' +
      '@media(max-width:767px){' +
        '#msp-bar{position:fixed;left:0;right:0;bottom:0;z-index:1000;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));background:#faf8f3;border-top:2px solid ' + AZ + ';box-shadow:0 -6px 20px rgba(19,41,75,.08);font-family:Inter,sans-serif;box-sizing:border-box;transform:translateY(120%);visibility:hidden;transition:transform .2s}' +
        '#msp-bar.on{transform:none;visibility:visible}' +
        '#msp-bar.k{background:#0b0b0c;border-top-color:' + R + '}' +
        '#msp-bar>div{min-width:0}' +
        '#msp-bar small{display:block;font:700 12px Inter,sans-serif;color:' + AZ + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#msp-bar.k small{color:#fff}' +
        '#msp-bar strong{display:flex;align-items:center;gap:7px;margin-top:2px;font:800 20px "Plus Jakarta Sans",Inter,sans-serif;color:' + AZ + ';white-space:nowrap}#msp-bar.k strong{color:#fff}' +
        '#msp-bar strong em{font:800 10px Inter,sans-serif;font-style:normal;background:' + LIMA + ';color:' + AZ + ';border-radius:999px;padding:3px 7px}#msp-bar.k strong em{background:' + R + ';color:#fff}' +
        '#msp-bar button{flex:none;height:46px;margin:0;padding:0 18px;border:0;border-radius:14px;background:' + AZ + ';color:#fff;font:700 15px Inter,sans-serif;cursor:pointer;white-space:nowrap}#msp-bar.k button{background:' + R + '}' +
        '#msp-bar button:disabled{opacity:.65}' +
        'html.msp-bar-on .btn-whatsapp,html.msp-bar-on .js-btn-fixed-bottom{transform:translateY(calc(-1 * var(--msp-bh,0px)))}' +
        'html.msp-sel:not(.msp-bar-on) .btn-whatsapp,html.msp-sel:not(.msp-bar-on) .js-btn-fixed-bottom{opacity:0;pointer-events:none}' +
      '}' +
      '@media(max-width:374px){#msp-bar{gap:8px;padding-left:12px;padding-right:12px}#msp-bar strong{font-size:18px}#msp-bar button{padding:0 12px;font-size:14px}}';
    var st = d.createElement('style'); st.id = 'msp-css'; st.textContent = css; (d.head || H).appendChild(st);

    // ---------- estructura (se arma una vez) ----------
    var root = d.createElement('section');
    root.id = 'msp'; root.setAttribute('aria-label', 'Elegí tu pack');
    var h = '<h3 class="p-h">Elegí tu pack</h3><div role="radiogroup" aria-label="Pack">';
    PACKS.forEach(function (x) {
      var kit = x.k === 'kit';
      var rib = kit ? '<div class="p-rib"><b>KIT BLACK FRIDAY</b><span><em>ENVÍO GRATIS</em></span></div>'
        : RIB[x.k] ? '<div class="p-rib"><b>' + RIB[x.k] + '</b></div>' : '';
      h += '<div class="p-c' + (kit ? ' k' : '') + '" data-c="' + x.k + '">' + rib +
        '<div class="p-hd" role="radio" tabindex="-1" aria-checked="false" data-r="' + x.k + '">' +
        '<i class="p-rd"></i>' +
        '<span class="p-im" style="background-image:url(' + x.thumbs[0] + ')">' + (!kit && unidades(x.k) > 1 ? '<b>x' + unidades(x.k) + '</b>' : '') + '</span>' +
        '<div class="p-m"><b>' + x.titulo + '</b>' + (x.sub ? '<small>' + x.sub + '</small>' : '') + '</div>' +
        '<div class="p-pr"><small>por transferencia</small><strong>' + plata(x.transf) + '</strong><s>' + plata(x.precio) + ' con tarjeta</s></div>' +
        (x.ahorro > 0 ? '<span class="p-ah">Ahorrás ' + plata(x.ahorro) + ' · ' + x.pct + '%</span>' : '') +
        (kit ? '<div class="p-th"><i style="background-image:url(' + x.thumbs[0] + ')"></i><b>+</b><i style="background-image:url(' + x.thumbs[1] + ')"></i><b>+</b><i style="background-image:url(' + x.thumbs[2] + ')"></i></div>' : '') +
        '</div><div class="p-pie"></div></div>';
    });
    h += '</div>';
    if (esTarj) h += '<label class="p-x"><input type="checkbox" id="msp-extra"><span>Sumá un cargador inalámbrico</span><b>' + plata(CFG.cargador.precio) + '</b></label>';
    h += '<button type="button" class="p-add" id="msp-add"></button><div id="msp-err" role="alert"></div>';
    root.innerHTML = h;
    form.parentNode.insertBefore(root, form);
    H.classList.add('msp-on');

    var bar = d.createElement('div');
    bar.id = 'msp-bar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Pack elegido');
    bar.innerHTML = '<div><small></small><strong></strong></div><button type="button">Agregar</button>';
    d.body.appendChild(bar);

    var elAdd = root.querySelector('#msp-add'), elErr = root.querySelector('#msp-err'), elExtra = root.querySelector('#msp-extra');
    var bSm = bar.querySelector('small'), bPr = bar.querySelector('strong'), bBtn = bar.querySelector('button');

    var PIE = '<p>Sirve para iPhone y Android: lo elegís cuando lo vinculás</p>';

    // ---------- pintar ----------
    var ultimo = '';
    function pintar() {
      var sel = pk();
      [].forEach.call(root.querySelectorAll('.p-c'), function (c) {
        var on = c.getAttribute('data-c') === est.k;
        c.classList.toggle('on', on);
        var r = c.querySelector('.p-hd');
        r.setAttribute('aria-checked', on ? 'true' : 'false'); r.tabIndex = on ? 0 : -1;
        var pie = c.querySelector('.p-pie');
        if (on && conLoc(c.getAttribute('data-c'))) { if (!pie.innerHTML) pie.innerHTML = PIE; pie.style.display = ''; }
        else pie.style.display = 'none';
      });
      root.classList.toggle('k', est.k === 'kit');
      if (elExtra) elExtra.checked = est.extra;
      var tot = total();
      elAdd.disabled = est.agregando; elAdd.setAttribute('aria-busy', est.agregando ? 'true' : 'false');
      elAdd.textContent = est.agregando ? 'Agregando…' : etiqueta();
      var msg = est.error ? '<p class="p-err">' + (est.error === 'kit' ? 'No pudimos agregar todo el kit, revisá el carrito' : 'No pudimos agregarlo, probá de nuevo') + '</p>' : '';
      if (elErr.getAttribute('data-h') !== msg) { elErr.innerHTML = msg; elErr.setAttribute('data-h', msg); }
      var ex = esTarj && est.extra ? ' + cargador' : '';
      var nom = est.k === 'kit' ? 'Kit Black Friday' : sel.titulo;
      var envio = est.k !== '1' ? '<em>ENVÍO GRATIS</em>' : '';
      var fb = est.k + nom + ex + tot + est.agregando;
      if (fb !== ultimo) {
        ultimo = fb;
        bar.className = (est.k === 'kit' ? 'k ' : '') + (bar.className.indexOf('on') > -1 ? 'on' : '');
        bSm.textContent = nom + ex;
        bPr.innerHTML = plata(tot) + envio;
        bBtn.disabled = est.agregando; bBtn.textContent = est.agregando ? 'Agregando…' : 'Agregar';
      }
    }

    // ---------- acciones ----------
    function elegir(k) {
      if (est.k === k) return;
      est.k = k; est.error = false;
      pintar();
    }
    root.addEventListener('click', function (e) {
      var t = e.target;
      var r = t.closest('.p-c');
      if (r && !t.closest('.p-pie')) elegir(r.getAttribute('data-c'));
    });
    root.addEventListener('keydown', function (e) {
      var r = e.target.closest && e.target.closest('[role="radio"]');
      if (!r || e.target !== r) return;
      var k = r.getAttribute('data-r');
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(k); return; }
      var dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (!dir) return;
      e.preventDefault();
      var vs = visibles(), i = -1;
      vs.forEach(function (x, j) { if (x.k === k) i = j; });
      var nx = vs[(i + dir + vs.length) % vs.length];
      elegir(nx.k);
      root.querySelector('[data-r="' + nx.k + '"]').focus();
    });
    if (elExtra) elExtra.addEventListener('change', function () { est.extra = elExtra.checked; pintar(); });

    function locPasos() {
      return [[['add_to_cart', CFG.loc], ['variation[0]', CFG.variante], ['quantity', String(unidades(est.k))]]];
    }
    function pasos() {
      var p;
      if (est.k === 'kit') {
        p = locPasos().concat([[['add_to_cart', CFG.kit.tarjeta], ['quantity', '1']],
          [['add_to_cart', CFG.keytag.id], ['variation[0]', CFG.keytag.variante], ['quantity', String(CFG.keytag.cant)]]]);
      } else if (esLoc) {
        p = locPasos();
      } else if (est.k === '1') {
        p = [[['add_to_cart', CFG.tarj], ['quantity', '1']]];
      } else {
        p = [[['add_to_cart', CFG.pack3Tarj.id],
          ['kit_selections', JSON.stringify([{ kit_component_id: CFG.pack3Tarj.componente, variant_id: CFG.pack3Tarj.variante, quantity: 3 }])],
          ['quantity', '1']]];
      }
      if (esTarj && est.extra) p.push([['add_to_cart', CFG.cargador.id], ['quantity', '1']]);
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
        var x = t.slice(i + 10), prof = 0, str = false, esc = false, fin = -1;
        for (var k = 0; k < x.length; k++) {
          var ch = x[k];
          if (str) { if (esc) esc = false; else if (ch === '\\') esc = true; else if (ch === '"') str = false; continue; }
          if (ch === '"') str = true; else if (ch === '{') prof++; else if (ch === '}') { prof--; if (!prof) { fin = k + 1; break; } }
        }
        if (fin < 0) return null;
        var c = JSON.parse(x.slice(0, fin)), cuenta = {};
        (c.items || []).forEach(function (it) { cuenta[it.product_id] = (cuenta[it.product_id] || 0) + (+it.quantity || 0); });
        return cuenta;
      }).catch(function () { return null; });
    }
    // Lo que tiene que haber sumado el carrito por producto.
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
    function pixel(ps) {
      if (typeof window.fbq !== 'function') return;
      var ids = [];
      ps.forEach(function (c) { c.forEach(function (f) { if (f[0] === 'add_to_cart' && ids.indexOf(f[1]) < 0) ids.push(f[1]); }); });
      try { window.fbq('track', 'AddToCart', { value: totalTarjeta(), currency: 'ARS', content_ids: ids, content_type: 'product' }); } catch (e) {}
    }
    function agregar() {
      if (est.agregando) return;
      if (est.k === 'kit' && !kitVigente()) {
        var kc = root.querySelector('[data-c="kit"]'); if (kc) kc.remove();
        PACKS = PACKS.filter(function (x) { return x.k !== 'kit'; }); est.k = '3'; pintar(); return;
      }
      est.agregando = true; est.error = false; pintar();
      var ps = pasos(), kit = est.k === 'kit', antes = null, nativo = typeof window.msCarrito === 'function';
      carritoServidor().then(function (a) {
        antes = a;
        if (nativo) return window.msCarrito(ps);
        var pr = Promise.resolve();
        ps.forEach(function (c) { pr = pr.then(function () { return post(c); }); });
        return pr;
      }).then(function () { return carritoServidor(); }).then(function (despues) {
        if (!completo(antes, despues, ps)) throw new Error('faltan pasos');
        pixel(ps);
        est.agregando = false; pintar();
        if (!nativo) location.href = '/comprar/';
      }).catch(function () { est.agregando = false; est.error = kit ? 'kit' : 'gen'; pintar(); });
    }
    elAdd.addEventListener('click', agregar);
    bBtn.addEventListener('click', agregar);

    // ---------- barra fija ----------
    function cookies() {
      var c = d.querySelector('.js-notification-cookie-banner');
      if (!c || c.offsetParent === null && getComputedStyle(c).position !== 'fixed') return 0;
      var cs = getComputedStyle(c);
      return cs.display === 'none' || cs.visibility === 'hidden' ? 0 : c.offsetHeight;
    }
    var fuera = false;
    function barra() {
      var movil = window.matchMedia('(max-width:767px)').matches;
      var mostrar = movil && fuera;
      bar.classList.toggle('on', mostrar);
      H.classList.toggle('msp-bar-on', mostrar);
      if (mostrar) { bar.style.bottom = cookies() + 'px'; H.style.setProperty('--msp-bh', bar.offsetHeight + 'px'); }
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        var r = es[es.length - 1];
        fuera = !r.isIntersecting && r.boundingClientRect.bottom < 0;
        barra();
      }).observe(elAdd);
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { H.classList.toggle('msp-sel', es[es.length - 1].isIntersecting); }).observe(root);
    }
    window.addEventListener('resize', barra);
    d.addEventListener('click', function () { setTimeout(barra, 80); }, true);

    pintar();
    window.msPacks = { montadoMs: Math.round(t0), estado: est, pasos: pasos, packs: PACKS };
    return true;
  }

  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', function () { montar(); });
  else montar();
}();

} catch (e) { if (window.console) console.error('ms.js: ficha-packs.js', e); }
