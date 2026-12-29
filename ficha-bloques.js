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
 "cargador": "$17.910 por transferencia ($19.900 con tarjeta)",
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
    "q": "¿Tiene garantía?",
    "i": "info",
    "a": "<p>Sí, 30 días. Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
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
    "q": "¿Tiene garantía?",
    "i": "info",
    "a": "<p>Sí, 30 días. Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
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
    "q": "¿Tiene garantía?",
    "i": "info",
    "a": "<p>Sí, 30 días. Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
   }
  ],
  "gen": [
   {
    "q": "¿Cuánto tarda en llegar?",
    "i": "return",
    "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente. Según tu zona, llega entre 2 y 4 días hábiles después de acreditado el pago.</p><p>🚚 Envío gratis desde $95.000.</p>"
   },
   {
    "q": "¿Tiene garantía?",
    "i": "info",
    "a": "<p>Sí, 30 días. Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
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
    "q": "¿Tiene garantía?",
    "i": "info",
    "a": "<p>Sí, 30 días. Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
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
    "q": "¿Tiene garantía?",
    "i": "info",
    "a": "<p>Sí, 30 días. Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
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
    "q": "¿Tiene garantía?",
    "i": "info",
    "a": "<p>Sí, 30 días. Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
   }
  ]
 },
 "corta": {
  "tel": "5493816155468",
  "horario": "de 8 a 20 h",
  "despacho": "Sale el mismo día si comprás antes de las 13 h (lun. a vie.)",
  "garantiaSub": "Si tiene una falla de fábrica, escribinos y lo resolvemos",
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
     "Probé el localizador que portaba mi perro que estaba acá desde muy lejos, Madrid, Roma y funcionaba muy bien.",
     "WhatsApp",
     "nov 2026",
     "Aníbal D."
    ],
    [
     "Lo tengo en mi camioneta y súper funciona",
     "Instagram",
     "oct 2026"
    ],
    [
     "Lo estoy probando espectacular, anda muy bien",
     "WhatsApp",
     "oct 2026"
    ],
    [
     "Funciona excelente, la verdad estoy muy conforme. Gracias",
     "Instagram",
     "oct 2026"
    ],
    [
     "Excelente! Ya la usamos en el arnés de la gatita de mi hija!",
     "Instagram",
     "oct 2026"
    ],
    [
     "Tremendo producto!",
     "Instagram",
     "oct 2026"
    ],
    [
     "Súper prácticos",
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
    ],
    [
     "Funciona excelente, la verdad estoy muy conforme. Gracias",
     "Instagram",
     "oct 2026"
    ],
    [
     "Tremendo producto!",
     "Instagram",
     "oct 2026"
    ],
    [
     "Súper prácticos",
     "Instagram",
     "oct 2026"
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
     "q": "¿Funciona con iPhone y Android?",
     "i": "info",
     "a": "<p>Sí. El localizador viene en dos versiones: iPhone (app Encontrar) y Android (app Localizador). Elegís la de tu celular al comprar.</p><p>Si en casa hay de los dos, elegís uno por uno: por ejemplo, 2 para iPhone y 1 para Android en el pack de 3. El descuento aplica igual.</p>"
    },
    {
     "q": "¿Tiene abono o costo mensual?",
     "i": "info",
     "a": "<p>No. Lo pagás una sola vez. Funciona con la red de Apple (app Encontrar) o de Google (app Localizador), así que no necesita chip ni abono.</p>"
    },
    {
     "q": "¿Lo veo en tiempo real y en cualquier lugar?",
     "i": "info",
     "a": "<p>No es un GPS con chip que lo sigue minuto a minuto. Su ubicación se actualiza cada vez que pasa cerca un celular compatible. En la ciudad eso pasa todo el tiempo; en el campo o en una ruta vacía, menos.</p><p>Siempre ves el último lugar donde lo detectaron y hace cuánto.</p>"
    },
    {
     "q": "¿Cuánto dura la batería?",
     "i": "info",
     "a": "<p>De 10 a 12 meses. Después le cambiás la pila.</p>"
    },
    {
     "q": "¿Se puede mojar?",
     "i": "info",
     "a": "<p>Sí, es resistente al agua.</p>"
    },
    {
     "q": "¿Lo puedo compartir con mi familia?",
     "i": "info",
     "a": "<p>Hasta 6 personas en total: vos y 5 más. Cada una lo ve desde su celular, siempre que use el mismo sistema que vos (iPhone con iPhone, Android con Android).</p><p>Ideal para las llaves del auto de la casa o la mascota de todos.</p>"
    },
    {
     "q": "¿Cuándo me llega y cuánto cuesta el envío?",
     "i": "info",
     "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente, por Andreani a tu casa o a sucursal.</p><p>A CABA y GBA llega en 2 días hábiles; al resto del país, en 2 o 3 (Patagonia, de 3 a 5).</p><p>Envío gratis desde %ENVIO%.</p>"
    },
    {
     "q": "¿Tiene garantía?",
     "i": "info",
     "a": "<p>Sí, 30 días. Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
    },
    {
     "q": "¿Cómo pago?",
     "i": "info",
     "a": "<p>Con Mercado Pago, tarjeta de crédito o débito, o transferencia con 10% de descuento.</p><p>3 cuotas sin interés en compras desde $145.000.</p>"
    },
    {
     "q": "¿Sirve si me roban el auto, la moto o la mochila?",
     "i": "info",
     "a": "<p>Te ayuda a saber dónde quedó, sobre todo si lo escondés con la funda imantada. Pero no reemplaza a un GPS con chip: la ubicación depende de que pasen celulares cerca.</p><p>Si te roban algo, no vayas a buscarlo solo: pasale la ubicación a la policía.</p>"
    },
    {
     "q": "¿Localizador o GPS?",
     "i": "info",
     "a": "<p>Depende de qué necesitás.</p>",
     "x": "cmp"
    },
    {
     "q": "Ficha técnica",
     "i": "info",
     "a": "",
     "x": "tec"
    }
   ],
   "tar": [
    {
     "q": "¿Funciona con iPhone y Android?",
     "i": "info",
     "a": "<p>Sí, es la misma tarjeta para los dos sistemas, pero funciona con uno por vez: la vinculás al celular de quien la va a usar.</p><p>Con iPhone la ves en la app Encontrar.<br>Con Android, en la app Localizador.</p>"
    },
    {
     "q": "¿Tiene abono o costo mensual?",
     "i": "info",
     "a": "<p>No. Lo pagás una vez y listo. Funciona con las apps gratis que ya vienen en tu celular.</p>"
    },
    {
     "q": "¿La veo en tiempo real y en cualquier lugar?",
     "i": "info",
     "a": "<p>No es un GPS con chip que la sigue minuto a minuto. Su ubicación se actualiza cada vez que pasa cerca un celular compatible.</p><p>En la ciudad eso pasa todo el tiempo; en el campo o en una ruta vacía, menos.</p><p>Siempre ves el último lugar donde la detectaron, y si está cerca la hacés sonar.</p>"
    },
    {
     "q": "¿Cuánto dura la batería y con qué la cargo?",
     "i": "info",
     "a": "<p>De 3 a 6 meses por carga, sin pilas.</p><p>Con cualquier cargador inalámbrico, como el del celular: la apoyás encima y carga sola, sin cables.</p><p>Si no tenés, el cargador MySearch lo sumás por %CARGADOR%.</p>"
    },
    {
     "q": "¿Se puede mojar?",
     "i": "info",
     "a": "<p>Sí, es resistente al agua.</p>"
    },
    {
     "q": "¿La puedo compartir con mi familia?",
     "i": "info",
     "a": "<p>Hasta 6 personas en total: vos y 5 más. Cada una la ve desde su celular.</p><p>Eso sí: todos tienen que usar el mismo sistema con el que vinculaste la tarjeta.</p>"
    },
    {
     "q": "¿Cuándo me llega y cuánto cuesta el envío?",
     "i": "info",
     "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente, por Andreani a tu casa o a sucursal.</p><p>A CABA y GBA llega en 2 días hábiles; al resto del país, en 2 o 3 (Patagonia, de 3 a 5).</p><p>Envío gratis desde %ENVIO%.</p>"
    },
    {
     "q": "¿Tiene garantía?",
     "i": "info",
     "a": "<p>Sí, 30 días. Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
    },
    {
     "q": "¿Cómo pago?",
     "i": "info",
     "a": "<p>Con Mercado Pago, tarjeta de crédito o débito, o transferencia con 10% de descuento.</p><p>3 cuotas sin interés en compras desde $145.000.</p>"
    },
    {
     "q": "¿Entra en mi billetera?",
     "i": "info",
     "a": "<p>Sí: mide 82,6 × 51 mm, como una tarjeta de crédito, y tiene 1,8 mm de espesor.</p><p>También va en el porta documentos, la valija o la mochila.</p>"
    },
    {
     "q": "¿Qué es el modo perdido?",
     "i": "info",
     "a": "<p>Activalo desde la app: si alguien la encuentra, ve desde su celular los datos de contacto que vos elijas y te la puede devolver.</p>"
    },
    {
     "q": "¿Tarjeta o localizador?",
     "i": "info",
     "a": "",
     "x": "tl"
    },
    {
     "q": "¿Localizador o GPS?",
     "i": "info",
     "a": "",
     "x": "cmp"
    },
    {
     "q": "Ficha técnica",
     "i": "info",
     "a": "",
     "x": "tec"
    }
   ]
  },
  "duenos": "Armamos cada pedido en Tucumán. Si te trabás al vincularlo, lo hacemos juntos por WhatsApp.",
  "foto": "https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-matias-franco.jpg",
  "como": {
   "loc": {
    "img43": (window.msViaje ? window.msViaje.img + 'como-loc-43.webp' : "https://media.mysearchoficial.com/explica/como-funciona-loc-43.webp?v=2"),
    "img11": (window.msViaje ? window.msViaje.img + 'como-loc-11.webp' : "https://media.mysearchoficial.com/explica/como-funciona-loc-11.webp?v=2"),
    "alt": "El localizador emite una señal Bluetooth, cualquier celular que pasa cerca avisa dónde está, de forma anónima, y vos lo ves en tu mapa",
    "t": "¿Cómo sabe dónde está?",
    "x": [
     "Lo encuentran los celulares que pasan cerca, de forma anónima. Cerca tuyo, lo hacés sonar desde la app."
    ],
    "d": [["phone", "Red de Apple y de Google", "Avisa cualquier iPhone o Android que pase cerca."], ["shield", "Solo lo ves vos", "Es anónimo: quien pasa cerca no se entera."], ["bell", "Suena cuando está cerca", "Lo hacés sonar desde la app."]]
   },
   "tar": {
    "img43": "https://media.mysearchoficial.com/explica/como-funciona-tarj-43.webp?v=2",
    "img11": "https://media.mysearchoficial.com/explica/como-funciona-tarj-11.webp?v=2",
    "alt": "La tarjeta emite una señal Bluetooth, cualquier celular que pasa cerca avisa dónde está, de forma anónima, y vos la ves en tu mapa",
    "t": "¿Cómo sabe dónde está?",
    "x": [
     "La encuentran los celulares que pasan cerca, de forma anónima. Cerca tuyo, la hacés sonar desde la app."
    ],
    "d": [["phone", "Red de Apple y de Google", "Avisa cualquier iPhone o Android que pase cerca."], ["shield", "Solo la ves vos", "Es anónimo: quien pasa cerca no se entera."], ["bell", "Suena cuando está cerca", "La hacés sonar desde la app."]]
   }
  }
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
     "img": "https://media.mysearchoficial.com/explica/paso-loc-1.webp?v=2"
    },
    {
     "e": "Paso 2",
     "t": "Encendelo y acercalo",
     "x": "Presioná dos veces el botón. Aparece en la pantalla: tocá \"Agregar\".",
     "img": "https://media.mysearchoficial.com/explica/paso-loc-2.webp?v=2"
    },
    {
     "e": "Paso 3",
     "t": "Ponele un nombre y listo",
     "x": "Ya lo ves en el mapa. Si te trabás, te ayudamos por WhatsApp.",
     "img": "https://media.mysearchoficial.com/explica/paso-loc-3.webp?v=2"
    }
   ],
   "ti": 1
  },
  "tar": {
   "t": "¿Cómo se usa?",
   "s": "Lista en 3 pasos, desde tu celular.",
   "p": [
    {
     "e": "Paso 1",
     "t": "La vinculás",
     "x": "Mantenés apretado el botón unos segundos, abrís Encontrar (iPhone) o Localizador (Android), tocás \"Agregar\" y la acercás al celular.",
     "img": "https://media.mysearchoficial.com/explica/paso-tarj-1.webp?v=2"
    },
    {
     "e": "Paso 2",
     "t": "La guardás",
     "x": "En la billetera, el porta documentos o la valija. Entra donde entra una tarjeta.",
     "img": "https://media.mysearchoficial.com/explica/paso-tarj-2.webp?v=2"
    },
    {
     "e": "Paso 3",
     "t": "La encontrás",
     "x": "Si está cerca la hacés sonar; si quedó lejos, la ves en el mapa.",
     "img": "https://media.mysearchoficial.com/explica/paso-tarj-3.webp?v=2"
    }
   ],
   "ti": 1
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
  "t": "30 días de garantía",
  "s": "Si tiene una falla de fábrica, escribinos y lo resolvemos"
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
    "pasos:tar"
   ]
  },
  "375889757": {
   "acc": "fun",
   "nombre": "Funda",
   "a": [
    "faq:fun",
    "garantia"
   ],
   "c": [
    "pasos:fun"
   ]
  },
  "375890360": {
   "acc": "car",
   "nombre": "Cargador",
   "alerta": "car",
   "a": [
    "faq:car",
    "garantia"
   ],
   "c": [
    "pasos:car",
    "stats:car"
   ]
  },
  "334472124": {
   "acc": "kt",
   "nombre": "Key Tag",
   "a": [
    "faq:kt",
    "garantia"
   ]
  },
  "334472039": {
   "acc": "cp",
   "nombre": "Collar Perro",
   "a": [
    "faq:cp",
    "garantia"
   ]
  },
  "334472089": {
   "acc": "cg",
   "nombre": "Collar Gato",
   "a": [
    "faq:cg",
    "garantia"
   ]
  },
  "global": {
   "nombre": "Otros productos",
   "a": [
    "faq:gen",
    "garantia"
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
    ok: '<path d="m6 12.5 4 4 8-9"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5h4"/>',
    chev: '<path d="m9 6 6 6-6 6"/>'
  };
  function svg(k, s, w) {
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[k] || IC.info) + '</svg>';
  }

  var css =
    ':root{--ms-azul:#13294b;--ms-azul-hondo:#0c1c36;--ms-azul-70:#5a6880;--ms-azul-45:#8d97a8;--ms-linea:rgba(19,41,75,.09);--ms-linea-2:rgba(19,41,75,.16);--ms-fondo:#f7f5ef;--ms-hueso:#efece3;--ms-lima:#d6f367;--ms-rojo:#E3262F;--ms-ok:#1f8a4c;--ms-r-card:14px;--ms-r-ctl:10px;--ms-r-tag:4px;--ms-s1:0 1px 2px rgba(19,41,75,.05),0 6px 16px -6px rgba(19,41,75,.10);--ms-s2:0 2px 4px rgba(19,41,75,.06),0 14px 32px -10px rgba(19,41,75,.22);--ms-ease:cubic-bezier(.2,.7,.2,1);interpolate-size:allow-keywords}' +
    '.msb,.msb *{box-sizing:border-box}' +
    '.msb{font-family:Inter,sans-serif;color:#13294b;text-align:left;max-width:100%;margin:0 0 24px}' +
    '.msb svg{flex:none}' +
    '.msb-h{font:800 22px/1.2 "Plus Jakarta Sans",Inter,sans-serif!important;letter-spacing:-.02em;margin:0 0 16px!important;color:#13294b!important;text-transform:none!important}' +
    '@media(min-width:768px){.msb-h{font-size:26px!important;line-height:1.2!important;margin-bottom:24px!important}}' +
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
    /* garantía */
    '.msb-gar{display:flex;gap:14px;align-items:flex-start;background:#fff9f3;border:1px solid #e7ded6;border-radius:12px;padding:18px}' +
    '.msb-gar svg{width:28px;height:28px;color:#13294b;margin-top:1px}' +
    '.msb-gar b{display:block;font:700 17px/1.3 Inter,sans-serif;margin:0 0 4px}' +
    '.msb-gar p{margin:0;font-size:14.5px;line-height:1.5;color:#333}' +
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
    '.msb-pas ol{list-style:none;margin:0;padding:0;display:grid;gap:16px}' +
    '.msb-pas li{background:#fff;border:1px solid #e6e8ee;border-radius:14px;padding:14px;margin:0}' +
    '.msb-pas .e{display:inline-block;background:#13294b;color:#fff;border-radius:999px;padding:4px 12px;font:700 12.5px/1.3 Inter,sans-serif;margin:0 0 8px}' +
    '.msb-pas h4{font:700 17px/1.25 Inter,sans-serif!important;margin:0 0 4px!important;color:#13294b;text-transform:none!important}' +
    '.msb-pas li p{margin:0 0 12px;font-size:14.5px;line-height:1.45;color:#4a5160}' +
    '.msb-pas img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:10px;background:#eceae4}' +
    /* estadísticas */
    '.msb-sta .g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px 12px;background:#fff;border:1px solid #13294b;border-radius:14px;padding:20px 10px}' +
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
    return '<section class="msb msb-faq"><h3 class="msb-h">Preguntas frecuentes</h3><div class="ac">' + CFG.faq[k].map(function (x) {
      return '<details><summary><span>' + esc(x.q) + '</span></summary><div class="a">' + sub(x.a) + '</div></details>';
    }).join('') + '</div></section>';
  }
  function garantia() { return '<section class="msb msb-gar">' + svg('shield', 28, 1.7) + '<div><b>' + esc(CFG.garantia.t) + '</b><p>' + esc(CFG.garantia.s) + '</p></div></section>'; }
  function cinta() { return ''; }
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
      return '<li><span class="e">' + esc(s.e) + '</span><h4>' + esc(s.t) + '</h4><p>' + s.x + '</p><img loading="lazy" decoding="async" width="720" height="540" alt="' + esc(s.t) + '" src="' + (/^(https?:|\/)/.test(s.img) ? s.img : CFG.img + s.img) + '"></li>';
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
    function li(ic, t, sb, cls) { return '<li' + (cls ? ' class="' + cls + '"' : '') + '>' + svg(ic, 20, 1.75) + '<span><span class="t">' + t + '</span><span class="s">' + sb + '</span></span></li>'; }
    return '<ul class="msb-tr">' +
      li('truck', esc(K.despacho), 'Envío gratis desde ' + plata(CFG.envio)) +
      li('shield', '30 días de garantía', esc(K.garantiaSub)) +
      '<li class="wa"><a href="' + kWa(K.waProducto[P.corta]) + '" target="_blank" rel="noopener">' + svg('chat', 20, 1.75) + '<span><span class="t">Te ayudamos a vincularlo por WhatsApp</span><span class="s">' + esc(K.horario.charAt(0).toUpperCase() + K.horario.slice(1)) + '</span></span>' + svg('chev', 14, 2) + '</a></li></ul>';
  }
  function kAcc(t, body, ic) { return '<details><summary>' + (ic ? svg(ic, 18, 1.75) : '') + '<span>' + esc(t) + '</span></summary><div class="b">' + body + '</div></details>'; }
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
  // "Cómo funciona": dibujo 4:3 en PC y 1:1 en celular (las imágenes ya traen los rótulos), un título y una línea. Si la imagen no carga, el bloque se saca.
  function kComo() {
    var c = K.como && K.como[P.corta];
    if (!c) return '';
    return '<section class="msb msb-como"><h3 class="msb-h">' + esc(c.t) + '</h3><div class="im"><picture><source media="(min-width:768px)" srcset="' + esc(c.img43) + '"><img loading="lazy" decoding="async" width="1600" height="1600" alt="' + esc(c.alt) + '" src="' + esc(c.img11) + '" onerror="var s=this.closest(&quot;section&quot;);if(s)s.classList.add(&quot;msb-x&quot;)"></picture></div>' + kP(c.x) + '<ul class="cmd">' + c.d.map(function (x) { return '<li>' + svg(x[0], 20, 1.75) + '<span><b>' + esc(x[1]) + '</b>' + esc(x[2]) + '</span></li>'; }).join('') + '</ul></section>';
  }
  function kEstrellas(n, t) { var h = ''; for (var i = 0; i < n; i++) h += '<svg viewBox="0 0 24 24" width="' + t + '" height="' + t + '" fill="currentColor" aria-hidden="true"><path d="m12 2.8 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.6l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z"/></svg>'; return h; }
  function kResenas(k) {
    k = k || P.corta;
    var logo = { WhatsApp: RV.i.wa, Instagram: RV.i.ig };
    return '<section class="msb msb-rvc" data-msb-rv="c"><div class="rvh"><h3 class="msb-h">Lo que dicen</h3><p class="top"><b>' + esc(K.nota) + '</b><span class="st" role="img" aria-label="5 estrellas">' + kEstrellas(5, 14) + '</span><span>' + esc(K.cant) + ' reseñas</span></p></div><div class="rv">' +
      K.res[k].map(function (r) {
        var nom = r[3], lg = logo[r[1]] || '';
        return '<figure><span class="st" aria-hidden="true">' + kEstrellas(5, 12) + '</span><blockquote>“' + esc(r[0]) + '”</blockquote><figcaption>' +
          (nom ? '<span class="av">' + esc(nom.charAt(0)) + '</span><span class="pie"><b>' + esc(nom) + '</b><span class="or">' + lg + esc(r[1]) + ' · ' + esc(r[2]) + '</span></span>'
               : '<span class="av lg">' + lg + '</span><span class="pie"><b>' + esc(r[1]) + '</b><span class="or">' + esc(r[2]) + '</span></span>') + '</figcaption></figure>';
      }).join('') + '</div><button class="msb-ln" type="button" data-msb-all>Ver las ' + esc(K.cant) + ' reseñas' + svg('chev', 14, 2) + '</button></section>';
  }
  // Pasos: una imagen cuadrada por paso. Con p.ti la imagen ya trae el número y el título: debajo va solo la frase.
  function kPasos(k) {
    k = k || P.corta;
    var p = CFG.pasos[k];
    return '<section class="msb msb-st' + (p.ti ? ' ti' : '') + '"><h3 class="msb-h">' + esc(K.pasosTitulo[k] || 'Cómo se usa, en 3 pasos') + '</h3><ol class="msb-st-carousel">' + p.p.map(function (s, i) {
      var src = /^(https?:|\/)/.test(s.img) ? s.img : CFG.img + s.img;
      return '<li><span class="im"><img loading="lazy" decoding="async" width="720" height="720" alt="' + esc((p.ti ? (i + 1) + '. ' : '') + s.t) + '" src="' + src + '" onerror="this.parentNode.className=&quot;im x&quot;"></span><div class="tx">' +
        (p.ti ? '' : '<i>' + (i + 1) + '</i><b>' + esc(s.t) + '</b>') + '<span>' + s.x + '</span></div></li>';
    }).join('') + '</ol></section>';
  }
  // Una sola lista de preguntas: lo técnico (tablas, ficha técnica) va adentro como una pregunta más
  function kFaq() {
    return '<section class="msb msb-faq msb-faqk"><div class="fqh"><h3 class="msb-h">Preguntas frecuentes</h3><p class="fqs">Lo que más nos preguntan antes de comprar.</p></div><div class="ac">' + K.faq[P.corta].map(function (x) {
      var t = x.x == 'cmp' ? kTabla(K.cmp[P.corta]) : x.x == 'tl' ? kTL() : x.x == 'tec' ? kTec() : '';
      return '<details><summary><span>' + esc(x.q) + '</span></summary><div class="' + (t ? 'b' : 'a') + '">' + sub(x.a) + t + '</div></details>';
    }).join('') + '</div>' + kDuenos() + '</section>';
  }
  function kDuenos() {
    return '<div class="msb-due"><img src="' + K.foto + '" alt="Matías y Franco, de MySearch" width="64" height="64" loading="lazy" decoding="async"><div><h3>Somos Matías y Franco</h3><p>' + esc(K.duenos) + '</p>' +
      '<a class="msb-wa" href="' + kWa('Hola Matías y Franco! Tengo una consulta sobre ' + CFG.productos[id].nombre + ' MySearch') + '" target="_blank" rel="noopener">' + RV.i.wa + 'WhatsApp</a></div></div>';
  }
  // Accesorios (Funda, Key Tag, Collares, Cargador): la zona de compra la dibuja accesorios.js; acá va lo de abajo, una sola vez y sin repetir
  function kAccFaq() {
    var re = /[\uD83C-\uD83E][\uDC00-\uDFFF]|[\u2600-\u27BF\uFE0F\u200D]/g;
    return '<section class="msb msb-faq msb-faqk"><div class="fqh"><h3 class="msb-h">Preguntas frecuentes</h3><p class="fqs">Lo que más nos preguntan antes de comprar.</p></div><div class="ac">' + CFG.faq[P.acc].map(function (x) {
      return '<details><summary><span>' + esc(x.q) + '</span></summary><div class="a">' + sub(x.a).replace(re, '').replace(/(<p>)\s+/g, '$1') + '</div></details>';
    }).join('') + '</div>' + kDuenos() + '</section>';
  }
  // "Otros accesorios": la tira (tira-acc.js, la misma de la home) reemplaza a "Productos similares" y "Para comprar con este producto" del tema.
  // Accesorios: sin el propio ni el Localizador; Localizador y Tarjeta: los accesorios y el otro formato en lugar de sí mismos.
  function otPoner() {
    var s = d.getElementById('msb-ot'), T = window.msTira;
    if (!s || s.getAttribute('data-ot')) return;
    s.setAttribute('data-ot', '1');
    function falla() { if (s.parentNode) s.parentNode.removeChild(s); H.classList.add('msb-otfail'); }
    if (!T) return falla();
    T.datos(function (D) {
      try {
        var sin = [id].concat(P.corta ? [] : ['334471967']);
        var l = T.lista(D, sin);
        if (!s.parentNode) return;
        if (l.length < 3) throw 0;
        T.css();
        s.innerHTML = '<h3 class="msb-h">Otros accesorios</h3>' + T.html(l);
        T.atar(s);
        s.removeAttribute('hidden');
      } catch (e) { falla(); }
    });
  }
  function izIzq(izq, html, fila) { var a = d.createElement('div'); a.id = 'msb-iz'; a.className = 'msb-izq' + (fila ? ' msb-izh' : ''); a.innerHTML = html; izq.appendChild(a); }
  function ponerAcc() {
    var fm = d.getElementById('product_form'), mg = d.querySelector('.breadcrumbs');
    if (!fm) return;
    if (P.alerta && mg) { var al = CFG.alerta[P.alerta]; caja('msb-al', 'msb msb-ale', mg, '<b>' + esc(al.t) + '</b><span>' + esc(al.s) + '</span>'); }
    if (!d.getElementById('msb-a') && !d.getElementById('msb-w')) {
      var sec = innerWidth >= 1024 ? d.querySelector('.section-single-product') : null;
      var izq = sec && sec.querySelector(':scope>.col-md-8');
      var rs = '<div id="msb-r">' + kResenas('loc') + '</div>';
      var abajo = (CFG.pasos[P.acc] ? kPasos(P.acc) : '') + (izq ? '' : rs) + '<section id="msb-ot" class="msb msb-ot" hidden></section>' + kAccFaq();
      if (sec) {
        // PC: debajo de la galería, las reseñas (al lado de la compra); el resto de la información, a lo ancho debajo de las dos columnas
        if (izq) izIzq(izq, rs, true); // en fila: la compra de un accesorio es corta
        var w = d.createElement('div'); w.id = 'msb-w'; w.innerHTML = abajo; sec.appendChild(w);
      } else caja('msb-a', '', fm, abajo);
    }
    var inf = d.querySelector('[data-store^="product-info-"]');
    if (inf && d.getElementById('msac-z')) [].forEach.call(inf.querySelectorAll('.js-nubesdk-slot'), function (e) {
      if (e.closest('form') || e.classList.contains('msb-xk')) return;
      if (e.offsetHeight > 60 && (!(e.textContent || '').trim() || e.querySelector('#nube-sdk-slot-after_product_detail_price'))) e.classList.add('msb-x', 'msb-xk');
    });
    var cp = d.getElementById('complementary-products'), pv = cp && cp.previousElementSibling;
    if (pv && pv.classList.contains('js-nubesdk-slot') && !(pv.textContent || '').trim()) pv.classList.add('msb-x', 'msb-xk');
    if (d.getElementById('msb-a') || d.getElementById('msb-w')) { H.classList.add('msb-acc'); otPoner(); }
  }
  function kLimpiar() {
    H.classList.remove('msb-corta', 'msb-acc', 'msb-otfail');
    [].forEach.call(d.querySelectorAll('.msb-xk'), function (e) { e.classList.remove('msb-x', 'msb-xk'); });
    ['msb-l', 'msb-t', 'msb-a', 'msb-iz', 'msb-w', 'msb-r'].forEach(function (i) { var e = d.getElementById(i); if (e && e.parentNode) e.parentNode.removeChild(e); });
  }
  var kCss = d.createElement('style'); kCss.id = 'msb-kcss'; kCss.textContent = "#msb-l,#msb-t{margin:0}.msb-lin{margin:0 0 8px;font:500 15px/1.4 Inter,sans-serif;color:#4a5160}#msb-t{margin:0}.msb-tr{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:16px}.msb-tr li{display:flex;gap:10px;align-items:flex-start;margin:0;font:500 14px/1.4 Inter,sans-serif;color:var(--ms-azul)}.msb-tr li>svg,.msb-tr a>svg:first-child{color:var(--ms-azul);margin-top:1px}.msb-tr .t{display:block}.msb-tr .s{display:block;font:400 13px/1.4 Inter,sans-serif;color:var(--ms-azul-70)}.msb-tr .wa a{display:flex;gap:10px;align-items:flex-start;width:100%;min-height:44px;margin:-6px 0;padding:6px 0;color:inherit;text-decoration:none}.msb-tr .wa a>span{flex:1;min-width:0}.msb-tr .wa a>svg:last-child{align-self:center;color:var(--ms-azul-70);transition:transform .16s var(--ms-ease)}@media(hover:hover){.msb-tr .wa a:hover>svg:last-child{transform:translateX(2px)}}/* acordeón único: filetes, sin tarjeta */.msb-acc{margin:0 0 20px}.ac{border-top:1px solid var(--ms-linea);max-width:760px}.ac details{margin:0;border-bottom:1px solid var(--ms-linea)}.ac summary{display:flex;align-items:center;gap:12px;min-height:56px;padding:16px 0;cursor:pointer;list-style:none;font:600 15.5px/1.3 \"Plus Jakarta Sans\",Inter,sans-serif;color:var(--ms-azul);-webkit-tap-highlight-color:transparent}.ac summary::-webkit-details-marker{display:none}.ac summary>svg{flex:none;width:18px;height:18px}.ac summary>span{flex:1;min-width:0}.ac summary:after{content:\"\";flex:none;width:18px;height:18px;background:linear-gradient(currentColor,currentColor) center/18px 1.75px no-repeat,linear-gradient(currentColor,currentColor) center/1.75px 18px no-repeat;transition:transform .2s var(--ms-ease)}.ac details[open] summary:after{transform:rotate(45deg)}.ac summary:focus-visible{outline:2px solid var(--ms-azul);outline-offset:2px}.ac summary:focus:not(:focus-visible){outline:none}.ac .b,.ac .a{padding:0 32px 0 0;font:400 15px/1.6 Inter,sans-serif;color:var(--ms-azul-70)}.ac .b>:last-child,.ac .a>:last-child{margin-bottom:18px!important}.ac .b p,.ac .a p{margin:0 0 8px}.ac .a div{margin-top:8px}@supports selector(::details-content){.ac details::details-content{block-size:0;overflow:clip;transition:block-size .24s var(--ms-ease),content-visibility .24s allow-discrete}.ac details[open]::details-content{block-size:auto}}@media(prefers-reduced-motion:reduce){.ac details::details-content,.ac summary:after{transition:none}}@media(min-width:768px){.ac summary{font-size:16.5px}}.ac .msb-cmp{display:block;border:0;border-radius:0;background:none;padding:0;margin:12px 0 0}.msb-tec div{display:flex;justify-content:space-between;gap:16px;padding:9px 0;border-top:1px solid #eef0f4;font-size:14.5px}.msb-tec div:first-child{border-top:0}.msb-tec,.msb-tl{margin:0}.msb-tec dt{font-weight:600;color:#13294b;flex:none}.msb-tec dd{margin:0;text-align:right}.msb-tl>div{padding:10px 0;border-top:1px solid #eef0f4}.msb-tl>div:first-child{border-top:0;padding-top:0}.msb-tl dt{font:700 12.5px/1.2 Inter,sans-serif;text-transform:uppercase;letter-spacing:.04em;color:#8a90a0}.msb-tl dd{margin:5px 0 0;font-size:14.5px;line-height:1.4}.msb-tl dd span{display:block;font:700 12.5px/1.2 Inter,sans-serif;color:#13294b;margin-bottom:1px}/* reseñas */.msb-rvc .rvh{margin:0 0 16px}.msb-rvc .rvh .msb-h{margin:0 0 8px!important}.msb-rvc .top{display:flex;align-items:center;gap:8px;margin:0;font:400 13px/1 Inter,sans-serif;color:var(--ms-azul-70)}.msb-rvc .top b{font:800 28px/1 \"Plus Jakarta Sans\",Inter,sans-serif;color:var(--ms-azul);letter-spacing:-.02em}.msb-rvc .st{display:inline-flex;gap:2px;color:#f5a524}.msb-rvc .rv{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:2px 2px 10px;margin:0 -2px}.msb-rvc .rv::-webkit-scrollbar{display:none}.msb-rvc figure{flex:0 0 280px;max-width:86%;scroll-snap-align:start;margin:0;display:flex;flex-direction:column;gap:12px;min-height:168px;padding:16px;background:#fff;border:1px solid var(--ms-linea);border-radius:var(--ms-r-card);box-shadow:var(--ms-s1)}.msb-rvc blockquote{margin:0;padding:0;border:0;quotes:none;font:400 15px/1.5 Inter,sans-serif;font-style:normal;color:var(--ms-azul);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:5;overflow:hidden}.msb-rvc figcaption{display:flex;align-items:center;gap:10px;margin-top:auto}.msb-rvc .av{flex:none;width:28px;height:28px;border-radius:50%;background:var(--ms-hueso);display:flex;align-items:center;justify-content:center;font:700 12px/1 \"Plus Jakarta Sans\",Inter,sans-serif;color:var(--ms-azul)}.msb-rvc .av svg{width:16px;height:16px}.msb-rvc .pie{display:flex;flex-direction:column;gap:2px;min-width:0}.msb-rvc .pie b{font:600 13px/1.2 Inter,sans-serif;color:var(--ms-azul)}.msb-rvc .or{display:flex;flex-wrap:wrap;align-items:center;gap:2px 5px;font:400 12.5px/1.2 Inter,sans-serif;color:var(--ms-azul-70)}.msb-rvc .or svg{width:12px;height:12px;flex:none}.msb-ln{display:inline-flex;align-items:center;gap:4px;min-height:44px;margin:0;padding:0;border:0;background:none;color:var(--ms-azul);font:600 14px/1 Inter,sans-serif;cursor:pointer}.msb-ln svg{transition:transform .16s var(--ms-ease)}@media(hover:hover){.msb-ln:hover{text-decoration:underline;text-underline-offset:4px}.msb-ln:hover svg{transform:translateX(2px)}}.msb-ln:focus-visible{outline:2px solid var(--ms-azul);outline-offset:2px}@media(min-width:768px){.msb-rvc .rvh{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:24px}.msb-rvc .rvh .msb-h{margin:0!important}}.msb-st ol{list-style:none;margin:0 -16px;padding:2px 16px 10px;scroll-padding:0 16px;display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}.msb-st ol::-webkit-scrollbar{display:none}.msb-st li{flex:0 0 78%;max-width:300px;scroll-snap-align:start;display:flex;flex-direction:column;margin:0;padding:0;background:#fff;border:1px solid var(--ms-linea);border-radius:var(--ms-r-card);box-shadow:var(--ms-s1);overflow:hidden}.msb-st .im{display:block;aspect-ratio:1/1;background:var(--ms-hueso)}.msb-st .im.x{display:none}.msb-st .im img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 35%}.msb-st .tx{padding:16px}.msb-st i{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;margin:0 0 8px;border-radius:50%;background:var(--ms-azul);color:#fff;font:700 13px/1 \"Plus Jakarta Sans\",Inter,sans-serif;font-style:normal}.msb-st b{display:block;font:700 16px/1.3 \"Plus Jakarta Sans\",Inter,sans-serif;color:var(--ms-azul)}.msb-st .tx>span{display:block;margin-top:4px;font:400 15px/1.5 Inter,sans-serif;color:var(--ms-azul-70)}/* Cómo funciona */.msb-como .im{position:relative;overflow:hidden;aspect-ratio:1/1;border-radius:var(--ms-r-card);background:#faf8f4;border:1px solid var(--ms-linea);margin:0 0 16px}.msb-como .im img{display:block;width:100%;height:100%;object-fit:cover}.msb-como p{margin:0;font:400 15px/1.55 Inter,sans-serif;color:var(--ms-azul-70);max-width:62ch}@media(min-width:768px){.msb-como .im{aspect-ratio:4/3}}@media(min-width:1024px){#msb-w .msb-como{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);grid-template-rows:1fr auto auto 1fr;column-gap:56px;margin-bottom:72px}#msb-w .msb-como .im{grid-column:1;grid-row:1/5;margin:0}#msb-w .msb-como .msb-h{grid-column:2;grid-row:2;margin:0 0 12px!important}#msb-w .msb-como p{grid-column:2;grid-row:3;font-size:17px}}.msb-st.ti .tx{padding:12px 16px 16px}.msb-st.ti .tx>span{margin-top:0}/* Matías y Franco: sobre el fondo, sin caja */.msb-due{display:flex;gap:14px;align-items:center;background:none;border:0;padding:0}.msb-due img{flex:none;width:64px;height:64px;border-radius:50%;object-fit:cover}.msb-due h3{margin:0 0 4px!important;font:700 18px/1.25 \"Plus Jakarta Sans\",Inter,sans-serif!important;letter-spacing:-.02em;color:var(--ms-azul)!important;text-transform:none!important}@media(min-width:768px){.msb-due h3{font-size:19px!important}}.msb-due p{margin:0 0 10px;font:400 14px/1.45 Inter,sans-serif;color:var(--ms-azul-70)}.msb-wa{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border:1.5px solid var(--ms-linea-2);border-radius:var(--ms-r-ctl);background:#fff;font:700 14.5px/1 \"Plus Jakarta Sans\",Inter,sans-serif;color:var(--ms-azul)!important;text-decoration:none!important;transition:border-color .16s var(--ms-ease),background-color .16s var(--ms-ease)}.msb-wa svg{width:18px;height:18px;flex:none}@media(hover:hover){.msb-wa:hover{border-color:var(--ms-azul)}}.msb-wa:active{background:#f1f4f9}#msb-vid:empty{display:none}#msb-vid .msv{margin:0 0 20px;min-height:0}@media(max-width:767px){#msb-vid .msv-c{flex-basis:140px}#msb-vid .msv{min-height:330px}}@media(min-width:768px){#msb-w{max-width:none;margin:0;width:100%;box-sizing:border-box;padding:0}@media(min-width:1024px){#msb-w{padding:56px 15px 0 0}#msb-w>#msb-a{margin:0 0 72px}}#msb-w>.msb:last-child{margin-bottom:0}.msb-izq{margin-top:20px}.msb-st ol{scroll-padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin:0;padding:2px 2px 4px;overflow:visible}.msb-st li{flex:none;max-width:none}.msb-st .tx{padding:20px}.msb-rvc .rv{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;overflow:visible;padding:2px;margin:0 -2px 4px}.msb-rvc figure{flex:none;max-width:none;padding:20px}}html.msp-on.msb-corta [data-store^=\"product-price-\"],html.msp-on.msb-corta [data-store^=\"product-info-\"]>.labels,html.msp-on.msb-corta #mspx .b,html.msp-on.msb-corta #nube-sdk-slot-after_product_detail_add_to_cart,html.msb-corta #product-description,html.msb-corta #msl-after,html.msb-corta #msfx-trust,html.msb-corta .msfi,html.msb-corta .msft,html.msb-corta #msl-pasos,html.msb-corta .mspk-nt{display:none!important}@media(max-width:767px){html.msb-corta .page-header .breadcrumbs{display:none!important}}#msb-a .msb,#msb-w .msb{margin-bottom:48px}#msb-a .msb-izq .msb,#msb-a.msb-izq .msb{margin-bottom:0}@media(min-width:768px){#msb-w .msb{margin-bottom:72px}}@media(max-width:767px){html.msp-on.msb-corta #mspx{padding:6px 12px!important;margin-bottom:8px!important}html.msp-on.msb-corta #mspx .t>div{display:flex;align-items:center;flex-wrap:wrap;gap:0 8px}html.msp-on.msb-corta #mspx .t small{font-size:12.5px}html.msp-on.msb-corta #mspx .go{font-size:13px}}html.msb-corta .section-single-product,html.msb-acc .section-single-product{margin-bottom:0!important}html.msb-corta #complementary-products,html.msb-acc #complementary-products{padding-top:48px!important}#msb-a>.msb:last-child{margin-bottom:0}@media(min-width:1024px){html.msb-corta #complementary-products,html.msb-acc #complementary-products{padding-top:72px!important}}html.msb-acc #product-description,html.msb-acc #msl-after,html.msb-acc #msfx-trust,html.msb-acc .msfi,html.msb-acc .msft,html.msb-acc #msl-pasos,html.msb-acc .mspk-nt{display:none!important}@media(max-width:767px){html.msb-acc .page-header .breadcrumbs{display:none!important}}html.msb-acc #nube-sdk-slot-after_product_detail_shipping_options{display:none!important}html.msb-acc #nube-sdk-slot-before_product_detail_related_products{display:none!important}/* B1: \"Para comprar con este producto\" y \"Productos similares\" repiten lo que ya ofrece la ficha; en los accesorios los reemplaza \"Otros accesorios\" */html.msb-corta:not(.msb-otfail) .section-products-related,html.msb-acc:not(.msb-otfail) .section-products-related{display:none!important}.msb-ot .msb-h{margin-bottom:16px!important}@media(min-width:768px){.msb-ot .msb-h{margin-bottom:24px!important}}/* B13 (PC): en la columna de las fotos van también la confianza y los dueños (ficha corta) o las reseñas (accesorios) */.msb-izq #msb-t{margin-top:0}.msb-izq .msb-como{margin-top:32px}#msb-a.msb-izq{margin-bottom:24px}.msb-izq .msb-rvc .rv{display:flex;flex-direction:column;gap:12px;overflow:visible;padding:2px;margin:0 -2px 4px}.msb-izq .msb-rvc figure{flex:none;max-width:none;min-height:0;padding:18px 20px}#msb-iz{margin-top:32px}#msb-iz .msb{margin-bottom:0}.msb-izh .msb-rvc .rv{flex-direction:row;overflow-x:auto;gap:16px;padding:2px 2px 10px;-webkit-mask-image:linear-gradient(to right,#000 90%,transparent);mask-image:linear-gradient(to right,#000 90%,transparent)}.msb-izh .msb-rvc figure{flex:0 0 260px}.msb-izq .msb-rvc .rvh{display:block}.msb-izq .msb-rvc .rvh .msb-h{margin:0 0 8px!important}/* C7: migas fuera también en PC en los accesorios (el Localizador y la Tarjeta no las tienen) */html.msb-acc .page-header .breadcrumbs,html.msb-acc .breadcrumbs{display:none!important}/* C5: \"Medios de pago\" con el mismo estilo que los acordeones de la ficha */html.msb-acc .section-single-product .js-accordion-container.accordion{padding:0!important;margin:0!important;border-top:1px solid var(--ms-linea);border-bottom:1px solid var(--ms-linea)}html.msb-acc .section-single-product .js-accordion-container.accordion .js-accordion-toggle{min-height:56px;padding:16px 0!important;margin:0;align-items:center;color:var(--ms-azul)}html.msb-acc .section-single-product .js-accordion-container.accordion .js-accordion-toggle .h5{font:600 15.5px/1.3 \"Plus Jakarta Sans\",Inter,sans-serif!important;letter-spacing:0!important;text-transform:none!important;color:var(--ms-azul)}html.msb-acc .section-single-product .js-accordion-container.accordion .js-accordion-toggle svg{width:18px;height:18px;color:var(--ms-azul);fill:currentColor}@media(min-width:768px){html.msb-acc .section-single-product .js-accordion-container.accordion .js-accordion-toggle .h5{font-size:16.5px!important}}@media(min-width:768px){.msb-tr{gap:24px}}/* preguntas y cómo funciona, a todo el ancho */.msb-faqk .ac{max-width:none}.msb-faqk .ac .a,.msb-faqk .ac .b{max-width:720px}.msb-faqk .fqs{margin:-8px 0 16px;font:400 14px/1.45 Inter,sans-serif;color:var(--ms-azul-70)}.msb-faqk .msb-due{margin-top:28px;padding:16px;border:1px solid var(--ms-linea);border-radius:var(--ms-r-card);background:#fff;box-shadow:var(--ms-s1);align-items:flex-start}.msb-faqk .msb-due p{font-size:14px}.msb-como .cmd{display:none}@media(min-width:768px){.msb-faqk .fqs{font-size:16px}}@media(min-width:1024px){.msb-faqk{display:grid;grid-template-columns:300px minmax(0,1fr);grid-template-rows:auto 1fr;column-gap:64px}.msb-faqk .fqh{grid-column:1;grid-row:1}.msb-faqk .ac{grid-column:2;grid-row:1/3}.msb-faqk .msb-due{grid-column:1;grid-row:2;align-self:start;position:sticky;top:96px;margin-top:8px;flex-direction:column}#msb-w .msb-como{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);grid-template-rows:1fr auto auto auto 1fr;column-gap:0;background:#fff;border:1px solid var(--ms-linea);border-radius:var(--ms-r-card);box-shadow:var(--ms-s1);overflow:hidden}#msb-w .msb-como .im{grid-row:1/6;border:0;border-radius:0}#msb-w .msb-como .msb-h,#msb-w .msb-como p,#msb-w .msb-como .cmd{margin-left:56px!important;margin-right:56px!important}#msb-w .msb-como p{display:none}.msb-como .cmd{display:grid;gap:22px;grid-column:2;grid-row:4;list-style:none;margin:12px 0 0;padding:0}.msb-como .cmd li{display:flex;gap:14px;align-items:flex-start;margin:0;font:400 15px/1.5 Inter,sans-serif;color:var(--ms-azul-70)}.msb-como .cmd svg{flex:none;box-sizing:content-box;padding:11px;border-radius:12px;background:var(--ms-hueso);color:var(--ms-azul)}.msb-como .cmd b{display:block;font:700 16.5px/1.3 \"Plus Jakarta Sans\",Inter,sans-serif;color:var(--ms-azul)}}"; d.head.appendChild(kCss);
  function ponerCorta() {
    var fm = d.getElementById('product_form'), pr = d.querySelector('[data-store^="product-price-"]') || d.querySelector('h1.js-product-name');
    var ref = d.getElementById('msp') || fm;
    if (!fm && !ref) return;
    if (pr) caja('msb-l', 'msb', pr, kLinea());
    if (fm && !d.getElementById('msb-a')) {
      var sec = innerWidth >= 1024 ? d.querySelector('.section-single-product') : null;
      var izq = sec && sec.querySelector(':scope>.col-md-8');
      var rsC = '<div id="msb-r">' + kResenas() + '</div>';
      var abajo = kPasos() + (izq ? '' : rsC) + '<section id="msb-ot" class="msb msb-ot" hidden></section>' + kFaq();
      if (sec) {
        // PC: debajo de la galería, las reseñas (al lado de la compra); la confianza va debajo del botón, como en el celular,
        // y "Cómo funciona" abre la información a lo ancho, debajo de las dos columnas
        if (izq) izIzq(izq, rsC);
        // "Así lo usan" (videos reales) primero y después cómo funciona
        var w = d.createElement('div'); w.id = 'msb-w'; w.innerHTML = '<div id="msb-vid"></div><div id="msb-a">' + kComo() + '</div>' + abajo; sec.appendChild(w);
      } else caja('msb-a', '', fm, '<div id="msb-vid"></div>' + kComo() + abajo);
    }
    var ia = d.getElementById('msb-a');
    if (ref && !(ia && ia.classList.contains('msb-izq'))) {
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
    if (d.getElementById('msb-a')) { H.classList.add('msb-corta'); otPoner(); }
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
    if (P.acc && !kFallo) {
      try { ponerAcc(); return; } catch (e) { kFallo = true; kLimpiar(); }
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
    /^(Se conecta en 3 pasos|¿Cómo se usa\?)/, /^Números que lo demuestran/, /^Lo que tenés que saber/, /^(\uD83D\uDCF1\s*)?Funciona con celulares con carga inalámbrica/];
  var OCULTAR_C = [/^Completá tu/, /^¡Aprovechá las promociones/, /^Lo que más nos preguntan/];
  function ocultar() {
    var slots = d.querySelectorAll('.js-nubesdk-slot');
    for (var i = 0; i < slots.length; i++) {
      if (P.acc && !kFallo && !slots[i].querySelector('.nube-column') && /^(\uD83D\uDCF1\s*)?Funciona con celulares/.test((slots[i].textContent || '').trim())) slots[i].classList.add('msb-x');
      var top = slots[i].querySelector('.nube-column');
      if (!top) continue;
      for (var k = 0; k < top.children.length; k++) {
        var c = top.children[k];
        if (c.classList.contains('msb-x')) continue;
        var t = (c.textContent || '').trim();
        if ((P.corta || P.acc) && !kFallo) for (var q = 0; q < OCULTAR_C.length; q++) if (OCULTAR_C[q].test(t)) c.classList.add('msb-x');
        if (P.acc && !kFallo && /^Mirala en acción/.test(t)) { c.classList.add('msb-x'); continue; }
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
    if ((P.corta || P.acc) && !kFallo) { var g = d.querySelector('#mspx .go[data-msrv-all]'); if (g) g.removeAttribute('data-msrv-all'); return; }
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
    for (var i = 0; i < m.length; i++) if (!(m[i].target.closest && m[i].target.closest('#msb-a,#msb-b,#msb-p,#msb-al,#msb-r,#msb-rm,#msb-l,#msb-t,#msb-w,#msb-iz'))) { fuera = true; break; }
    if (!fuera) return;
    clearTimeout(t); t = setTimeout(todo, 120);
  }).observe(d.body || H, { childList: true, subtree: true });
}();
