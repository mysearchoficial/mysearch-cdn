/* My Search · Contacto: WhatsApp grande primero, horario, Instagram, mail, despacho y links a FAQ y garantía.
   El texto de la página lo arma Tiendanube desde la configuración (solo texto plano): acá se reemplaza el párrafo de arriba.
   Abajo sigue lo nativo (teléfonos, mail, dirección y el formulario).
   Versión nueva (window.msNuevo): títulos con la escala (H2 22/30), links de §3.4 en lugar de botones lima, "Enviar" azul
   en vez de gris, y en PC dos columnas (datos 380 px + formulario) sin la lista repetida de teléfonos. */
!function () {
  var d = document;
  if (!d.body || !/template-contact/.test(d.body.className)) return;
  var p = d.querySelector('.contact-page p.mb-4');
  if (!p) return;
  var N = !!window.msNuevo;
  var chev = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  var box = d.createElement('div');
  box.id = 'mscontacto';
  var lnk = N ? 'class="mscl" style="color:#13294b;"' : 'style="display:block;box-sizing:border-box;max-width:100%;text-align:center;background:#d6f367;color:#13294b;text-decoration:none;font-weight:700;font-size:16px;padding:14px 18px;border-radius:12px;margin:0 0 12px;"';
  box.innerHTML = "<div style=\"max-width:720px;margin:0 auto;box-sizing:border-box;overflow-wrap:break-word;\">\n<p style=\"margin:0 0 16px;font-size:16px;line-height:1.55;color:#181818;\">Escribinos y te contestamos nosotros, Matías y Franco. Del otro lado no hay un bot.</p>\n<a href=\"https://wa.me/5493816155468?text=Hola%21%20Tengo%20una%20consulta\" target=\"_blank\" rel=\"noopener\" style=\"display:block;box-sizing:border-box;max-width:100%;text-align:center;background:#1a9e4f;color:#ffffff;text-decoration:none;font-weight:700;font-size:19px;padding:20px 18px;border-radius:12px;margin:0 0 12px;" + (N ? 'white-space:nowrap;' : '') + "\">Escribinos por WhatsApp<br><span style=\"font-weight:400;font-size:14px;\">+54 9 381 615-5468</span></a>\n<ul style=\"list-style:none;margin:18px 0 8px;padding:0;\">\n<li style=\"margin:0 0 12px;font-size:16px;line-height:1.45;color:#181818;\"><b>Horario:</b> todos los días de 8 a 20" + (N ? '&nbsp;' : ' ') + "h.</li>\n<li style=\"margin:0 0 12px;font-size:16px;line-height:1.45;color:#181818;\"><b>Instagram:</b> <a href=\"https://www.instagram.com/mysearchoficial/\" target=\"_blank\" rel=\"noopener\" style=\"color:#13294b;\">@mysearchoficial</a></li>\n<li style=\"margin:0 0 12px;font-size:16px;line-height:1.45;color:#181818;\"><b>Mail:</b> <a href=\"mailto:mysearchoficial@gmail.com\" style=\"color:#13294b;" + (N ? 'overflow-wrap:anywhere;' : 'word-break:break-all;') + "\">mysearchoficial@gmail.com</a></li>\n<li style=\"margin:0 0 12px;font-size:16px;line-height:1.45;color:#181818;\"><b>Envíos:</b> despachamos de lunes a viernes. Si comprás antes de las 13" + (N ? '&nbsp;' : ' ') + "h, sale ese mismo día.</li>\n</ul>\n<h2 class=\"mscl-h\" style=\"margin:26px 0 10px;font-size:22px;line-height:1.25;color:#13294b;\">Antes de escribir</h2>\n<a href=\"/preguntas-frecuentes/\" " + lnk + ">Preguntas frecuentes" + (N ? chev : '') + "</a>\n<a href=\"/preguntas-frecuentes/#garantia\" " + lnk + ">Garantía de 30 días" + (N ? chev : '') + "</a>\n<h2 class=\"mscl-h\" style=\"margin:26px 0 10px;font-size:22px;line-height:1.25;color:#13294b;\">¿Preferís dejar un mensaje?</h2>\n<p style=\"margin:0 0 15px;font-size:15px;line-height:1.55;color:#181818;\">Completá el formulario y te respondemos por mail.</p>\n</div>";
  if (N) {
    var JK = '"Plus Jakarta Sans",Inter,sans-serif';
    var st = d.createElement('style');
    st.textContent =
      '#mscontacto .mscl{display:flex;align-items:center;justify-content:space-between;min-height:44px;max-width:360px;margin:0;padding:0;border-bottom:1px solid rgba(19,41,75,.09);font:600 14px/1.3 Inter,sans-serif;text-decoration:none}' +
      '#mscontacto .mscl:hover{text-decoration:underline;text-underline-offset:4px}' +
      '#mscontacto h2.mscl-h{font:800 22px/1.2 ' + JK + '!important;letter-spacing:-.02em;margin:0 0 16px!important}' +
      /* "Enviar" no se ve apagado: el captcha lo habilita, pero el botón sigue siendo el principal */
      '.template-contact #contact-form button[type=submit][disabled]{background:#13294b;color:#fff;opacity:1;border-radius:10px;height:48px;cursor:not-allowed}' +
      '.template-contact #contact-form button[type=submit]{border-radius:10px;height:48px}' +
      '.template-contact .contact-page .js-contact-hide-dup{display:none}' +
      '@media(min-width:768px){' +
        '#mscontacto h2.mscl-h{font-size:26px!important;line-height:1.2!important;margin-bottom:24px!important}' +
        '.template-contact .contact-page>.container,.template-contact .page-header .container{max-width:1150px}' +
        '.template-contact .contact-page>.container>.row{display:grid;grid-template-columns:380px minmax(0,1fr);gap:48px;margin:0;align-items:start}' +
        '.template-contact .contact-page>.container>.row>[class*=col-md]{max-width:none;width:auto;flex:none;padding:0}' +
        '.template-contact .contact-page #contact-form{max-width:560px}' +
      '}';
    d.head.appendChild(st);
  }
  p.parentNode.replaceChild(box, p);
  if (N) try {
    // la lista nativa repite los teléfonos del pie (y el WhatsApp de arriba): se esconden los renglones que son solo un número
    [].forEach.call(d.querySelectorAll('.contact-page ul.contact-info>li'), function (li) {
      if (/^\+?\d[\d\s]{8,}$/.test(li.textContent.trim())) li.classList.add('js-contact-hide-dup');
    });
  } catch (e) {}
}();
