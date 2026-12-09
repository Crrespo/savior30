// Plan Savior – datos sacados de la wiki oficial de EFT (dic 2026).
// Cada bloque es un "día de progreso". Los días 21–30 son de Terminal.
// tipo de item: t = tarea, h = hideout, c = timer/crafteo que dejar corriendo
window.DATA = window.DATA || {};
window.DATA.es = {};
window.DATA.es.PLAN = [
  {
    fase: "Tour",
    min: "Mechanic desbloqueado (Factory abierto). Accidental Witness activado.",
    items: [
      ["t", "Ground Zero: extraer por Klimov Street"],
      ["t", "Therapist: entregar 250.000 ₽ → desbloquea Streets"],
      ["t", "Interchange (sobrevivir 1 vez o visitar 3) → Ragman → Skier + Customs"],
      ["t", "Customs (sobrevivir o 3 visitas) + 5 materiales de construcción FIR → Skier"],
      ["t", "Customs: coche blanco pintarrajeado del patio de los dormitorios → activa Accidental Witness"],
      ["h", "Generator 1, Security 1, Vents 1, Workbench 1"]
    ],
    nota: "Guarda FIR: Toolsets, PCBs y baterías recargables (Prapor las pide el día 4). 1ª extracción en vehículo por mapa como PMC = +0,2 karma Fence."
  },
  {
    fase: "Tour + Falling Skies",
    min: "Peacekeeper y Shoreline desbloqueados. Falling Skies activo y avión localizado.",
    items: [
      ["t", "Factory (sobrevivir o 3 visitas) + 2 armas FIR → Mechanic → Prapor + Woods"],
      ["t", "Woods: 3 kills + sobrevivir (o 3 visitas) → Skier → Peacekeeper + Shoreline"],
      ["t", "Preguntar a Mechanic por el avión → empieza Falling Skies"],
      ["t", "Localizar el avión (este de Woods)"],
      ["t", "Shoreline: localizar la entrada al Terminal y usar el intercom"],
      ["h", "Juntar objetos de Intelligence Center 1 (power cord, intelligence folder, topographic survey maps, factory plan map, working LCD)"]
    ],
    nota: "Empieza misiones de Prapor: necesitas rep 0,70 para LL2."
  },
  {
    fase: "Tour",
    min: "Reserve y Lighthouse desbloqueados. Nivel 6+.",
    items: [
      ["t", "Shoreline (sobrevivir o 3 visitas) + 5 dogtags PMC a Prapor → Reserve"],
      ["t", "8.000 USD a Mechanic → Lighthouse"],
      ["t", "Misiones de Prapor hasta LL2 (nivel 6 + rep 0,70)"],
      ["t", "Empezar cadena del BTR: A Helping Hand / Shipping Delay – Part 1"],
      ["h", "Intelligence Center 1 (instantáneo)"]
    ],
    nota: "NUNCA hagas «Choose Your Friends Wisely» (Skier): rompe la ruta Savior."
  },
  {
    fase: "Falling Skies",
    min: "Prapor LL2. Objetos entregados a Prapor y timer de 3–5 h corriendo.",
    items: [
      ["t", "Preguntar por el avión a Prapor, Therapist, Skier, Mechanic y Jaeger"],
      ["t", "(Opc.) 2.000 USD a Therapist para saber cuál es el G-Wagon"],
      ["t", "Flash drive del G-Wagon (junto a Tunnel, Shoreline) → Prapor"],
      ["c", "⏱ 30 min → volver a Prapor"],
      ["t", "Caja negra del avión (Woods) → dejarla en la casa de la isla (Shoreline)"],
      ["t", "Prapor: 3 baterías recargables FIR, 5 PCB FIR, 2 Toolsets FIR"],
      ["c", "⏱ 3–5 h (Prapor)"]
    ],
    nota: "Si aún no tienes Jaeger, desbloquéalo ya (también hace falta en The Labyrinth)."
  },
  {
    fase: "Falling Skies → The Ticket",
    min: "Caja blindada GUARDADA. Kerman contactado por el IC.",
    items: [
      ["t", "Casa del presidente (Shoreline): transcripción + flash de Elektronik → Prapor"],
      ["c", "⏱ 1–3 h → decir que SÍ leíste la transcripción"],
      ["t", "Caja blindada (detrás de la cabina) + nota de Kerman (asiento del piloto)"],
      ["t", "DECISIÓN: QUEDARTE LA CAJA (Just Business)"],
      ["t", "IC1 → hablar con Kerman"],
      ["c", "⏱ 2–6 h → Prapor → Kerman"]
    ],
    nota: "Guarda la transcripción: es evidencia menor (opcional)."
  },
  {
    fase: "Tour (Labs) + The Ticket",
    min: "Labs desbloqueado. Jammer conseguido y crafteo de la caja (25 h) LANZADO.",
    items: [
      ["t", "Pedir ayuda a Mechanic para abrir la caja"],
      ["t", "Labs access keycard → transit desde Streets (Klimova 16A) o Factory"],
      ["t", "Labs: oficina de dirección (O21), servidores, salida por drenaje (Tour)"],
      ["t", "Experimental signal jammer FIR (lab acristalado izq., R21 «Cat» o R16)"],
      ["c", "⏱ Craft caja blindada en Workbench 1: 25 h (con electricidad)"]
    ],
    nota: "Mantén combustible en el generador. Apunta a nivel 15 (mercadillo) cuanto antes."
  },
  {
    fase: "Accidental Witness",
    min: "Accidental Witness terminado: cinta «Audio tape with incriminating evidence» (evidencia 1).",
    items: [
      ["t", "Customs: nota en la puerta de Kozlov (dorm 110) + preguntar por Anastasia"],
      ["t", "Streets: apartamento del cómplice (llave Zmeisky 3), leer documentos y sobrevivir"],
      ["t", "Skier → Ragman → piso de Anastasia, buzón de Chekannaya 13, emboscada"],
      ["t", "Customs: bunkhouse de Reshala (llave)"],
      ["t", "Shoreline: escondite de Kozlov → cinta en el arriate"]
    ],
    nota: "Avanza la cadena del BTR entre raids."
  },
  {
    fase: "The Ticket",
    min: "Kerman ACEPTADO. Master keycard en tu poder y ≥30 min acumulados en Labs.",
    items: [
      ["t", "Desempaquetar la caja (Kruglov RFID, keycard de color, 2 Labs access, euros)"],
      ["t", "Leer el RFID card manual (Handbook)"],
      ["t", "Kerman: ACEPTAR su oferta (punto de no retorno)"],
      ["t", "Comprar Labs keycard (Black) con ≥2 usos"],
      ["t", "Labs: caja fuerte de Kruglov (R22) → master keycard + Blank RFID"],
      ["t", "Sobrevivir 30 min en total en Labs (el objetivo falla a propósito)"],
      ["c", "⏱ Mechanic: 6–12 h"]
    ],
    nota: "La Black keycard no gasta uso en la caja fuerte de Ms. A."
  },
  {
    fase: "The Ticket + Ms. A.",
    min: "Craft del Activated Kruglov's RFID LANZADO. Transcripción de Ms. A. conseguida (evidencia 2).",
    items: [
      ["t", "Mechanic: entregar 40 Physical Bitcoins → llave de Elektronik"],
      ["t", "Streets: piso de Elektronik (Klimova 14A), encriptador bajo la mesa"],
      ["c", "⏱ Craft Activated Kruglov's RFID en IC1: 23 h 30"],
      ["t", "Streets: llave Cardinal + Black keycard → caja fuerte → Transcript of conversation with Ms. A."]
    ],
    nota: "Compra los Bitcoins en el mercadillo: la granja es demasiado lenta."
  },
  {
    fase: "They Are Already Here",
    min: "TAAH avanzado hasta la llave de Arshavin (dañada). IC2 construido.",
    items: [
      ["t", "Activar: nota en Dorm 314 (Customs), marked rooms de Reserve, círculo de Woods o isla de Shoreline"],
      ["t", "Streets: piso de la víctima (cinta 1 y libro)"],
      ["t", "Mechanic → matar a un Cultist priest"],
      ["t", "Lighthouse: chalet + llave de Arshavin dañada"],
      ["t", "Woods: casa de los cultistas · Shoreline: reparar torre Sordi (Toolset)"],
      ["h", "IC2 (1 h)"]
    ],
    nota: "IC2 permite craftear Labs access, Blue Folders y UHF RFID Reader."
  },
  {
    fase: "The Ticket + TAAH",
    min: "Tarjeta pasada por el intercom y «sí» a Kerman. ARRS system specifications recibidas (evidencia 3).",
    items: [
      ["t", "Pasar el Activated Kruglov's RFID por el intercom del Terminal (Shoreline)"],
      ["t", "Kerman: ACEPTAR buscar trapos sucios de TerraGroup (2º punto de no retorno)"],
      ["c", "⏱ Craft Arshavin restaurada en IC1: 3 h 30"],
      ["t", "Interchange, estación ARRS: energía, refrigeración, flash, extraer"],
      ["t", "2ª raid: configuración de respaldo, recoger flash, extraer → Mechanic"],
      ["h", "Security 3 y Vents 3"]
    ],
    nota: ""
  },
  {
    fase: "Blue Fire + BTR",
    min: "Item #1156 specification (evidencia 4). The Price of Independence completada (BTR 0,4).",
    items: [
      ["t", "Activar: folleto EMERCOM (Woods/Interchange) → Mechanic"],
      ["t", "Streets: fragmento del dispositivo (LexOs zona cerrada o marked room Chekannaya 13) → Mechanic"],
      ["t", "Labs: plantar el hacking device en la sala de servidores"],
      ["t", "Nota de Item 1156 → oficina Rus Post (Streets) → llave del coche → especificación"],
      ["t", "Terminar la cadena del BTR hasta The Price of Independence"],
      ["h", "Generator 3 (16 h) y Workbench 3"]
    ],
    nota: "Karma Fence ≥ 2,5 (objetivo propuesto)."
  },
  {
    fase: "The Labyrinth + Hideout",
    min: "IC3 y Solar Power EN CONSTRUCCIÓN. Timer de Jaeger corriendo. The Unheard activado.",
    items: [
      ["t", "Shoreline: transit a The Labyrinth (sótano ala oeste del sanatorio, llave Knossos LLC)"],
      ["t", "Preguntar a los traders por la instalación"],
      ["c", "⏱ Jaeger: 12–24 h (2 Labrys keycards por correo)"],
      ["t", "The Unheard: nota en Streets (puesto de seguridad u oficina TerraGroup)"],
      ["h", "Lanzar IC3 (24 h)"],
      ["h", "Lanzar Solar Power 1 (72 h)"]
    ],
    nota: "Si se retrasa el Solar Power, se retrasa TODO el final."
  },
  {
    fase: "The Labyrinth + Unheard",
    min: "Labyrinth facility research report (evidencia 5). Craft del Hard drive printout lanzado.",
    items: [
      ["t", "Labyrinth: rastros BEAR, oficina cerrada (Observation room key), escuchar cinta → Jaeger"],
      ["t", "Shoreline: informe en la orilla junto al muelle (base del pilar)"],
      ["t", "Unheard: Labs (fax, documento zona contención, cintas A.P. 1 y 2 en R16)"],
      ["t", "Unheard: Factory (transport log) + coche de Rzhevsky → disco duro"],
      ["c", "⏱ Craft Hard drive printout: 5 h 30"]
    ],
    nota: ""
  },
  {
    fase: "The Unheard",
    min: "Fuel catalyst test report (evidencia 6). Flash de A.P. + 5.000.000 ₽ entregados a Mechanic.",
    items: [
      ["t", "Factory: sala de la TerraGroup storage keycard → Fuel catalyst test report"],
      ["t", "Sanatorio: habitación de A.P. → llave apartamento corporativo + Sliderkey"],
      ["c", "⏱ Descifrar Sliderkey en IC1: 5 h 30"],
      ["t", "Mechanic: 5.000.000 ₽ + flash"],
      ["c", "⏱ Elektronik: 1 h 30"],
      ["c", "⏱ Craft keycard VERDE de A.P.: 2 h 45"],
      ["t", "IC3 listo → empezar a entregar evidencias mayores a Kerman"]
    ],
    nota: "Las keycards azul y roja de A.P. son pistas falsas."
  },
  {
    fase: "The Unheard + Boreas",
    min: "Document mentioning the Warden (evidencia 7). Transporte al rompehielos organizado.",
    items: [
      ["t", "Streets: apartamento de A.P. (Cardinal) → habitación oculta → documento de The Warden"],
      ["t", "Boreas: señal de socorro (radio IC3) → Mechanic"],
      ["t", "Woods: reparar equipo de la torre (Toolset) → directiva Paradigm (Lighthouse, almacén norte)"],
      ["t", "Prapor: 3 military power filters FIR + fluido AMG-10"],
      ["t", "BTR: volver al hideout → volver al BTR → Mechanic"]
    ],
    nota: "Hovercraft: Sudak-Tudak marine repair kit, bengala verde y 2.400 €."
  },
  {
    fase: "Boreas",
    min: "En el rompehielos: compartimento C-1 abierto y discos duros recogidos.",
    items: [
      ["t", "Hovercraft (Shoreline o Lighthouse) → Icebreaker"],
      ["t", "Sala de máquinas (keycard en enfermería nivel 1) → SZ-1 → superestructura"],
      ["t", "Puerta con código del nivel 6 (científico + Mechanic)"],
      ["t", "Soplete BBQ-S43 (cocina nivel 3) → escotilla del puente → C-1 (keycard nivel 9)"],
      ["h", "Solar Power terminado"]
    ],
    nota: "Mejor en dúo: Black Division + The Wedge."
  },
  {
    fase: "Boreas + Kerman",
    min: "8 evidencias mayores ENTREGADAS y confirmadas → Alpha-1. Karma Fence ≥ 4,0.",
    items: [
      ["t", "Mechanic: discos + 3 Ultralink FIR + 4 Memento RAM FIR + 2 Gigachad FIR → archive data (evidencia 8)"],
      ["t", "Entregar a Kerman las evidencias que falten (8 en total)"],
      ["t", "Confirmar con Kerman → Secure container Alpha-1"],
      ["c", "⏱ Fence te contacta: 12–24 h"]
    ],
    nota: "Tras confirmar ya no se aceptan evidencias menores (opcionales)."
  },
  {
    fase: "Encargos de Fence",
    min: "Flash con los hash codes de Kerman recibido. Craft de la tarjeta final LANZADO.",
    items: [
      ["t", "Mantener karma Fence > 4,0 todo el rato"],
      ["t", "Woods: extraer por Friendship Bridge (co-op) SIN matar Scavs ni Goons"],
      ["t", "Reserve: extraer por Scav Lands (co-op) con las mismas reglas"],
      ["t", "BTR 0,4 → Fence → flash por correo"],
      ["c", "⏱ Craft Reprogrammed RFID (Kerman) en IC1: 5 h 30"]
    ],
    nota: "Lleva granadas de humo para atraer Scavs a la co-op."
  },
  {
    fase: "Colchón + preparación",
    min: "Tarjeta de Kerman + Alpha-1 en inventario de misión. ≥5 Blank RFID de reserva.",
    items: [
      ["t", "Recoger la tarjeta"],
      ["t", "Cerrar objetivos retrasados"],
      ["t", "Farmear Blank RFID (marked rooms, Scavs, bosses, despacho de Kruglov)"],
      ["t", "Preparar kit de Terminal (Toolset, meds, munición)"]
    ],
    nota: "Cada intento fallido = 1 Blank RFID + 5 h 30 de crafteo."
  }
];

