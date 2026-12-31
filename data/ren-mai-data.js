/* ===================== REN MAI (24 puntos · Vaso Concepción) ===================== */
/* Añade los 18 puntos faltantes de Ren Mai sin sobrescribir los 6 ya presentes en points-data.js
   (Ren-3, Ren-4, Ren-5, Ren-12, Ren-14, Ren-17). */

window.POINT_DETAILS = window.POINT_DETAILS || {};

Object.assign(window.POINT_DETAILS, {
  'Ren-1': {
    name: 'Huìyīn',
    spanish: 'Reunión del Yin',
    chinese: '會陰',
    clinicalKey: '<b>Origen común</b> de los tres vasos extraordinarios <em>Ren Mai, Du Mai y Chōng Mài</em>. Punto cardinal para <em>reanimación en ahogamiento</em>, coma y trastornos agudos del suelo pélvico y la conciencia.',
    locationSteps: [
      'Colocar al paciente en posición ginecológica o decúbito lateral con rodillas flexionadas.',
      'Localizar el <b>centro del periné</b>, en la línea media.',
      'En el varón: punto medio entre el <b>ano y la base posterior del escroto</b>.',
      'En la mujer: punto medio entre el <b>ano y la comisura labial posterior</b>.'
    ],
    indications: [
      'Ahogamiento, coma, asfixia (reanimación)',
      'Prurito, dolor o hinchazón perineal y genital',
      'Hemorroides, prolapso rectal o uterino',
      'Retención urinaria, enuresis, dificultad para defecar',
      'Trastornos mentales agudos, epilepsia, manía',
      'Emisión seminal, amenorrea'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida (preferible en prolapsos y vacío)',
      deqi: 'Distensión local profunda en el periné'
    },
    combinations: [
      { points: ['Ren-1', 'Du-20'], use: 'Prolapso uterino o rectal (conecta suelo Yin y coronilla Yang)' },
      { points: ['Ren-1', 'Du-26'], use: 'Reanimación en ahogamiento o síncope agudo' },
      { points: ['Ren-1', 'B-6'], use: 'Prurito y Humedad-Calor genital persistente' }
    ],
    clinicalNote: '<b>Precaución:</b> contraindicado punzar durante el <b>embarazo</b>. Vaciar vejiga antes del tratamiento. Aunque su uso clínico cotidiano es menos frecuente por su ubicación íntima, Sūn Sī-miǎo lo incluye entre los <b>13 Puntos Fantasma</b> (<em>Guǐ Cáng</em>) para crisis graves del Shen y coma.',
    nameOrigin: {
      chars: [
        { char: '會', pinyin: 'huì', meaning: 'reunión, convergencia, encuentro' },
        { char: '陰', pinyin: 'yīn', meaning: 'yin; zona inferior, periné, parte oculta' }
      ],
      explanation: 'Huìyīn nombra el punto exacto donde convergen los canales Yin del cuerpo y desde el cual emergen tres grandes vasos extraordinarios: el Ren Mai (anterior), el Du Mai (posterior) y el Chōng Mài (profundo). Es el polo terrestre más bajo del tronco, contraparte exacta de Du-20 (Bǎihuì, «Cien Reuniones») en la coronilla.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Origen de Ren, Du y Chōng', 'Uno de los 13 Puntos Fantasma (Guǐ Cáng)'],
    location: 'En el centro del periné, en la línea media entre el ano y el escroto (varón) o la comisura posterior de la vulva (mujer).',
    functions: [
      {
        title: 'Reunión del Yin · fuente común de Ren, Du y Chōng',
        text: 'Según Deadman, esta convergencia anatómico-energética explica el extraordinario alcance de Ren-1: es la raíz común de los tres vasos que nacen en el periné (Ren gobierna el Yin, Du el Yang y Chōng la Sangre). Estimular Ren-1 reequilibra simultáneamente el eje anterior, el posterior y el suelo pélvico.'
      },
      {
        title: 'Reanima y abre los orificios · coma y trastornos del Shen',
        text: 'Como punto Fantasma y base del eje vertical hacia el cerebro (vía Du Mai), se utiliza clásicamente para rescatar la conciencia en ahogamiento, asfixia y síncope severo (combinar con Du-26), así como en manía, epilepsia y delirio agudo.'
      },
      {
        title: 'Drena Humedad-Calor y beneficia las dos salidas inferiores',
        text: 'Su ubicación directa entre la uretra/genitales y el ano le permite tratar trastornos agudos y crónicos de ambos orificios: prurito y dolor genital, hemorroides, fístulas, retención urinaria, enuresis, emisión seminal y estreñimiento por bloqueo local.'
      },
      {
        title: 'Sostiene y eleva el Qi en prolapsos',
        text: 'En pareja polar con Du-20 (la raíz más baja con la cima más alta del cuerpo), eleva el Yang hundido en prolapso uterino o rectal y debilidad severa del suelo pélvico (especialmente con moxa indirecta).'
      },
      {
        title: 'Diferencial en el canal · Ren-1 vs. Ren-2 y Du-1',
        text: 'Elige Ren-1 en reanimación de ahogamiento, patología severa del periné o como ancla polar en prolapsos junto con Du-20; frente a Ren-2 (en el pubis, más práctico y cotidiano para problemas urinarios y genitales anteriores) y Du-1 (junto al cóccix, más específico para hemorroides, diarrea y trastorno del eje dorsal).'
      }
    ]
  },

  'Ren-2': {
    name: 'Qūgǔ',
    spanish: 'Hueso Curvo',
    chinese: '曲骨',
    clinicalKey: '<b>Cruce del Ren Mai con el canal del Hígado</b> en el borde superior del pubis. Punto local clave para <em>trastornos genitales externos, micción difícil y frío en el bajo vientre</em>.',
    locationSteps: [
      'Pedir al paciente que <b>vacíe la vejiga</b> y se acueste boca arriba.',
      'Palpar la línea media abdominal hacia abajo hasta encontrar el borde duro de la <b>sínfisis púbica</b>.',
      'El punto se aloja en la <b>depresión del borde superior</b> de la sínfisis púbica, a 5 cun bajo el ombligo.'
    ],
    indications: [
      'Retención urinaria, disuria, micción frecuente o enuresis',
      'Impotencia, emisión seminal, dolor genital',
      'Leucorrea, prurito vulvar, dolor menstrual',
      'Hernia (Shan), dolor por frío en el bajo vientre',
      'Prolapso uterino'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Perpendicular (vaciar la vejiga antes)',
      moxa: 'Permitida (muy útil en vacío-frío)',
      deqi: 'Distensión irradiada hacia genitales o vejiga'
    },
    combinations: [
      { points: ['Ren-2', 'B-9'], use: 'Retención urinaria o edema en el bajo vientre' },
      { points: ['Ren-2', 'H-5'], use: 'Prurito genital y Humedad-Calor en canal del Hígado' },
      { points: ['Ren-2', 'V-23'], use: 'Impotencia y emisión seminal por vacío de Yang renal' }
    ],
    clinicalNote: '<b>Precaución:</b> vaciar siempre la vejiga antes de punzar. <b>Contraindicado en embarazo</b> por su cercanía al útero grávido y su acción local directa sobre el suelo pélvico.',
    nameOrigin: {
      chars: [
        { char: '曲', pinyin: 'qū', meaning: 'curvo, arqueado, doblado' },
        { char: '骨', pinyin: 'gǔ', meaning: 'hueso' }
      ],
      explanation: 'Qūgǔ es el nombre anatómico clásico de la sínfisis púbica, por la forma arqueada del arco púbico en el extremo inferior del abdomen. Señala con precisión topográfica el punto exacto donde el Ren Mai asciende desde el periné hacia la pared abdominal.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Cruce con Hígado (Zú Juéyīn)'],
    location: 'En la línea media anterior, en el borde superior de la sínfisis púbica, 5 cun por debajo del ombligo.',
    functions: [
      {
        title: 'Cruce Ren Mai–Hígado sobre la vejiga y genitales',
        text: 'Deadman destaca su doble relación anatómica y de canal: reposa directamente sobre la vejiga y la raíz de los genitales externos, y allí se cruza con el meridiano del Hígado (que rodea los genitales). Esto explica su gran precisión en afecciones urogenitales donde se mezclan vacío del Jiao Inferior y bloqueo hepático.'
      },
      {
        title: 'Regula la Vejiga y la micción',
        text: 'Restaura la apertura y contención vesical tanto en retención aguda como en goteo, enuresis o disuria por Humedad-Calor (combinar con B-9 o Ren-3).'
      },
      {
        title: 'Beneficia los genitales y la esfera sexual',
        text: 'Fortalece el Yang del Riñón cuando se usa con moxa (impotencia, emisión seminal, leucorrea clara y frío en el bajo vientre) y desbloquea dolor/prurito vulvar o testicular junto con H-5.'
      },
      {
        title: 'Alivia hernias y dolor del bajo vientre',
        text: 'Por su cruce con el Hígado, relaja el espasmo y el frío estancado en el canal inguinal (trastorno Shan) y en el dolor hipogástrico bajo.'
      },
      {
        title: 'Diferencial en el canal · Ren-2 vs. Ren-3 y Ren-1',
        text: 'Elige Ren-2 cuando el problema está muy localizado en el pubis, la raíz genital o la uretra externa (dolor genital, prurito, disuria baja) como alternativa accesible a Ren-1; frente a Ren-3 (1 cun arriba, Mu oficial de la Vejiga, más potente para infecciones vesicales y útero).'
      }
    ]
  },

  'Ren-6': {
    name: 'Qìhǎi',
    spanish: 'Mar del Qi',
    chinese: '氣海',
    clinicalKey: '<b>Gran tónico del Qi</b> del cuerpo y centro del <em>Dan Tian</em> inferior. Famoso para <em>mover el Qi estancado del bajo vientre</em>, consolidar el Yang y rescatar del colapso.',
    locationSteps: [
      'Localizar el <b>ombligo</b> y el borde superior de la sínfisis púbica (5 cun).',
      'Medir <b>1,5 cun por debajo del ombligo</b> en la línea media anterior.',
      'Queda a mitad de camino entre Ren-8 (ombligo) y Ren-4 (3 cun bajo el ombligo), justo sobre Ren-5.'
    ],
    indications: [
      'Fatiga crónica, agotamiento, debilidad del Qi',
      'Colapso del Yang (sudor frío, extremidades heladas, shock)',
      'Distensión y dolor abdominal, diarrea crónica, estreñimiento por vacío',
      'Prolapsos (uterino, rectal, gástrico), metrorragia por vacío',
      'Menstruación irregular, dismenorrea, leucorrea, infertilidad',
      'Enuresis, impotencia, emisión seminal, asma crónica'
    ],
    technique: {
      depth: '0,8–1,5 cun',
      direction: 'Perpendicular (vaciar la vejiga antes)',
      moxa: '<em>Muy recomendada</em> (pilar de longevidad y Yang)',
      deqi: 'Sensación cálida y expansiva hacia el bajo vientre'
    },
    combinations: [
      { points: ['Ren-6', 'E-36'], use: 'Gran tonificación de Qi, fatiga y defensas bajas' },
      { points: ['Ren-6', 'H-3'], use: 'Mover Qi estancado en el abdomen inferior y dismenorrea' },
      { points: ['Ren-6', 'DU-20'], use: 'Prolapsos y hundimiento del Qi central' }
    ],
    clinicalNote: '<b>Precaución:</b> contraindicado punzar profundo durante el <b>embarazo</b>. Clásicamente considerado el punto supremo para tonificar el <b>Qi adquirido y original</b> en el hombre y en toda enfermedad crónica con cansancio y sensación de vacío abdominal.',
    nameOrigin: {
      chars: [
        { char: '氣', pinyin: 'qì', meaning: 'qi, aliento vital, energía' },
        { char: '海', pinyin: 'hǎi', meaning: 'mar, océano, gran reservorio' }
      ],
      explanation: 'Qìhǎi designa literalmente el «Mar del Qi»: el océano energético del Dan Tian inferior donde el Qi se acumula y desde donde irradia a todo el cuerpo. El clásico afirma que «todo el Qi bajo el cielo se reúne aquí», convirtiéndolo en la reserva vital más célebre para restaurar la fuerza.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Centro del Dan Tian inferior', 'Gran tónico del Qi'],
    location: 'En la línea media anterior, 1,5 cun por debajo del ombligo.',
    functions: [
      {
        title: 'Tonifica el Qi y consolida el Yuan Qi · «Mar del Qi»',
        text: 'Deadman lo distingue con nitidez: si Ren-4 es el almacén de la Esencia (Jing) y la Sangre, Ren-6 es el motor dinámico del Qi. Tonifica a la vez el Qi adquirido y el Qi original, reconstruyendo la energía en fatiga severa, voz débil, convalecencia, asma por vacío renal y defensas bajas (esencial con E-36).'
      },
      {
        title: 'Rescata el Yang colapsado y eleva el Qi hundido',
        text: 'Con moxibustión abundante calienta el Dan Tian y revierte el colapso de Yang (extremidades heladas, sudoración fría, pulso imperceptible). Al ascender el Qi central, trata prolapsos uterinos, rectales o gástricos y hemorroides crónicas (combinar con Du-20).'
      },
      {
        title: 'Regula y mueve el Qi del abdomen inferior',
        text: 'No solo tonifica: también moviliza el Qi estancado del bajo vientre cuando hay frío o tensión emocional (distensión abdominal, hernias, estreñimiento atónico, diarrea crónica, dolor abdominal periumbilical).'
      },
      {
        title: 'Regula menstruación y esfera urogenital',
        text: 'Fortalece el útero y la Vejiga en dismenorrea, amenorrea, metrorragia por vacío, leucorrea abundante, enuresis, impotencia y emisión seminal.'
      },
      {
        title: 'Diferencial en el canal · Ren-6 vs. Ren-4 y Ren-12',
        text: 'Elige Ren-6 cuando predomina deficiencia o estancamiento de Qi (agotamiento, distensión, prolapsos, diarrea); frente a Ren-4 (1,5 cun abajo, superior en deficiencia profunda de Jing, Yin, Yang renal y Sangre uterina) y Ren-12 (4 cun sobre el ombligo, centrado en el Jiao Medio y el Estómago).'
      }
    ]
  },

  'Ren-7': {
    name: 'Yīnjiāo',
    spanish: 'Cruce del Yin',
    chinese: '陰交',
    clinicalKey: '<b>Cruce del Ren Mai con el Chōng Mài y el canal del Riñón</b>. Especializado en <em>dismenorrea, hemorragia uterina, infertilidad y edema</em> con frío en el bajo vientre.',
    locationSteps: [
      'Localizar el <b>ombligo</b> (Ren-8).',
      'Medir exactamente <b>1 cun por debajo del ombligo</b> en la línea media anterior.',
      'Queda justo entre el ombligo (Ren-8) y el Mar del Qi (Ren-6, 1,5 cun bajo el ombligo).'
    ],
    indications: [
      'Menstruación irregular, amenorrea, metrorragia',
      'Dismenorrea severa, infertilidad, leucorrea',
      'Dolor frío alrededor y debajo del ombligo',
      'Edema, retención urinaria, ascitis',
      'Hernia (Shan), prurito genital',
      'Colapso del Yang (con moxa)'
    ],
    technique: {
      depth: '0,8–1,2 cun',
      direction: 'Perpendicular (vaciar la vejiga antes)',
      moxa: 'Permitida (muy útil en vacío-frío y humedad)',
      deqi: 'Distensión local irradiada hacia útero o periumbilical'
    },
    combinations: [
      { points: ['Ren-7', 'B-6'], use: 'Dismenorrea e irregularidad menstrual (eje Ren–Chōng–Yin)' },
      { points: ['Ren-7', 'Ren-9'], use: 'Edema y distensión abdominal por agua' },
      { points: ['Ren-7', 'R-3'], use: 'Infertilidad y vacío de Riñón' }
    ],
    clinicalNote: '<b>Precaución:</b> contraindicado punzar profundo en el <b>embarazo</b>. El sufijo «Cruce del Yin» lo distingue del homónimo Du-28 (Yīnjiāo, en la encía superior). Muy apreciado por Deadman en ginecología con <em>estasis fría o Humedad</em>.',
    nameOrigin: {
      chars: [
        { char: '陰', pinyin: 'yīn', meaning: 'yin; sangre, líquidos, bajo vientre' },
        { char: '交', pinyin: 'jiāo', meaning: 'cruce, intersección, encuentro' }
      ],
      explanation: 'Nombra la encrucijada energética donde el Ren Mai (Mar del Yin) se cruza con el Chōng Mài (Mar de la Sangre) y el canal del Riñón (Shào Yīn). Tres grandes corrientes Yin se entrelazan a solo 1 cun bajo el ombligo.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Cruce con Chōng Mài y Riñón'],
    location: 'En la línea media anterior, 1 cun por debajo del ombligo.',
    functions: [
      {
        title: 'Triple cruce Yin · Ren Mai, Chōng Mài y Riñón',
        text: 'A diferencia de Ren-6 (orientado al Qi), el cruce directo de Ren-7 con el Chōng Mài («Mar de la Sangre») y el Riñón explica su afinidad específica con la Sangre uterina, el útero y los líquidos del Jiao Inferior.'
      },
      {
        title: 'Regula la menstruación y nutre el útero',
        text: 'Indicado en amenorrea, metrorragia, dismenorrea con coágulos, infertilidad, leucorrea y dolor uterino postparto (combinar con B-6 o R-3).'
      },
      {
        title: 'Calienta el bajo vientre y disipa el Frío',
        text: 'Con moxibustión alivia el dolor frío periumbilical e hipogástrico, las hernias (Shan) y la sensación de vacío frío en el centro abdominal.'
      },
      {
        title: 'Regula las vías del agua · edema',
        text: 'Por su vínculo con el Riñón y la cercanía a Ren-8 y Ren-9, apoya la eliminación de edema, ascitis y retención urinaria (explicación clásica: el agua del Jiao Inferior responde bien al eje Ren-7 + Ren-9).'
      },
      {
        title: 'Diferencial en el canal · Ren-7 vs. Ren-6 y Ren-4',
        text: 'Elige Ren-7 cuando la ginecología o el dolor subumbilical mezclan Chōng Mài (Sangre/coágulos) con edema o humedad fría; frente a Ren-6 (tónico general de Qi y prolapsos) y Ren-4 (reconstrucción profunda del Jing y la fertilidad).'
      }
    ]
  },

  'Ren-8': {
    name: 'Shénquè',
    spanish: 'Palacio del Espíritu',
    chinese: '神闕',
    clinicalKey: '<b>El ombligo</b> — puerta primordial entre el Qi congénito y adquirido. <b>PUNCIÓN PROHIBIDA</b>. Técnica exclusiva: <em>moxibustión indirecta sobre sal o jengibre</em> para rescatar el Yang colapsado.',
    locationSteps: [
      'Situado exactamente en el <b>centro del ombligo</b>.',
      'No requiere mediciones adicionales: es la referencia central (0 cun) de todo el abdomen.'
    ],
    indications: [
      'Colapso del Yang (shock, pulso débil, sudor frío, coma)',
      'Diarrea crónica o súbita, disentería fría, borborigmos',
      'Dolor abdominal intenso por Frío (con moxa sobre sal)',
      'Prolapso rectal, incontinencia fecal o urinaria',
      'Edema abdominal, ascitis',
      'Deficiencia profunda de Yang de Bazo y Riñón'
    ],
    technique: {
      depth: '<b>PROHIBIDA la punción</b>',
      direction: 'No punzar jamás',
      moxa: '<em>Técnica exclusiva</em>: moxa indirecta con sal (colapso/frío) o jengibre (diarrea)',
      deqi: 'Calor profundo que penetra hacia la columna lumbar (Mìngmén)'
    },
    combinations: [
      { points: ['Ren-8', 'Ren-4'], use: 'Moxa en colapso del Yang, agotamiento extremo y frío' },
      { points: ['Ren-8', 'E-36'], use: 'Diarrea crónica por vacío de Yang de Bazo-Riñón' },
      { points: ['Ren-8', 'Du-4'], use: 'Calentar el eje anterior-posterior del fuego vital (Mìngmén)' }
    ],
    clinicalNote: '<b>⚠ PUNCIÓN ESTRICTAMENTE PROHIBIDA</b> en los textos clásicos y en Deadman (riesgo de infección/peritonitis e intolerancia local). Rellenar el ombligo con <b>sal gruesa limpia</b> y aplicar conos de moxa sobre ella es la técnica clásica más potente para rescatar el Yang.',
    nameOrigin: {
      chars: [
        { char: '神', pinyin: 'shén', meaning: 'espíritu, vitalidad, fuerza divina' },
        { char: '闕', pinyin: 'què', meaning: 'torre de palacio, puerta imperial' }
      ],
      explanation: 'Durante la gestación el cordón umbilical nutre directamente al embrión desde la madre. Tras el nacimiento, el ombligo queda como la «Puerta del Palacio del Espíritu»: la cicatriz sagrada que guarda la memoria del Qi prenatal y lo comunica con el Jiao Medio.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Centro umbilical · Solo moxibustión'],
    location: 'En el centro exacto del ombligo.',
    functions: [
      {
        title: 'Puerta del Qi prenatal y eje del Yang vital',
        text: 'Según Deadman, Ren-8 ocupa el vértice anatómico que unió al feto con el origen vital. El calor de la moxa penetra directamente hasta el Bazo, el Riñón y el Mìngmén (Du-4), despertando el Yang cuando las agujas resultan insuficientes.'
      },
      {
        title: 'Rescata el Yang colapsado (acción clásica suprema)',
        text: 'La moxa con sal en Ren-8 es el recurso más celebrado para el shock, las extremidades heladas, la sudoración profusa fría, la diarrea coleriforme y la pérdida de conciencia por agotamiento extremo del Yang (sinergia con Ren-4 y Ren-6).'
      },
      {
        title: 'Calienta el Jiao Medio y detiene la diarrea',
        text: 'Fortalece el fuego digestivo de Bazo y Estómago: diarrea matutina, heces con comida sin digerir, borborigmos, cólicos abdominales por Frío y prolapso rectal (moxa sobre rodaja de jengibre).'
      },
      {
        title: 'Drena la Humedad y el agua abdominal',
        text: 'Al calentar el centro, reactiva la transformación de los líquidos en edema, ascitis e incontinencia urinaria por vacío de Yang.'
      },
      {
        title: 'Diferencial en el canal · Ren-8 vs. Ren-6 y Ren-4',
        text: 'Elige Ren-8 únicamente con moxibustión en crisis agudas de Frío/colapso, diarrea severa o dolor umbilical frío; frente a Ren-6 y Ren-4 (que sí admiten aguja y moxa combinadas para tratamientos prolongados de tonificación).'
      }
    ]
  },

  'Ren-9': {
    name: 'Shuǐfēn',
    spanish: 'Separación de las Aguas',
    chinese: '水分',
    clinicalKey: '<b>Punto maestro del metabolismo de líquidos</b> en la línea media abdominal. «Separa las aguas» claras de las turbias: primera opción anterior para <em>edema, ascitis y retención de líquidos</em>.',
    locationSteps: [
      'Localizar el <b>centro del ombligo</b> (Ren-8).',
      'Medir exactamente <b>1 cun por encima del ombligo</b> en la línea media anterior.',
      'Queda directamente bajo el nivel de Ren-10 (2 cun sobre el ombligo).'
    ],
    indications: [
      'Edema generalizado o facial, ascitis',
      'Retención urinaria, oliguria',
      'Diarrea, heces líquidas, borborigmos',
      'Distensión y dolor abdominal por agua o flema',
      'Náuseas, vómitos, pesadez corporal'
    ],
    technique: {
      depth: '0,8–1,2 cun',
      direction: 'Perpendicular',
      moxa: '<em>Muy recomendada</em> (la moxa evapora y transforma la Humedad)',
      deqi: 'Distensión abdominal local'
    },
    combinations: [
      { points: ['Ren-9', 'B-9'], use: 'Edema y retención de líquidos (eje anterior + pierna)' },
      { points: ['Ren-9', 'E-28'], use: 'Ascitis y disuria por acumulación de agua' },
      { points: ['Ren-9', 'V-22'], use: 'Regular los tres calentadores y las vías del agua' }
    ],
    clinicalNote: '<b>Precaución:</b> la moxibustión es especialmente eficaz en edema crónico por vacío de Yang de Bazo-Riñón. Nota clásica: el nombre advierte que su acción es <b>distribuir fluidos</b> — no drenar en exceso en pacientes deshidratados.',
    nameOrigin: {
      chars: [
        { char: '水', pinyin: 'shuǐ', meaning: 'agua, líquidos corporales' },
        { char: '分', pinyin: 'fēn', meaning: 'separar, dividir, repartir' }
      ],
      explanation: 'Shuǐfēn alude a la frontera anatómica clásica entre el intestino delgado y el colon, donde se «separan las aguas»: los líquidos claros se absorben hacia el Bazo y los turbios descienden hacia la Vejiga para ser excretados.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Regulador mayor de las aguas'],
    location: 'En la línea media anterior, 1 cun por encima del ombligo.',
    functions: [
      {
        title: 'Separa lo claro de lo turbio · eje hídrico abdominal',
        text: 'Según Deadman, Ren-9 se sitúa en el paso funcional entre el Jiao Medio (transformación) y el Inferior (excreción). Al estimular el Qi del intestino delgado y el Bazo, divide el agua nutritiva de la turbia, resolviendo el estancamiento de líquidos.'
      },
      {
        title: 'Resuelve edema y ascitis (acción principal)',
        text: 'Es el punto anterior más importante del cuerpo para drenar edema (tanto de origen Yang/exceso como Yin/vacío con moxa), ascitis, pesadez y retención urinaria (sinergia clásica con B-9 y E-28).'
      },
      {
        title: 'Armoniza los intestinos y detiene la diarrea acuosa',
        text: 'Cuando la Humedad no se separa correctamente, el agua se mezcla con las heces produciendo diarrea líquida y borborigmos. Ren-9 reorienta el agua hacia la Vejiga y consolida las deposiciones.'
      },
      {
        title: 'Descongestiona la distensión abdominal y gástrica',
        text: 'Alivia la sensación de vientre lleno de líquido, náuseas y vómitos con moco o agua clara causados por retención de fluidos en el centro.'
      },
      {
        title: 'Diferencial en el canal · Ren-9 vs. Ren-5 y Ren-10',
        text: 'Elige Ren-9 como punto anterior seguro y específico para todo edema y ascitis (no tiene la cautela clásica de fertilidad de Ren-5); frente a Ren-10 (1 cun arriba, centrado en estancamiento de alimentos y digestión) y Ren-5 (Mu del San Jiao, más bajo y centrado en retención urinaria y frío pélvico).'
      }
    ]
  },

  'Ren-10': {
    name: 'Xiàwǎn',
    spanish: 'Epigastrio Inferior',
    chinese: '下脘',
    clinicalKey: '<b>Cruce del Ren Mai con el canal del Bazo</b> en la base del estómago (píloro). Punto clave para <em>indigestión, estancamiento de alimentos y diarrea</em> en el Jiao Medio.',
    locationSteps: [
      'Localizar el ombligo (Ren-8) y el ángulo esternocostal (8 cun de distancia).',
      'Medir exactamente <b>2 cun por encima del ombligo</b> en la línea media anterior.',
      'Queda a mitad de camino entre Ren-8 (0 cun) y Ren-12 (4 cun).'
    ],
    indications: [
      'Estancamiento de alimentos, indigestión, plenitud epigástrica',
      'Dolor abdominal periumbilical o epigástrico bajo',
      'Heces con comida sin digerir, diarrea crónica',
      'Náuseas, vómitos, eructos fétidos',
      'Pérdida de peso y apetito en niños (vacío de Bazo)'
    ],
    technique: {
      depth: '0,8–1,2 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida (muy útil en frío/vacío de Bazo)',
      deqi: 'Distensión local en la parte baja del estómago'
    },
    combinations: [
      { points: ['Ren-10', 'E-36'], use: 'Tonificar la digestión y mover comida estancada' },
      { points: ['Ren-10', 'E-25'], use: 'Diarrea con alimentos no digeridos y borborigmos' },
      { points: ['Ren-10', 'Ren-12'], use: 'Estancamiento alimentario y dolor epigástrico completo' }
    ],
    clinicalNote: 'Forma la clásica tríada gástrica sobre el estómago: <b>Ren-13</b> (cúspide/cardias), <b>Ren-12</b> (cuerpo/centro) y <b>Ren-10</b> (salida/píloro). Excelente cuando los alimentos «no bajan hacia el intestino».',
    nameOrigin: {
      chars: [
        { char: '下', pinyin: 'xià', meaning: 'inferior, bajo' },
        { char: '脘', pinyin: 'wǎn', meaning: 'cavidad del estómago, epigastrio' }
      ],
      explanation: 'Descriptivo anatómico puro: sitúa el punto sobre la cavidad inferior del estómago (región pilórica), completando junto con Zhōngwǎn (Ren-12, medio) y Shàngwǎn (Ren-13, superior) la división clásica del epigastrio.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Cruce con Bazo (Zú Tàiyīn)'],
    location: 'En la línea media anterior, 2 cun por encima del ombligo.',
    functions: [
      {
        title: 'Cruce Ren Mai–Bazo en la salida del Estómago',
        text: 'Deadman explica su especialidad gástrica baja: al ubicarse sobre el píloro y cruzarse con el canal del Bazo, Ren-10 coordina el paso de los alimentos desde el Estómago hacia el intestino delgado y sostiene la transformación digestiva.'
      },
      {
        title: 'Despeja el estancamiento de alimentos',
        text: 'Indicado en pesadez tras comer, distensión epigástrica baja, eructos con olor ácido o agrio, náuseas y sensación de que la comida «no baja».'
      },
      {
        title: 'Fortalece el Bazo y consolida las heces',
        text: 'Resuelve la diarrea crónica, los borborigmos y las heces con restos sin digerir (combinar con E-25 o E-36), siendo muy eficaz también en trastornos digestivos pediátricos.'
      },
      {
        title: 'Armoniza el flujo del Jiao Medio hacia abajo',
        text: 'Ayuda a descender masas o acumulaciones blandas por comida estancada y Humedad en la zona media del abdomen.'
      },
      {
        title: 'Diferencial en el canal · Ren-10 vs. Ren-12 y Ren-13',
        text: 'Dentro de la tríada gástrica, elige Ren-10 cuando el bloqueo está abajo (salida del estómago, indigestión hacia diarrea o heces con comida); frente a Ren-12 (Mu central del Estómago, regulador global) y Ren-13 (boca del estómago, náuseas/vómitos altos y reflujo).'
      }
    ]
  },

  'Ren-11': {
    name: 'Jiànlǐ',
    spanish: 'Establecer el Interior',
    chinese: '建里',
    clinicalKey: 'Punto intermedio del epigastrio entre Ren-10 y Ren-12. <em>Armoniza el Estómago, transforma la Humedad y calma el pecho</em> cuando la comida y el Qi quedan atascados.',
    locationSteps: [
      'Localizar el ombligo (Ren-8) y Ren-12 (4 cun sobre el ombligo).',
      'Medir <b>3 cun por encima del ombligo</b> en la línea media anterior (1 cun bajo Ren-12).'
    ],
    indications: [
      'Dolor y distensión epigástrica',
      'Falta de apetito, indigestión, borborigmos',
      'Náuseas, vómitos, opresión abdominal',
      'Edema, hinchazón abdominal por Humedad',
      'Dolor y opresión en el pecho (con raíz gástrica)'
    ],
    technique: {
      depth: '0,8–1,2 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local epigástrica'
    },
    combinations: [
      { points: ['Ren-11', 'Pc-6'], use: 'Dolor epigástrico con opresión torácica y náuseas' },
      { points: ['Ren-11', 'E-36'], use: 'Debilidad digestiva y pérdida de apetito' },
      { points: ['Ren-11', 'B-9'], use: 'Edema y Humedad del Jiao Medio' }
    ],
    clinicalNote: 'Útil como alternativa o refuerzo de <b>Ren-12</b> cuando la zona de 4 cun sobre el ombligo está demasiado sensible o se busca incidir ligeramente más abajo en la <em>armonización del Jiao Medio y el edema</em>.',
    nameOrigin: {
      chars: [
        { char: '建', pinyin: 'jiàn', meaning: 'establecer, construir, edificar' },
        { char: '里', pinyin: 'lǐ', meaning: 'interior, centro, hogar' }
      ],
      explanation: '«Establecer el Interior» evoca su función de reconstruir y asentar el Jiao Medio —el «hogar interior» de la digestión— devolviendo firmeza al Bazo y al Estómago cuando la Humedad o el estancamiento debilitan el centro.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Armonizador del Jiao Medio'],
    location: 'En la línea media anterior, 3 cun por encima del ombligo.',
    functions: [
      {
        title: 'Estabiliza y armoniza el Estómago',
        text: 'Según Deadman, Ren-11 comparte la acción central de Ren-12 aunque de forma más suave y focalizada en el movimiento descendente: alivia dolor epigástrico, plenitud, falta de apetito, vómitos y retención de alimentos.'
      },
      {
        title: 'Transforma la Humedad y reduce el edema',
        text: 'Favorece la distribución de los líquidos retenidos en el abdomen medio, apoyando el tratamiento del edema y la distensión blanda con borborigmos (junto con B-9 o Ren-9).'
      },
      {
        title: 'Despeja la opresión torácica de origen digestivo',
        text: 'Al liberar el estancamiento en el centro abdominal, reduce la presión ascendente hacia el diafragma y el corazón (opresión del pecho, malestar tras comer; combinar con Pc-6).'
      },
      {
        title: 'Fortalece el Bazo en convalecencia',
        text: 'Especialmente con moxa, reconstruye gradualmente la capacidad digestiva en pacientes debilitados sin agobiar un epigastrio reactivo.'
      },
      {
        title: 'Diferencial en el canal · Ren-11 vs. Ren-12 y Ren-10',
        text: 'Elige Ren-11 cuando buscas un apoyo más suave o complementario a Ren-12 (p. ej., epigastrio muy sensible o edema medio); frente a Ren-12 (Mu principal del Estómago y Hui de los Fu) y Ren-10 (más enfocado en diarrea y alimentos sin digerir).'
      }
    ]
  },

  'Ren-13': {
    name: 'Shàngwǎn',
    spanish: 'Epigastrio Superior',
    chinese: '上脘',
    clinicalKey: '<b>Cruce del Ren Mai con Intestino Delgado y Estómago</b> sobre el cardias. Especialista en <em>náuseas, vómitos, reflujo, hipo y Flema</em> que asciende al pecho.',
    locationSteps: [
      'Localizar el ombligo (Ren-8) y el ángulo esternocostal (8 cun).',
      'Medir <b>5 cun por encima del ombligo</b> en la línea media anterior (1 cun sobre Ren-12).'
    ],
    indications: [
      'Náuseas, vómitos, reflujo ácido, hipo',
      'Dolor y ardor epigástrico alto',
      'Epilepsia, manía, agitación (Flema que nubla el Corazón)',
      'Palpitaciones y opresión torácica postprandial',
      'Vómito con sangre (hematemesis)'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Perpendicular u oblicua descendente (cuidado: hígado)',
      moxa: 'Permitida',
      deqi: 'Distensión local alta en el epigastrio'
    },
    combinations: [
      { points: ['Ren-13', 'Pc-6'], use: 'Vómitos, reflujo e hipo por qi rebelde del Estómago' },
      { points: ['Ren-13', 'E-40'], use: 'Epilepsia y trastornos del Shen por Flema gástrica' },
      { points: ['Ren-13', 'Ren-12'], use: 'Dolor epigástrico con estancamiento y náuseas' }
    ],
    clinicalNote: '<b>Precaución:</b> evitar punción profunda hacia arriba por la proximidad del lóbulo izquierdo del hígado y el diafragma. Es el punto de la tríada gástrica más eficaz contra el <b>reflujo y los vómitos altos</b>.',
    nameOrigin: {
      chars: [
        { char: '上', pinyin: 'shàng', meaning: 'superior, alto' },
        { char: '脘', pinyin: 'wǎn', meaning: 'cavidad del estómago, epigastrio' }
      ],
      explanation: 'Completa por arriba la tríada del epigastrio (Ren-10 inferior, Ren-12 medio, Ren-13 superior), ubicándose sobre el cardias —la puerta de entrada superior del estómago— donde se decide si el alimento y el Qi descienden o se rebelan hacia arriba.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Cruce con Estómago e Intestino Delgado'],
    location: 'En la línea media anterior, 5 cun por encima del ombligo.',
    functions: [
      {
        title: 'Cruce Ren Mai–Estómago–ID sobre el cardias',
        text: 'Deadman explica su clara polaridad ascendente-descendente: al ubicarse en la boca del estómago y conectarse con Estómago e Intestino Delgado, Ren-13 actúa como válvula antirreflujo que somete el Qi rebelde gástrico.'
      },
      {
        title: 'Detiene vómitos, náuseas, reflujo e hipo (acción principal)',
        text: 'Más eficaz que Ren-10 y Ren-12 para la regurgitación ácida, los vómitos súbitos, el hipo rebelde y la sensación de ardor bajo el esternón (excelente con Pc-6).'
      },
      {
        title: 'Transforma la Flema que asciende al Corazón',
        text: 'Su cercanía al corazón y al diafragma le permite dispersar la Flema nacida en el Estómago antes de que nuble los orificios del Corazón: epilepsia, manía, agitación y palpitaciones tras comer (combinar con E-40).'
      },
      {
        title: 'Alivia el dolor epigástrico alto y la plenitud torácica',
        text: 'Dispersa el estancamiento de comida y Fuego en el epigastrio superior, útil también como apoyo en hematemesis por Calor gástrico.'
      },
      {
        title: 'Diferencial en el canal · Ren-13 vs. Ren-12 y Ren-14',
        text: 'Elige Ren-13 cuando lideran el reflujo, los vómitos o el hipo en la boca del estómago; frente a Ren-12 (1 cun abajo, tónico/regulador general de todo el Estómago) y Ren-14 (1 cun arriba, Mu del Corazón, más específico para el Shen y la angina).'
      }
    ]
  },

  'Ren-15': {
    name: 'Jiūwěi',
    spanish: 'Cola de la Tórtola',
    chinese: '鳩尾',
    clinicalKey: '<b>Luo del Ren Mai</b> (uno de los Grandes Luo) y <em>Punto Fuente del Qi de los cinco órganos</em>. Punto supremo para <em>calmar el Shen, transformar Flema y tratar epilepsia y ansiedad</em>.',
    locationSteps: [
      'Localizar el <b>ángulo esternocostal</b> y el extremo inferior de la apófisis xifoides.',
      'El punto se aloja justo <b>bajo la punta de la apófisis xifoides</b>, a 7 cun sobre el ombligo.',
      'Si la xifoides es larga o variable, medir <b>1 cun sobre Ren-14</b> en la línea media anterior.'
    ],
    indications: [
      'Epilepsia, manía, psicosis, locura (Flema-Fuego)',
      'Ansiedad severa, palpitaciones, insomnio, tristeza',
      'Opresión y dolor en el pecho, angina',
      'Tos, asma, disnea, hipo, reflujo',
      'Prurito abdominal (exceso del Luo), flacidez (vacío del Luo)'
    ],
    technique: {
      depth: '0,4–0,6 cun',
      direction: 'Oblicua descendente (nunca perpendicular ni ascendente)',
      moxa: 'Permitida con cautela',
      deqi: 'Distensión suave bajo el esternón'
    },
    combinations: [
      { points: ['Ren-15', 'C-7'], use: 'Ansiedad profunda, insomnio y agitación del Shen' },
      { points: ['Ren-15', 'Pc-5'], use: 'Epilepsia y trastornos mentales por Flema en Corazón' },
      { points: ['Ren-15', 'E-36'], use: 'Fortalecer el Qi abdominal en vacío del Luo' }
    ],
    clinicalNote: '<b>⚠ Precaución anatómica:</b> jamás punzar profundo ni hacia arriba (riesgo de perforar el <b>lóbulo izquierdo del hígado</b> o el pericardio). Símbolo de gran jerarquía: el <em>Lingshu</em> lo nombra «Fuente de la Grasa» (Yuan de todos los órganos Yin).',
    nameOrigin: {
      chars: [
        { char: '鳩', pinyin: 'jiū', meaning: 'tórtola, paloma' },
        { char: '尾', pinyin: 'wěi', meaning: 'cola, extremo' }
      ],
      explanation: 'Alude a la forma triangular de la apófisis xifoides en la punta inferior del esternón, que recuerda a la cola de una tórtola. Aquí se dispersa el gran vaso Luo del Ren Mai por toda la pared abdominal.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Luo del Ren Mai (大络)', 'Fuente de los cinco Zang (Gao Yuan)'],
    location: 'En la línea media anterior, justo bajo la apófisis xifoides, 7 cun por encima del ombligo.',
    functions: [
      {
        title: 'Gran Luo del Ren Mai · abanico protector del abdomen',
        text: 'Según Deadman, desde Ren-15 el vaso Luo se ramifica en abanico sobre todo el abdomen, nutriendo la piel y los tejidos anteriores. Su síndrome clásico (Lingshu): en exceso causa dolor en la piel del abdomen; en deficiencia, prurito.'
      },
      {
        title: 'Calma el Shen y abre los orificios (acción principal)',
        text: 'Como punto «Fuente» conectado con el Corazón y el diafragma, es incluso más potente que Ren-14 para calmar la ansiedad profunda, la tristeza, las palpitaciones y los cuadros graves de Flema-Fuego (epilepsia, manía, delirio; combinar con C-7 o Pc-5).'
      },
      {
        title: 'Libera el pecho y desciende el Qi rebelde',
        text: 'Desbloquea la constricción diafragmática y costal: opresión torácica, tos, disnea, asma, náuseas, reflujo e hipo.'
      },
      {
        title: 'Armoniza los cinco Zang desde el centro',
        text: 'El clásico lo cita como punto Yuan de los cinco órganos Yin (Gaoyuan), útil en agotamiento psicoemocional que involucra Corazón, Pulmón y Estómago simultáneamente.'
      },
      {
        title: 'Diferencial en el canal · Ren-15 vs. Ren-14 y Ren-17',
        text: 'Elige Ren-15 para el Luo del Ren Mai, ansiedad profunda, epilepsia/manía y prurito cutáneo abdominal (siempre oblicuo hacia abajo); frente a Ren-14 (Mu del Corazón, más centrado en angina y eje gástrico) y Ren-17 (Hui del Qi en medio del esternón, centrado en respiración y lactancia).'
      }
    ]
  },

  'Ren-16': {
    name: 'Zhōngtíng',
    spanish: 'Patio Central',
    chinese: '中庭',
    clinicalKey: 'En la unión del cuerpo del esternón con la apófisis xifoides. Despeja la <em>opresión torácica, el reflujo y la dificultad para tragar</em> en el paso entre tórax y epigastrio.',
    locationSteps: [
      'Localizar el <b>5.º espacio intercostal</b> sobre la línea media esternal.',
      'Se encuentra exactamente en la <b>articulación xifoesternal</b>, 1,6 cun bajo Ren-17.'
    ],
    indications: [
      'Opresión y dolor en el pecho',
      'Dificultad para tragar (disfagia), regurgitación',
      'Vómitos, náuseas, reflujo gastroesofágico',
      'Tos, asma, sensación de plenitud bajo el esternón'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Transversa/subcutánea sobre el esternón',
      moxa: 'Permitida',
      deqi: 'Distensión local esternal'
    },
    combinations: [
      { points: ['Ren-16', 'Ren-17'], use: 'Opresión torácica baja y plenitud esternal' },
      { points: ['Ren-16', 'Pc-6'], use: 'Disfagia, reflujo y vómitos con estrés' },
      { points: ['Ren-16', 'E-36'], use: 'Regurgitación por vacío gástrico' }
    ],
    clinicalNote: '<b>Precaución:</b> punzar siempre <b>transverso/subcutáneo</b> pegado al hueso. Aunque es un punto menos famoso, su ubicación exacta sobre el esófago distal lo hace muy útil en <em>reflujo y espasmo esofágico</em>.',
    nameOrigin: {
      chars: [
        { char: '中', pinyin: 'zhōng', meaning: 'central, medio' },
        { char: '庭', pinyin: 'tíng', meaning: 'patio, sala anterior de un palacio' }
      ],
      explanation: '«Patio Central» evoca la antesala del palacio del Corazón (Shānzhōng, Ren-17): el vestíbulo en la base del esternón donde confluyen el tórax y la entrada del estómago.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Punto local esternal'],
    location: 'En la línea media del esternón, al nivel del 5.º espacio intercostal (articulación xifoesternal).',
    functions: [
      {
        title: 'Despeja la bisagra tórax–epigastrio',
        text: 'Deadman señala su función específica por su posición exacta sobre el cardias/diafragma: alivia el bloqueo del Qi justo en la frontera donde el pecho se une con el estómago.'
      },
      {
        title: 'Desciende el Qi rebelde · disfagia y vómitos',
        text: 'Indicado en dificultad para tragar, nudo en el esófago, vómitos (especialmente leche en lactantes), reflujo y plenitud tras comer.'
      },
      {
        title: 'Libera la opresión y plenitud torácica',
        text: 'Apoya a Ren-17 en la opresión esternal baja, la tos y la sensación de respiración bloqueada en la base del pecho.'
      },
      {
        title: 'Diferencial en el canal · Ren-16 vs. Ren-17 y Ren-15',
        text: 'Elige Ren-16 como apoyo local para espasmo esofágico, reflujo y disfagia baja; frente a Ren-17 (Hui del Qi principal para asma, lactancia y pecho) y Ren-15 (Luo del Ren Mai para el Shen).'
      }
    ]
  },

  'Ren-18': {
    name: 'Yùtáng',
    spanish: 'Salón de Jade',
    chinese: '玉堂',
    clinicalKey: 'En el 3.er espacio intercostal sobre el esternón. Punto local torácico que <em>abre el pecho, alivia la tos y calma el dolor intercostal o esternal</em>.',
    locationSteps: [
      'Localizar Ren-17 (4.º espacio intercostal) en la línea media esternal.',
      'Subir un espacio intercostal hasta el nivel del <b>3.er espacio intercostal</b>.'
    ],
    indications: [
      'Tos, asma, disnea, opresión torácica',
      'Dolor en pecho y costillas',
      'Dolor de garganta, vómitos',
      'Angustia o sensación de ahogo torácico'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Transversa/subcutánea sobre el esternón',
      moxa: 'Permitida',
      deqi: 'Distensión local en el esternón'
    },
    combinations: [
      { points: ['Ren-18', 'P-5'], use: 'Tos con flema y opresión torácica alta' },
      { points: ['Ren-18', 'Ren-17'], use: 'Abrir el tórax en asma o disnea' },
      { points: ['Ren-18', 'Pc-6'], use: 'Angustia y dolor esternal por estancamiento' }
    ],
    clinicalNote: '<b>Precaución:</b> punción siempre transversa/subcutánea. Muy práctico como punto de <b>palpación y refuerzo</b> junto a Ren-17 cuando la opresión se sitúa alta en el esternón.',
    nameOrigin: {
      chars: [
        { char: '玉', pinyin: 'yù', meaning: 'jade; precioso, puro, blanco (alusión al Pulmón)' },
        { char: '堂', pinyin: 'táng', meaning: 'salón, cámara interior' }
      ],
      explanation: 'Los puntos superiores del esternón reciben nombres de cámaras nobles alrededor del Corazón y el Pulmón. «Salón de Jade» alude a la pureza metálica del Pulmón que envuelve al Corazón.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Punto local torácico'],
    location: 'En la línea media del esternón, al nivel del 3.er espacio intercostal.',
    functions: [
      {
        title: 'Expande y libera el tórax superior',
        text: 'Relaja el Qi estancado en la parte alta del esternón y los músculos intercostales, aliviando la sensación de pecho apretado y el dolor torácico.'
      },
      {
        title: 'Desciende el Qi pulmonar · tos y asma',
        text: 'Ayuda a abrir la vía respiratoria alta en tos persistente, sibilancias, disnea y opresión asmática (combinar con P-5 o Ren-17).'
      },
      {
        title: 'Calma el malestar esternal y el Qi rebelde',
        text: 'Alivia de forma refleja el dolor de garganta, los vómitos por contracción torácica y la inquietud localizada detrás del esternón.'
      },
      {
        title: 'Diferencial en el canal · Ren-18 vs. Ren-17 y Ren-22',
        text: 'Elige Ren-18 cuando el dolor o la opresión se palpan exactamente sobre el 3.er espacio intercostal; frente a Ren-17 (eje principal de todo el tórax y el Zong Qi) y Ren-22 (fosa supraesternal, más específico para flema en garganta y asma aguda).'
      }
    ]
  },

  'Ren-19': {
    name: 'Zǐgōng',
    spanish: 'Palacio Púrpura',
    chinese: '紫宮',
    clinicalKey: 'En el 2.º espacio intercostal sobre el esternón. Despeja el <em>pecho alto, calma la tos, las sibilancias y la plenitud torácica</em> con molestia en garganta.',
    locationSteps: [
      'Localizar el ángulo esternal de Louis (altura del 2.º cartílago costal).',
      'Bajar ligeramente hasta el nivel del <b>2.º espacio intercostal</b> en la línea media esternal.'
    ],
    indications: [
      'Tos, asma, disnea, sibilancias',
      'Dolor y opresión en la parte alta del pecho',
      'Dolor e inflamación de garganta',
      'Vómitos, náuseas, dificultad para tragar'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Transversa/subcutánea sobre el esternón',
      moxa: 'Permitida',
      deqi: 'Distensión local en el esternón'
    },
    combinations: [
      { points: ['Ren-19', 'Ren-22'], use: 'Tos y asma con sensación de bloqueo en garganta' },
      { points: ['Ren-19', 'P-7'], use: 'Liberar el Pulmón en tos y disnea' },
      { points: ['Ren-19', 'Ren-17'], use: 'Opresión torácica alta y media' }
    ],
    clinicalNote: '<b>Precaución:</b> punción siempre transversa/subcutánea. Nota de nomenclatura: su nombre chino <em>Zǐgōng</em> («Palacio Púrpura», residencia celestial del Emperador) es distinto al punto extra uterino homónimo en el bajo vientre (<em>Zǐgōng</em>, 子宮).',
    nameOrigin: {
      chars: [
        { char: '紫', pinyin: 'zǐ', meaning: 'púrpura; color imperial y celestial' },
        { char: '宮', pinyin: 'gōng', meaning: 'palacio, residencia real' }
      ],
      explanation: 'En la astronomía china, el «Recinto Púrpura» rodea la Estrella Polar en la cima del cielo. Aquí evoca la noble bóveda del pecho superior que alberga al Corazón (el emperador) y a su envoltura.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Punto local torácico'],
    location: 'En la línea media del esternón, al nivel del 2.º espacio intercostal.',
    functions: [
      {
        title: 'Libera la parte alta del pecho',
        text: 'Moviliza el Qi estancado en el esternón superior y despeja la opresión o el dolor entre los segundos espacios intercostales.'
      },
      {
        title: 'Facilita el descenso pulmonar · tos y asma',
        text: 'Al ubicarse cerca de la bifurcación traqueal, calma la tos, las sibilancias y la falta de aire (excelente refuerzo junto con Ren-22 y P-7).'
      },
      {
        title: 'Beneficia la garganta y el esófago alto',
        text: 'Alivia el dolor de garganta, la dificultad para tragar y las náuseas desencadenadas por opresión torácica.'
      },
      {
        title: 'Diferencial en el canal · Ren-19 vs. Ren-20 y Ren-22',
        text: 'Elige Ren-19 para opresión ubicada en el 2.º espacio intercostal; frente a Ren-20 (sobre el ángulo de Louis, 1.er espacio) y Ren-22 (punto maestro de garganta, tráquea y asma agudo).'
      }
    ]
  },

  'Ren-20': {
    name: 'Huágài',
    spanish: 'Dosel Espléndido',
    chinese: '華蓋',
    clinicalKey: 'En el <b>ángulo esternal (de Louis)</b>, al nivel del 1.er espacio intercostal. Alude al Pulmón como «dosel» protector de los órganos: <em>tos, asma y dolor costal alto</em>.',
    locationSteps: [
      'Palpar la fosa supraesternal (Ren-22) y bajar 1 cun hasta el centro del manubrio (Ren-21).',
      'Deslizar el dedo hasta la <b>cresta ósea transversal</b> palpable del ángulo de Louis.',
      'El punto se aloja en la línea media a la altura del <b>1.er espacio intercostal</b>.'
    ],
    indications: [
      'Tos, asma, disnea, sibilancias',
      'Plenitud y dolor en el pecho y costados',
      'Dolor e inflamación de garganta',
      'Vómitos o nudo al tragar'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Transversa/subcutánea sobre el esternón',
      moxa: 'Permitida',
      deqi: 'Distensión local esternal'
    },
    combinations: [
      { points: ['Ren-20', 'P-1'], use: 'Tos y congestión del pecho superior' },
      { points: ['Ren-20', 'Ren-22'], use: 'Asma y flema bloqueando la tráquea' },
      { points: ['Ren-20', 'V-13'], use: 'Consolidar el descenso del Pulmón' }
    ],
    clinicalNote: '<b>Precaución:</b> punzar siempre transverso/subcutáneo. Su referencia anatómica (el ángulo de Louis) es una de las más fáciles de palpar y sirve para contar con precisión los espacios intercostales.',
    nameOrigin: {
      chars: [
        { char: '華', pinyin: 'huá', meaning: 'espléndido, florido, ornamentado' },
        { char: '蓋', pinyin: 'gài', meaning: 'dosel, sombrilla imperial' }
      ],
      explanation: 'En MTC se llama al Pulmón el «Dosel Espléndido» (Huágài) porque corona y cubre a los otros cuatro órganos Zang como la sombrilla ceremonial de un carruaje imperial. Ren-20 marca exactamente la cima de esa bóveda pulmonar.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Punto local pulmonar/esternal'],
    location: 'En la línea media del esternón, en el ángulo esternal, al nivel del 1.er espacio intercostal.',
    functions: [
      {
        title: 'Refleja el «dosel» del Pulmón · expande el tórax',
        text: 'Deadman destaca la estrecha sintonía simbólica y anatómica de Ren-20 con la cúpula pulmonar: abre el pecho alto y favorece la libre expansión respiratoria.'
      },
      {
        title: 'Calma la tos, el asma y las sibilancias',
        text: 'Desciende el Qi rebelde en bronquitis, asma, disnea con flema pegajosa y opresión retroesternal (combinar con P-1 o V-13).'
      },
      {
        title: 'Beneficia la garganta y las costillas superiores',
        text: 'Alivia dolor costal alto, inflamación de garganta y dificultad para tragar asociada a congestión en el mediastino superior.'
      },
      {
        title: 'Diferencial en el canal · Ren-20 vs. Ren-21 y Ren-22',
        text: 'Elige Ren-20 en plenitud ubicada sobre el ángulo esternal / 1.er espacio intercostal; frente a Ren-21 (en el centro del manubrio, más alto y cercano a la faringe) y Ren-22 (punto cardinal para urgencias de tráquea, voz y asma).'
      }
    ]
  },

  'Ren-21': {
    name: 'Xuánjī',
    spanish: 'Pivote de Jade',
    chinese: '璇璣',
    clinicalKey: 'En el centro del <b>manubrio esternal</b>, 1 cun bajo Ren-22. Desbloquea el pecho alto, la <em>tos, la inflamación de garganta y el estancamiento de comida</em> o flema en el esófago.',
    locationSteps: [
      'Palpar el hueco en la base del cuello (<b>fosa supraesternal</b>, Ren-22).',
      'Bajar exactamente <b>1 cun</b> en la línea media, sobre la superficie plana del <b>manubrio esternal</b>.'
    ],
    indications: [
      'Tos, asma, disnea con flema',
      'Opresión y dolor en el pecho alto',
      'Dolor e inflamación de garganta, ronquera',
      'Dificultad para tragar, indigestión alta'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Transversa/subcutánea sobre el manubrio',
      moxa: 'Permitida',
      deqi: 'Distensión local esternal'
    },
    combinations: [
      { points: ['Ren-21', 'Ren-22'], use: 'Tos persistente y obstrucción de garganta' },
      { points: ['Ren-21', 'P-6'], use: 'Tos aguda o disnea en la parte alta del tórax' },
      { points: ['Ren-21', 'E-40'], use: 'Transformar flema espesa alojada en el pecho' }
    ],
    clinicalNote: '<b>Precaución:</b> punzar siempre transverso/subcutáneo sobre el hueso. En tuina y moxa suave resulta especialmente agradable para aliviar la sensación de <b>opresión ansiosa en la base de la garganta</b>.',
    nameOrigin: {
      chars: [
        { char: '璇', pinyin: 'xuán', meaning: 'jade fino, joya astronómica' },
        { char: '璣', pinyin: 'jī', meaning: 'pivote, mecanismo rotatorio' }
      ],
      explanation: 'Xuánjī era el nombre de la antigua esfera armilar de jade usada para observar las estrellas (la Osa Mayor). Como el eje que hace girar los astros, este punto actúa como pivote mecánico entre la garganta y la caja torácica.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Punto local esternal alto'],
    location: 'En la línea media del esternón, en el centro del manubrio, 1 cun por debajo de Ren-22.',
    functions: [
      {
        title: 'Pivote entre garganta y tórax',
        text: 'Su posición sobre el manubrio esternal enlaza la entrada aérea y esofágica con el interior del pecho, liberando la sensación de «bloqueo o nudo» alto.'
      },
      {
        title: 'Desciende el Qi pulmonar y calma la tos',
        text: 'Indicado en tos aguda o crónica, asma, disnea con flema abundante y opresión alta (excelente combinado con P-6 o E-40).'
      },
      {
        title: 'Aclara y desinflama la garganta',
        text: 'Apoya a Ren-22 en faringitis, ronquera y dificultad para tragar causada por flema o estancamiento de Qi.'
      },
      {
        title: 'Diferencial en el canal · Ren-21 vs. Ren-22 y Ren-20',
        text: 'Elige Ren-21 cuando la molestia se centra en el manubrio o cuando prefieres una alternativa menos sensible que Ren-22; frente a Ren-22 (más potente en crisis asmática y patología laríngea) y Ren-20 (más enfocado en el 1.er espacio intercostal).'
      }
    ]
  },

  'Ren-22': {
    name: 'Tiāntū',
    spanish: 'Prominencia Celestial',
    chinese: '天突',
    clinicalKey: '<b>Cruce del Ren Mai con el Yin Wei Mai</b> en la fosa supraesternal. <em>Punto maestro de la garganta, la tráquea y el asma aguda</em>: desciende el Qi pulmonar y disuelve la Flema cervical.',
    locationSteps: [
      'Colocar al paciente sentado o boca arriba con el cuello relajado.',
      'Localizar el <b>borde superior del manubrio esternal</b> en la línea media.',
      'El punto se aloja en el <b>centro de la fosa supraesternal</b> (el hueco en la base anterior del cuello).'
    ],
    indications: [
      'Asma aguda, sibilancias, disnea, tos con flema',
      'Dolor e inflamación de garganta, afonía, ronquera',
      'Nudo en la garganta (globus hystericus)',
      'Bocio, escrófula, nódulos tiroideos/cervicales',
      'Hipo persistente, dificultad para tragar, reflujo'
    ],
    technique: {
      depth: '0,2 cun perpendicular → 0,5–0,8 cun descendente',
      direction: 'Primero 0,2 cun perpendicular; luego <b>girar hacia abajo pegado a la cara posterior del manubrio</b>',
      moxa: 'Permitida con cautela (indirecta suave)',
      deqi: 'Sensación refleja en garganta y pecho'
    },
    combinations: [
      { points: ['Ren-22', 'P-5'], use: 'Asma y tos con flema amarilla pegajosa' },
      { points: ['Ren-22', 'E-40'], use: 'Bocio, nódulos cervicales y flema en garganta' },
      { points: ['Ren-22', 'Pc-6'], use: 'Nudo en la garganta (globus hystericus) e hipo' }
    ],
    clinicalNote: '<b>⚠ Precaución anatómica estricta:</b> jamás punzar profundo ni recto hacia atrás ni lateralmente (riesgo de lesionar la <b>tráquea, arteria braquiocefálica o arco aórtico</b>). Insertar 0,2 cun perpendicular y deslizar 0,5–0,8 cun hacia abajo rozando el dorso del esternón. En principiantes se prefiere acupresión o moxa suave.',
    nameOrigin: {
      chars: [
        { char: '天', pinyin: 'tiān', meaning: 'cielo; parte alta del cuerpo, respiración' },
        { char: '突', pinyin: 'tū', meaning: 'chimenea, prominencia, salida súbita' }
      ],
      explanation: 'Tiāntū nombra la «Chimenea Celestial»: la abertura por donde asciende y desciende el aliento del cielo (el aire respirado). Su fosa supraesternal actúa literalmente como un conducto ventilador directo hacia los pulmones.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Cruce con Yin Wei Mai', 'Ventana del Cielo (en algunas tradiciones)'],
    location: 'En la línea media anterior, en el centro de la fosa supraesternal.',
    functions: [
      {
        title: 'Cruce Ren Mai–Yin Wei Mai en la tráquea',
        text: 'Deadman destaca que su potencia sobre el asma y la garganta nace de unir la vía respiratoria central (tráquea) con el Yin Wei Mai (que enlaza todos los canales Yin e influye en el pecho y la garganta). Actúa tanto en exceso agudo como en congestión emocional.'
      },
      {
        title: 'Desciende el Qi pulmonar · asma y tos (acción principal)',
        text: 'Alivia de forma rápida el espasmo bronquial, las sibilancias, la disnea y la tos con flema difícil de expectorar (combinar con P-5 o E-40).'
      },
      {
        title: 'Transforma la Flema y disipa nódulos cervicales',
        text: 'Punto local de elección para bocio, nódulos tiroideos, escrófula y el clásico «qi de hueso de ciruela» (globus hystericus; excelente con Pc-6).'
      },
      {
        title: 'Beneficia la garganta, la voz y el esófago',
        text: 'Trata dolor e hinchazón faríngea, pérdida súbita de la voz, ronquera, hipo persistente y dificultad para tragar.'
      },
      {
        title: 'Diferencial en el canal · Ren-22 vs. Ren-23 y Ren-17',
        text: 'Elige Ren-22 para tráquea, asma aguda, flema densa, bocio y globus hystericus; frente a Ren-23 (en el hueso hioides, superior para lengua, salivación y afasia post-ACV) y Ren-17 (en el esternón medio, más amplio para opresión torácica y Zong Qi).'
      }
    ]
  },

  'Ren-23': {
    name: 'Liánquán',
    spanish: 'Fuente del Ángulo',
    chinese: '廉泉',
    clinicalKey: '<b>Cruce del Ren Mai con el Yin Wei Mai</b> sobre el hueso hioides. <em>Punto cardinal para la lengua, el habla, la disfagia y la afasia post-ACV</em>.',
    locationSteps: [
      'Pedir al paciente que extienda ligeramente el cuello.',
      'Localizar el cartílago tiroides (<b>nuez de Adán</b>) en la línea media anterior.',
      'Subir al <b>borde superior del cartílago tiroides</b>, justo en la depresión inferior al <b>hueso hioides</b>.'
    ],
    indications: [
      'Afasia, disartria, tartamudeo, rigidez de lengua (post-ACV)',
      'Hinchazón, dolor o parálisis de la lengua, babeo',
      'Dificultad para tragar (disfagia), dolor de garganta',
      'Ronquera, pérdida súbita de la voz',
      'Tos, asma con opresión faríngea'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Oblicua hacia arriba en dirección a la <b>raíz de la lengua</b>',
      moxa: 'Generalmente no (por zona anterior del cuello)',
      deqi: 'Sensación de pesadez o calor irradiada a la raíz de la lengua'
    },
    combinations: [
      { points: ['Ren-23', 'C-5'], use: 'Afasia, disartria y rigidez de lengua post-ACV' },
      { points: ['Ren-23', 'C-4'], use: 'Pérdida súbita de la voz' },
      { points: ['Ren-23', 'Du-15'], use: 'Mudez o dificultad severa del habla (eje anterior-posterior)' }
    ],
    clinicalNote: '<b>Técnica clave:</b> orientar la aguja ligeramente hacia la <b>base de la lengua</b> (sin profundizar ni desviar lateralmente) para despertar los colaterales del Corazón y el Bazo que irrigan la lengua.',
    nameOrigin: {
      chars: [
        { char: '廉', pinyin: 'lián', meaning: 'ángulo, borde, esquina; también: íntegro, puro' },
        { char: '泉', pinyin: 'quán', meaning: 'manantial, fuente' }
      ],
      explanation: 'Se aloja en el «ángulo» bajo la barbilla, donde emerge la saliva desde la base de la lengua como una «fuente» acuosa (controlada por el Riñón y el Bazo). De ahí su acción sobre la sequedad bucal, el babeo y la movilidad lingual.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Cruce con Yin Wei Mai'],
    location: 'En la línea media anterior del cuello, en la depresión superior al borde del cartílago tiroides, sobre el hueso hioides.',
    functions: [
      {
        title: 'Conecta directamente con la raíz de la lengua',
        text: 'Deadman resalta que su punción orientada hacia la base lingual estimula la confluencia de los canales del Corazón («la lengua es el brote del Corazón»), Bazo y Riñón en el suelo de la boca, desbloqueando el habla y la deglución.'
      },
      {
        title: 'Afasia, disartria y secuelas de ACV (acción principal)',
        text: 'Es el punto local más importante para rigidez lingual, habla arrastrada, tartamudeo y pérdida del habla tras un accidente cerebrovascular (sinergia maestra con C-5 o Du-15).'
      },
      {
        title: 'Regula los líquidos bucales · babeo o sequedad',
        text: 'Normaliza el control muscular y secretor de la cavidad oral: hinchazón bajo la lengua, úlceras sublinguales, salivación excesiva (babeo) o sed con boca seca.'
      },
      {
        title: 'Beneficia la deglución y la voz',
        text: 'Trata disfagia, afonía súbita, ronquera, dolor de garganta y tos refleja desde la laringe.'
      },
      {
        title: 'Diferencial en el canal · Ren-23 vs. Ren-22 y Ren-24',
        text: 'Elige Ren-23 para lengua, habla, deglución y salivación; frente a Ren-22 (más abajo en la fosa supraesternal, líder en asma, tráquea y bocio) y Ren-24 (bajo el labio inferior, centrado en parálisis facial, dientes y encías).'
      }
    ]
  },

  'Ren-24': {
    name: 'Chéngjiāng',
    spanish: 'Receptáculo de Fluidos',
    chinese: '承漿',
    clinicalKey: '<b>Punto terminal del Ren Mai</b>. Cruce con <em>Du Mai, Estómago e Intestino Grueso</em>. Especialista en <em>parálisis facial, desviación de la boca, odontalgia y salivación excesiva</em>.',
    locationSteps: [
      'Localizar el centro del <b>labio inferior</b> y el mentón.',
      'El punto se aloja en la línea media facial, en el centro del <b>surco mentolabial</b> (la depresión bajo el labio inferior).'
    ],
    indications: [
      'Parálisis facial, desviación de la boca y los ojos',
      'Dolor e hinchazón de encías inferiores y dientes',
      'Salivación excesiva (babeo), sequedad bucal, úlceras',
      'Rigidez y dolor cervical, dolor de nuca (eje Ren–Du)',
      'Hinchazón facial, neuralgia del trigémino (rama mandibular)',
      'Trastornos mentales (Uno de los 13 Puntos Fantasma)'
    ],
    technique: {
      depth: '0,2–0,4 cun',
      direction: 'Oblicua hacia arriba (o transversal lateral hacia el lado afecto)',
      moxa: 'Permitida con cautela (indirecta suave)',
      deqi: 'Distensión local bajo el labio inferior'
    },
    combinations: [
      { points: ['Ren-24', 'Du-26'], use: 'Desviación bucal, parálisis facial y reanimación' },
      { points: ['Ren-24', 'IG-4'], use: 'Odontalgia inferior, encías inflamadas y boca' },
      { points: ['Ren-24', 'ID-3'], use: 'Rigidez cervical posterior (conexión Ren–Du)' }
    ],
    clinicalNote: 'Cierra el gran círculo anterior del Ren Mai y lo conecta con <b>Du-26</b> y <b>Du-28</b> rodeando los labios. Incluido clásicamente entre los <b>13 Puntos Fantasma</b> (<em>Guǐ Shì</em>) para trastornos psicoemocionales.',
    nameOrigin: {
      chars: [
        { char: '承', pinyin: 'chéng', meaning: 'recibir, sostener, contener' },
        { char: '漿', pinyin: 'jiāng', meaning: 'líquido espeso, saliva, fluidos' }
      ],
      explanation: 'Descriptivo anatómico vivo: el hoyuelo bajo el labio inferior es literalmente el «recipiente» donde se recoge la saliva o los fluidos cuando rebosan de la boca. Su posición terminal conecta el Ren Mai con el Estómago, Intestino Grueso y Du Mai.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Cruce con Du Mai, Estómago e Intestino Grueso', 'Uno de los 13 Puntos Fantasma (Guǐ Shì)'],
    location: 'En la cara, en la línea media, en la depresión central del surco mentolabial, debajo del labio inferior.',
    functions: [
      {
        title: 'Encuentro final Ren–Du–Yang Ming en la boca',
        text: 'Deadman resalta este nodo cuádruple: enlaza el Ren Mai con el Du Mai (rodeando los labios) y con los dos canales Yang Ming de la cara (Estómago e Intestino Grueso), explicando su potencia sobre la parálisis facial, las encías y el dolor cervical posterior.'
      },
      {
        title: 'Expulsa Viento de la cara · parálisis facial (acción principal)',
        text: 'Punto local fundamental para la desviación de la comisura bucal, la parálisis de Bell, los tics peribucales y la hinchazón de la cara o mejillas (sinergia con Du-26 y E-4).'
      },
      {
        title: 'Beneficia dientes, encías y saliva',
        text: 'Alivia la odontalgia de la mandíbula inferior, la gingivitis y las úlceras bucales (combinar con IG-4), además de regular tanto la salivación excesiva (babeo) como la sed y sequedad bucal.'
      },
      {
        title: 'Libera la rigidez del cuello (conexión polar con Du Mai)',
        text: 'A través de su cruce directo con el Du Mai, sorprende su uso clásico para la rigidez dolorosa de la nuca y la incapacidad de girar la cabeza.'
      },
      {
        title: 'Diferencial en el canal · Ren-24 vs. Ren-23 y Du-26',
        text: 'Elige Ren-24 para boca, labio inferior, encías inferiores, babeo y parálisis facial; frente a Ren-23 (en el hioides, para lengua, habla y deglución) y Du-26 (sobre el labio superior, mucho más potente en reanimación de emergencia y lumbalgia aguda).'
      }
    ]
  }
});

