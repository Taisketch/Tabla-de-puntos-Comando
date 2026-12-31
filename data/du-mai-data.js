/* ===================== DU MAI (28 puntos · Vaso Gobernador) ===================== */
/* Añade los 28 puntos completos de Du Mai (Du-1 a Du-28) y la definición estructurada de
   window.EXTRAORDINARY_VESSELS.Du. */

window.POINT_DETAILS = window.POINT_DETAILS || {};

Object.assign(window.POINT_DETAILS, {
  'Du-1': {
    name: 'Chángqiáng',
    spanish: 'Largo y Fuerte',
    chinese: '長強',
    clinicalKey: '<b>Luo del Du Mai</b> (Gran Luo) y cruce con <em>Ren Mai, Riñón y Vesícula Biliar</em>. Punto cardinal para <em>hemorroides, prolapso rectal, diarrea</em> y trastornos del Shen/epilepsia.',
    locationSteps: [
      'Colocar al paciente en decúbito prono o lateral con las rodillas flexionadas.',
      'Localizar la <b>punta del cóccix</b> y el <b>ano</b>.',
      'El punto se aloja en el <b>punto medio</b> entre la punta del cóccix y el ano, pegado al hueso.'
    ],
    indications: [
      'Hemorroides, fisura anal, sangrado rectal',
      'Prolapso rectal, diarrea, estreñimiento',
      'Dolor sacrococcígeo y lumbar bajo',
      'Epilepsia, manía, trastornos del Shen',
      'Retención urinaria, enuresis, dolor genital'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Oblicua ligeramente superior siguiendo la cara anterior del cóccix (evitar perforar el recto)',
      moxa: 'Permitida (muy útil en prolapso y frío)',
      deqi: 'Distensión local profunda alrededor del sacro/ano'
    },
    combinations: [
      { points: ['Du-1', 'V-57'], use: 'Hemorroides dolorosas o sangrantes y prolapso rectal' },
      { points: ['Du-1', 'Du-20'], use: 'Prolapso rectal o uterino (eje polar inferior-superior)' },
      { points: ['Du-1', 'V-20'], use: 'Diarrea crónica con hundimiento del Qi' }
    ],
    clinicalNote: '<b>Precaución anatómica:</b> mantener la dirección paralela al cóccix para evitar el recto. Como Gran Luo del Du Mai, el <em>Lingshu</em> afirma: en exceso produce rigidez de la columna; en deficiencia, pesadez y temblor de la cabeza.',
    nameOrigin: {
      chars: [
        { char: '長', pinyin: 'cháng', meaning: 'largo, prolongado, duradero' },
        { char: '強', pinyin: 'qiáng', meaning: 'fuerte, vigoroso, firme' }
      ],
      explanation: 'Refleja tanto el largo recorrido de la columna vertebral que el Du Mai asciende con fuerza como la firmeza que el vaso aporta al Yang, al ano y a la médula espinal.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Luo del Du Mai (大络)', 'Cruce con Ren Mai, Riñón y VB'],
    location: 'En la línea media posterior, en el punto medio entre la punta del cóccix y el ano.',
    functions: [
      {
        title: 'Gran Luo del Du Mai · nutre la columna y el cerebro',
        text: 'Según Deadman, desde Du-1 el gran colateral del Du Mai asciende flanqueando la columna hasta la nuca y la cabeza. Explica por qué un punto coccígeo trata tanto rigidez espinal como pesadez cefálica, epilepsia y manía.'
      },
      {
        title: 'Beneficia el ano y el recto (acción principal)',
        text: 'Punto local más importante para hemorroides (sangrantes o dolorosas; excelente con V-57), fisura anal, prolapso rectal (con Du-20 y moxa), diarrea crónica y estreñimiento.'
      },
      {
        title: 'Drena Humedad-Calor y fortalece el suelo pélvico',
        text: 'Regula los orificios inferiores en retención urinaria, enuresis, emisión seminal y dolor sacrococcígeo.'
      },
      {
        title: 'Calma el Shen · epilepsia y trastornos mentales',
        text: 'Al abrir el colateral Yang hacia el cerebro, dispersa Flema-Calor en epilepsia, manía y convulsiones.'
      },
      {
        title: 'Diferencial en el canal · Du-1 vs. Du-2 y Ren-1',
        text: 'Elige Du-1 para hemorroides, prolapso rectal, cóccix y epilepsia; frente a Du-2 (hiato sacro, más enfocado en rigidez lumbar/ciática y menstruación) y Ren-1 (en el periné anterior, más orientado a ahogamiento y patología genitourinaria).'
      }
    ]
  },

  'Du-2': {
    name: 'Yāoshū',
    spanish: 'Asentimiento Lumbar',
    chinese: '腰俞',
    clinicalKey: 'En el <b>hiato sacro</b> (unión sacrococcígea). Punto clave para <em>dolor lumbosacro, rigidez espinal, ciática, hemorroides</em> y frío en el Jiao Inferior.',
    locationSteps: [
      'Localizar el extremo superior del pliegue interglúteo en decúbito prono.',
      'Palpar hacia arriba desde el cóccix hasta percibir una depresión en forma de «V» invertida: el <b>hiato del sacro</b>.'
    ],
    indications: [
      'Dolor y rigidez lumbosacra, ciática',
      'Atrofia o debilidad de las piernas (síndrome Wei)',
      'Hemorroides, estreñimiento, diarrea',
      'Menstruación irregular, amenorrea, leucorrea',
      'Epilepsia y rigidez espinal'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Oblicua ligeramente superior (evitar penetrar profundamente en el canal sacro)',
      moxa: 'Permitida (excelente en vacío-frío lumbar)',
      deqi: 'Distensión local irradiada al sacro o muslo posterior'
    },
    combinations: [
      { points: ['Du-2', 'V-40'], use: 'Dolor lumbosacro agudo o crónico con ciática' },
      { points: ['Du-2', 'V-23'], use: 'Debilidad lumbar y frío en el Jiao Inferior' },
      { points: ['Du-2', 'Du-1'], use: 'Hemorroides y dolor coccígeo-sacro' }
    ],
    clinicalNote: '<b>Precaución:</b> la punción sobre el hiato sacro debe ser superficial y oblicua superior. Muy eficaz con <b>moxa</b> en dolor lumbar crónico que empeora con frío o humedad.',
    nameOrigin: {
      chars: [
        { char: '腰', pinyin: 'yāo', meaning: 'región lumbar, cintura' },
        { char: '俞', pinyin: 'shū', meaning: 'transporte, asentimiento, puerta energética' }
      ],
      explanation: 'Nombra el «Punto de Asentimiento de la Región Lumbar»: la puerta ósea del sacro por donde el Yang del Du Mai se infunde en toda la espalda baja.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Punto local sacro'],
    location: 'En la línea media posterior, en el hiato del sacro.',
    functions: [
      {
        title: 'Fortalece y desbloquea la zona lumbosacra',
        text: 'Relaja los tendones del sacro y el canal de la Vejiga: dolor lumbosacro, dificultad para agacharse, ciática y debilidad o entumecimiento de miembros inferiores (combinar con V-40 o V-23).'
      },
      {
        title: 'Beneficia el Jiao Inferior · ano y útero',
        text: 'Trata hemorroides, diarrea, estreñimiento, amenorrea y menstruación irregular por Frío-Humedad estancada en la pelvis.'
      },
      {
        title: 'Disipa Viento-Frío y calma la columna en epilepsia',
        text: 'Apoya la regulación del Du Mai en rigidez opistotónica de la espalda y crisis epilépticas.'
      },
      {
        title: 'Diferencial en el canal · Du-2 vs. Du-1 y Du-3',
        text: 'Elige Du-2 para dolor sacro, hiato sacro y ciática baja; frente a Du-1 (hemorroides y prolapso rectal) y Du-3 (en L4–L5, más específico para lumbalgia baja y vacío de Yang renal).'
      }
    ]
  },

  'Du-3': {
    name: 'Yāoyángguān',
    spanish: 'Barrera del Yang Lumbar',
    chinese: '腰陽關',
    clinicalKey: 'Bajo la apófisis espinosa de <b>L4</b> (al nivel de la cresta ilíaca). Punto esencial para <em>lumbalgia baja, ciática y frío-debilidad de las piernas</em> por vacío de Yang.',
    locationSteps: [
      'Trazar una línea horizontal entre los bordes superiores de ambas <b>crestas ilíacas</b> (cruza L4).',
      'Palpar la depresión inmediatamente <b>debajo de la apófisis espinosa de L4</b> (entre L4 y L5).',
      'Queda al mismo nivel que V-25 (Dàchángshū, 1,5 cun lateral).'
    ],
    indications: [
      'Lumbalgia aguda y crónica, ciática',
      'Debilidad, frío o entumecimiento de piernas y rodillas',
      'Emisión seminal, impotencia, leucorrea',
      'Menstruación irregular por frío en el útero',
      'Estreñimiento o diarrea crónica'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Oblicua ligeramente superior entre las apófisis espinosas',
      moxa: '<em>Muy recomendada</em> (recalienta la barrera del Yang)',
      deqi: 'Distensión local irradiada hacia la zona lumbar o glúteos'
    },
    combinations: [
      { points: ['Du-3', 'V-25'], use: 'Lumbalgia baja en L4 con irradiación ciática' },
      { points: ['Du-3', 'VB-30'], use: 'Ciática y debilidad de cadera/pierna' },
      { points: ['Du-3', 'Du-4'], use: 'Reforzar el Yang lumbar en vacío-frío' }
    ],
    clinicalNote: '<b>Precaución:</b> punzar oblicuo ascendente entre L4 y L5 sin profundizar en el canal espinal. Excelente con <b>moxa</b> para lumbalgia que mejora con calor y empeora en días fríos o húmedos.',
    nameOrigin: {
      chars: [
        { char: '腰', pinyin: 'yāo', meaning: 'lumbar, cintura' },
        { char: '陽', pinyin: 'yáng', meaning: 'yang, calor, vitalidad' },
        { char: '關', pinyin: 'guān', meaning: 'barrera, paso, puerta estratégica' }
      ],
      explanation: 'Es la «Barrera del Yang Lumbar», paralela en nombre a Xīyángguān (VB-33, en la rodilla). Guarda el paso del Yang Qi entre la pelvis y la columna lumbar.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Punto clave lumbar'],
    location: 'En la línea media posterior, en la depresión inferior a la apófisis espinosa de la 4.ª vértebra lumbar (L4).',
    functions: [
      {
        title: 'Disipa Frío y Humedad en la columna lumbar baja',
        text: 'Según Deadman, Du-3 se ubica en la zona mecánica de mayor carga (L4–L5), donde suelen converger Frío-Humedad y estancamiento en lumbalgias crónicas y hernias discales. Con moxa libera y calienta la barrera lumbar.'
      },
      {
        title: 'Fortalece las piernas y trata la ciática',
        text: 'Desbloquea el paso del Yang hacia los miembros inferiores: ciática, entumecimiento, frío y debilidad de rodillas y piernas (combinar con VB-30 o V-40).'
      },
      {
        title: 'Calienta el Jiao Inferior · esfera reproductiva',
        text: 'Apoya a Du-4 en emisión seminal, impotencia, leucorrea clara y menstruación irregular por frío en el útero.'
      },
      {
        title: 'Diferencial en el canal · Du-3 vs. Du-4 y Du-2',
        text: 'Elige Du-3 como punto más local y musculoesquelético para lumbalgia L4–L5, hernia discal baja y ciática; frente a Du-4 (en L2, raíz profunda del fuego <em>Mìngmén</em> y Yang sistémico) y Du-2 (hiato sacro).'
      }
    ]
  },

  'Du-4': {
    name: 'Mìngmén',
    spanish: 'Puerta de la Vida',
    chinese: '命門',
    clinicalKey: '<b>Raíz del Fuego Vital (Mìngmén)</b> entre las apófisis espinosas de <b>L2 y L3</b>, flanqueado por V-23. Gran punto para <em>tonificar el Yang del Riñón, el Jing y la columna lumbar</em>.',
    locationSteps: [
      'Subir dos vértebras desde L4 (línea de crestas ilíacas) hasta localizar la apófisis espinosa de <b>L2</b>.',
      'El punto se aloja en la depresión inmediatamente <b>inferior a L2</b>, en la línea media posterior.',
      'Queda exactamente a la altura del ombligo (Ren-8) por delante y flanqueado por V-23 (1,5 cun lateral).'
    ],
    indications: [
      'Deficiencia de Yang del Riñón (frío intenso, agotamiento)',
      'Lumbago crónico con frío y debilidad de rodillas',
      'Impotencia, emisión seminal, infertilidad, libido baja',
      'Diarrea matutina («del quinto canto del gallo»)',
      'Enuresis, micción frecuente nocturna, edema',
      'Leucorrea clara, frío en el útero, prolapsos'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Oblicua ligeramente superior entre L2 y L3',
      moxa: '<em>Muy recomendada</em> (la gran caldera del Yang renal)',
      deqi: 'Calor o distensión profunda irradiada a ambos riñones y cintura'
    },
    combinations: [
      { points: ['Du-4', 'V-23'], use: 'Tonificar poderosamente el Yang y el Jing del Riñón' },
      { points: ['Du-4', 'Ren-4'], use: 'Reconstruir el fuego vital y tratar impotencia/infertilidad' },
      { points: ['Du-4', 'Ren-8'], use: 'Diarrea matutina y vacío extremo de Yang (eje frontal-dorsal)' }
    ],
    clinicalNote: '<b>Precaución:</b> punción oblicua ligeramente ascendente sin profundizar en el canal espinal. Clásicamente se evita excesiva dispersión en pacientes jóvenes sanos con Calor: su vocación suprema es <b>nutrir y calentar el fuego del Riñón</b>.',
    nameOrigin: {
      chars: [
        { char: '命', pinyin: 'mìng', meaning: 'vida, destino, mandato vital' },
        { char: '門', pinyin: 'mén', meaning: 'puerta, portal' }
      ],
      explanation: 'Mìngmén es la «Puerta de la Vida»: el hogar del Fuego Ministerial entre ambos riñones. Desde aquí brota la chispa del Yuan Qi que calienta el Bazo, anima el crecimiento y sostiene la reproducción durante toda la existencia.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Puerta de la Vida (Mìngmén)', 'Eje central del Yang renal'],
    location: 'En la línea media posterior, en la depresión inferior a la apófisis espinosa de la 2.ª vértebra lumbar (L2).',
    functions: [
      {
        title: 'Calienta y tonifica el Yang del Riñón (acción principal)',
        text: 'Según Deadman, al situarse entre ambos Shènshū (V-23) en el opuesto dorsal exacto del ombligo (Ren-8), Du-4 es el acceso más directo al fuego Mìngmén. Reconstruye el Yang en frío corporal, manos y pies helados, fatiga crónica y agotamiento vital (especialmente con moxa).'
      },
      {
        title: 'Consolida el Jing · reproducción y fertilidad',
        text: 'Resuelve impotencia, emisión seminal, eyaculación precoz, infertilidad por vacío de Yang, frío uterino y leucorrea acuosa (potenciado con Ren-4 y V-23).'
      },
      {
        title: 'Fortalece la columna lumbar y los huesos',
        text: 'El Riñón reside en la cintura: Du-4 alivia el lumbago sordo y frío, la rigidez espinal y la debilidad de rodillas y piernas.'
      },
      {
        title: 'Calienta el Bazo y consolida el Jiao Inferior',
        text: 'Cuando el fuego renal no calienta la Tierra aparecen diarrea matutina («del gallo»), enuresis, nicturia y edema crónico. Du-4 enciende la raíz de esa caldera digestiva y urinaria.'
      },
      {
        title: 'Diferencial en el canal · Du-4 vs. Du-3 y V-23',
        text: 'Elige Du-4 para vacío profundo de Yang renal, frío sistémico, fertilidad y diarrea matutina (gran punto de moxa); frente a Du-3 (en L4, más focalizado en dolor lumbar mecánico y ciática) y V-23 (en L2 lateral, que equilibra tanto el Yin como el Yang del Riñón).'
      }
    ]
  },

  'Du-5': {
    name: 'Xuánshū',
    spanish: 'Pivote Suspendido',
    chinese: '懸樞',
    clinicalKey: 'Bajo la apófisis espinosa de <b>L1</b>, al nivel de V-22. Enlaza el Jiao Medio con el Inferior: <em>diarrea, indigestión, dolor lumbar y rigidez espinal</em>.',
    locationSteps: [
      'Subir una vértebra por encima de Du-4 (L2) hasta palpar la apófisis espinosa de <b>L1</b>.',
      'El punto se aloja en la depresión inmediatamente <b>inferior a L1</b>, en la línea media posterior.'
    ],
    indications: [
      'Dolor y rigidez lumbar alta (L1–L2)',
      'Diarrea, indigestión, comida no digerida en heces',
      'Dolor abdominal, borborigmos, disentería',
      'Prolapso o debilidad abdominal'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Oblicua ligeramente superior entre apófisis espinosas',
      moxa: 'Permitida',
      deqi: 'Distensión local en la charnela dorsolumbar'
    },
    combinations: [
      { points: ['Du-5', 'V-22'], use: 'Trastornos digestivos/líquidos y lumbago en L1' },
      { points: ['Du-5', 'E-36'], use: 'Diarrea crónica y debilidad del Jiao Medio' },
      { points: ['Du-5', 'Du-4'], use: 'Rigidez y dolor lumbar por vacío de Yang' }
    ],
    clinicalNote: '<b>Precaución:</b> punción oblicua ligeramente superior. Su ubicación en la bisagra L1 explica su uso doble en <b>dolor lumbar alto</b> y <b>diarrea crónica</b>.',
    nameOrigin: {
      chars: [
        { char: '懸', pinyin: 'xuán', meaning: 'suspendido, colgado' },
        { char: '樞', pinyin: 'shū', meaning: 'pivote, bisagra' }
      ],
      explanation: 'Al inclinarse o estirarse, la vértebra L1 actúa como un «pivote suspendido» entre la rigidez dorsal y la movilidad lumbar, y energéticamente entre el Jiao Medio y el Inferior.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Bisagra dorsolumbar'],
    location: 'En la línea media posterior, en la depresión inferior a la apófisis espinosa de la 1.ª vértebra lumbar (L1).',
    functions: [
      {
        title: 'Fortalece la columna en la bisagra L1–L2',
        text: 'Alivia rigidez y dolor lumbar alto con dificultad para girar o extender la espalda.'
      },
      {
        title: 'Armoniza el Jiao Medio y detiene la diarrea',
        text: 'Por su correspondencia segmentaria con V-22 (San Jiao), trata diarrea crónica, indigestión, alimentos no digeridos y dolor abdominal.'
      },
      {
        title: 'Calienta el Qi de la línea media',
        text: 'Con moxibustión suave apoya el ascenso del Yang en debilidad digestiva y sensación de frío lumbar alto.'
      },
      {
        title: 'Diferencial en el canal · Du-5 vs. Du-4 y Du-6',
        text: 'Elige Du-5 para dolor en L1 con diarrea o borborigmos; frente a Du-4 (L2, raíz sistémica del Yang y fertilidad) y Du-6 (T11, enfocado en Bazo, ictericia y humedad digestiva).'
      }
    ]
  },

  'Du-6': {
    name: 'Jǐzhōng',
    spanish: 'Centro de la Columna',
    chinese: '脊中',
    clinicalKey: 'Bajo la apófisis espinosa de <b>T11</b>, al nivel de V-20 (Bazo). Trata <em>diarrea, ictericia, prolapso rectal, hemorroides</em> y dolor de la columna media. <b>Cautela clásica con moxa.</b>',
    locationSteps: [
      'Palpar el ángulo inferior de la escápula (nivel T7) y bajar cuatro cuerpos vertebrales hasta <b>T11</b>.',
      'El punto se aloja en la depresión inmediatamente <b>inferior a T11</b>, en la línea media posterior.'
    ],
    indications: [
      'Ictericia, diarrea, distensión abdominal, indigestión',
      'Prolapso rectal, hemorroides, sangre en heces',
      'Dolor y rigidez de la columna torácica baja',
      'Epilepsia (sobre todo infantil)'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Oblicua ligeramente superior entre apófisis espinosas',
      moxa: '<b>Cautela clásica</b> (varios textos desaconsejan moxa directa)',
      deqi: 'Distensión local dorsal baja'
    },
    combinations: [
      { points: ['Du-6', 'V-20'], use: 'Debilidad digestiva, diarrea e ictericia' },
      { points: ['Du-6', 'Du-1'], use: 'Prolapso rectal y hemorroides' },
      { points: ['Du-6', 'V-40'], use: 'Dolor y rigidez dorsal baja' }
    ],
    clinicalNote: '<b>⚠ Cautela clásica:</b> el <em>Clásico Sistemático</em> advierte evitar la moxibustión en Du-6 (en la práctica moderna se reserva principalmente a punción oblicua superficial).',
    nameOrigin: {
      chars: [
        { char: '脊', pinyin: 'jǐ', meaning: 'columna vertebral, espina dorsal' },
        { char: '中', pinyin: 'zhōng', meaning: 'centro, medio' }
      ],
      explanation: 'Marca aproximadamente el «centro» vertical de la columna vertebral y del tronco, alineado con el Bazo (T11) que gobierna el centro del organismo.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Punto espinal dorsal bajo (nivel Bazo)'],
    location: 'En la línea media posterior, en la depresión inferior a la apófisis espinosa de la 11.ª vértebra dorsal (T11).',
    functions: [
      {
        title: 'Fortalece el Bazo · correspondencia con V-20 (T11)',
        text: 'Según Deadman, su alineación con el Shu Dorsal del Bazo explica su utilidad en diarrea, heces blandas, distensión abdominal, pérdida de apetito e ictericia por Humedad.'
      },
      {
        title: 'Beneficia el recto y controla prolapsos',
        text: 'Sostiene el Qi ascendente en prolapso rectal, hemorroides y sangre en heces (combinar con Du-1 o Du-20).'
      },
      {
        title: 'Alivia la columna y calma el Shen en epilepsia',
        text: 'Libera rigidez de la espalda baja-media y actúa como punto espinal auxiliar en epilepsia.'
      },
      {
        title: 'Diferencial en el canal · Du-6 vs. Du-7 y Du-8',
        text: 'Elige Du-6 cuando el dolor dorsal T11 se asocia a Bazo, diarrea, ictericia o prolapso rectal; frente a Du-7 (T10, centrado en Vesícula Biliar y plenitud costal) y Du-8 (T9, espasmos, Hígado y epilepsia).'
      }
    ]
  },

  'Du-7': {
    name: 'Zhōngshū',
    spanish: 'Pivote Central',
    chinese: '中樞',
    clinicalKey: 'Bajo la apófisis espinosa de <b>T10</b>, flanqueado por V-19 (Vesícula Biliar). Útil en <em>plenitud abdominal, dolor dorsal medio, falta de apetito e ictericia</em>.',
    locationSteps: [
      'Partir del ángulo inferior de la escápula (T7) y bajar tres cuerpos vertebrales hasta <b>T10</b>.',
      'Localizar la depresión inmediatamente <b>inferior a T10</b>, en la línea media posterior.'
    ],
    indications: [
      'Dolor epigástrico y plenitud abdominal',
      'Falta de apetito, vómitos, ictericia',
      'Dolor y rigidez en la espalda media y lumbar',
      'Visión borrosa, fatiga visual'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Oblicua ligeramente superior entre apófisis espinosas',
      moxa: 'Permitida',
      deqi: 'Distensión local dorsal'
    },
    combinations: [
      { points: ['Du-7', 'V-19'], use: 'Ictericia y trastornos hepatobiliares' },
      { points: ['Du-7', 'V-21'], use: 'Dolor epigástrico y falta de apetito' },
      { points: ['Du-7', 'H-3'], use: 'Rigidez costal y estancamiento hepático' }
    ],
    clinicalNote: '<b>Precaución:</b> punción oblicua ligeramente ascendente. Como Du-6 se sitúa en T11 y Du-8 en T9, Du-7 completa la transición dorsal entre el <b>Hígado, la Vesícula Biliar y el Bazo</b>.',
    nameOrigin: {
      chars: [
        { char: '中', pinyin: 'zhōng', meaning: 'central, medio' },
        { char: '樞', pinyin: 'shū', meaning: 'pivote, eje, bisagra' }
      ],
      explanation: 'Es el «Pivote Central» de la columna torácica baja, en correspondencia con la Vesícula Biliar —el pivote del Shaoyang— y con el Jiao Medio.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Punto espinal dorsal (nivel VB)'],
    location: 'En la línea media posterior, en la depresión inferior a la apófisis espinosa de la 10.ª vértebra dorsal (T10).',
    functions: [
      {
        title: 'Armoniza el Jiao Medio y la Vesícula Biliar (T10)',
        text: 'Por su vecindad con V-19 (Dǎnshū), trata plenitud epigástrica, falta de apetito, vómitos, ictericia y sensación de pesadez en el costado.'
      },
      {
        title: 'Desbloquea la columna media y la rigidez lumbar',
        text: 'Alivia dolor dorsal y tensión paravertebral que limita la flexión o rotación del tronco.'
      },
      {
        title: 'Apoya la claridad visual',
        text: 'De forma refleja con el eje Hígado-VB, se usa clásicamente como punto auxiliar en visión borrosa.'
      },
      {
        title: 'Diferencial en el canal · Du-7 vs. Du-8 y Du-9',
        text: 'Elige Du-7 para molestia dorsal T10 ligada a VB/estómago; frente a Du-8 (T9, espasmos tendinosos y epilepsia) y Du-9 (T7, punto mayor de Humedad-Calor, ictericia y diafragma).'
      }
    ]
  },

  'Du-8': {
    name: 'Jīnsuō',
    spanish: 'Contracción del Tendón',
    chinese: '筋縮',
    clinicalKey: 'Bajo la apófisis espinosa de <b>T9</b>, flanqueado por V-18 (Hígado). Especialista en <em>espasmos, contracturas, epilepsia y rigidez espinal</em> al relajar los tendones del Hígado.',
    locationSteps: [
      'Identificar el ángulo inferior de la escápula (nivel T7) y bajar dos cuerpos vertebrales hasta <b>T9</b>.',
      'El punto se aloja en la depresión inmediatamente <b>inferior a T9</b>, en la línea media posterior.'
    ],
    indications: [
      'Epilepsia, convulsiones, espasmos y tics',
      'Rigidez y contracción de la columna vertebral',
      'Manía, agitación, insomnio, irritabilidad',
      'Dolor epigástrico y de hipocondrio (Hígado)'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Oblicua ligeramente superior entre apófisis espinosas',
      moxa: 'Permitida',
      deqi: 'Distensión local dorsal media'
    },
    combinations: [
      { points: ['Du-8', 'V-18'], use: 'Epilepsia, espasmos y desarmonía del Hígado' },
      { points: ['Du-8', 'VB-34'], use: 'Contracturas y rigidez tendinosa generalizada' },
      { points: ['Du-8', 'Du-20'], use: 'Viento interno con convulsiones o agitación' }
    ],
    clinicalNote: '<b>Precaución:</b> punción oblicua ligeramente ascendente. Su alineación con <b>V-18 (Gānshū)</b> explica con total claridad por qué un punto de la espalda trata <em>«contracciones del tendón»</em> y epilepsia.',
    nameOrigin: {
      chars: [
        { char: '筋', pinyin: 'jīn', meaning: 'tendón, músculo, ligamento' },
        { char: '縮', pinyin: 'suō', meaning: 'contracción, espasmo, encogimiento' }
      ],
      explanation: 'Al estar flanqueado por V-18 (Shu del Hígado, órgano que gobierna los tendones), Du-8 lleva el nombre literal de la patología que corrige: las contracturas y espasmos del Viento interno.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Punto clave de tendones y Viento (nivel Hígado)'],
    location: 'En la línea media posterior, en la depresión inferior a la apófisis espinosa de la 9.ª vértebra dorsal (T9).',
    functions: [
      {
        title: 'Extingue Viento interno y relaja los tendones (T9)',
        text: 'Según Deadman, su alineación directa con V-18 (Hígado) lo convierte en el gran punto espinal para epilepsia, convulsiones, opistótonos, tics y contracturas musculares (sinergia con VB-34).'
      },
      {
        title: 'Desbloquea la columna dorsal media',
        text: 'Alivia rigidez dorsal, dolor punzante entre los hombros y dificultad para enderezar la espalda.'
      },
      {
        title: 'Calma el Shen y libera el Qi hepático',
        text: 'Indicado en manía, agitación, insomnio y dolor gástrico o costal por estancamiento de Hígado.'
      },
      {
        title: 'Diferencial en el canal · Du-8 vs. Du-9 y Du-11',
        text: 'Elige Du-8 cuando lideran los espasmos tendinosos, la epilepsia y la rigidez dorsal con raíz hepática; frente a Du-9 (T7, Humedad-Calor, ictericia y diafragma) y Du-11 (T5, Corazón y Shen).'
      }
    ]
  },

  'Du-9': {
    name: 'Zhìyáng',
    spanish: 'Llegada del Yang',
    chinese: '至陽',
    clinicalKey: 'Bajo la apófisis espinosa de <b>T7</b> (nivel exacto del <em>ángulo inferior de la escápula</em>). Punto cardinal para <em>ictericia por Humedad-Calor, opresión torácica/diafragmática y tos</em>.',
    locationSteps: [
      'Con el paciente sentado o prono con brazos relajados, localizar los <b>ángulos inferiores de ambas escápulas</b>.',
      'Trazar una línea horizontal entre ambos ángulos: cruza exactamente la apófisis espinosa de <b>T7</b>.',
      'El punto se aloja en la depresión inmediatamente <b>inferior a T7</b>, en la línea media posterior.'
    ],
    indications: [
      'Ictericia (aguda y crónica, Humedad-Calor)',
      'Dolor y opresión en el pecho, angina, palpitaciones',
      'Tos, asma, disnea, plenitud del diafragma',
      'Dolor dorsal medio y rigidez escapular',
      'Falta de apetito, pesadez corporal, fiebres alternas'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Oblicua ligeramente superior entre apófisis espinosas',
      moxa: 'Permitida',
      deqi: 'Distensión dorsal irradiada al pecho o hipocondrio'
    },
    combinations: [
      { points: ['Du-9', 'VB-34'], use: 'Ictericia, colecistitis y Humedad-Calor hepatobiliar' },
      { points: ['Du-9', 'Pc-6'], use: 'Opresión torácica, angina y constricción diafragmática' },
      { points: ['Du-9', 'V-17'], use: 'Hipo, reflujo y estasis en el nivel del diafragma (T7)' }
    ],
    clinicalNote: '<b>Precaución:</b> punción oblicua ligeramente ascendente. Como referencia ósea (T7 = ángulo inferior escapular), es el punto más fácil de localizar de toda la columna dorsal y un recurso de primera línea para <b>ictericia y pecho cerrado</b>.',
    nameOrigin: {
      chars: [
        { char: '至', pinyin: 'zhì', meaning: 'llegar, alcanzar, culminar' },
        { char: '陽', pinyin: 'yáng', meaning: 'yang, luz, calor' }
      ],
      explanation: 'Marca la frontera exacta donde el Yang del tronco inferior alcanza la bóveda superior (tórax y diafragma, donde residen Corazón y Pulmón): la «Llegada del Yang» sobre el nivel de T7.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Punto mayor del diafragma e ictericia'],
    location: 'En la línea media posterior, en la depresión inferior a la apófisis espinosa de la 7.ª vértebra dorsal (T7), al nivel del ángulo inferior de la escápula.',
    functions: [
      {
        title: 'Regula el diafragma y el tórax · nivel T7 (V-17)',
        text: 'Deadman resalta que T7 es el nivel del diafragma y de V-17 (Géshū). Por eso Du-9 abre la constricción del pecho, alivia la angina, calma la disnea/asma y libera el estancamiento que oprime el centro torácico.'
      },
      {
        title: 'Drena Humedad-Calor · punto cardinal de la ictericia',
        text: 'Uno de los puntos empíricos y clásicos más importantes para la ictericia (tanto Yang/brillante como Yin/oscura con moxa), la colecistitis y la plenitud abdominal con pesadez (combinar con VB-34).'
      },
      {
        title: 'Alivia la columna dorsal media',
        text: 'Trata rigidez, dolor interescapular y pesadez entre los hombros, así como escalofríos y fiebres alternas.'
      },
      {
        title: 'Diferencial en el canal · Du-9 vs. Du-10 y Du-11',
        text: 'Elige Du-9 para ictericia, Humedad-Calor, diafragma cerrado y angina dorsal en T7; frente a Du-10 (T6, más centrado en tos/asma y forúnculos) y Du-11 (T5, Corazón y Shen).'
      }
    ]
  },

  'Du-10': {
    name: 'Língtái',
    spanish: 'Torre del Espíritu',
    chinese: '靈台',
    clinicalKey: 'Bajo la apófisis espinosa de <b>T6</b>. Útil para <em>tos, asma, dolor dorsal y forúnculos/abscesos tóxicos</em> (acceso clásico de Calor tóxico).',
    locationSteps: [
      'Localizar primero Du-9 (bajo T7, altura del ángulo inferior de la escápula).',
      'Subir una vértebra hasta la depresión inmediatamente <b>inferior a T6</b>.'
    ],
    indications: [
      'Tos, asma, disnea',
      'Forúnculos, carbuncos, abscesos por Calor tóxico',
      'Dolor y rigidez en la espalda media y cuello',
      'Malestar epigástrico y plenitud torácica'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Oblicua ligeramente superior entre apófisis espinosas',
      moxa: 'Permitida',
      deqi: 'Distensión local dorsal'
    },
    combinations: [
      { points: ['Du-10', 'IG-11'], use: 'Forúnculos, abscesos y Calor tóxico cutáneo' },
      { points: ['Du-10', 'V-13'], use: 'Tos y asma con calor dorsal' },
      { points: ['Du-10', 'Du-12'], use: 'Dolor dorsal alto y congestión pulmonar' }
    ],
    clinicalNote: '<b>Precaución:</b> punción oblicua ligeramente superior. Muchos textos clínicos modernos señalan su valor singular en <b>forúnculos y abscesos dolorosos de la espalda</b> (combinado con Du-12 o IG-11).',
    nameOrigin: {
      chars: [
        { char: '靈', pinyin: 'líng', meaning: 'espíritu, eficacia sutil' },
        { char: '台', pinyin: 'tái', meaning: 'torre, terraza, plataforma' }
      ],
      explanation: 'Situado justo bajo Du-11 (T5, el «Camino del Espíritu»), es la «Torre» elevada que sostiene al Corazón y vigila la parte media del pecho.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Punto espinal dorsal medio'],
    location: 'En la línea media posterior, en la depresión inferior a la apófisis espinosa de la 6.ª vértebra dorsal (T6).',
    functions: [
      {
        title: 'Despeja Calor tóxico · forúnculos y abscesos',
        text: 'Según Deadman, es una indicación clínica muy distintiva de Du-10: junto con Du-12 e IG-11 ayuda a enfriar y drenar forúnculos, carbuncos y abscesos cutáneos.'
      },
      {
        title: 'Beneficia el Pulmón y libera el tórax',
        text: 'Calma la tos, el asma y la disnea asociados a congestión dorsal alta.'
      },
      {
        title: 'Alivia el dolor dorsal medio y cervical',
        text: 'Relaja la musculatura paravertebral interescapular en T6.'
      },
      {
        title: 'Diferencial en el canal · Du-10 vs. Du-9 y Du-11',
        text: 'Elige Du-10 en forúnculos/toxinas cutáneas y molestia interescapular T6; frente a Du-9 (T7, ictericia y diafragma) y Du-11 (T5, Shen y Corazón).'
      }
    ]
  },

  'Du-11': {
    name: 'Shéndào',
    spanish: 'Camino del Espíritu',
    chinese: '神道',
    clinicalKey: 'Bajo la apófisis espinosa de <b>T5</b>, flanqueado por V-15 (Corazón). Punto dorsal clave para <em>ansiedad, palpitaciones, insomnio, mala memoria</em> y tristeza.',
    locationSteps: [
      'Subir dos vértebras desde Du-9 (T7) hasta palpar la apófisis espinosa de <b>T5</b>.',
      'El punto se aloja en la depresión inmediatamente <b>inferior a T5</b>, entre ambos V-15 (Xīnshū).'
    ],
    indications: [
      'Ansiedad, miedo, inquietud, tristeza, depresión',
      'Palpitaciones, insomnio, mala memoria',
      'Tos, asma, disnea',
      'Dolor y rigidez dorsal alta, dolor cardiaco',
      'Convulsiones febriles infantiles, epilepsia'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Oblicua ligeramente superior entre apófisis espinosas',
      moxa: 'Permitida',
      deqi: 'Distensión dorsal irradiada al pecho'
    },
    combinations: [
      { points: ['Du-11', 'V-15'], use: 'Calmar el Shen, ansiedad, insomnio y palpitaciones' },
      { points: ['Du-11', 'C-7'], use: 'Mala memoria, miedo y agitación emocional' },
      { points: ['Du-11', 'Du-12'], use: 'Tos y agitación en cuadros febriles o pediátricos' }
    ],
    clinicalNote: '<b>Precaución:</b> punción oblicua ligeramente ascendente. Al situarse exactamente entre los dos <b>V-15 (Xīnshū)</b>, refuerza enormemente cualquier protocolo dorsal para el <b>Shen y el Corazón</b>.',
    nameOrigin: {
      chars: [
        { char: '神', pinyin: 'shén', meaning: 'espíritu, mente, conciencia' },
        { char: '道', pinyin: 'dào', meaning: 'camino, vía, ruta' }
      ],
      explanation: 'Es el «Camino del Espíritu» en la columna: flanqueado por V-15 (Corazón), une la energía dorsal del Du Mai con el hogar del Shen en el pecho.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Punto mayor del Shen (nivel Corazón)'],
    location: 'En la línea media posterior, en la depresión inferior a la apófisis espinosa de la 5.ª vértebra dorsal (T5).',
    functions: [
      {
        title: 'Calma el Shen y fortalece el Corazón (T5)',
        text: 'Alineado directamente con V-15 (Xīnshū), equilibra la mente y el espíritu en ansiedad, miedo, tristeza, insomnio, mala memoria y palpitaciones (combinar con C-7 y V-15).'
      },
      {
        title: 'Extingue Viento y aclara Calor en crisis infantiles',
        text: 'Apoya el tratamiento de convulsiones, epilepsia y fiebres con agitación.'
      },
      {
        title: 'Libera el pecho y la columna dorsal superior',
        text: 'Alivia tos, asma, opresión torácica y dolor interescapular en T5.'
      },
      {
        title: 'Diferencial en el canal · Du-11 vs. V-15 y Du-12',
        text: 'Elige Du-11 como refuerzo central del Shen y la columna T5 (muy cómodo en palpación/moxa junto a V-15); frente a V-15 (más específico para nutrir Sangre/Yin del Corazón) y Du-12 (T3, Pulmón, inmunidad y pediatría).'
      }
    ]
  },

  'Du-12': {
    name: 'Shēnzhù',
    spanish: 'Pilar del Cuerpo',
    chinese: '身柱',
    clinicalKey: 'Bajo la apófisis espinosa de <b>T3</b>, flanqueado por V-13 (Pulmón). Punto célebre en <em>pediatría, tos/asma, defensas bajas</em> y dolor dorsal alto.',
    locationSteps: [
      'Localizar C7 (vértebra más prominente en la base del cuello) y bajar tres cuerpos vertebrales hasta <b>T3</b>.',
      'El punto se aloja en la depresión inmediatamente <b>inferior a T3</b>, entre ambos V-13 (Fèishū).'
    ],
    indications: [
      'Tos, asma, bronquitis, debilidad pulmonar',
      'Falta de vitalidad infantil, resfriados recurrentes (moxa)',
      'Epilepsia, manía, convulsiones febriles infantiles',
      'Dolor y rigidez de espalda superior y hombros',
      'Forúnculos y Calor tóxico'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Oblicua ligeramente superior entre apófisis espinosas',
      moxa: '<em>Muy recomendada</em> (en Japón célebre para la salud infantil)',
      deqi: 'Distensión local entre las escápulas altas'
    },
    combinations: [
      { points: ['Du-12', 'V-13'], use: 'Tos, asma y fortalecimiento del Pulmón/Wei Qi' },
      { points: ['Du-12', 'Du-14'], use: 'Epilepsia, fiebre y forúnculos' },
      { points: ['Du-12', 'E-36'], use: 'Reforzar la vitalidad y el crecimiento en niños' }
    ],
    clinicalNote: '<b>Precaución:</b> punción oblicua ligeramente ascendente. En la tradición japonesa (<em>Chirige</em>), la moxa suave en Du-12 es el gran tónico constitucional para niños débiles o propensos a resfriados y asma.',
    nameOrigin: {
      chars: [
        { char: '身', pinyin: 'shēn', meaning: 'cuerpo, persona, tronco' },
        { char: '柱', pinyin: 'zhù', meaning: 'pilar, columna de sostén' }
      ],
      explanation: '«Pilar del Cuerpo» celebra su capacidad de sostener la vitalidad general, el sistema respiratorio (nivel T3, Pulmón) y el equilibrio del sistema nervioso infantil.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Pilar pulmonar y pediátrico (nivel Pulmón)'],
    location: 'En la línea media posterior, en la depresión inferior a la apófisis espinosa de la 3.ª vértebra dorsal (T3).',
    functions: [
      {
        title: 'Fortalece el Pulmón y la inmunidad (T3)',
        text: 'Flanqueado por V-13 (Fèishū), consolida el Wei Qi y calma tos, asma, bronquitis y debilidad respiratoria crónica. Con moxa suave refuerza el crecimiento y las defensas en niños.'
      },
      {
        title: 'Calma el Shen y extingue Viento',
        text: 'Indicado clásicamente en epilepsia, convulsiones febriles infantiles, delirio febril y manía.'
      },
      {
        title: 'Despeja Calor tóxico y rigidez dorsal alta',
        text: 'Apoya el tratamiento de forúnculos (con Du-10 o IG-11) y alivia el dolor interescapular superior.'
      },
      {
        title: 'Diferencial en el canal · Du-12 vs. Du-14 y V-13',
        text: 'Elige Du-12 para fortalecer el Pulmón, la constitución infantil y el sostén general con moxa; frente a Du-14 (C7, dispersión potente de fiebre y todos los canales Yang) y V-13 (Shu bilateral del Pulmón).'
      }
    ]
  },

  'Du-13': {
    name: 'Táodào',
    spanish: 'Camino de la Cerámica',
    chinese: '陶道',
    clinicalKey: '<b>Cruce del Du Mai con la Vejiga</b> bajo la apófisis espinosa de <b>T1</b>. Especialista en <em>fiebres intermitentes (malaria), escalofríos, rigidez de cuello y epilepsia</em>.',
    locationSteps: [
      'Localizar C7 (vértebra prominente en la base del cuello) y descender una vértebra hasta <b>T1</b>.',
      'El punto se aloja en la depresión inmediatamente <b>inferior a T1</b>, en la línea media posterior.'
    ],
    indications: [
      'Fiebres intermitentes (alternancia escalofríos/fiebre, malaria)',
      'Resfriado con fiebre y rigidez de cuello/espalda',
      'Cefalea, pesadez cefálica, mareos',
      'Epilepsia, tristeza, inquietud'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Oblicua ligeramente superior entre apófisis espinosas',
      moxa: 'Permitida',
      deqi: 'Distensión local en la base dorsal del cuello'
    },
    combinations: [
      { points: ['Du-13', 'Pc-5'], use: 'Fiebres intermitentes tipo malaria' },
      { points: ['Du-13', 'Du-14'], use: 'Liberar el exterior en fiebre alta con rigidez' },
      { points: ['Du-13', 'V-11'], use: 'Dolor y rigidez cervicotorácica' }
    ],
    clinicalNote: '<b>Precaución:</b> punción oblicua ligeramente ascendente. Su cruce con el canal de la <b>Vejiga (Tai Yang)</b> refuerza su papel para liberar patógenos externos y fiebres cíclicas.',
    nameOrigin: {
      chars: [
        { char: '陶', pinyin: 'táo', meaning: 'cerámica, alfarería, horno; también: moldear, alegrar' },
        { char: '道', pinyin: 'dào', meaning: 'camino, vía' }
      ],
      explanation: 'Alude al «horno» energético donde el Yang se transforma y nutre —y también al alivio del ánimo (táo) que produce cuando despeja el calor estancado y la tristeza.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Cruce con Vejiga (Zú Tàiyáng)'],
    location: 'En la línea media posterior, en la depresión inferior a la apófisis espinosa de la 1.ª vértebra dorsal (T1).',
    functions: [
      {
        title: 'Libera el exterior · fiebres intermitentes (acción principal)',
        text: 'Según Deadman, su cruce con Tai Yang (Vejiga) le da fuerza para despejar patógenos alojados en la frontera entre exterior e interior: fiebres alternas, escalofríos, malaria y sudoración irregular (excelente con Pc-5).'
      },
      {
        title: 'Despeja la columna cervicotorácica',
        text: 'Alivia rigidez de nuca, pesadez de cabeza y dolor entre C7 y T1.'
      },
      {
        title: 'Calma el Shen y aclara la mente',
        text: 'Útil en epilepsia, agitación, mareos y tristeza asociada a congestión febril o cervical.'
      },
      {
        title: 'Diferencial en el canal · Du-13 vs. Du-14',
        text: 'Elige Du-13 como apoyo de Du-14 en fiebres cíclicas/malaria y rigidez cervicodorsal T1; frente a Du-14 (C7, cruce de los seis canales Yang, líder absoluto para fiebre alta, golpe de calor y tonificación del Yang sistémico).'
      }
    ]
  },

  'Du-14': {
    name: 'Dàzhuī',
    spanish: 'Gran Vértebra',
    chinese: '大椎',
    clinicalKey: '<b>Reunión de los seis canales Yang y el Du Mai</b> bajo <b>C7</b>. <em>Punto maestro para aclarar Calor, bajar fiebre alta, liberar el exterior</em> y tonificar el Yang sistémico (con moxa).',
    locationSteps: [
      'Pedir al paciente que incline ligeramente la cabeza hacia delante.',
      'Localizar la apófisis espinosa más prominente en la base del cuello: <b>C7</b> (gira poco al rotar la cabeza, a diferencia de C6).',
      'El punto se aloja en la depresión inmediatamente <b>inferior a C7</b> (entre C7 y T1).'
    ],
    indications: [
      'Fiebre alta, gripe, resfriado (Viento-Calor o Viento-Frío)',
      'Golpe de calor, enfermedades febriles, malaria',
      'Tos, asma, opresión torácica',
      'Rigidez y dolor de cuello y hombros, acné/forúnculos',
      'Deficiencia de Yang, fatiga, leucopenia (con moxa)',
      'Epilepsia, manía, convulsiones'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Oblicua ligeramente superior (o sangrado con ventosa en fiebre/acné)',
      moxa: '<em>Muy recomendada</em> para tonificar Yang, defensas y asma fría',
      deqi: 'Distensión irradiada hacia hombros, cuello o espalda'
    },
    combinations: [
      { points: ['Du-14', 'IG-11'], use: 'Fiebre alta, golpe de calor y erupciones cutáneas por Calor' },
      { points: ['Du-14', 'ID-3'], use: 'Epilepsia, Calor en Du Mai y rigidez cervical' },
      { points: ['Du-14', 'E-36'], use: 'Tonificar el Yang y la inmunidad (con moxa)' }
    ],
    clinicalNote: '<b>Precaución:</b> punzar oblicuo ascendente sin profundizar en el canal espinal. Es el gran <b>termostato del cuerpo</b>: en dispersión/sangrado baja fiebres altas y Calor tóxico; con <b>moxa</b> eleva el Yang y las defensas.',
    nameOrigin: {
      chars: [
        { char: '大', pinyin: 'dà', meaning: 'grande, mayor' },
        { char: '椎', pinyin: 'zhuī', meaning: 'vértebra, mazo' }
      ],
      explanation: 'Nombra la «Gran Vértebra» (C7), la apófisis espinosa más sobresaliente y reconocible de toda la columna, verdadera encrucijada donde convergen los seis canales Yang del brazo y la pierna.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Mar de los canales Yang (cruce de los 6 Yang)'],
    location: 'En la línea media posterior, en la depresión inferior a la apófisis espinosa de la 7.ª vértebra cervical (C7).',
    functions: [
      {
        title: 'Reunión de los seis canales Yang · termostato mayor',
        text: 'Deadman destaca que su convergencia con los seis meridianos Yang (IG, ID, SJ, E, V, VB) explica por qué Du-14 controla como ningún otro punto la temperatura, el Wei Qi y la circulación Yang de todo el cuerpo.'
      },
      {
        title: 'Aclara Calor y libera el exterior (acción principal)',
        text: 'Primera elección en fiebre alta, golpe de calor, gripe/resfriado en cualquier fase, faringitis, erupciones cutáneas febriles y malaria (muy potente con IG-11 o sangrado superficial).'
      },
      {
        title: 'Tonifica el Yang y las defensas (con moxa)',
        text: 'Estimulado con moxibustión, fortalece el Yang defensivo en resfriados crónicos, fatiga, asma fría, alergias y debilidad inmunitaria.'
      },
      {
        title: 'Calma el Shen · despeja cuello y columna',
        text: 'Trata epilepsia, convulsiones, manía (combinar con ID-3) y rigidez dolorosa cervical o escapular.'
      },
      {
        title: 'Diferencial en el canal · Du-14 vs. Du-13 y Du-16',
        text: 'Elige Du-14 para fiebre alta, inmunidad, acné/Calor y regulación global de los 6 canales Yang; frente a Du-13 (T1, más focalizado en malaria/escalofríos) y Du-16 (nuca/occipucio, específico de Viento interno y externo en la cabeza).'
      }
    ]
  },

  'Du-15': {
    name: 'Yǎmén',
    spanish: 'Puerta del Silencio',
    chinese: '啞門',
    clinicalKey: '<b>Cruce del Du Mai con el Yang Wei Mai</b> bajo C1 (línea media de la nuca). Especialista en <em>mudez, afasia post-ACV, rigidez lingual, epilepsia y cefalea occipital</em>.',
    locationSteps: [
      'Con la cabeza recta o ligeramente flexionada, localizar Du-16 (depresión bajo la protuberancia occipital externa).',
      'Bajar <b>0,5 cun</b> directamente bajo Du-16, <b>0,5 cun sobre la línea posterior del cabello</b>.',
      'Entre el borde inferior de C1 (atlas) y el superior de C2 (axis).'
    ],
    indications: [
      'Mudez súbita, afasia, disartria, rigidez de lengua',
      'Epilepsia, manía, retraso del lenguaje',
      'Cefalea occipital severa, rigidez cervical',
      'Epistaxis, vértigo'
    ],
    technique: {
      depth: '0,5–0,8 cun (máximo estricto)',
      direction: '<b>Suave hacia la mandíbula/barbilla</b> (JAMÁS hacia arriba ni profunda)',
      moxa: 'Generalmente no (por proximidad al bulbo y cabello)',
      deqi: 'Sensación suave local en la nuca (retirar de inmediato si hay descarga)'
    },
    combinations: [
      { points: ['Du-15', 'Ren-23'], use: 'Afasia, mudez y rigidez de lengua post-ACV' },
      { points: ['Du-15', 'C-5'], use: 'Trastornos del habla y disartria' },
      { points: ['Du-15', 'V-10'], use: 'Rigidez nucal y cefalea occipital' }
    ],
    clinicalNote: '<b>⚠ PRECAUCIÓN EXTREMA:</b> debajo se encuentra la <b>médula oblongada (bulbo raquídeo)</b>. Jamás punzar profundo, ni hacia arriba, ni hacia los lados. Dirigir siempre despacio <b>0,5–0,8 cun hacia la barbilla</b>. En caso de duda, preferir acupresión o puntos distales (C-5, Ren-23).',
    nameOrigin: {
      chars: [
        { char: '啞', pinyin: 'yǎ', meaning: 'mudo, sin voz' },
        { char: '門', pinyin: 'mén', meaning: 'puerta, portal' }
      ],
      explanation: 'Lleva el nombre de la «Puerta del Silencio» (o de la Mudez) por su célebre poder para abrir el habla bloqueada —conecta la raíz posterior del cuello y el cerebro con los tendones de la lengua.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Cruce con Yang Wei Mai', 'Mar de la Médula (zona bulbar)'],
    location: 'En la nuca, en la línea media posterior, 0,5 cun sobre el punto medio de la línea posterior del cabello (0,5 cun bajo Du-16).',
    functions: [
      {
        title: 'Beneficia la lengua y abre el habla (acción principal)',
        text: 'Según Deadman, desde Du-15 el Du Mai entra al cerebro y se comunica con la raíz de la lengua. Por ello es el gran punto posterior para mudez súbita, afasia post-ACV, disartria y rigidez lingual (sinergia maestra con Ren-23 y C-5).'
      },
      {
        title: 'Calma el Shen y extingue Viento',
        text: 'Trata epilepsia, manía y convulsiones por Viento-Flema que ascienden al cerebro.'
      },
      {
        title: 'Despeja la nuca y el occipucio',
        text: 'Alivia rigidez cervical, pesadez de la cabeza, cefalea occipital y epistaxis.'
      },
      {
        title: 'Diferencial en el canal · Du-15 vs. Du-16 y Ren-23',
        text: 'Elige Du-15 para habla, mudez y rigidez lingual desde la nuca; frente a Du-16 (0,5 cun arriba, líder en Viento externo/interno, vértigo y cefalea occipital) y Ren-23 (en la cara anterior del cuello, más seguro para la práctica cotidiana del habla).'
      }
    ]
  },

  'Du-16': {
    name: 'Fēngfǔ',
    spanish: 'Palacio del Viento',
    chinese: '風府',
    clinicalKey: '<b>Cruce del Du Mai con Yang Wei Mai</b>, punto <em>Mar de la Médula</em> y <em>13 Puntos Fantasma</em>. Punto cardinal para <em>expulsar Viento externo e interno</em> (ACV, vértigo, cefalea occipital).',
    locationSteps: [
      'Localizar la <b>protuberancia occipital externa</b> en la línea media posterior del cráneo.',
      'Deslizar el dedo hacia abajo hasta caer en la <b>depresión profunda bajo la protuberancia</b> (1 cun sobre la línea posterior del cabello).',
      'Queda al mismo nivel que VB-20 (Fēngchí).'
    ],
    indications: [
      'Resfriado/gripe por Viento, cefalea occipital, rigidez nucal',
      'ACV, hemiplejía, pérdida de habla, vértigo severo',
      'Manía, delirio, epilepsia, trastornos del Shen',
      'Dolor de garganta, epistaxis, tinnitus',
      'Pesadez y mareo de la cabeza'
    ],
    technique: {
      depth: '0,5–0,8 cun (máximo estricto)',
      direction: '<b>Suave hacia la mandíbula/barbilla</b> (JAMÁS hacia arriba ni profunda)',
      moxa: 'Generalmente no (por zona occipital/bulbar)',
      deqi: 'Sensación profunda hacia la nuca o el vértice (retirar si hay descarga)'
    },
    combinations: [
      { points: ['Du-16', 'VB-20'], use: 'Expulsar Viento externo/interno, cefalea y vértigo' },
      { points: ['Du-16', 'Du-20'], use: 'Mareos, apoplejía y trastornos del Shen' },
      { points: ['Du-16', 'IG-4'], use: 'Resfriado con cefalea occipital y rigidez' }
    ],
    clinicalNote: '<b>⚠ PRECAUCIÓN EXTREMA:</b> al igual que Du-15, protege la <b>médula oblongada (bulbo raquídeo)</b>. Punzar únicamente 0,5–0,8 cun dirigido hacia la barbilla. Incluido entre los <b>13 Puntos Fantasma</b> (<em>Guǐ Zhěn</em>).',
    nameOrigin: {
      chars: [
        { char: '風', pinyin: 'fēng', meaning: 'viento (patógeno externo o interno)' },
        { char: '府', pinyin: 'fǔ', meaning: 'palacio, residencia, mansión' }
      ],
      explanation: '«Palacio del Viento» designa el portón del occipucio donde el Viento tiende a penetrar hacia el cerebro («Mar de la Médula») y desde el cual puede expulsarse con mayor eficacia.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Cruce con Yang Wei Mai', 'Mar de la Médula', 'Uno de los 13 Puntos Fantasma (Guǐ Zhěn)'],
    location: 'En la nuca, en la línea media posterior, 1 cun sobre la línea posterior del cabello, en la depresión bajo la protuberancia occipital externa.',
    functions: [
      {
        title: 'Expulsa todo tipo de Viento · externo e interno (acción principal)',
        text: 'Deadman lo considera uno de los puntos más potentes del cuerpo contra el Viento: despeja tanto Viento-Frío/Calor invasor (gripe, rigidez nucal, cefalea occipital; con VB-20 e IG-4) como Viento interno ascendente (ACV, vértigo, afasia y temblores).'
      },
      {
        title: 'Beneficia el Mar de la Médula y el cerebro',
        text: 'El Du Mai penetra al encéfalo a este nivel, tratando pesadez cefálica, mareos, mala memoria y secuelas neurológicas.'
      },
      {
        title: 'Calma el Shen · Punto Fantasma',
        text: 'Usado clásicamente en manía, epilepsia, tristeza, ideación confusa y agitación aguda por Calor o Flema-Viento.'
      },
      {
        title: 'Despeja garganta y nariz',
        text: 'Alivia dolor de garganta, epistaxis y congestión nasal asociados a Viento en la cabeza.'
      },
      {
        title: 'Diferencial en el canal · Du-16 vs. Du-15 y VB-20',
        text: 'Elige Du-16 para Viento global (externo o interno), cefalea occipital y trastornos del Shen; frente a Du-15 (0,5 cun abajo, más focalizado en mudez/lengua) y VB-20 (lateral, más seguro de punzar y más específico de ojos y migraña lateral).'
      }
    ]
  },

  'Du-17': {
    name: 'Nǎohù',
    spanish: 'Puerta del Cerebro',
    chinese: '腦戶',
    clinicalKey: '<b>Cruce del Du Mai con la Vejiga</b> sobre la protuberancia occipital externa. Despeja la <em>pesadez cefálica, el vértigo, la rigidez cervical</em> y la epilepsia.',
    locationSteps: [
      'Palpar la <b>protuberancia occipital externa</b> en la línea media posterior.',
      'El punto se aloja en la depresión justo en el <b>borde superior</b> de esa protuberancia (1,5 cun sobre Du-16).'
    ],
    indications: [
      'Cefalea occipital y pesadez de la cabeza',
      'Vértigo, mareos, visión borrosa, dolor ocular',
      'Epilepsia, manía, agitación',
      'Rigidez y dolor cervical, dolor de rostro'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Subcutánea/transversa pegada al cráneo',
      moxa: 'Permitida con cautela (indirecta)',
      deqi: 'Distensión local occipital'
    },
    combinations: [
      { points: ['Du-17', 'Du-20'], use: 'Vértigo, pesadez cefálica y cefalea del vértex' },
      { points: ['Du-17', 'VB-20'], use: 'Rigidez cervical y dolor occipital' },
      { points: ['Du-17', 'V-60'], use: 'Cefalea posterior por Tai Yang' }
    ],
    clinicalNote: '<b>Precaución:</b> punción estrictamente <b>subcutánea</b> sobre el occipital. Nota histórica: varios textos antiguos desaconsejaban punción profunda; la inserción tangencial actual es completamente segura.',
    nameOrigin: {
      chars: [
        { char: '腦', pinyin: 'nǎo', meaning: 'cerebro, encéfalo' },
        { char: '戶', pinyin: 'hù', meaning: 'puerta, umbral' }
      ],
      explanation: '«Puerta del Cerebro»: ubicado en el umbral óseo posterior del cráneo, donde el Du Mai accede simbólica y energéticamente a la cavidad cerebral.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Cruce con Vejiga (Zú Tàiyáng)'],
    location: 'En la cabeza, en la línea media posterior, en la depresión superior a la protuberancia occipital externa, 2,5 cun sobre la línea posterior del cabello.',
    functions: [
      {
        title: 'Expulsa Viento y aclara la cabeza posterior',
        text: 'Por su cruce con el canal de la Vejiga (Tai Yang), despeja cefaleas occipitales, pesadez de la cabeza, mareos y rigidez nucal.'
      },
      {
        title: 'Calma el Shen · epilepsia y manía',
        text: 'Apoya la regulación cerebral en cuadros de agitación, epilepsia y pérdida del equilibrio mental.'
      },
      {
        title: 'Beneficia ojos y rostro',
        text: 'Alivia visión borrosa, dolor ocular y sensación de hinchazón facial refleja desde el eje occipital.'
      },
      {
        title: 'Diferencial en el canal · Du-17 vs. Du-16 y Du-20',
        text: 'Elige Du-17 como apoyo subcutáneo sobre el occipucio óseo cuando hay pesadez craneal o cefalea Tai Yang; frente a Du-16 (hueco suboccipital, mucho más potente en Viento) y Du-20 (cima del cráneo).'
      }
    ]
  },

  'Du-18': {
    name: 'Qiángjiān',
    spanish: 'Espacio Rígido',
    chinese: '強間',
    clinicalKey: 'En la línea media craneal posterior (1,5 cun sobre Du-17). Trata <em>cefalea occipital, vértigo, rigidez cervical</em> y agitación mental.',
    locationSteps: [
      'Medir la línea media desde la protuberancia occipital (Du-17) hasta la coronilla (Du-20: 3 cun de distancia).',
      'Du-18 se sitúa a <b>1,5 cun sobre Du-17</b> (a mitad de camino entre Du-17 y Du-19).'
    ],
    indications: [
      'Cefalea, mareos, vértigo',
      'Rigidez y dolor del cuello y nuca',
      'Manía, ansiedad, insomnio, epilepsia',
      'Vómitos asociados a cefalea'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Subcutánea/transversa',
      moxa: 'Permitida con cautela',
      deqi: 'Distensión local del cuero cabelludo'
    },
    combinations: [
      { points: ['Du-18', 'Du-20'], use: 'Cefalea y vértigo en la parte posterior del cráneo' },
      { points: ['Du-18', 'ID-3'], use: 'Rigidez cervical y dolor a lo largo del Du Mai' }
    ],
    clinicalNote: 'En la práctica moderna se utiliza principalmente como punto local de acupresión, craneopuntura o punción subcutánea cuando la <b>cefalea se concentra entre el occipucio y la coronilla</b>.',
    nameOrigin: {
      chars: [
        { char: '強', pinyin: 'qiáng', meaning: 'rígido, tenso, fuerte' },
        { char: '間', pinyin: 'jiān', meaning: 'espacio, intervalo' }
      ],
      explanation: 'Alude a su localización en el «espacio» entre Du-17 y Du-19 y a su indicación clásica para la rigidez dolorosa de la nuca y la cabeza.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Punto craneal posterior'],
    location: 'En la cabeza, en la línea media posterior, 1,5 cun sobre Du-17 (4 cun sobre la línea posterior del cabello).',
    functions: [
      {
        title: 'Despeja Viento y alivia la cefalea parietal-occipital',
        text: 'Calma el dolor de cabeza tenso, el vértigo y los mareos situados entre la nuca y el vértex.'
      },
      {
        title: 'Libera la rigidez del cuello',
        text: 'Relaja el eje muscular occipital-cervical (sinergia con ID-3 o VB-20).'
      },
      {
        title: 'Calma la mente agitada',
        text: 'Apoya cuadros de insomnio, manía y epilepsia junto con Du-20.'
      },
      {
        title: 'Diferencial en el canal · Du-18 vs. Du-19 y Du-20',
        text: 'Elige Du-18 para dolor/tensión palpada en el tercio occipital alto; frente a Du-19 (más cerca del vértex) y Du-20 (punto maestro de toda la coronilla).'
      }
    ]
  },

  'Du-19': {
    name: 'Hòudǐng',
    spanish: 'Cima Posterior',
    chinese: '後頂',
    clinicalKey: '1,5 cun posterior a Du-20 (coronilla). Despeja <em>cefalea del vértex, mareos, vértigo</em>, rigidez cervical e insomnio.',
    locationSteps: [
      'Localizar Du-20 (coronilla, línea media uniendo ápices de ambas orejas).',
      'Desplazar el dedo <b>1,5 cun hacia atrás</b> sobre la línea media craneal.'
    ],
    indications: [
      'Cefalea del vértex y occipital',
      'Vértigo, mareos, hipertensión',
      'Insomnio, manía, epilepsia',
      'Rigidez de cuello'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Subcutánea/transversa',
      moxa: 'Permitida con cautela',
      deqi: 'Distensión local en el cuero cabelludo posterior'
    },
    combinations: [
      { points: ['Du-19', 'Du-20'], use: 'Cefalea y vértigo del vértex (también refuerzo craneal)' },
      { points: ['Du-19', 'H-3'], use: 'Cefalea por ascenso de Yang del Hígado' }
    ],
    clinicalNote: 'Junto con <b>Du-20</b> y <b>Du-21</b>, compone el eje sagital de la coronilla muy empleado en <em>craneopuntura, hipertensión y cefalea de vértex</em>.',
    nameOrigin: {
      chars: [
        { char: '後', pinyin: 'hòu', meaning: 'posterior, detrás' },
        { char: '頂', pinyin: 'dǐng', meaning: 'cima, coronilla, vértice' }
      ],
      explanation: 'Descriptivo exacto: es el punto «posterior a la cima» (Bǎihuì, Du-20), emparejado con Qiándǐng (Du-21, «anterior a la cima»).'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Punto del vértex posterior'],
    location: 'En la cabeza, en la línea media posterior, 1,5 cun detrás de Du-20 (5,5 cun sobre la línea posterior del cabello).',
    functions: [
      {
        title: 'Despeja la coronilla y calma el Viento interno',
        text: 'Trata cefaleas situadas detrás del vértex, mareos y vértigo por ascenso de Yang del Hígado (combinar con H-3).'
      },
      {
        title: 'Calma el Shen y favorece el sueño',
        text: 'Utilizado en insomnio, agitación mental, epilepsia y manía.'
      },
      {
        title: 'Alivia la rigidez cervical refleja',
        text: 'Relaja la tensión que sube desde la nuca hasta la coronilla.'
      },
      {
        title: 'Diferencial en el canal · Du-19 vs. Du-20 y Du-21',
        text: 'Elige Du-19 cuando la sensibilidad o la cefalea se sitúan justo detrás de la coronilla; frente a Du-20 (regulador maestro de prolapsos, Shen y Yang) y Du-21 (delante de la coronilla).'
      }
    ]
  },

  'Du-20': {
    name: 'Bǎihuì',
    spanish: 'Cien Reuniones',
    chinese: '百會',
    clinicalKey: '<b>Reunión de los seis canales Yang, Hígado y Du Mai</b> en el vértice del cráneo. Punto supremo para <em>elevar el Yang hundido (prolapsos), calmar el Shen y despejar la cabeza</em>.',
    locationSteps: [
      'Colocar ambos dedos índices en los <b>ápices superiores de las orejas</b>.',
      'Subir recto hacia la parte más alta de la cabeza hasta que se encuentren en la <b>línea media</b>.',
      'Confirmar palpando una pequeña depresión en el vértex (5 cun sobre la línea anterior del cabello).'
    ],
    indications: [
      'Prolapsos (uterino, rectal, gástrico, vaginal) — con moxa',
      'Cefalea del vértex, mareos, vértigo, hipertensión',
      'Insomnio, ansiedad, mala memoria, depresión',
      'ACV, pérdida de conciencia, coma, epilepsia',
      'Tinnitus, congestión nasal, diarrea crónica por vacío'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Subcutánea/transversa (hacia delante para calmar; hacia atrás para elevar)',
      moxa: '<em>Muy recomendada</em> en prolapsos, depresión fría y vacío de Yang',
      deqi: 'Sensación cálida o expansiva en la coronilla'
    },
    combinations: [
      { points: ['Du-20', 'Ren-6'], use: 'Prolapsos y hundimiento del Qi central (moxa)' },
      { points: ['Du-20', 'R-1'], use: 'Hipertensión y vértigo (anclar el Yang desde el cielo y la tierra)' },
      { points: ['Du-20', 'H-3'], use: 'Cefalea de vértex, irritabilidad e insomnio' }
    ],
    clinicalNote: '<b>Cautela en lactantes</b> con fontanela abierta y en hipertensión severa (no aplicar moxa en crisis hipertensiva ni exceso de Fuego). Es el <b>polo celestial más alto</b> del cuerpo, contraparte exacta de Ren-1 y R-1.',
    nameOrigin: {
      chars: [
        { char: '百', pinyin: 'bǎi', meaning: 'cien; innumerables, todos' },
        { char: '會', pinyin: 'huì', meaning: 'reunión, encuentro, convergencia' }
      ],
      explanation: '«Cien Reuniones» designa el punto más elevado del cráneo donde convergen todos los canales Yang y el canal del Hígado —la gran plaza celestial del cuerpo donde se reúnen el Yang, el Shen y la claridad mental.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Cruce de todos los canales Yang e Hígado', 'Mar de la Médula'],
    location: 'En el vértice de la cabeza, en la línea media, 5 cun posterior a la línea anterior del cabello (en el cruce con la línea que une los ápices de las orejas).',
    functions: [
      {
        title: 'Reunión de los cien canales · polo supremo del Yang',
        text: 'Deadman resalta su extraordinaria versatilidad dual: por encontrarse en la cima del cráneo, donde convergen todos los meridianos Yang y el Hígado, puede tanto elevar el Yang hundido (con moxa/tonificación) como someter el Yang excesivo que golpea la cabeza (dispersión).'
      },
      {
        title: 'Eleva el Yang y sostiene los órganos (prolapsos)',
        text: 'Con moxibustión es el punto distal supremo para prolapso uterino, rectal, gástrico, hemorroides y diarrea crónica por hundimiento del Qi (en sinergia con Ren-6, Ren-1 y Du-1).'
      },
      {
        title: 'Somete el Viento y despeja la cabeza y los sentidos',
        text: 'Trata cefalea del vértex, hipertensión, mareos, vértigo, tinnitus, congestión nasal y secuelas de ACV (combinar con H-3, VB-20 y R-1).'
      },
      {
        title: 'Calma el Shen · levanta la claridad mental',
        text: 'Nutre el Mar de la Médula y estabiliza la mente en insomnio, ansiedad, depresión, falta de concentración, mala memoria, epilepsia y coma.'
      },
      {
        title: 'Diferencial en el canal · Du-20 vs. Du-24 y Du-26',
        text: 'Elige Du-20 como regulador universal del vértice, los prolapsos, la depresión y la hipertensión; frente a Du-24 (línea frontal del cabello, más centrado en ansiedad/Shen emocional) y Du-26 (labio superior, emergencia aguda de conciencia).'
      }
    ]
  },

  'Du-21': {
    name: 'Qiándǐng',
    spanish: 'Cima Anterior',
    chinese: '前頂',
    clinicalKey: '1,5 cun anterior a Du-20 (sobre el vértex frontal). Alivia <em>cefalea parietal/frontal, vértigo, congestión nasal</em> y convulsiones.',
    locationSteps: [
      'Localizar Du-20 (coronilla).',
      'Avanzar <b>1,5 cun hacia la frente</b> sobre la línea media craneal (3,5 cun sobre la línea anterior del cabello).'
    ],
    indications: [
      'Cefalea frontal-parietal, vértigo, mareos',
      'Congestión nasal, rinorrea, hinchazón facial',
      'Epilepsia, convulsiones infantiles, manía'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Subcutánea/transversa',
      moxa: 'Permitida con cautela',
      deqi: 'Distensión local en el cuero cabelludo anterior'
    },
    combinations: [
      { points: ['Du-21', 'Du-20'], use: 'Cefalea de coronilla y mareos' },
      { points: ['Du-21', 'IG-20'], use: 'Rinitis y congestión nasal con pesadez frontal' }
    ],
    clinicalNote: '<b>Precaución:</b> evitar punción en lactantes con fontanela abierta (se sitúa justo detrás de Du-22). Muy usado junto con Du-20 para reforzar la <b>claridad cefálica y el vértigo</b>.',
    nameOrigin: {
      chars: [
        { char: '前', pinyin: 'qián', meaning: 'anterior, delante' },
        { char: '頂', pinyin: 'dǐng', meaning: 'cima, coronilla' }
      ],
      explanation: 'Es el punto «anterior a la cima» (Du-20), completando la simetría con Hòudǐng (Du-19, «posterior a la cima»).'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Punto del vértex anterior'],
    location: 'En la cabeza, en la línea media anterior-superior, 1,5 cun anterior a Du-20 (3,5 cun sobre la línea anterior del cabello).',
    functions: [
      {
        title: 'Despeja la cabeza y alivia la cefalea',
        text: 'Calma el dolor de cabeza parietal o de la coronilla anterior, los mareos y la sensación de cabeza pesada o aturdida.'
      },
      {
        title: 'Extingue Viento y calma el Shen',
        text: 'Apoya el tratamiento de epilepsia, convulsiones y agitación.'
      },
      {
        title: 'Despeja la nariz y el rostro',
        text: 'Útil como refuerzo craneal en congestión nasal, rinorrea e hinchazón facial (combinar con IG-20).'
      },
      {
        title: 'Diferencial en el canal · Du-21 vs. Du-20 y Du-22',
        text: 'Elige Du-21 cuando la cefalea o el vértigo se centran delante de la coronilla; frente a Du-20 (punto maestro global) y Du-22 (sobre la bregma/fontanela anterior).'
      }
    ]
  },

  'Du-22': {
    name: 'Xìnhuì',
    spanish: 'Reunión de la Fontanela',
    chinese: '囟會',
    clinicalKey: 'Sobre la antigua <b>fontanela anterior</b> (2 cun sobre la línea del cabello). <b>CONTRAINDICADO EN LACTANTES</b>. Trata <em>cefalea, vértigo, epistaxis y congestión nasal</em>.',
    locationSteps: [
      'Localizar el punto medio de la línea anterior del cabello.',
      'Subir <b>2 cun</b> hacia la coronilla sobre la línea media (3 cun anterior a Du-20).'
    ],
    indications: [
      'Cefalea frontal y parietal, vértigo',
      'Congestión nasal, sinusitis, epistaxis',
      'Hinchazón facial, somnolencia',
      'Epilepsia y convulsiones (solo cuando la fontanela está cerrada)'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Subcutánea/transversa (<b>PROHIBIDO en lactantes con fontanela abierta</b>)',
      moxa: 'Permitida con cautela en adultos',
      deqi: 'Distensión local frontal-superior'
    },
    combinations: [
      { points: ['Du-22', 'IG-20'], use: 'Sinusitis y congestión nasal crónica' },
      { points: ['Du-22', 'Du-23'], use: 'Epistaxis y pesadez frontal' }
    ],
    clinicalNote: '<b>⚠ CONTRAINDICADO en lactantes</b> o niños cuya fontanela anterior no se haya cerrado completamente.',
    nameOrigin: {
      chars: [
        { char: '囟', pinyin: 'xìn', meaning: 'fontanela, bregma del cráneo' },
        { char: '會', pinyin: 'huì', meaning: 'reunión, encuentro' }
      ],
      explanation: 'Nombra literalmente la «Reunión de la Fontanela»: el lugar anatómico donde se unen los huesos frontal y parietales en la infancia.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Punto craneal frontal (bregma)'],
    location: 'En la cabeza, en la línea media, 2 cun posterior a la línea anterior del cabello (3 cun anterior a Du-20).',
    functions: [
      {
        title: 'Despeja la frente y alivia cefalea y vértigo',
        text: 'Calma cefaleas fronto-parietales, mareos, somnolencia y pesadez de la cabeza en adultos.'
      },
      {
        title: 'Abre las fosas nasales y detiene epistaxis',
        text: 'Trata congestión nasal, sinusitis, rinitis e hinchazón facial (en sinergia con IG-20 y Du-23).'
      },
      {
        title: 'Calma el Viento interno y el Shen',
        text: 'Indicado clásicamente en epilepsia y convulsiones una vez cerrada por completo la fontanela.'
      },
      {
        title: 'Diferencial en el canal · Du-22 vs. Du-23 y Du-20',
        text: 'Elige Du-22 como apoyo para sinusitis frontal o pesadez en bregma en adultos; frente a Du-23 (1 cun sobre la línea del cabello, líder nasal y ocular) y Du-20 (vértex y prolapsos).'
      }
    ]
  },

  'Du-23': {
    name: 'Shàngxīng',
    spanish: 'Estrella Superior',
    chinese: '上星',
    clinicalKey: '1 cun sobre la línea anterior del cabello. <em>Punto maestro del Du Mai para la nariz</em> (sinusitis, rinitis, pólipos, epistaxis) y uno de los <b>13 Puntos Fantasma</b>.',
    locationSteps: [
      'Identificar el punto medio de la <b>línea anterior del cabello</b>.',
      'Subir exactamente <b>1 cun</b> hacia la coronilla en la línea media.'
    ],
    indications: [
      'Sinusitis, rinitis alérgica, congestión nasal, pólipos',
      'Epistaxis (sangrado nasal) aguda o crónica',
      'Cefalea frontal y dolor ocular',
      'Manía, agitación, trastornos del Shen',
      'Fiebre sin sudoración'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Subcutánea/transversa (hacia atrás o hacia la nariz)',
      moxa: 'Permitida (clásicamente eficaz con moxa en congestión nasal crónica)',
      deqi: 'Distensión irradiada hacia el entrecejo y la nariz'
    },
    combinations: [
      { points: ['Du-23', 'IG-20'], use: 'Sinusitis, rinitis alérgica y congestión nasal' },
      { points: ['Du-23', 'IG-4'], use: 'Cefalea frontal y epistaxis por Calor' },
      { points: ['Du-23', 'Du-24'], use: 'Trastornos del Shen y agitación frontal' }
    ],
    clinicalNote: 'Incluido entre los <b>13 Puntos Fantasma</b> (<em>Guǐ Táng</em>) de Sūn Sī-miǎo. Punto nasal más importante del Du Mai: tanto la <b>moxa</b> (en rinitis fría) como la <b>dispersión</b> (en sinusitis calurosa/epistaxis) ofrecen gran alivio.',
    nameOrigin: {
      chars: [
        { char: '上', pinyin: 'shàng', meaning: 'superior, alto' },
        { char: '星', pinyin: 'xīng', meaning: 'estrella; claridad, luz' }
      ],
      explanation: '«Estrella Superior» ilumina la frente y despeja la nube nasal que nubla el olfato, la visión y la mente, como una estrella que brilla sobre el entrecejo.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Punto maestro nasal', 'Uno de los 13 Puntos Fantasma (Guǐ Táng)'],
    location: 'En la cabeza, en la línea media, 1 cun posterior al punto medio de la línea anterior del cabello.',
    functions: [
      {
        title: 'Abre los orificios nasales · nariz y senos (acción principal)',
        text: 'Deadman lo sitúa en la primera línea del tratamiento nasal: sinusitis, rinitis alérgica, obstrucción nasal, pólipos, pérdida de olfato y epistaxis (en pareja clásica con IG-20 e IG-4).'
      },
      {
        title: 'Despeja Calor de la frente y los ojos',
        text: 'Alivia cefalea frontal, dolor supraorbital, ojos rojos y visión borrosa.'
      },
      {
        title: 'Calma el Shen · Punto Fantasma',
        text: 'Despeja la mente en manía, agitación, confusión y fiebre con inquietud.'
      },
      {
        title: 'Diferencial en el canal · Du-23 vs. Du-24 y Du-25',
        text: 'Elige Du-23 para nariz, sinusitis, pólipos, epistaxis y cefalea frontal; frente a Du-24 (0,5 cun abajo, superior para ansiedad, insomnio y Shen) y Du-25 (punta de la nariz, para reanimación/rosácea).'
      }
    ]
  },

  'Du-24': {
    name: 'Shéntíng',
    spanish: 'Patio del Espíritu',
    chinese: '神庭',
    clinicalKey: '<b>Cruce del Du Mai con Estómago y Vejiga</b>, 0,5 cun sobre la línea del cabello. Gran punto frontal para <em>calmar el Shen, ansiedad severa, insomnio, pánico y cefalea frontal</em>.',
    locationSteps: [
      'Identificar el punto medio de la <b>línea anterior del cabello</b>.',
      'Subir <b>0,5 cun</b> en la línea media hacia el vértex (justo entre Du-23 y la línea del cabello).'
    ],
    indications: [
      'Ansiedad severa, palpitaciones, ataques de pánico',
      'Insomnio, agitación mental, depresión, mala memoria',
      'Manía, epilepsia, pensamientos obsesivos',
      'Cefalea frontal, vértigo, mareos',
      'Rinitis, lagrimeo, visión borrosa'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Subcutánea/transversa hacia atrás (en la dirección del canal)',
      moxa: 'Permitida con cautela',
      deqi: 'Sensación relajante y despejadora en toda la frente'
    },
    combinations: [
      { points: ['Du-24', 'Yìntáng'], use: 'Ansiedad severa, insomnio y mente agitada' },
      { points: ['Du-24', 'C-7'], use: 'Calmar el Shen, palpitaciones e inquietud nocturna' },
      { points: ['Du-24', 'Du-20'], use: 'Depresión, niebla mental y vértigo' }
    ],
    clinicalNote: 'En la clínica moderna forma junto con <b>Yìntáng</b> y <b>C-7</b> uno de los tríos más potentes y relajantes para el <b>estrés, la ansiedad y el insomnio crónico</b>.',
    nameOrigin: {
      chars: [
        { char: '神', pinyin: 'shén', meaning: 'espíritu, mente, conciencia' },
        { char: '庭', pinyin: 'tíng', meaning: 'patio, antesala, plaza imperial' }
      ],
      explanation: '«Patio del Espíritu»: la explanada frontal que antecede al palacio cerebral. Cuando la mente está saturada o atemorizada, despejar este patio devuelve serenidad al Shen.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Cruce con Estómago y Vejiga', 'Punto clave del Shen frontal'],
    location: 'En la cabeza, en la línea media, 0,5 cun posterior al punto medio de la línea anterior del cabello.',
    functions: [
      {
        title: 'Calma el Shen y serena la mente (acción principal)',
        text: 'Según Deadman, su cruce con Estómago y Vejiga y su posición frontal sobre el córtex prefrontal lo convierten en punto esencial para ansiedad, pánico, insomnio, pensamientos repetitivos, manía y epilepsia (sinergia con Yìntáng y C-7).'
      },
      {
        title: 'Aclara la cabeza y calma el Viento',
        text: 'Resuelve cefalea frontal, mareos, vértigo y pesadez mental.'
      },
      {
        title: 'Despeja nariz y ojos',
        text: 'Apoya cuadros de rinitis, secreción nasal, ojos rojos y lagrimeo por Viento-Calor.'
      },
      {
        title: 'Diferencial en el canal · Du-24 vs. Du-23 y Du-20',
        text: 'Elige Du-24 cuando predomina ansiedad, insomnio, pánico o agitación frontal del Shen; frente a Du-23 (0,5 cun arriba, líder en nariz/sinusitis) y Du-20 (vértex, líder en prolapsos, depresión y Yang global).'
      }
    ]
  },

  'Du-25': {
    name: 'Sùliáo',
    spanish: 'Hueso Blanco',
    chinese: '素髎',
    clinicalKey: 'En la <b>punta exacta de la nariz</b>. Punto de emergencia para <em>reanimación en colapso, hipotensión, ahogamiento</em> y trastornos nasales locales (rosácea, epistaxis).',
    locationSteps: [
      'Situado directamente en el centro del <b>ápice (punta) de la nariz</b>.'
    ],
    indications: [
      'Shock, hipotensión, colapso, pérdida de conciencia',
      'Ahogamiento, intoxicación alcohólica aguda',
      'Congestión nasal, pólipos, epistaxis',
      'Rosácea (rinofima / nariz roja por Calor)'
    ],
    technique: {
      depth: '0,2–0,3 cun',
      direction: 'Perpendicular u oblicua hacia arriba (o microsangrado suave en rosácea)',
      moxa: 'No recomendada',
      deqi: 'Sensación aguda local (punto muy sensible)'
    },
    combinations: [
      { points: ['Du-25', 'Du-26'], use: 'Reanimación en shock, síncope o intoxicación' },
      { points: ['Du-25', 'IG-20'], use: 'Congestión nasal severa y pólipos' },
      { points: ['Du-25', 'Pc-6'], use: 'Hipotensión y mareo súbito' }
    ],
    clinicalNote: '<b>Punto muy sensible:</b> avisar siempre al paciente antes de punzar. En fisiología moderna destaca su efecto refleja sobre la <b>presión arterial baja</b> y el despertar en síncope o embriaguez.',
    nameOrigin: {
      chars: [
        { char: '素', pinyin: 'sù', meaning: 'blanco, puro (alusión al Pulmón/Metal)' },
        { char: '髎', pinyin: 'liáo', meaning: 'hueso, hendidura ósea' }
      ],
      explanation: 'El Pulmón es el órgano blanco (Metal) y se abre en la nariz: Sùliáo es el «Hueso Blanco» en la punta nasal, donde el Pulmón y el Du Mai se encuentran con el exterior.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Punto de emergencia nasal'],
    location: 'En el centro de la punta (ápice) de la nariz.',
    functions: [
      {
        title: 'Eleva el Yang y reanima en colapso',
        text: 'Estimulación refleja rápida en shock, hipotensión aguda, pérdida de conciencia, ahogamiento y coma etílico (junto con Du-26 y Pc-6).'
      },
      {
        title: 'Abre la nariz y despeja el Calor nasal',
        text: 'Trata congestión nasal, pólipos, epistaxis y rosácea (nariz roja e inflamada por Calor del Pulmón/Estómago).'
      },
      {
        title: 'Diferencial en el canal · Du-25 vs. Du-26 y Du-23',
        text: 'Elige Du-25 para shock/hipotensión y rosácea nasal; frente a Du-26 (más versátil en coma, convulsiones y lumbalgia aguda) y Du-23 (sinusitis y rinitis crónica).'
      }
    ]
  },

  'Du-26': {
    name: 'Shuǐgōu (Rénzhōng)',
    spanish: 'Surco del Agua · Centro del Ser Humano',
    chinese: '水溝 · 人中',
    clinicalKey: '<b>Cruce del Du Mai con Estómago e Intestino Grueso</b> y <em>13 Puntos Fantasma</em>. <b>Punto supremo de reanimación</b> y urgencia para <em>coma, shock, epilepsia, desviación facial y lumbalgia aguda</em>.',
    locationSteps: [
      'Identificar el <b>surco nasolabial (filtrum)</b> entre la base de la nariz y el labio superior.',
      'Dividir esa longitud en tres tercios: el punto se aloja en la <b>unión del tercio superior con los dos tercios inferiores</b>.'
    ],
    indications: [
      'Pérdida de conciencia, coma, síncope, shock, ACV',
      'Convulsiones, epilepsia, histeria, manía aguda',
      'Lumbalgia aguda paralizante (esguince lumbar)',
      'Desviación de la boca y los ojos (parálisis facial)',
      'Hinchazón facial, edema, trismo (mandíbula cerrada)',
      'Golpe de calor, ahogamiento'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Oblicua hacia arriba en dirección al tabique nasal (estimulación fuerte en urgencias)',
      moxa: 'Generalmente no',
      deqi: 'Sensación intensa local (con frecuencia produce lagrimeo)'
    },
    combinations: [
      { points: ['Du-26', 'Pc-9'], use: 'Reanimación de urgencia en coma, ACV o golpe de calor' },
      { points: ['Du-26', 'R-1'], use: 'Restaurar la conciencia (eje cielo-tierra)' },
      { points: ['Du-26', 'V-40'], use: 'Lumbalgia aguda con bloqueo severo de la columna' }
    ],
    clinicalNote: '<b>Punto de emergencia #1 del cuerpo humano:</b> antes incluso de tener agujas, la presión firme con la uña hacia arriba en el filtrum rescata del desmayo. En <b>lumbalgia aguda</b>, punzar mientras el paciente mueve suavemente la cintura.',
    nameOrigin: {
      chars: [
        { char: '水', pinyin: 'shuǐ', meaning: 'agua' },
        { char: '溝', pinyin: 'gōu', meaning: 'surco, canal' }
      ],
      explanation: 'Llamado Shuǐgōu («Surco del Agua») por el canalillo del filtrum bajo la nariz, y popularmente Rénzhōng («Centro del Ser Humano»): el punto exacto entre el Cielo (arriba, respiración) y la Tierra (abajo, alimentación).'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Cruce con Estómago e IG', 'Uno de los 13 Puntos Fantasma (Guǐ Gōng)', 'Reanimación suprema'],
    location: 'En la cara, en el centro del surco nasolabial (filtrum), en la unión del tercio superior con los dos tercios inferiores.',
    functions: [
      {
        title: 'Reanima y abre los orificios (acción suprema)',
        text: 'Deadman lo define como el punto más potente de la acupuntura para restaurar la conciencia en síncope, coma, golpe de calor, ACV, ahogamiento y crisis epilépticas (en sinergia con Pc-9, R-1 y los Jing-Pozo).'
      },
      {
        title: 'Calma el Shen · Punto Fantasma (Guǐ Gōng)',
        text: 'Indicado en manía, histeria, risa o llanto incontrolables y desorientación mental aguda.'
      },
      {
        title: 'Beneficia la columna lumbar (lumbalgia aguda)',
        text: 'Por ser el extremo superior del eje espinal del Du Mai, desbloquea de forma inmediata el esguince lumbar agudo que paraliza la cintura (sobre todo el dolor en línea media; combinar con V-40 o movimiento activo).'
      },
      {
        title: 'Expulsa Viento facial · parálisis y trismo',
        text: 'Trata desviación de boca y ojos, espasmo de párpados, trismo (mandíbula trabada) y edema facial agudo.'
      },
      {
        title: 'Diferencial en el canal · Du-26 vs. Du-20 y Ren-24',
        text: 'Elige Du-26 en emergencias agudas de conciencia, epilepsia, trismo y lumbalgia aguda paralizante; frente a Du-20 (prolapsos, depresión, vértigo y regulación global del Yang) y Ren-24 (labio inferior, babeo y encías inferiores).'
      }
    ]
  },

  'Du-27': {
    name: 'Duìduān',
    spanish: 'Extremo del Labio',
    chinese: '兌端',
    clinicalKey: 'En el punto medio del <b>tubérculo del labio superior</b> (borde mucocutáneo). Útil en <em>dolor e hinchazón de encías, úlceras bucales, sequedad de boca</em> y trastornos del Shen.',
    locationSteps: [
      'Localizar el centro del borde superior del <b>labio superior</b>, en la unión de la piel y el bermellón labial (bajo el filtrum).'
    ],
    indications: [
      'Úlceras bucales, gingivitis, odontalgia superior',
      'Sequedad de boca, sed, halitosis',
      'Desviación de la boca, temblor labial',
      'Epistaxis, congestión nasal',
      'Manía y epilepsia'
    ],
    technique: {
      depth: '0,2–0,3 cun',
      direction: 'Oblicua ligeramente superior',
      moxa: 'Generalmente no',
      deqi: 'Sensación local breve (punto sensible)'
    },
    combinations: [
      { points: ['Du-27', 'IG-4'], use: 'Odontalgia superior, gingivitis y aftas' },
      { points: ['Du-27', 'Du-26'], use: 'Espasmos y desviación del labio superior' }
    ],
    clinicalNote: 'Punto local delicado que suele combinarse con puntos distales (IG-4, E-44) en <b>aftas, inflamación de encías y Calor de Estómago</b> manifestado en el labio superior.',
    nameOrigin: {
      chars: [
        { char: '兌', pinyin: 'duì', meaning: 'boca, intercambio, borde' },
        { char: '端', pinyin: 'duān', meaning: 'extremo, punta' }
      ],
      explanation: '«Extremo de la Boca»: señala el saliente central del labio superior donde termina el filtrum y el Du Mai se interna hacia la encía superior.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Punto bucal del Du Mai'],
    location: 'En la cara, en la línea media, en la unión del filtrum con el borde del tubérculo del labio superior.',
    functions: [
      {
        title: 'Aclara Calor de boca, labios y encías',
        text: 'Trata úlceras bucales, dolor e inflamación de encías superiores, sequedad bucal y halitosis (excelente con IG-4 o E-44).'
      },
      {
        title: 'Alivia espasmos peribucales y epistaxis',
        text: 'Beneficia la desviación del labio, los tics bucales, la congestión nasal y el sangrado nasal.'
      },
      {
        title: 'Calma el Shen agitado',
        text: 'Indicado clásicamente como apoyo en manía y epilepsia.'
      },
      {
        title: 'Diferencial en el canal · Du-27 vs. Du-26 y Du-28',
        text: 'Elige Du-27 para borde del labio superior y aftas; frente a Du-26 (emergencia/reanimación) y Du-28 (frenillo de la encía superior, más potente en hemorroides y gingivitis profunda).'
      }
    ]
  },

  'Du-28': {
    name: 'Yínjiāo',
    spanish: 'Cruce de la Encía',
    chinese: '齦交',
    clinicalKey: '<b>Punto terminal del Du Mai</b> en el <em>frenillo del labio superior</em>. Cruce con <em>Ren Mai y Estómago</em>. Famoso en clínica clásica para <em>gingivitis, pólipos nasales y hemorroides</em>.',
    locationSteps: [
      'Everir suavemente el <b>labio superior</b>.',
      'Localizar el <b>frenillo labial superior</b> en su unión con la encía maxilar.',
      'El punto se aloja en la unión entre el frenillo y la encía, sobre la línea media.'
    ],
    indications: [
      'Gingivitis, odontalgia e inflamación de la encía superior',
      'Hemorroides (diagnóstico y sangrado clásico)',
      'Congestión nasal, pólipos nasales, lagrimeo',
      'Rigidez cervical y dolor facial',
      'Manía, agitación y epilepsia'
    ],
    technique: {
      depth: '0,1–0,2 cun o sangrado suave',
      direction: 'Oblicua hacia arriba (técnica breve)',
      moxa: 'No recomendada',
      deqi: 'Sensación breve local (microsangrado en hemorroides/encías)'
    },
    combinations: [
      { points: ['Du-28', 'E-44'], use: 'Gingivitis y odontalgia superior por Fuego de Estómago' },
      { points: ['Du-28', 'V-57'], use: 'Hemorroides inflamadas o sangrantes (sangrado del frenillo)' },
      { points: ['Du-28', 'IG-20'], use: 'Pólipos y obstrucción nasal crónica' }
    ],
    clinicalNote: '<b>Curiosidad clínica clásica:</b> el <em>Du Mai</em> une ambos extremos del tronco (Du-1 en el ano ↔ Du-28 en la boca). Por ello la inspección y microsangrado de pequeños nódulos en el frenillo superior es una técnica clásica famosa para <b>hemorroides</b>. No confundir su nombre con el homónimo <b>Ren-7</b> (Yīnjiāo, «Cruce del Yin»).',
    nameOrigin: {
      chars: [
        { char: '齦', pinyin: 'yín', meaning: 'encía' },
        { char: '交', pinyin: 'jiāo', meaning: 'cruce, encuentro' }
      ],
      explanation: '«Cruce de la Encía»: punto final del Vaso Gobernador en el interior de la boca, donde se entrelaza definitivamente con el Ren Mai y el canal del Estómago.'
    },
    meridian: 'Du Mai',
    element: '—',
    types: ['Punto terminal del Du Mai', 'Cruce con Ren Mai y Estómago'],
    location: 'En el interior de la boca, en la línea media, en la unión del frenillo del labio superior con la encía superior.',
    functions: [
      {
        title: 'Cierre del eje Du Mai · boca y ano (hemorroides)',
        text: 'Según Deadman, la conexión polar entre Du-1 (ano) y Du-28 (encía superior) fundamenta el uso clásico del microsangrado en Du-28 para aliviar hemorroides inflamadas y sangrantes (combinar con V-57).'
      },
      {
        title: 'Aclara Fuego de la encía superior y la boca',
        text: 'Indicado en gingivitis, sangrado de encías y odontalgia maxilar por Fuego de Estómago (excelente con E-44).'
      },
      {
        title: 'Despeja la nariz y los ojos',
        text: 'Trata congestión nasal, pólipos nasales, dolor ocular y lagrimeo.'
      },
      {
        title: 'Calma el Shen y relaja la nuca',
        text: 'Apoya cuadros agudos de manía, epilepsia y rigidez del cuello a lo largo del Du Mai.'
      },
      {
        title: 'Diferencial en el canal · Du-28 vs. Du-27 y Du-1',
        text: 'Elige Du-28 para gingivitis severa del frenillo, pólipos nasales y sangrado clásico en hemorroides; frente a Du-27 (borde externo del labio superior) y Du-1 (punto local directo para hemorroides y prolapso).'
      }
    ]
  }
});

window.EXTRAORDINARY_VESSELS = window.EXTRAORDINARY_VESSELS || {};

window.EXTRAORDINARY_VESSELS.Du = {
  code: 'Du',
  name: 'Du Mai',
  chinese: '督脈',
  subtitle: 'Vaso Gobernador · Mar del Yang',
  polarity: 'yang',
  count: 28,
  opening: 'ID-3',
  coupled: 'V-62',
  luo: 'Du-1',
  accent: '#a86a18',
  border: '#945b12',
  orbPalette: {
    hi: '#fff3c4',
    mid: '#c88c24',
    deep: '#472804',
    rim: '#fff8de',
    glow: 'rgba(244,196,88,0.65)',
    glowSoft: 'rgba(232,174,62,0.28)'
  },
  keyNodes: [
    { code: 'Du-20', x: 151, y: 21,  lbl: '20', side: 1  },
    { code: 'Du-16', x: 151, y: 69,  lbl: '16', side: 1  },
    { code: 'Du-14', x: 151, y: 95,  lbl: '14', side: -1 },
    { code: 'Du-9',  x: 151, y: 145, lbl: '9',  side: 1  },
    { code: 'Du-4',  x: 151, y: 205, lbl: '4',  side: -1 },
    { code: 'Du-1',  x: 151, y: 260, lbl: '1',  side: 1  }
  ],
  regions: [
    {
      id: 'lumbar',
      label: 'Sacro-Lumbar',
      range: '1–5',
      points: [
        { code: 'Du-1', role: 'Luo Du Mai · Hemorroides', isKey: true },
        { code: 'Du-2', role: 'Hiato sacro · Lumbosacra', isKey: false },
        { code: 'Du-3', role: 'L4 · Barrera Yang Lumbar', isKey: true },
        { code: 'Du-4', role: 'L2 · Mìngmén · Yang renal', isKey: true },
        { code: 'Du-5', role: 'L1 · Pivote dorsolumbar', isKey: false }
      ]
    },
    {
      id: 'dorsal',
      label: 'Columna dorsal',
      range: '6–13',
      points: [
        { code: 'Du-6',  role: 'T11 · Centro columna · Bazo', isKey: false },
        { code: 'Du-7',  role: 'T10 · Pivote · VB', isKey: false },
        { code: 'Du-8',  role: 'T9 · Tendones · Epilepsia', isKey: true },
        { code: 'Du-9',  role: 'T7 · Ictericia · Diafragma', isKey: true },
        { code: 'Du-10', role: 'T6 · Toxinas · Forúnculos', isKey: false },
        { code: 'Du-11', role: 'T5 · Camino del Espíritu', isKey: true },
        { code: 'Du-12', role: 'T3 · Pulmón · Pediatría', isKey: true },
        { code: 'Du-13', role: 'T1 · Fiebres alternas', isKey: false }
      ]
    },
    {
      id: 'cervical',
      label: 'Cuello y nuca',
      range: '14–16',
      points: [
        { code: 'Du-14', role: 'C7 · 6 canales Yang · Fiebre', isKey: true },
        { code: 'Du-15', role: 'Mudez · Afasia (⚠ bulbo)', isKey: true },
        { code: 'Du-16', role: 'Viento · Médula (⚠ bulbo)', isKey: true }
      ]
    },
    {
      id: 'cranial',
      label: 'Cráneo y rostro',
      range: '17–28',
      points: [
        { code: 'Du-17', role: 'Occipital · Puerta Cerebro', isKey: false },
        { code: 'Du-18', role: 'Rigidez nuca · Vértigo', isKey: false },
        { code: 'Du-19', role: 'Cima posterior · Vértex', isKey: false },
        { code: 'Du-20', role: 'Bǎihuì · Prolapsos · Shen', isKey: true },
        { code: 'Du-21', role: 'Cima anterior · Vértigo', isKey: false },
        { code: 'Du-22', role: 'Fontanela (⚠ lactantes)', isKey: false },
        { code: 'Du-23', role: 'Estrella Sup. · Sinusitis', isKey: true },
        { code: 'Du-24', role: 'Patio del Espíritu · Ansiedad', isKey: true },
        { code: 'Du-25', role: 'Punta nariz · Shock', isKey: false },
        { code: 'Du-26', role: 'Reanimación · Lumbalgia', isKey: true },
        { code: 'Du-27', role: 'Labio sup. · Aftas', isKey: false },
        { code: 'Du-28', role: 'Frenillo · Hemorroides', isKey: false }
      ]
    }
  ],
  back: {
    physiology: 'Gobierna y dirige todos los canales Yang del cuerpo («Mar del Yang»). Nutre la columna vertebral, la médula y el cerebro, calienta el Yang renal desde Mìngmén y sostiene el Shen, la postura y las defensas exteriores.',
    items: [
      {
        name: 'Trayecto y origen',
        chinese: '循行 · Xúnxíng',
        type: 'mixto',
        mechanism: 'Nace en el interior del bajo vientre/útero, emerge en el periné (Ren-1), rodea el cóccix (Du-1) y asciende recto por las apófisis espinosas hasta la nuca (Du-16), donde entra al cerebro y vuelve a la línea media pasando por el vértex (Du-20), la nariz y la encía superior (Du-28).',
        signs: 'Conecta directamente el Riñón y el Mìngmén con la columna vertebral, la médula espinal, el encéfalo y el rostro.',
        points: ['Du-1', 'Du-4', 'Du-9', 'Du-14', 'Du-16', 'Du-20', 'Du-26', 'Du-28']
      },
      {
        name: 'Mar de los canales Yang',
        chinese: '陽脈之海 · Yáng Mài Zhī Hǎi',
        type: 'exceso',
        mechanism: 'Los seis canales Yang de mano y pie se reúnen en Du-14 (C7) y en Du-20 (vértex). Regula la temperatura, la respuesta febril, el Wei Qi y la expulsión de Viento exterior.',
        signs: 'Fiebre alta, escalofríos, golpe de calor, gripe, rigidez cervical y debilidad inmunitaria.',
        points: ['Du-12', 'Du-13', 'Du-14', 'Du-16', 'Du-20', 'IG-11']
      },
      {
        name: 'Eje Riñón–Médula–Cerebro y Shen',
        chinese: '腦海 · Nǎo Hǎi',
        type: 'insuficiencia',
        mechanism: 'El Riñón genera la médula, y el Du Mai la transporta columna arriba para llenar el cerebro («Mar de la Médula»). Por eso nutre la memoria, el ánimo y controla Viento interno y epilepsia.',
        signs: 'Epilepsia, ansiedad, depresión, vértigo, mala memoria, ACV, temblores y afasia.',
        points: ['Du-4', 'Du-8', 'Du-11', 'Du-15', 'Du-16', 'Du-20', 'Du-24']
      },
      {
        name: 'Patología clásica (Su Wen)',
        chinese: '病候 · Bìnghòu',
        type: 'exceso',
        mechanism: 'El Su Wen (capítulo 60) describe la obstrucción del Du Mai como rigidez y arqueamiento doloroso de la columna (opistótonos), dolor dorsal irradiado al pecho y dificultad para girar la espalda o cabeza.',
        signs: 'Rigidez espinal, lumbalgia aguda o crónica, ciática, tortícolis, hemorroides y prolapsos.',
        points: ['Du-1', 'Du-2', 'Du-3', 'Du-4', 'Du-9', 'Du-26']
      },
      {
        name: 'Puntos cardinales de columna y emergencia',
        chinese: '要穴 · Yào Xué',
        type: 'mixto',
        mechanism: 'A lo largo del dorso cada vértebra clave refleja los Shu Dorsales laterales; en la cara y el vértice concentra los mayores puntos de reanimación del atlas.',
        signs: 'Mìngmén (Du-4), Ictericia (Du-9), Fiebre (Du-14), Viento (Du-16), Prolapsos (Du-20), Reanimación (Du-26).',
        points: ['Du-4', 'Du-9', 'Du-14', 'Du-16', 'Du-20', 'Du-25', 'Du-26']
      },
      {
        name: 'Pareja extraordinaria ID-3 + V-62',
        chinese: '八脈交會 · Bā Mài Jiāo Huì',
        type: 'mixto',
        mechanism: 'ID-3 (Hòuxī) abre el Du Mai y V-62 (Shēnmài) abre el Yang Qiao Mai. Juntos activan todo el eje Yang posterior: columna cervical y lumbar, occipucio, ojos, cerebro y movilidad de las piernas.',
        signs: 'Tortícolis, ciática, lumbalgia, rigidez espinal, epilepsia diurna/nocturna y cefalea occipital.',
        points: ['ID-3', 'V-62', 'Du-14', 'Du-16', 'Du-20', 'Du-3']
      }
    ]
  }
};