window.DATA.es.TERMINAL = {
  fase: "Terminal",
  items: [
    "Intercom de Shoreline entre 21:00 y 06:00 (hora del juego), sin arma en la mano",
    "Alpha-1 en el inventario de misión",
    "Armería (llave en soldados muertos o en la mesa) → equipo + Alpha-1",
    "Keycard Black Division: caja de armas sobre el cajero volcado (edificio MS)",
    "Edificio admin (D3) → puerta con la keycard",
    "Puerta del depósito: SZ-1 o Strength élite",
    "Solo: panel 9 o 10 (con Toolset) → vaciar estación de bombeo → llave del muelle",
    "Puerta del muelle → 3 min hasta la lancha Zubr"
  ],
  nota: "Si falla: nueva tarjeta (5 h 30 + 1 Blank RFID). Si mueres con el Alpha-1 te mandan otro por correo."
};

window.DATA.es.EVIDENCIAS = [
  ["Audio tape with incriminating evidence", "Accidental Witness"],
  ["Transcript of conversation with Ms. A.", "—"],
  ["ARRS system specifications", "They Are Already Here"],
  ["Item #1156 specification", "Blue Fire"],
  ["Labyrinth facility research report", "The Labyrinth"],
  ["Fuel catalyst test report", "The Unheard"],
  ["Document mentioning the Warden", "The Unheard"],
  ["Icebreaker archive data", "Boreas"]
];