window.EXTRAORDINARY_VESSELS = window.EXTRAORDINARY_VESSELS || {};

window.EXTRAORDINARY_VESSELS.Ren = {
  code: 'Ren',
  name: 'Ren Mai',
  chinese: '任脈',
  subtitle: 'Vaso Concepción · Mar del Yin',
  polarity: 'yin',
  count: 24,
  opening: 'P-7',
  coupled: 'R-6',
  luo: 'Ren-15',
  accent: '#35548c',
  border: '#2d4675',
  orbPalette: {
    hi: '#e8f0ff',
    mid: '#4d6ea8',
    deep: '#121d3b',
    rim: '#ffffff',
    glow: 'rgba(148,184,255,0.62)',
    glowSoft: 'rgba(130,170,255,0.26)'
  },
  keyNodes: [
    { code: 'Ren-24', x: 152, y: 71,  lbl: '24', side: 1  },
    { code: 'Ren-22', x: 152, y: 98,  lbl: '22', side: -1 },
    { code: 'Ren-17', x: 152, y: 135, lbl: '17', side: 1  },
    { code: 'Ren-12', x: 152, y: 173, lbl: '12', side: -1 },
    { code: 'Ren-8',  x: 153, y: 204, lbl: '8',  side: 1  },
    { code: 'Ren-4',  x: 152, y: 234, lbl: '4',  side: -1 },
    { code: 'Ren-1',  x: 152, y: 266, lbl: '1',  side: 1  }
  ],
  regions: [
    {
      id: 'lower',
      label: 'Bajo vientre',
      range: '1–7',
      points: [
        { code: 'Ren-1', role: 'Origen Yin · Reanimación', isKey: true },
        { code: 'Ren-2', role: 'Sínfisis púbica · Urogenital', isKey: false },
        { code: 'Ren-3', role: 'Mu Vejiga · Micción', isKey: true },
        { code: 'Ren-4', role: 'Mu ID · Yuan Qi · Útero', isKey: true },
        { code: 'Ren-5', role: 'Mu San Jiao · Aguas', isKey: false },
        { code: 'Ren-6', role: 'Mar del Qi · Dan Tian', isKey: true },
        { code: 'Ren-7', role: 'Cruce Yin · Chōng · Riñón', isKey: false }
      ]
    },
    {
      id: 'middle',
      label: 'Abdomen',
      range: '8–15',
      points: [
        { code: 'Ren-8',  role: 'Ombligo · Solo moxa', isKey: true },
        { code: 'Ren-9',  role: 'Separación de Aguas · Edema', isKey: true },
        { code: 'Ren-10', role: 'Píloro · Digestión', isKey: false },
        { code: 'Ren-11', role: 'Establece el Interior', isKey: false },
        { code: 'Ren-12', role: 'Mu Estómago · Hui Fu', isKey: true },
        { code: 'Ren-13', role: 'Cardias · Reflujo · Vómito', isKey: false },
        { code: 'Ren-14', role: 'Mu Corazón · Shen', isKey: true },
        { code: 'Ren-15', role: 'Luo Ren Mai · Ansiedad', isKey: true }
      ]
    },
    {
      id: 'chest',
      label: 'Pecho',
      range: '16–21',
      points: [
        { code: 'Ren-16', role: 'Art. xifoesternal · Disfagia', isKey: false },
        { code: 'Ren-17', role: 'Mu Pc · Hui Qi · Zong Qi', isKey: true },
        { code: 'Ren-18', role: '3.er EIC · Tos · Pecho alto', isKey: false },
        { code: 'Ren-19', role: '2.º EIC · Asma · Garganta', isKey: false },
        { code: 'Ren-20', role: 'Ángulo Louis · Dosel Pulmón', isKey: false },
        { code: 'Ren-21', role: 'Manubrio · Pivote de Jade', isKey: false }
      ]
    },
    {
      id: 'throat',
      label: 'Cuello y rostro',
      range: '22–24',
      points: [
        { code: 'Ren-22', role: 'Tráquea · Asma · Bocio', isKey: true },
        { code: 'Ren-23', role: 'Lengua · Habla · Afasia', isKey: true },
        { code: 'Ren-24', role: 'Labio inf. · Parálisis facial', isKey: true }
      ]
    }
  ],
  back: {
    physiology: 'Gobierna y nutre todos los canales Yin del cuerpo («Mar del Yin»). Rige la gestación, la menstruación, el desarrollo vital en ciclos de 7/8 años y la integración respiratoria y digestiva de la línea media anterior.',
    items: [
      {
        name: 'Trayecto y origen',
        chinese: '循行 · Xúnxíng',
        type: 'mixto',
        mechanism: 'Nace en el interior del útero / bajo vientre, emerge en el periné (Ren-1) y asciende recto por la línea media anterior hasta el mentón (Ren-24), donde rodea los labios y conecta con el Du Mai y los ojos.',
        signs: 'Conecta directamente el Jiao Inferior (útero, vejiga, Dan Tian), el Jiao Medio (estómago) y el Jiao Superior (tórax, tráquea, lengua y rostro).',
        points: ['Ren-1', 'Ren-4', 'Ren-8', 'Ren-12', 'Ren-17', 'Ren-22', 'Ren-24']
      },
      {
        name: 'Mar del Yin y ciclo femenino',
        chinese: '陰脈之海 · Yīn Mài Zhī Hǎi',
        type: 'insuficiencia',
        mechanism: 'Recibe y armoniza los seis canales Yin de mano y pie (especialmente Bazo, Hígado y Riñón, que se cruzan en Ren-2, Ren-3, Ren-4 y Ren-7). Nutre la Sangre, la Esencia y el útero.',
        signs: 'Amenorrea, dismenorrea, fertilidad, menopausia, embarazo, leucorrea y envejecimiento saludable.',
        points: ['Ren-3', 'Ren-4', 'Ren-6', 'Ren-7', 'B-6', 'R-6']
      },
      {
        name: 'Los Tres Dan Tian',
        chinese: '三丹田 · Sān Dāntián',
        type: 'insuficiencia',
        mechanism: 'Aloja los grandes campos energéticos de la línea media anterior: Inferior (Jing y Yuan Qi en Ren-4/Ren-6), Medio (Zong Qi en Ren-17) y la raíz del Shen digestivo/cardiaco (Ren-12/Ren-15).',
        signs: 'Fatiga profunda, colapso del Yang, disnea por vacío, ansiedad e inestabilidad psicoemocional.',
        points: ['Ren-4', 'Ren-6', 'Ren-8', 'Ren-12', 'Ren-15', 'Ren-17']
      },
      {
        name: 'Patología clásica (Su Wen)',
        chinese: '病候 · Bìnghòu',
        type: 'exceso',
        mechanism: 'Según el capítulo 60 del Su Wen, el desequilibrio del Ren Mai obstruye el Qi anterior en el tronco generando tensiones internas (Siete Shan en varones y masas/leucorrea en mujeres).',
        signs: 'Masas abdominales, hernias (Shan), dolor lumbar/abdominal inferior, leucorrea, retención urinaria y tos con opresión esternal.',
        points: ['Ren-1', 'Ren-2', 'Ren-3', 'Ren-5', 'Ren-7', 'Ren-9']
      },
      {
        name: 'Puntos Mu-Alarma sobre Ren Mai',
        chinese: '募穴 · Mù Xué',
        type: 'mixto',
        mechanism: 'Seis de los doce puntos Mu-Alarma residen sobre este meridiano, dándole acceso anterior directo a los órganos internos de los tres calentadores.',
        signs: 'Vejiga (Ren-3), ID (Ren-4), San Jiao (Ren-5), Estómago (Ren-12), Corazón (Ren-14) y Pericardio (Ren-17).',
        points: ['Ren-3', 'Ren-4', 'Ren-5', 'Ren-12', 'Ren-14', 'Ren-17']
      },
      {
        name: 'Pareja extraordinaria P-7 + R-6',
        chinese: '八脈交會 · Bā Mài Jiāo Huì',
        type: 'mixto',
        mechanism: 'P-7 (Lièquē) abre el Ren Mai y R-6 (Zhàohǎi) abre el Yin Qiao Mai. Juntos gobiernan el eje anterior del cuerpo: pulmón, garganta, diafragma, tórax, útero y nutrición del Yin.',
        signs: 'Asma, tos crónica, afonía, nudo en la garganta, insomnio por vacío de Yin, trastornos menstruales y menopausia.',
        points: ['P-7', 'Ren-17', 'Ren-22', 'Ren-23', 'Ren-4', 'R-3']
      }
    ]
  }
};