window.DATA.es.TIMERS = [
  ["G-Wagon → Prapor", "30 min"],
  ["Objetos → Prapor", "3–5 h"],
  ["Transcripción → Prapor", "1–3 h"],
  ["Kerman te contacta", "2–6 h"],
  ["Abrir caja blindada (WB1)", "25 h"],
  ["Mechanic (encriptador)", "6–12 h"],
  ["Activated Kruglov's RFID (IC1)", "23 h 30"],
  ["Fence tras confirmar evidencias", "12–24 h"],
  ["Tarjeta final Kerman (IC1)", "5 h 30"],
  ["IC1 / IC2 / IC3", "0 / 1 h / 24 h"],
  ["Generator 3", "16 h"],
  ["Solar Power 1", "72 h"],
  ["Jaeger (Labrys keycards)", "12–24 h"],
  ["Hard drive printout (IC1)", "5 h 30"],
  ["Descifrar Sliderkey (IC1)", "5 h 30"],
  ["Elektronik (Unheard)", "1 h 30"],
  ["Keycard verde A.P. (IC1)", "2 h 45"],
  ["Arshavin restaurada (IC1)", "3 h 30"],
  ["Terminal: ventana horaria", "21:00–06:00"],
  ["Muelle → lancha Zubr", "3 min"]
];
