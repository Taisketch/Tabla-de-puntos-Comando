/* ===========================================================
   Datos de los Puntos Comandos · Meridiano del Pulmón
   Fuente: Unidad 2 — Los puntos Shu Antiguos del Pulmón
   =========================================================== */

window.POINT_DETAILS = {

  /* ====================== PULMÓN ====================== */

  'P-11': {
    name: 'Shàoshāng',
    spanish: 'Pequeña Nota Shang',
    chinese: '少商',
    audio: 'assets/audio/points/P-11.mp3',
    image: 'assets/img/points/P-11.jpg',
    clinicalKey: 'Punto <b>Jing-Pozo</b> y <b>Madera</b> del canal Pulmón. Localización distal en el ángulo ungueal radial del pulgar — la <em>esquina exterior</em> de la uña. Como punto de emergencia, se usa con frecuencia mediante <em>sangrado</em> para liberar Calor y Viento agudos en garganta y mente.',
    locationSteps: [
      'Pedir al paciente que apoye el <b>pulgar</b> con la palma hacia arriba.',
      'Identificar la <b>esquina radial</b> de la uña del pulgar (borde <em>externo</em>, el lado más alejado del índice).',
      'A <b>0,1 cun</b> (aproximadamente 1 mm, el grosor de un grano de arroz) hacia <em>proximal</em> y hacia el lado radial de esa esquina.',
      'El punto queda en la transición entre <b>matriz ungueal y piel</b>, sobre la primera falange.'
    ],
    indications: [
      'Dolor de garganta agudo, amigdalitis',
      'Pérdida de conciencia, síncope (reanimación)',
      'Convulsiones febriles infantiles',
      'Manía y agitación aguda del Shen',
      'Fiebre alta con delirio',
      'Hinchazón y dolor del pulgar'
    ],
    technique: {
      depth: '0,1–0,2 cun (superficial)',
      direction: 'Oblicua hacia proximal o sangrado',
      moxa: 'Rara vez — punto de Calor',
      deqi: 'Dolor agudo intenso local'
    },
    combinations: [
      { points: ['P-11', 'IG-1'], use: 'Sangrado en amigdalitis aguda con fiebre' },
      { points: ['DU-26', 'Pc-9'], use: 'Reanimación en pérdida de conciencia' },
      { points: ['IG-11'], use: 'Drenar Calor en enfermedad febril' }
    ],
    clinicalNote: 'Como uno de los <b>Trece Puntos Fantasma</b> de Sūn Sī-miǎo (bajo el nombre alternativo Guǐ-xìn), es punto clásico de emergencia psiquiátrica aguda. El sangrado libera el Calor que perturba el Shen. Evitar la moxibustación prolongada por su naturaleza ya caliente.',
    nameOrigin: {
      chars: [
        { char: '少', pinyin: 'shào', meaning: 'pequeño, menor, joven' },
        { char: '商', pinyin: 'shāng', meaning: 'segunda nota de la escala pentatónica china (gōng, shāng, jiǎo, zhǐ, yǔ), correspondiente al elemento Metal y al órgano Pulmón' }
      ],
      explanation: 'La nota Shang es la resonancia tonal del Pulmón en la música pentatónica china. El sufijo Shào («pequeño») marca el punto distal terminal del canal yin del Pulmón: aquí el qi del Pulmón está todavía en su estado más naciente — una «nota pequeña» — justo antes de transformarse a Yang y dar paso al canal del Intestino Grueso. Por extensión, la «pequeñez» también alude a la diminuta cantidad de qi que brota en el extremo del dedo, donde se inicia el canal.'
    },
    meridian: 'Pulmón',
    element: 'Madera',
    types: ['Jing-Pozo (井)', 'Punto Madera', 'Punto Fantasma (Guǐ-xìn)'],
    location:
      'En el ángulo ungueal radial del pulgar, aproximadamente a 0,1 cun (1 mm) de la esquina de la uña.',
    functions: [
      {
        title: 'Naturaleza Jing-Pozo · extremo distal y reanimación de emergencia',
        text: 'Como punto Jing-Pozo (井), aquí el qi del canal del Pulmón es más superficial, estrecho y dinámico — justo donde el Yin del Pulmón gira hacia el Yang del Intestino Grueso. El Língshū indica: «Para enfermedades en las vísceras, trate con puntos jing-pozo». Por la lógica de tratar arriba desde el extremo distal, sangrar P-11 con aguja de tres filos drena el calor visceral, draga el qi y la sangre estancados en canales y vasos, resuelve la constricción y abre los orificios: resucitación tras desmayo/síncope, golpe de calor, inflamaciones agudas con dolor repentino y severo, convulsiones febriles, fiebre alta con delirio e irregularidades agudas de cualquiera de las vísceras.'
      },
      {
        title: 'Trayecto hacia la garganta · punto distal maestro del Calor agudo',
        text: 'El canal principal del Pulmón asciende desde los pulmones directamente por la tráquea y la garganta antes de emerger al tórax. Cuando el Viento-Calor externo o el Calor del Pulmón y Estómago se concentran con violencia en la faringe (dolor agudo, hinchazón marcada, amigdalitis supurativa, dificultad para tragar), sangrar P-11 abre una válvula de descarga en la punta del canal que vacía el Calor y descongestiona la garganta con rapidez.'
      },
      {
        title: 'Hipertensión por Madera hiperactiva (Madera en canal Metal)',
        text: 'En los Cinco Movimientos, el Metal controla y modera a la Madera. Como punto Madera dentro de un canal de Metal, P-11 frena y hace descender la Madera hiperactiva que asciende sin control, por lo que resulta eficaz para reducir la presión arterial alta asociada a ascenso de Yang o Fuego de Hígado.'
      },
      {
        title: 'Secuelas de ACV · colaterales y qi a contracorriente',
        text: 'Al ubicarse en el extremo terminal donde los colaterales del canal son más superficiales, el sangrado de P-11 desbloquea los vasos colaterales y vigoriza la circulación sanguínea del miembro superior: es muy efectivo para el entumecimiento del brazo tras un accidente cerebrovascular y para corregir el qi a contracorriente.'
      },
      {
        title: 'Plenitud debajo del Corazón y Punto Fantasma (trastornos del Shen)',
        text: 'El Clásico de las Dificultades afirma que los puntos pozo tratan «plenitud debajo del Corazón» (ápice del epigastrio y región torácica), especialmente plenitud del Corazón con sudoración. Bajo su nombre alternativo Guǐ-xìn («Fe Fantasma»), integra los Trece Puntos Fantasma de Sūn Sī-miǎo: drena el Calor-Flema que perturba el Shen en manía, agitación del Corazón y epilepsia.'
      },
      {
        title: 'Diferencial en el canal · P-11 vs. P-10',
        text: 'Aunque ambos aclaran el Calor en la garganta, P-11 es el punto de exceso agudo y urgencia (amigdalitis explosiva, fiebre alta, cierre de orificios, preferentemente por micro-sangrado), mientras que P-10 (Ying-Manantial) se elige cuando el Calor compromete la voz (afonía/ronquera), cursa con tos seca o con sangre, o responde a Calor por deficiencia de Yin donde sangrar debilitaría al paciente.'
      }
    ]
  },

  'P-10': {
    name: 'Yújì',
    spanish: 'Borde del Pez',
    chinese: '魚際',
    audio: 'assets/audio/points/P-10.mp3',
    image: 'assets/img/points/P-10.jpg',
    clinicalKey: 'La referencia más fiable es el <b>cambio de color de la piel</b>: la línea que separa la palma del dorso señala el punto al nivel del <b>punto medio del 1er metacarpiano</b>. El nombre <em>«borde del pez»</em> alude a la forma abultada de la eminencia tenar, que recuerda al vientre de un pez.',
    locationSteps: [
      'Pedir al paciente que coloque la mano de <b>perfil</b>, con el lado del meñique apoyado sobre la camilla.',
      'Identificar el <b>primer metacarpiano</b>. Deslizar el dedo explorador por todo su trayecto desde la base hasta la cabeza.',
      'Localizar el <b>punto medio</b> del hueso. Allí existe una hendidura natural donde el músculo tenar cambia de densidad.',
      'El punto está exactamente en la <b>unión entre piel palmar</b> (más oscura) y la piel dorsal (más clara) a ese nivel.'
    ],
    indications: [
      'Dolor de garganta agudo con calor',
      'Tos con sangre (hemoptisis)',
      'Fiebre con sudoración',
      'Problemas de voz, afonía',
      'Calor en el meridiano de Pulmón',
      'Dolor en muñeca y pulgar'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Perpendicular',
      moxa: 'Con precaución (punto de calor)',
      deqi: 'Distensión local irradiada'
    },
    combinations: [
      { points: ['P-11'], use: 'Glositis e inflamación de lengua' },
      { points: ['DM-15'], use: 'Inflamación severa de lengua' },
      { points: ['IG-2'], use: 'Calor en Yang Ming + Pulmón' }
    ],
    clinicalNote: 'Como <b>Ying-Manantial</b> del Pulmón, aclara tanto el <em>Calor por exceso</em> como el <em>Calor por deficiencia de Yin</em> (calor en palmas, tos seca o con sangre, garganta seca), además de ser punto de elección para la <b>voz y la afonía</b>.',
    nameOrigin: {
      chars: [
        { char: '魚', pinyin: 'yú', meaning: 'pez' },
        { char: '際', pinyin: 'jì', meaning: 'borde, límite, orilla' }
      ],
      explanation: 'La eminencia tenar — el músculo abultado en la base del pulgar — tiene la forma del lomo de un pez. El punto se localiza precisamente en el «borde de este pez», en la línea de unión entre la piel «roja» (palmar, más gruesa y rosada) y la piel «blanca» (dorsal, más pálida). Es una de las descripciones anatómicas más evocadoras y precisas del Neijing.'
    },
    meridian: 'Pulmón',
    element: 'Fuego',
    types: ['Ying-Manantial (荥)', 'Punto Fuego'],
    location:
      'En la palma, en el punto medio del primer hueso metacarpiano, en la unión de la piel roja y blanca (eminencia tenar).',
    functions: [
      {
        title: 'Ying-Manantial · aclara Calor por exceso y por deficiencia de Yin',
        text: 'El Clásico de las Dificultades establece que los puntos Ying-Manantial «tratan el calor en el cuerpo». P-10 es el gran refrigerante del canal del Pulmón: elimina el Calor-Fuego por exceso y el calor pulmonar causado por Viento externo que ataca al Pulmón y al Wei Qi, y a diferencia de P-11 también refresca el Calor por deficiencia de Yin (calor en las palmas, fiebre vespertina, sequedad bucal, tos seca o hemoptisis) sin agotar los líquidos.'
      },
      {
        title: 'Garganta, voz y vía respiratoria alta',
        text: 'El Pulmón aporta el impulso aéreo de la voz y su canal recorre directamente la laringe y la faringe. Cuando el Calor o la Sequedad queman los líquidos pulmonares, aparecen hinchazón y dolor agudo de garganta, amigdalitis aguda, ronquera o pérdida de voz (afonía) — en dolor de garganta por calor patógeno se potencia combinándolo con SJ-2 (Yè-mén). Actúa sobre toda la vía respiratoria: resfriado común, bronquitis, neumonía, asma, jadeo y tos con sangre.'
      },
      {
        title: 'Punto Fuego · resonancia con el Corazón y el tórax',
        text: 'En los Cinco Movimientos, el Fuego corresponde al Corazón y el Pulmón rodea y sostiene al Corazón mediante el Zong Qi en el pecho. Como punto Fuego del canal del Pulmón, P-10 despeja el Calor que asciende a agitar el tórax y fortalece la armonía Pulmón–Corazón, siendo útil en opresión y dolor torácico, agitación emocional o miedo/tristeza ligados al calor en el pecho.'
      },
      {
        title: 'Fiebre y sudoración espontánea (control de los poros)',
        text: 'El Pulmón gobierna el Wei Qi y la apertura/cierre de los poros: al aclarar el Calor que fuerza la salida de los líquidos, P-10 reduce la fiebre y controla la sudoración espontánea. La combinación clásica P-10 + R-7 (Fù-liū) potencia el control del sudor; en aplicación clínica como punto único para sudoración espontánea se emplea punción perpendicular a 0,8 cun (izquierdo en hombres, derecho en mujeres, 20–30 min).'
      },
      {
        title: 'Trayecto interno · por qué influye en Estómago, abdomen y mama',
        text: 'El canal interno del Pulmón nace en el Jiao Medio (Estómago), asciende a través del cardias y el diafragma y cruza el pecho antes de salir al brazo. Esto explica por qué un punto de la eminencia tenar rectifica el qi digestivo y trata calor o desarmonía del Estómago, movimientos intestinales irregulares, dolor abdominal, opresión torácica y mastitis o absceso mamario con fiebre.'
      },
      {
        title: 'Sangrado de colaterales · usos clínicos clásicos',
        text: 'La eminencia tenar posee una red densa de vénulas superficiales del canal del Pulmón. Sangrar P-10 (o las venas finas que protruyen cerca del punto) libera estasis sanguínea y calor atrapado en el tórax y el Jiao Medio: resulta eficaz en mastitis con fiebre, hematomas y dolor en tórax y costillas (lado afectado en cuadros leves, bilateral en graves), distensión lumbar con dolor torácico y cólera en climas cálidos.'
      },
      {
        title: 'Diferencial en el canal · P-10 vs. P-11 y P-5',
        text: 'Frente a P-11 (sangrado para amigdalitis explosiva y reanimación), P-10 se punza en garganta con afonía, tos seca o Calor por deficiencia de Yin. Frente a P-5 (He-Mar Agua, que drena sobre todo Flema-Calor densa y húmeda en el pecho), P-10 es más específico cuando el Calor es más seco, ardiente o alto (faringe, voz, sangre en el esputo, calor palmar).'
      }
    ]
  },

  'P-9': {
    name: 'Tàiyuān',
    spanish: 'Gran Abismo',
    chinese: '太淵',
    audio: 'assets/audio/points/P-9.mp3',
    image: 'assets/img/points/P-9.jpg',
    clinicalKey: 'Punto <b>Yuán-Fuente</b> y <b>Reunión de los Vasos</b> (Huì). La referencia palpable es la <em>arteria radial</em>: el punto se aloja justo en el <b>lado radial</b> de la pulsación, en el pliegue de la muñeca. Tener cuidado al insertar la aguja para <b>no perforar la arteria</b>.',
    locationSteps: [
      'Pedir al paciente que apoye el <b>antebrazo con la palma hacia arriba</b>.',
      'Localizar el <b>pliegue transverso de la muñeca</b> y palpar el latido de la <b>arteria radial</b>.',
      'Deslizar el dedo <em>radialmente</em> (hacia el pulgar) hasta encontrar una <b>depresión clara</b> justo al lado de la arteria.',
      'El punto queda <em>al lado radial</em> de la arteria, no encima de ella, sobre el pliegue de la muñeca.'
    ],
    indications: [
      'Tos crónica con expectoración',
      'Asma y disnea por deficiencia',
      'Dolor y trastornos de muñeca',
      'Palpitaciones, arritmias',
      'Dolor torácico, opresión',
      'Hemoptisis crónica'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular, <em>evitar la arteria</em>',
      moxa: 'Permitida (5–7 conos pequeños)',
      deqi: 'Distensión local, no irradia'
    },
    combinations: [
      { points: ['P-9', 'V-13'], use: 'Tonificar el Pulmón (Yuán + Shu)' },
      { points: ['P-9', 'R-3'], use: 'Asma crónica por Riñón que no recibe el qi' },
      { points: ['P-9', 'R-7'], use: 'Sudoración espontánea por deficiencia' }
    ],
    clinicalNote: 'Como punto <b>Yuán-Fuente</b>, accede al qi original del Pulmón: ideal para <em>tonificar</em> los patrones de deficiencia. Como <b>Reunión de los Vasos</b>, mejora la circulación del qi del pecho. La pulsología clásica evalúa aquí el estado global de qi y sangre del cuerpo.',
    nameOrigin: {
      chars: [
        { char: '太', pinyin: 'tài', meaning: 'supremo, máximo, grandísimo' },
        { char: '淵', pinyin: 'yuān', meaning: 'abismo profundo, remanso, pozo insondable' }
      ],
      explanation: 'En este punto se palpa la arteria radial pulsando profundamente — una «fuente abismal» donde se reúnen todos los vasos sanguíneos del cuerpo. El nombre refleja directamente su función como Punto de Reunión (Huì) de los Vasos. La pulsología china tradicionalmente evalúa aquí el estado global del qi y la sangre: Tàiyuān es el «gran abismo» desde donde emerge la información vascular del cuerpo entero.'
    },
    meridian: 'Pulmón',
    element: 'Tierra',
    types: ['Shu-Arroyo (输)', 'Yuán-Fuente (原)', 'Punto Tierra', 'Punto de Reunión de los Vasos (Huì)'],
    location:
      'En el pliegue transverso de la muñeca, en la depresión radial a la arteria radial.',
    functions: [
      {
        title: 'Yuan-Fuente + Shu-Arroyo + Tierra (Madre) · el gran tonificante',
        text: 'P-9 concentra tres jerarquías que explican su potencia tonificante: como Yuan-Fuente accede al qi original (Yuan Qi) para nutrir al órgano Zang; como Shu-Arroyo y punto Tierra (Madre del Metal), aplica el principio «en deficiencia, tonificar a la Madre» (Tierra genera Metal). Al regular la función gastrointestinal del Bazo y Estómago, suplementa la Tierra para generar Metal — clave en deficiencia de qi y yin del Pulmón (voz débil, disnea, tos seca crónica, pleuresía, debilidad cardíaca) y en mala digestión por deficiencia de Bazo-Estómago.'
      },
      {
        title: 'Detiene la tos y transforma la Flema desde su raíz (Bazo → Pulmón)',
        text: 'En MTC, «el Bazo es la fuente de la Flema y el Pulmón el recipiente donde se almacena». Al unir el descenso del qi pulmonar con la tonificación de la Tierra, P-9 difunde el Pulmón, dirige el flujo inverso hacia abajo, calma espasmos bronquiales y transforma la flema desde su origen digestivo: muy efectivo en bronquitis crónica geriátrica, asma por deficiencia y opresión torácica con flema mal expectorada.'
      },
      {
        title: 'Resfriado común y síntomas exteriores (Humedad-Tierra)',
        text: 'Los puntos Shu-Arroyo tratan la pesadez corporal y el dolor articular (Clásico de las Dificultades), y como punto Yuan/Tierra P-9 resulta muy eficaz en el resfriado común acompañado de pesadez del cuerpo por Humedad y dolores articulares. Combinar con IG-20 (Yíngxiāng) cuando predomina la congestión nasal.'
      },
      {
        title: 'Armoniza el Estómago · trayecto interno y relación Tierra',
        text: 'Porque el canal del Pulmón nace en el Jiao Medio (Estómago) y P-9 es su punto Tierra, armoniza el qi gástrico cuando se rebela hacia arriba provocando eructos e hipo, y alivia síntomas de calor ascendiendo por el eje del Estómago: dolor de muelas, obstrucción visual superficial, ojos enrojecidos y dolor torácico.'
      },
      {
        title: 'Reunión de los Vasos (Huì) · Zong Qi, pulso y trastornos vasculares',
        text: '«Los vasos se reúnen en Tàiyuān». El Pulmón gobierna el Zong Qi (qi pectoral de reunión), que impulsa al Corazón y la circulación sanguínea a través de los Cien Vasos (Bǎi Mài); además, P-9 coincide con la arteria radial donde se evalúa el pulso global (Cùnkǒu). Cuando el Zong Qi es deficiente y la sangre se estanca en pecho y Corazón, aparecen opresión, agitación, dolor cardíaco con pulso entrecortado y, en casos graves, delirio maníaco. Punto esencial en alteraciones del pulso (pulso oculto o ausente), palpitaciones, taquicardia, latidos prematuros, angitis trombótica (trombosis dolorosa del gastrocnemio), trombosis cerebral, regulación de la presión arterial y hemorragias (hemorragia cerebral y hemoptisis).'
      },
      {
        title: 'Combinaciones clásicas y diferencial · P-9 vs. P-5 y V-13',
        text: 'Por la función del Pulmón como Fuente Superior del Agua y su eje con el pecho: P-9 + Pc-5 trata el «qi de la fosa de la ciruela» (sensación de nudo en la garganta); con B-9 y E-36 trata retención urinaria; y con B-6 incontinencia urinaria. Dentro del canal, P-9 (Madre) es el pilar en deficiencia crónica (especialmente junto a V-13, pareja Yuan + Shu), mientras que P-5 (Hijo) drena cuadros agudos de exceso y Flema-Calor.'
      }
    ]
  },

  'P-8': {
    name: 'Jīngqú',
    spanish: 'Zanja del Canal',
    chinese: '經渠',
    audio: 'assets/audio/points/P-8.mp3',
    image: 'assets/img/points/P-8.jpg',
    clinicalKey: 'Punto <b>Jing-Río</b> y verdadero punto <b>Metal</b> del canal. Se localiza <b>1 cun proximal a P-9</b> (Gran Abismo) sobre el surco entre el radio y la arteria radial. Indicación clásica: <em>«tos y jadeo con escalofríos o fiebre»</em>.',
    locationSteps: [
      'Localizar primero <b>P-9</b> en el pliegue de la muñeca, al lado radial de la arteria radial.',
      'Subir <b>1 cun</b> en dirección proximal (hacia el codo), siempre al lado radial de la arteria.',
      'Palpar la <b>apófisis estiloides del radio</b>: el punto queda sobre el surco entre el hueso y la arteria.',
      'Confirmar la pulsación arterial inmediatamente medial al punto — <em>no</em> sobre el punto.'
    ],
    indications: [
      'Tos a contracorriente persistente',
      'Pérdida súbita de la voz',
      'Disnea por viento-frío',
      'Bronquitis aguda pediátrica',
      'Fiebres oscilantes (tipo malaria)',
      'Dolor de muñeca radial'
    ],
    technique: {
      depth: '0,2–0,3 cun (superficial)',
      direction: 'Perpendicular, lateral a la arteria',
      moxa: '<em>Contraindicada</em> (clásicamente)',
      deqi: 'Distensión local discreta'
    },
    combinations: [
      { points: ['P-8', 'P-7'], use: 'Tos súbita con afonía' },
      { points: ['P-8', 'R-7'], use: 'Sudoración alterada en síndromes febriles' },
      { points: ['P-8', 'V-13'], use: 'Asma con escalofríos y fiebre' }
    ],
    clinicalNote: 'Los textos clásicos prohiben la moxibustación en P-8 por su naturaleza Metal pura, considerando que el calor podría dañar el qi del Pulmón. Insertar siempre <em>al lado radial</em> de la arteria, no sobre ella.',
    nameOrigin: {
      chars: [
        { char: '經', pinyin: 'jīng', meaning: 'canal, meridiano, vía principal' },
        { char: '渠', pinyin: 'qú', meaning: 'canal artificial, acequia, zanja excavada' }
      ],
      explanation: 'El nombre evoca el qi fluyendo aquí como un río canalizado en una acequia: amplio, profundo y encáuzado. Topográficamente, el punto se aloja en el surco natural entre el radio y la arteria radial — un «canal» anatómico real. Refleja su naturaleza Jing-Río (經 jīng-río), donde el qi del canal alcanza su mayor caudal y profundidad antes de adentrarse hacia el codo.'
    },
    meridian: 'Pulmón',
    element: 'Metal',
    types: ['Jing-Río (经)', 'Punto Metal'],
    location:
      'A 1 cun proximal a P-9, en el lado radial de la arteria radial.',
    functions: [
      {
        title: 'Jing-Río + verdadero punto Metal (Ben-Raíz)',
        text: 'P-8 es el punto Metal dentro de un canal de Metal (punto horario o raíz), lo que le confiere la resonancia más pura con la función esencial del Pulmón: claridad, purificación y descenso. Como punto Jing-Río (经), el qi discurre aquí amplio y profundo como un río encauzado; según el Nànjīng, los Jing-Río tratan específicamente «tos y jadeo con escalofríos o fiebre», acción que P-8 ejerce con gran fuerza.'
      },
      {
        title: 'Patógenos externos, fiebre respiratoria y fiebres oscilantes',
        text: 'Cuando un patógeno externo (especialmente Viento-Frío o Viento-Calor en resfriado común) invierte el descenso del Pulmón, el qi asciende provocando fiebre respiratoria, tos y jadeo. P-8 restablece el descenso ordenado tanto en adultos como en bronquitis pediátrica aguda, y también se indica en fiebres con grandes oscilaciones diurnas (tipo malaria).'
      },
      {
        title: 'Tos a contracorriente, voz y contraindicación clásica de moxa',
        text: 'El Língshū indica: «Para enfermedades con cambios en los sonidos, trate con puntos jing-río». Al unir esa regla con el paso del canal por la laringe, P-8 es sobresaliente cuando el paciente tose sin poder recuperar el aliento (tos a contracorriente) y en tos con mutismo o pérdida súbita de la voz, donde detiene la tos y restaura el habla. Su localización superficial junto a la arteria radial —sumada a su naturaleza Metal pura— explica por qué los textos clásicos prohíben la moxibustión aquí (el calor dañaría el yin pulmonar y el vaso).'
      },
      {
        title: 'Diferencial en el canal · P-8 vs. P-7, P-9 y P-5',
        text: 'P-8 es el regulador neutro y puro del descenso del qi pulmonar: no tiene la proyección exterior y cefálica de P-7 (Luo), no tonifica la deficiencia como P-9 (Yuan/Madre) ni drena Flema-Calor húmeda como P-5 (He-Mar/Agua). Se elige cuando el núcleo del cuadro es el qi rebelde puro del Pulmón (tos, sibilancias, alteración vocal y fiebre con escalofríos).'
      }
    ]
  },

  'P-5': {
    name: 'Chǐzé',
    spanish: 'Pantano de un Pie de Longitud',
    chinese: '尺澤',
    audio: 'assets/audio/points/P-5.mp3',
    image: 'assets/img/points/P-5.jpg',
    clinicalKey: 'Punto <b>He-Mar</b> y <b>Agua</b> (Hijo) del Pulmón: <em>drena</em> los patrones de exceso. La referencia palpable clave es el <b>tendón del bíceps braquial</b> con el codo ligeramente flexionado — el punto se aloja en su <em>lado radial</em>, no medial.',
    locationSteps: [
      'Pedir al paciente que flexione ligeramente el codo, con la palma hacia arriba.',
      'Localizar el <b>pliegue cubital del codo</b>.',
      'Palpar el <b>tendón del bíceps braquial</b> en el pliegue (es el cordón central tenso).',
      'El punto se aloja en la <b>depresión al lado radial</b> del tendón (hacia el pulgar), sobre el pliegue.'
    ],
    indications: [
      'Asma agudo, tos con flema espesa',
      'Dolor de garganta por Fuego',
      'Hombro congelado (codo de tenista)',
      'Calambres en mano y brazo',
      'Hemorroides, prolapso rectal',
      'Cólera con vómitos y diarrea'
    ],
    technique: {
      depth: '0,8–1,2 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida (5–7 conos)',
      deqi: 'Distensión irradiada al antebrazo'
    },
    combinations: [
      { points: ['P-5', 'V-40'], use: 'Cólera con vómitos y diarrea (sangrado)' },
      { points: ['P-5', 'R-7'], use: 'Asma con incontinencia (Metal-Agua)' },
      { points: ['P-5'], use: 'Sangrado para hombro doloroso (uso único)' }
    ],
    clinicalNote: 'Como punto <b>He-Mar</b> y <b>Agua (Hijo)</b> del Pulmón, drena con fuerza el exceso de <em>Calor y Flema-Calor</em> pulmonar y desbloquea los pasajes del agua hacia el Jiao Inferior. El <em>sangrado</em> de P-5 es técnica clásica en calor torácico severo, amigdalitis aguda y gastritis/cólera aguda (junto a V-40).',
    nameOrigin: {
      chars: [
        { char: '尺', pinyin: 'chǐ', meaning: 'unidad de longitud china (~33 cm); también nombre de la sección proximal del pulso radial' },
        { char: '澤', pinyin: 'zé', meaning: 'pantano, marisma, charca rica en agua' }
      ],
      explanation: 'En la antigua medida china, la distancia desde la muñeca hasta el pliegue del codo se calculaba como «un chǐ». El qi del Pulmón, tras correr como un río por el antebrazo, se acumula y se profundiza en este pliegue como en un pantano — imagen perfecta para un punto He-Mar (合 hé-mar), donde el qi del canal se deposita y «desemboca» antes de adentrarse hacia el órgano. El carácter chǐ conecta también con la sección más profunda y yin del pulso radial.'
    },
    meridian: 'Pulmón',
    element: 'Agua',
    types: ['He-Mar (合)', 'Punto Agua', 'Punto Hijo'],
    location:
      'En el pliegue cubital del codo, en la depresión radial al tendón del bíceps braquial.',
    functions: [
      {
        title: 'He-Mar + Agua (Punto Hijo) · rectifica el qi rebelde y drena el exceso',
        text: 'Como punto He-Mar (合), el qi del canal se profundiza aquí como un río que desemboca en un pantano hacia el interior del órgano y rectifica con fuerza el qi rebelde (tos y sibilancias — con resultados sobresalientes cuando la sensación deqi llega hasta la palma). Como punto Agua (Hijo del Metal), aplica «en exceso, drenar al Hijo»: elimina todo patrón de Calor-plenitud pulmonar (por tabaco, alimentos grasos/picantes/alcohol, flema-humedad transformada en flema-calor, fuego del hígado o viento-frío/calor que se transforman), tratando tos con flema espesa, agitación, plenitud torácica, asma, neumonía, amigdalitis, dolor de garganta, epistaxis, dolor de muelas y urticaria. Gracias a su naturaleza Agua, también refresca el Calor por deficiencia de yin pulmonar y renal (fiebre intermitente, sequedad bucal y lingual).'
      },
      {
        title: 'Eje Metal–Agua y «Fuente Superior del Agua» · Pulmón, Riñón y micción',
        text: 'Como punto Agua de un canal Metal, trata simultáneamente el Pulmón (purificación y descenso) y el Riñón (recepción del qi): sobresaliente en opresión torácica con sabor amargo, disnea, sibilancias y fiebre acompañando cuadros pulmonares, bronquiales o cardíacos. Además, al ser el Pulmón la Fuente Superior del Agua (Shàngyuán zhī Shuǐ), P-5 hace descender los líquidos estancados hacia el Riñón y la Vejiga; emparejado con R-7 (punto Metal de canal Agua, generación mutua Metal–Agua) fortalece ambos órganos y trata edema, incontinencia urinaria, micción frecuente y retención urinaria con lumbalgia.'
      },
      {
        title: 'He-Mar y trayecto interno · gastritis aguda, cólera y psiquismo',
        text: 'El Clásico de las Dificultades indica que los puntos He-Mar tratan «qi rebelde y diarrea». En P-5 el mecanismo reside en el recorrido interno del meridiano, que nace en el Estómago y desciende a conectarse con el Intestino Grueso antes de subir al pecho: por ello es sumamente eficaz en gastritis aguda con vómitos, diarrea y dolor abdominal, y clásicamente se sangra junto a V-40 en cuadros de cólera. El sangrado también drena el Calor-Flema que perturba el Shen en enfermedades mentales maníacas y ayuda a reducir la presión arterial.'
      },
      {
        title: 'Sangrado clásico · tórax, Corazón, Jiao Superior y hombro',
        text: 'Al situarse en una gran articulación donde confluyen qi y sangre del canal, sangrar P-5 elimina la estasis sanguínea pulmonar y, por la estrecha relación Pulmón–Corazón en el pecho, calma la opresión y el dolor torácico, las enfermedades cardíacas, la disnea y el dolor Bi del hombro («hombro congelado»). Despeja además el Jiao Superior en enfermedades de ojos y nariz por exceso y síntomas derivados de hipertensión.'
      },
      {
        title: 'Tendones y articulaciones · acción local sobre brazo, codo y hombro',
        text: 'Localizado en el pliegue cubital directamente junto al gran tendón del bíceps braquial, P-5 relaja los tendones y desbloquea el canal en espasmos, tendones tensos o debilitados, rigidez de extremidades y tronco, calambres de mano y brazo, dolor de codo y periartrosis del hombro («hombro de cincuenta años», sincronizando la puntura con la respiración). En codo de tenista se inserta dirigiendo la aguja hacia los tendones.'
      },
      {
        title: 'Diferencial en el canal · P-5 vs. P-9 y P-10',
        text: 'Dentro del canal es el espejo opuesto de P-9: mientras P-9 (Madre) tonifica la deficiencia crónica, P-5 (Hijo) drena el exceso y la Flema-Calor. Frente a P-10 (Calor más seco y alto en garganta, voz y palmas), P-5 domina el Calor húmedo, profundo y productivo en el tórax y los pasajes del agua.'
      }
    ]
  },

  'P-6': {
    name: 'Kǒngzuì',
    spanish: 'Hendidura Máxima',
    chinese: '孔最',
    audio: 'assets/audio/points/P-6.mp3',
    clinicalKey: 'Punto <b>Xi-Hendidura</b> del Pulmón. Se localiza a <b>7 cun proximal al pliegue de la muñeca</b>, sobre la línea P-9 → P-5. Punto de elección para <em>condiciones agudas y hemorragias pulmonares</em>.',
    locationSteps: [
      'Marcar mentalmente la línea recta entre <b>P-9</b> (muñeca) y <b>P-5</b> (pliegue del codo) — esta línea mide <b>12 cun</b>.',
      'Dividir mentalmente la línea en partes iguales. Localizar el <b>punto medio</b> entre P-9 y P-5 (6 cun cada lado).',
      'Subir <b>1 cun</b> hacia proximal desde ese punto medio: queda a <b>7 cun de la muñeca</b>.',
      'El punto se aloja sobre el músculo braquiorradial, en una depresión discreta palpable.'
    ],
    indications: [
      'Hemoptisis aguda',
      'Asma agudo, tos persistente',
      'Pérdida súbita de la voz',
      'Hemorroides sangrantes',
      'Dolor severo en brazo y codo',
      'Fiebre sin sudoración'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión profunda local'
    },
    combinations: [
      { points: ['P-6', 'P-9'], use: 'Hemoptisis aguda (Xi + Yuán)' },
      { points: ['P-6', 'V-40'], use: 'Hemorroides sangrantes' },
      { points: ['P-6', 'IG-4'], use: 'Asma agudo con fiebre' }
    ],
    clinicalNote: 'Punto <em>distintivo</em> para sangrado pulmonar: como Xi de canal yin, regula la sangre del canal. Particularmente útil cuando el sangrado tiene origen en <b>viento-sequedad</b>, <b>flema-calor</b> o <b>desarmonía Hígado-Pulmón</b>.',
    nameOrigin: {
      chars: [
        { char: '孔', pinyin: 'kǒng', meaning: 'agujero, hendidura, orificio, abertura' },
        { char: '最', pinyin: 'zuì', meaning: 'el más, sumo, máximo, en mayor grado' }
      ],
      explanation: 'Refleja directamente la naturaleza Xi-Hendidura (郄 xì) del punto: el «agujero más profundo» del canal, donde el qi y la sangre se hunden y se reservan en mayor cantidad. Como agua que se acumula en una grieta especialmente profunda, Kǒngzuì es el reservorio de qi y sangre más grande del meridiano del Pulmón — de ahí su acción potente sobre condiciones agudas y trastornos hemorrágicos.'
    },
    meridian: 'Pulmón',
    element: '—',
    types: ['Xi-Hendidura (郄)'],
    location:
      'A 7 cun proximal al pliegue de la muñeca, sobre la línea que une P-9 (Tàiyuān) con P-5 (Chǐzé).',
    functions: [
      {
        title: 'Xi-Hendidura en canal Yin · crisis agudas y control de la sangre',
        text: 'Los puntos Xi-Hendidura (郄) son grietas profundas donde el qi y la sangre del canal se acumulan en mayor densidad, por lo que resuelven condiciones agudas y dolor intenso. En la práctica clínica, su uso principal es la tos aguda, las sibilancias o el asma de cualquier etiología. Además, en canales Yin los puntos Xi regulan específicamente la sangre: P-6 es el punto principal del meridiano para todo tipo de sangrado pulmonar (hemoptisis por Viento-Sequedad, Viento-Calor, Flema-Calor o desarmonía Hígado–Pulmón).'
      },
      {
        title: 'Relación Pulmón–Intestino Grueso · por qué trata hemorroides sangrantes',
        text: 'Una indicación clásica muy particular de P-6 son las hemorroides inflamadas y sangrantes. El mecanismo une dos leyes: el Pulmón forma pareja Interno–Externo (Biao–Li) con el Intestino Grueso —y su canal interno desciende hasta él—, de modo que el Calor en sangre puede drenar hacia el recto; al ser el Xi-Hendidura Yin de esa pareja, P-6 aclara el Calor sanguíneo y frena el sangrado hemorroidal a distancia.'
      },
      {
        title: 'Pulmón, poros y Wei Qi · por qué trata fiebre sin sudoración',
        text: 'El Pulmón gobierna la piel, el qi defensivo (Wei Qi) y la apertura y cierre de los poros. Cuando el Viento-Calor o Viento-Sequedad externos se alojan en la capa superficial y obstruyen los poros, producen enfermedades febriles sin sudoración; al penetrar al canal desencadenan tos aguda, sibilancias, inflamación y dolor de garganta y pérdida de voz. Como punto Xi, P-6 rompe esa obstrucción aguda y libera la superficie.'
      },
      {
        title: 'Obstrucción del canal y diferencial · P-6 vs. P-7 y P-5',
        text: 'Localmente desbloquea la obstrucción aguda de qi a lo largo del canal del Pulmón: dolor intenso en codo y brazo superior, dificultad para flexionar y extender los dedos e incapacidad para levantar el brazo por encima de la cabeza. Frente a P-7 (más amplio para Viento externo, cabeza/nuca y Ren Mai), P-6 se elige cuando el cuadro pulmonar es agudo, espasmódico o cursa con sangrado; frente a P-5 (Flema-Calor húmeda), P-6 sobresale en cuadros agudos secos o hemorrágicos.'
      }
    ]
  },

  'P-1': {
    name: 'Zhōngfǔ',
    spanish: 'Palacio Central',
    chinese: '中府',
    audio: 'assets/audio/points/P-1.mp3',
    clinicalKey: 'Punto <b>Mu-Frontal del Pulmón</b> y <em>reunión de los canales del Pulmón y del Bazo</em>. Punto principal para <b>descender y regular el qi del Pulmón</b> en plenitud, y para tonificar Pulmón y Bazo a la vez. Punto de diagnóstico (sensibilidad) en patologías pulmonares.',
    locationSteps: [
      'Localizar primero <b>P-2</b> (Yúnmén): en la depresión bajo el extremo lateral de la clavícula, a 6 cun de la línea media.',
      'Bajar <b>1 cun</b> desde P-2, hacia el <b>primer espacio intercostal</b>.',
      'El punto se aloja en ese espacio, a <b>6 cun lateral</b> a la línea media anterior.',
      'Cae lateral al músculo pectoral mayor, en una depresión sensible a la presión.'
    ],
    indications: [
      'Tos, asma, disnea, sibilancias',
      'Plenitud y dolor en el pecho',
      'Dolor de hombro y cara interna del brazo',
      'Calor en el Pulmón con esputo espeso',
      'Distensión abdominal por desarmonía Pulmón-Bazo',
      'Sudoración por deficiencia, edema facial'
    ],
    technique: {
      depth: '0,5–0,8 cun oblicua hacia lateral',
      direction: 'Oblicua o transversa (nunca profunda hacia el tórax)',
      moxa: 'Permitida',
      deqi: 'Distensión local irradiada al pecho'
    },
    combinations: [
      { points: ['P-1', 'V-13'], use: 'Pareja Mu + Shu del Pulmón — patología pulmonar' },
      { points: ['P-1', 'P-5'], use: 'Tos y asma por Calor del Pulmón' },
      { points: ['P-1', 'B-3'], use: 'Tonificar Pulmón y Bazo (deficiencia de qi)' }
    ],
    clinicalNote: '<b>Precaución</b>: punzar siempre oblicuo o transverso hacia el exterior del tórax — la punción perpendicular profunda arriesga neumotórax. Como Mu del Pulmón, la sensibilidad a la palpación orienta el diagnóstico de plenitud pulmonar.',
    nameOrigin: {
      chars: [
        { char: '中', pinyin: 'zhōng', meaning: 'centro, medio' },
        { char: '府', pinyin: 'fǔ', meaning: 'palacio, mansión, lugar de reunión' }
      ],
      explanation: 'El «Palacio Central» es el punto donde el qi del Jiao Medio (中, centro — la región del Bazo/Estómago) se reúne y asciende para «depositarse» en el Pulmón. Como punto de reunión de los canales del Pulmón y del Bazo, Zhōngfǔ es la mansión (府) donde confluye el qi de ambos órganos: el Bazo produce el qi a partir de los alimentos y lo envía al Pulmón, que lo difunde por todo el cuerpo. Su nombre refleja así su papel como Mu-Frontal donde el qi del Pulmón se acumula en la superficie del pecho.'
    },
    meridian: 'Pulmón',
    element: '—',
    types: ['Mu del Pulmón (募)', 'Reunión Pulmón-Bazo'],
    location:
      'En la cara lateral del tórax, en el primer espacio intercostal, a 6 cun lateral a la línea media anterior, 1 cun por debajo de P-2 (Yúnmén).',
    functions: [
      {
        title: 'Mu-Frontal del Pulmón · acción directa sobre el exceso en el tórax',
        text: 'Los puntos Mu-Frontales (募) son las zonas anteriores del tronco donde el qi de cada órgano se concentra directamente bajo la superficie. Por su proximidad anatómica al órgano y su naturaleza Yin/anterior, los puntos Mu destacan clínicamente en patrones de plenitud y cuadros agudos: P-1 hace descender el qi pulmonar rebelde y alivia la congestión del pecho (tos, asma, sibilancias, disnea y opresión torácica).'
      },
      {
        title: 'Reunión de Pulmón y Bazo · el origen del Jiao Medio y el Zong Qi',
        text: 'Su nombre («Palacio Central») explica su fisiología: el canal del Pulmón nace en el Jiao Medio (Estómago/Bazo) y emerge a la superficie en P-1, punto de encuentro de ambos canales Taiyin (Pulmón y Bazo). El Bazo extrae el qi de los alimentos (Gu Qi) y lo eleva al pecho para formar junto al aire el Zong Qi; por eso P-1 regula simultáneamente la función respiratoria y la digestiva (cansancio, distensión abdominal, poco apetito y Flema de origen esplénico).'
      },
      {
        title: 'Aclara Calor del Jiao Superior y valor diagnóstico',
        text: 'Al ser el punto donde el canal aflora en el pecho, P-1 drena con rapidez el Calor y la Flema-Calor estancados en el tórax (esputo espeso o purulento, sensación de calor y dolor torácico o de hombro anterior). Además, como punto de Alarma (Mu), su sensibilidad marcada a la palpación actúa como señal diagnóstica directa de congestión o plenitud pulmonar.'
      },
      {
        title: 'Diferencial Mu vs. Shu · P-1 frente a V-13',
        text: 'Mientras V-13 (Shu dorsal) es la vía principal para tonificar el qi y el yin crónicos del Pulmón y liberar patógenos externos desde la espalda, P-1 (Mu frontal) es más directo para despejar plenitud, Calor y opresión en el pecho y armonizar el eje Taiyin Pulmón–Bazo. Combinados (P-1 + V-13) equilibran el órgano por delante y por detrás.'
      }
    ]
  },

  'V-13': {
    name: 'Fèishū',
    spanish: 'Asentimiento del Pulmón',
    chinese: '肺俞',
    audio: 'assets/audio/points/V-13.mp3',
    clinicalKey: 'Punto <b>Shu-Dorsal (Back-Shu) del Pulmón</b>. Punto cardinal para <b>tonificar el qi y el yin del Pulmón</b> y para <em>regular su función de difusión y descenso</em>. Trata tanto plenitud (Viento externo) como deficiencia (consunción) del Pulmón.',
    locationSteps: [
      'Localizar la apófisis espinosa de la <b>3.ª vértebra dorsal (T3)</b> — a la altura aproximada del borde interno de la espina de la escápula.',
      'Medir <b>1,5 cun lateral</b> a la línea media (mitad de la distancia entre la línea media y el borde medial de la escápula).',
      'El punto se aloja en esa vertical, al nivel del borde inferior de la apófisis espinosa de T3.',
      'Sobre el músculo trapecio/romboides, en una depresión sensible.'
    ],
    indications: [
      'Tos, asma, disnea (plenitud y deficiencia)',
      'Resfriado, fiebre, aversión al frío (Viento externo)',
      'Sudores nocturnos, consunción, tisis',
      'Deficiencia de qi y yin del Pulmón',
      'Sequedad de garganta, voz débil',
      'Afecciones cutáneas, prurito (Pulmón gobierna la piel)'
    ],
    technique: {
      depth: '0,5–0,8 cun oblicua hacia la columna',
      direction: 'Oblicua medial (nunca perpendicular profunda)',
      moxa: '<em>Muy recomendada</em> (tonifica el Pulmón)',
      deqi: 'Distensión local irradiada al tórax'
    },
    combinations: [
      { points: ['V-13', 'P-1'], use: 'Pareja Shu + Mu del Pulmón — patología pulmonar' },
      { points: ['V-13', 'V-43'], use: 'Consunción, deficiencia crónica del Pulmón' },
      { points: ['V-13', 'P-7'], use: 'Tos por Viento externo' }
    ],
    clinicalNote: '<b>Precaución</b>: punzar oblicuo hacia la columna — la punción perpendicular profunda en la región dorsal alta arriesga neumotórax. Como Back-Shu, es la vía dorsal directa para regular el qi del órgano: la moxa tonifica con fuerza en deficiencia.',
    nameOrigin: {
      chars: [
        { char: '肺', pinyin: 'fèi', meaning: 'pulmón' },
        { char: '俞', pinyin: 'shū', meaning: 'transporte, asentimiento, transmisión' }
      ],
      explanation: 'Fèishū significa literalmente «punto Shu (de transporte) del Pulmón». Los puntos Shu del dorso (背俞穴) son lugares en la espalda donde el qi de cada órgano interno «se transporta» y emerge a la superficie, junto al recorrido del canal de la Vejiga. Como el Shu dorsal del Pulmón, Fèishū es la puerta posterior directa al órgano: presionarlo o punzarlo influye sobre el qi del Pulmón con especial potencia. De ahí el nombre español «punto de asentimiento» — donde el órgano «asiente» o responde al tratamiento.'
    },
    meridian: 'Vejiga',
    element: '—',
    types: ['Shu Dorsal del Pulmón (背俞)'],
    location:
      'A 1,5 cun lateral al borde inferior de la apófisis espinosa de la 3.ª vértebra dorsal (T3).',
    functions: [
      {
        title: 'Shu-Dorsal del Pulmón · portal posterior directo al órgano Zang',
        text: 'Los puntos Shu del dorso (背俞) son los portales posteriores donde el qi de los órganos internos se transporta a la superficie a lo largo del canal de la Vejiga (Taiyang). Como Shu dorsal del Pulmón, V-13 regula directamente al órgano en su núcleo —restaurando tanto la difusión como el descenso del qi— y es eficaz en cuadros de tos, asma, disnea y opresión torácica tanto de plenitud como de deficiencia.'
      },
      {
        title: 'Tonificación profunda de qi y yin · pilar en deficiencia crónica',
        text: 'A diferencia de los puntos distales del brazo que tienden a dispersar con mayor facilidad, los puntos Shu dorsales tienen una capacidad sobresaliente para nutrir al órgano Zang agotado. V-13 reconstruye el qi del Pulmón (voz débil, fatiga, sudoración espontánea, resfriados recurrentes) y el yin pulmonar (tos seca, sudores nocturnos, garganta seca, consunción). La moxibustión refuerza de forma notable este efecto tonificante.'
      },
      {
        title: 'Taiyang, Wei Qi y piel · defensa externa y regulación de los poros',
        text: 'El Pulmón gobierna el qi defensivo (Wei Qi) y la piel, mientras el canal de la Vejiga (Taiyang) constituye la primera barrera exterior del cuerpo. Al situarse V-13 sobre Taiyang en la espalda alta, libera el Exterior ante invasiones de Viento-Frío o Viento-Calor, armoniza el equilibrio entre Ying Qi y Wei Qi (sudoración anómala) y trata afecciones cutáneas dependientes del Pulmón (prurito, urticaria, eccema).'
      },
      {
        title: 'Diferencial Shu vs. Mu y combinaciones raíz · V-13 frente a P-1 y P-9',
        text: 'Frente a P-1 (Mu frontal, más específico para despejar plenitud y Calor en el pecho), V-13 es el regulador más completo del Zang y claramente superior en deficiencia crónica y cuadros externos. Emparejado con P-9 (Shu + Yuan) tonifica a fondo el qi y el yin pulmonar; con P-1 (Shu + Mu) trata el órgano en ambos planos; y con P-7 libera el Viento externo con tos.'
      }
    ]
  },

  /* ====================== INTESTINO GRUESO ====================== */

  'IG-1': {
    name: 'Shāngyáng',
    spanish: 'Pequeña Nota Shang Yang',
    image: 'assets/img/points/IG-1.jpg',
    chinese: '商陽',
    audio: 'assets/audio/points/IG-1.mp3',
    clinicalKey: 'Punto <b>Jing-Pozo</b> y <b>Metal</b> del Intestino Grueso. Distal en el ángulo ungueal <em>radial</em> del índice (lado del pulgar). Punto de emergencia: técnica preferente <em>sangrado</em> con aguja de tres filos para liberar Calor agudo en garganta y dientes.',
    locationSteps: [
      'Pedir al paciente que apoye la mano con la <b>palma hacia abajo</b>.',
      'Identificar la <b>esquina radial</b> de la uña del <b>índice</b> (el lado que mira al pulgar).',
      'A <b>0,1 cun</b> (aproximadamente 1 mm) hacia <em>proximal</em> y hacia el lado radial de esa esquina.',
      'El punto se aloja en la transición entre <b>matriz ungueal y piel</b>.'
    ],
    indications: [
      'Dolor de muelas agudo (especialmente encía inferior)',
      'Amigdalitis severa, paperas',
      'Fiebre alta sin sudoración',
      'Pérdida de conciencia, síncope',
      'Hinchazón facial',
      'Dolor en el dedo índice y C7'
    ],
    technique: {
      depth: '0,1–0,2 cun (superficial)',
      direction: 'Oblicua o sangrado',
      moxa: 'Rara vez — punto de Calor',
      deqi: 'Dolor agudo local'
    },
    combinations: [
      { points: ['IG-1', 'P-11'], use: 'Sangrado en amigdalitis aguda con fiebre alta' },
      { points: ['IG-1', 'E-45'], use: 'Bruxismo y trastornos del sueño por Calor Yang Ming' },
      { points: ['IG-1', 'DU-26'], use: 'Reanimación en pérdida de conciencia' }
    ],
    clinicalNote: 'Punto clásico de <em>emergencia</em>: el sangrado en pacientes con fiebre alta o garganta inflamada produce alivio casi inmediato. También se usa para dolor en la <b>séptima vértebra cervical</b> a través del recorrido del canal.',
    nameOrigin: {
      chars: [
        { char: '商', pinyin: 'shāng', meaning: 'segunda nota de la escala pentatónica china, correspondiente al elemento Metal y al sistema Pulmón/Intestino Grueso' },
        { char: '陽', pinyin: 'yáng', meaning: 'yang — lo luminoso, exterior, móvil, masculino, el lado soleado de la montaña' }
      ],
      explanation: 'El canal del Pulmón (Yin, asociado a la nota Shāng) entrega su qi al canal del Intestino Grueso (Yang, también del elemento Metal) justo en este punto. Shāngyáng marca la transformación del aspecto Yin del Metal en su aspecto Yang: la «nota Shang» del Pulmón se vuelve «Yang» aquí. Es el momento musical en que la respiración se invierte y comienza la eliminación.'
    },
    meridian: 'Intestino Grueso',
    element: 'Metal',
    types: ['Jing-Pozo (井)', 'Punto Metal', 'Punto Raíz (Ben)'],
    location:
      'En el ángulo ungueal radial del dedo índice, a 0,1 cun de la esquina de la uña.',
    functions: [
      {
        title: 'Jing-Pozo · transición Yin↔Yang · acción rápida sobre la cabeza',
        text: 'Esta clasificación lo sitúa en el origen del canal, donde el qi del Intestino Grueso «brota» y cambia de polaridad (del Yin del Pulmón al Yang del IG). Los Jing-Pozo son los más potentes y rápidos para actuar sobre el extremo opuesto del canal: el Intestino Grueso asciende por el cuello, entra en las encías y dientes inferiores, atraviesa la cara y termina junto a la nariz (y comparte eje Yang Ming con el Estómago, que llega a la encía superior). Por eso IG-1 es punto de primera línea para drenar el Calor y el Fuego del Yang Ming en cara, dientes y garganta, además de restaurar la conciencia en emergencias.'
      },
      {
        title: 'Metal dentro de Metal · Punto Raíz (Ben)',
        text: 'El Intestino Grueso es el canal Yang acoplado al Pulmón, ambos pertenecientes al Metal. IG-1 es el punto Metal del canal de Metal — esta doble correspondencia le confiere una naturaleza Metal extremadamente fuerte y pura, con una capacidad excepcional para descender y drenar el Fuego y el Calor por exceso.'
      },
      {
        title: 'Aclara Calor y Fuego del Yang Ming · cara, dientes y garganta (acción principal)',
        text: 'El canal Yang Ming (IG y Estómago) tiene «abundante qi y abundante sangre»: es propenso a generar Calor y Fuego intensos que ascienden por el canal. Como Jing-Pozo en el extremo distal, IG-1 actúa como válvula de liberación de emergencia: el sangrado «tira» del Calor patológico hacia abajo y afuera, aliviando inflamación, hinchazón y dolor agudo de cara, boca y garganta de forma casi inmediata. Indicado en dolor de muelas agudo y gingivitis (especialmente encía inferior — recorrido directo del IG —, apoyando también la superior por el eje Yang Ming), amigdalitis severa y paperas, hinchazón facial, obstrucción nasal y pólipos nasales (el Pulmón se abre en la nariz: al drenar el Calor del sistema Metal, despeja la obstrucción).'
      },
      {
        title: 'Libera el exterior · promueve la sudoración',
        text: 'Esta función proviene de su fuerte naturaleza Metal (punto Metal de un canal Metal). El sistema Metal (Pulmón/IG) gobierna piel, poros y Wei Qi (qi defensivo). En enfermedad febril aguda, el factor patógeno puede quedar atrapado en el exterior bloqueando los poros e impidiendo la sudoración (manteniendo la fiebre alta). IG-1 activa la función del sistema Metal de «abrir los poros» induciendo la sudoración: el sudor permite expulsar el patógeno y «rompe» la fiebre. Indicado en enfermedad febril aguda sin sudoración.'
      },
      {
        title: 'Reanima · despeja la mente (abre los orificios)',
        text: 'Función clásica de los Jing-Pozo. La pérdida de conciencia se considera bloqueo agudo de los «orificios» (los sentidos) por Viento, Flema o Fuego que impiden al Shen manifestarse. La estimulación fuerte de IG-1 (típicamente sangrado) provoca un estímulo vigoroso que rompe el bloqueo agudo, restablece la conexión Yin-Yang y permite que el Shen «despierte». Indicado en pérdida de conciencia (desmayo / síncope) como medida de emergencia para reanimar, y en crisis aguda de manía-depresión (agitación aguda) para calmar la mente.'
      },
      {
        title: 'Aclara Calor de los órganos Yang Ming y Pulmón',
        text: 'Por su potente naturaleza Metal, IG-1 drena el Calor por exceso directamente de sus órganos relacionados. Cuando el Calor «quema» el Pulmón, causa tos y disnea; cuando «seca» el Intestino Grueso, consume los fluidos y causa estreñimiento. IG-1 actúa drenando este Calor patológico desde la fuente y restaurando la función normal: indicado en tos y disnea por Calor pulmonar, estreñimiento por Calor Seco intestinal, y bruxismo nocturno o trastornos del sueño por Calor de Estómago Yang Ming ascendente (combinado clásicamente con E-45).'
      },
      {
        title: 'Activa el canal · alivia el dolor local y en C7 (cruce con Du Mai)',
        text: 'Como Jing-Pozo, tiene fuerte acción para desobstruir el estancamiento de qi y sangre a lo largo de todo el canal: dolor, enrojecimiento, hinchazón y rigidez del dedo índice y dorso de la mano (local), y dolor en hombro y espalda (distal). El mecanismo clásico de su efecto sobre la séptima vértebra cervical (C7) está en el trayecto del canal: el meridiano del IG asciende por el hombro y cruza hasta Du-14 (bajo C7) para reunirse con el Du Mai antes de descender a la fosa supraclavicular; por ello sangrar IG-1 alivia el dolor agudo en C7.'
      },
      {
        title: 'Diferencial en el canal · IG-1 vs. P-11 e IG-2',
        text: 'Frente a P-11 (más específico para amigdalitis/faringe pulmonar y reanimación por Calor en el Pulmón), IG-1 se prioriza en sangrado de emergencia cuando predominan paperas, hinchazón facial, dolor dental agudo inferior, fiebre sin sudoración o dolor en C7. Frente a IG-2 (Ying-Manantial que se punza sin necesidad de sangrar), IG-1 se reserva para los cuadros más agudos, explosivos y de urgencia.'
      }
    ]
  },

  'IG-2': {
    name: 'Èrjiān',
    spanish: 'Segundo Espacio',
    image: 'assets/img/points/IG-2.jpg',
    chinese: '二間',
    audio: 'assets/audio/points/IG-2.mp3',
    clinicalKey: 'Punto <b>Ying-Manantial</b> y <b>Agua</b> del IG: punto <em>Hijo</em>, drena el exceso de Fuego Yang Ming. Érjiān significa <em>«segundo espacio»</em>: el segundo intervalo articular del índice contando desde la punta.',
    locationSteps: [
      'Pedir al paciente que cierre ligeramente el puño.',
      'Identificar la <b>articulación metacarpofalángica</b> del índice (el nudillo).',
      'Deslizar el dedo desde el nudillo hacia la <em>punta del dedo</em>: cae en una depresión inmediatamente distal al nudillo.',
      'El punto queda en el <b>borde radial</b>, en la <em>unión piel roja-blanca</em> (línea de color).'
    ],
    indications: [
      'Dolor de muelas (mandíbula inferior)',
      'Faringitis y amigdalitis aguda',
      'Epistaxis por Calor',
      'Ojos rojos y dolorosos',
      'Diarrea con ardor anal',
      'Fiebre con dolor de garganta'
    ],
    technique: {
      depth: '0,2–0,3 cun',
      direction: 'Perpendicular u oblicua',
      moxa: 'Permitida (con precaución)',
      deqi: 'Distensión local'
    },
    combinations: [
      { points: ['IG-2', 'E-44'], use: 'Calor Yang Ming en cara y dientes' },
      { points: ['IG-2', 'P-10'], use: 'Calor en pulmón y garganta' },
      { points: ['IG-2', 'IG-4'], use: 'Drenaje completo del exceso Yang Ming' }
    ],
    clinicalNote: 'Como <em>punto Hijo</em>, drena vigorosamente el Calor del canal. Diferenciación: para muelas <b>superiores</b> usar E-44; para <b>inferiores</b> usar IG-2 (mismo lado del recorrido del canal).',
    nameOrigin: {
      chars: [
        { char: '二', pinyin: 'èr', meaning: 'dos, segundo' },
        { char: '間', pinyin: 'jiān', meaning: 'intervalo, espacio entre, hueco articular' }
      ],
      explanation: 'Nombre puramente topográfico: el segundo «espacio» articular del dedo índice contando desde la punta. El punto se aloja justo en la depresión distal a la articulación metacarpofalángica, en la unión piel roja-piel blanca. Esta nomenclatura ordinal («primer» / «segundo» / «tercer» espacio) ancla la localización directamente a la anatomía ósea del dedo.'
    },
    meridian: 'Intestino Grueso',
    element: 'Agua',
    types: ['Ying-Manantial (荥)', 'Punto Agua', 'Punto Hijo'],
    location:
      'En el lado radial del dedo índice, en una depresión distal a la articulación metacarpofalángica.',
    functions: [
      {
        title: 'Ying-Manantial · función inherente de aclarar Calor',
        text: 'Los Ying-Manantial se sitúan donde el qi del canal fluye con rapidez: el Clásico de las Dificultades establece su función principal e inherente de aclarar el Calor. Son puntos de primera elección para tratar síndromes febriles e inflamatorios.'
      },
      {
        title: 'Agua sobre Metal · Punto Hijo del IG',
        text: 'El Intestino Grueso pertenece al Metal. Según la teoría Wu Xing, el Metal genera el Agua: IG-2 es el punto Hijo del canal. Bajo el principio terapéutico «en los casos de exceso, drena al hijo», su naturaleza Agua refuerza enormemente su capacidad para sedar el exceso y «apagar» el Fuego patológico del sistema Yang Ming.'
      },
      {
        title: 'Aclara Calor y Fuego del Yang Ming · cara, dientes y garganta (función principal)',
        text: 'El canal Yang Ming, rico en qi y sangre, acumula Calor intenso que asciende hacia la mandíbula, la boca, los dientes, las encías, la nariz y los ojos (donde el meridiano cruza y se une al eje facial). Como Ying-Manantial (enfriador) y punto Hijo (drenaje), IG-2 «tira» del Calor ascendente hacia abajo reduciendo inflamación, hinchazón y dolor en el extremo opuesto. Indicado en dolor de muelas e inflamación de encías (especialmente mandíbula inferior — recorrido directo del canal), dolor de garganta agudo (faringitis, amigdalitis roja y dolorosa), sangrado nasal (epistaxis) por Calor en el Yang Ming que «quema» los vasos, y ojos rojos y dolorosos.'
      },
      {
        title: 'Expulsa Viento-Calor · libera el exterior y la cara',
        text: 'El sistema Metal (Pulmón/IG) gobierna el Exterior (piel y poros). Los patógenos externos como el Viento-Calor suelen invadir este sistema causando fiebre y dolor de garganta, o bloquear los colaterales faciales (desviación de boca y ojos en parálisis facial aguda por Viento-Calor). Como Ying-Manantial del canal Yang Ming, IG-2 ayuda al Pulmón (su par acoplado) a «ventilar» y dispersar el Calor superficial. Indicado en fiebre con aversión leve al frío y dolor de garganta, rinitis aguda y congestión nasal por Calor en el canal.'
      },
      {
        title: 'Aclara Calor-Humedad de los intestinos',
        text: 'Como Ying-Manantial y punto Agua, aclara el Calor y drena la Humedad-Calor que interrumpe la absorción de líquidos y el transporte de desechos en el Intestino Grueso. Su naturaleza Agua ayuda a «lavar» y enfriar el intestino: indicado en diarrea o disentería con moco y sangre (especialmente con ardor anal, heces malolientes y fiebre), y en estreñimiento por Calor Seco (humedece el intestino cuando el Calor ha consumido los fluidos facilitando la evacuación).'
      },
      {
        title: 'Diferencial en el canal · IG-2 vs. IG-1, IG-3 y E-44',
        text: 'Para dolor dental por Calor: IG-2 corresponde a la mandíbula inferior (trayecto del IG) y E-44 a la encía superior (trayecto del Estómago). Frente a IG-1 (sangrado para emergencias explosivas, paperas o pérdida de conciencia), IG-2 se punza suavemente para drenar Calor subagudo, epistaxis o ardor. Frente a IG-3 (que destaca cuando hay hinchazón, pesadez y Bi articular), IG-2 es más específico para enfriar Fuego puro.'
      }
    ]
  },

  'IG-3': {
    name: 'Sānjiān',
    spanish: 'Tercer Espacio',
    image: 'assets/img/points/IG-3.jpg',
    chinese: '三間',
    audio: 'assets/audio/points/IG-3.mp3',
    clinicalKey: 'Punto <b>Shu-Arroyo</b> y <b>Madera</b> del IG. <em>«Tercer espacio»</em>: la depresión <em>proximal</em> a la cabeza del segundo metacarpiano. Como Shu-Arroyo trata <em>«pesadez corporal y dolor articular»</em>.',
    locationSteps: [
      'Pedir al paciente que cierre ligeramente el puño.',
      'Identificar la <b>cabeza del segundo metacarpiano</b> (el nudillo prominente del índice).',
      'Deslizar el dedo desde la cabeza hacia la <em>muñeca</em>: cae en una depresión proximal al nudillo.',
      'El punto queda en el <b>borde radial</b>, sobre el músculo interóseo, en la <em>unión piel roja-blanca</em>.'
    ],
    indications: [
      'Dolor de muelas (mandíbula inferior)',
      'Dolor de garganta agudo',
      'Diarrea con plenitud y urgencia',
      'Hinchazón del dorso de la mano',
      'Dolor en dedos, muñeca, codo y hombro',
      'Distensión abdominal con borborigmos'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local irradiada al dorso de la mano'
    },
    combinations: [
      { points: ['IG-3', 'V-67'], use: 'Cefalea por Viento-Calor' },
      { points: ['IG-3', 'SJ-3'], use: 'Dolor en mano y articulaciones de los dedos' },
      { points: ['IG-3', 'E-25'], use: 'Diarrea por estancamiento de qi' }
    ],
    clinicalNote: 'Como punto <b>Madera</b> en canal Metal, restablece el libre flujo del qi del IG. Especialmente útil cuando la diarrea se acompaña de <em>plenitud</em>, <em>urgencia</em> o sensación de descenso incompleto.',
    nameOrigin: {
      chars: [
        { char: '三', pinyin: 'sān', meaning: 'tres, tercero' },
        { char: '間', pinyin: 'jiān', meaning: 'intervalo, espacio entre, hueco articular' }
      ],
      explanation: 'Continuación directa de la secuencia iniciada por IG-2: el tercer «espacio» del dedo índice, localizado proximal a la cabeza del segundo metacarpiano. El nombre forma pareja con Èrjiān (IG-2), marcando los dos «intervalos» consecutivos del dedo donde se acumula el qi al cerrar el puño.'
    },
    meridian: 'Intestino Grueso',
    element: 'Madera',
    types: ['Shu-Arroyo (输)', 'Punto Madera'],
    location:
      'En el lado radial del dedo índice, en la depresión proximal a la cabeza del segundo metacarpiano.',
    functions: [
      {
        title: 'Shu-Arroyo · síndrome Bi y plenitud del cuerpo',
        text: 'Los Shu-Arroyo son donde el qi del canal fluye con más fuerza y profundidad, como un arroyo que «vierte» su contenido (注 zhù), y donde el qi defensivo (Wei Qi) se reúne. Por eso el Clásico de las Dificultades establece que son primordiales para tratar la «pesadez corporal y el dolor en las articulaciones» (síndrome Bi): su estimulación moviliza el qi y la sangre para expulsar factores patógenos atrapados en los tejidos.'
      },
      {
        title: 'Madera sobre Metal · controla y rectifica el qi rebelde',
        text: 'El IG pertenece al Metal. Según los Cinco Movimientos, el Metal controla la Madera. Esta relación otorga a IG-3 capacidad para regular y someter el qi rebelde (contraflujo) dentro del Yang Ming, mientras su naturaleza Madera (asociada al libre flujo del Hígado y a los ojos) moviliza el qi estancado y despeja la hinchazón y la tensión.'
      },
      {
        title: 'Aclara Calor · beneficia garganta, dientes y ojos (acción principal)',
        text: 'Como Shu-Arroyo con fuerte acción movilizadora, IG-3 actúa como punto distal que «tira» del Calor y la inflamación hacia abajo desde la cabeza y la cara. Por su resonancia Madera, Deadman destaca además su utilidad especial en ojos hinchados y dolorosos y en cabeza pesada u embotada (somnolencia por Humedad-Calor en el Yang Ming). Indicado en dolor de muelas agudo e inflamación de encías (especialmente mandíbula inferior), dolor de garganta agudo y amigdalitis con obstrucción e hinchazón, e hinchazón/enrojecimiento de los dedos y dorso de la mano.'
      },
      {
        title: 'Elimina la plenitud · trata diarrea y distensión',
        text: 'El órgano Intestino Grueso (Fu) debe estar «lleno, pero no repleto», y su función esencial es descender lo turbio. Cuando el qi se estanca (a menudo por Humedad-Calor), falla el descenso y aparecen «plenitud bajo el Corazón», distensión abdominal, borborigmos (ruidos intestinales) y diarrea o disentería con plenitud y urgencia (el cuerpo intenta expulsar el bloqueo). Con su naturaleza Madera (libre flujo), IG-3 restaura el movimiento descendente y fuerza la salida de la turbidez y la Humedad-Calor.'
      },
      {
        title: 'Trata el síndrome Bi (obstrucción dolorosa del miembro superior)',
        text: 'Al reunir el Wei Qi propio de los Shu-Arroyo, IG-3 expulsa Viento, Frío y Humedad que obstruyen el flujo de qi y sangre en las articulaciones. Resulta clave para dolor, rigidez e inflamación de los dedos (dificultad para flexionar o extender), dorso de la mano, muñeca, codo y hombro a lo largo del recorrido Yang Ming.'
      },
      {
        title: 'Diferencial en el canal · IG-3 vs. IG-2 e IG-4',
        text: 'Frente a IG-2 (más enfocado en enfriar Calor puro, fiebre o epistaxis), IG-3 sobresale cuando predominan hinchazón, pesadez y obstrucción (dorso de la mano y dedos hinchados, ojos inflamados, somnolencia por Humedad-Calor, diarrea con plenitud y borborigmos). Frente a IG-4 (punto maestro de amplio alcance sistémico en cara y exterior), IG-3 ofrece un efecto más concentrado sobre el dorso de la mano y la rigidez articular.'
      }
    ]
  },

  'IG-5': {
    name: 'Yángxī',
    spanish: 'Arroyo Yang',
    image: 'assets/img/points/IG-5.jpg',
    chinese: '陽溪',
    audio: 'assets/audio/points/IG-5.mp3',
    clinicalKey: 'Punto <b>Jing-Río</b> y <b>Fuego</b> del IG. Se aloja en el centro de la <em>«tabaquera anatómica»</em>: la depresión triangular que se forma al extender el pulgar.',
    locationSteps: [
      'Pedir al paciente que <b>extienda y separe el pulgar</b> al máximo.',
      'Identificar la <b>tabaquera anatómica</b>: la depresión triangular entre los tendones del extensor largo y del extensor corto del pulgar.',
      'Palpar el <b>centro</b> de esta depresión a nivel de la muñeca.',
      'El punto queda en el <em>fondo</em> de la fosa, sobre la articulación entre el radio y el escafoides.'
    ],
    indications: [
      'Dolor de muelas con encías inflamadas',
      'Dolor de garganta severo (Fuego tóxico)',
      'Cefalea frontal, ojos rojos dolorosos',
      'Tenosinovitis de De Quervain',
      'Dolor y restricción de la muñeca',
      'Manía, delirio febril'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular hacia el centro de la muñeca',
      moxa: 'Permitida',
      deqi: 'Distensión local con irradiación al pulgar'
    },
    combinations: [
      { points: ['IG-5', 'P-7'], use: 'Tenosinovitis de De Quervain' },
      { points: ['IG-5', 'IG-11'], use: 'Fuego Yang Ming con cefalea y manía' },
      { points: ['IG-5', 'E-44'], use: 'Dolor dental severo por Fuego' }
    ],
    clinicalNote: 'Como <em>Punto Fuego</em>, drena potentemente el Fuego del Yang Ming — más indicado que IG-2 cuando el dolor es <b>agudo y ardiente</b> (no solo Calor). Clínicamente, palpar un <em>pulso fuerte</em> en IG-5 confirma el patrón de exceso de Yang Ming.',
    nameOrigin: {
      chars: [
        { char: '陽', pinyin: 'yáng', meaning: 'yang — dorsal, soleado, luminoso (en contraste con la cara palmar yin)' },
        { char: '溪', pinyin: 'xī', meaning: 'arroyo, riachuelo de montaña, corriente que baja entre rocas' }
      ],
      explanation: 'El punto se aloja en la depresión de la «tabaquera anatómica», en el lado dorsal (Yang) de la muñeca, entre los tendones de los extensores del pulgar. Esta hendidura entre dos prominencias óseas tiene la forma de un arroyo de montaña abriéndose paso entre rocas. Como punto Jing-Río (經 jīng-río) del canal Yang, el qi fluye aquí con la fuerza y limpieza de un arroyo en su lado luminoso.'
    },
    meridian: 'Intestino Grueso',
    element: 'Fuego',
    types: ['Jing-Río (经)', 'Punto Fuego'],
    location:
      'En la muñeca, lado radial, en el centro de la depresión conocida como «tabaquera anatómica».',
    functions: [
      {
        title: 'Jing-Río · río caudaloso del canal',
        text: 'Los Jing-Río son donde el qi del canal fluye de manera amplia, profunda y fuerte, como un río caudaloso. Son potentes para movilizar qi y sangre, tratar enfermedades de tendones y huesos (como la muñeca) y clásicamente tratar trastornos de la voz, tos y sensaciones alternantes de frío y calor (invasiones externas).'
      },
      {
        title: 'Fuego sobre Metal · capacidad excepcional para drenar Fuego',
        text: 'El Intestino Grueso pertenece al Metal. Según los Cinco Movimientos, el Fuego controla o «funde» al Metal. Esta relación de control otorga a IG-5 una capacidad excepcionalmente fuerte para aclarar y drenar el Fuego y el Calor por exceso del canal Yang Ming — ideal cuando el cuadro pasa de Calor moderado a Fuego ardiente e intenso.'
      },
      {
        title: 'Aclara el Fuego del Yang Ming · garganta, cara y oídos (acción principal)',
        text: 'El Fuego patológico asciende violentamente por el Yang Ming hacia cabeza, cara, ojos, oídos, boca y garganta. Como Jing-Río y punto Fuego, IG-5 actúa como potente drenaje distal que «tira» del Fuego hacia abajo y reduce el dolor agudo y ardiente. Indicado en dolor de muelas agudo con encías inflamadas, dolor de garganta severo (amigdalitis/faringitis por Fuego tóxico), ojos rojos dolorosos, cefalea frontal, tinnitus o sordera aguda por Fuego Yang Ming (resonancia del canal hacia la mandíbula y el oído) y dolor facial. Clínicamente, palpar un pulso fuerte en IG-5 puede confirmar exceso en el canal Yang Ming.'
      },
      {
        title: 'Expulsa Viento-Calor · libera el exterior',
        text: 'Como Jing-Río está clásicamente indicado para «Calor y Frío» (invasiones externas). Como el sistema Metal (Pulmón/IG) gobierna el Exterior y el Wei Qi, IG-5 dispersa eficazmente el Viento-Calor que invade la superficie y el Jiao Superior: fiebre alta, dolor de garganta y cefalea aguda.'
      },
      {
        title: 'Calma el Shen en Fuego Yang Ming',
        text: 'El Fuego intenso del Yang Ming puede ascender y «acosar» al Shen (el clásico «viendo fantasmas» que expresa perturbación mental severa por Fuego). Al drenar el Fuego desde el canal que alimenta el calor del Jiao Superior, IG-5 enfría el sistema y asienta la mente: indicado en manía, agitación, delirio febril, ansiedad e insomnio por Fuego de Yang Ming.'
      },
      {
        title: 'Activa el canal · tabaquera anatómica y muñeca (síndrome Bi)',
        text: 'Anatómicamente se aloja en el centro de la tabaquera anatómica, justo entre los tendones del extensor corto y el extensor largo del pulgar. Como Jing-Río (que trata huesos y tendones) y Fuego (que despeja inflamación local), vigoriza qi y sangre en la articulación del carpo: ideal para dolor, hinchazón y restricción de la muñeca, tenosinovitis de De Quervain (combinado con P-7) y debilidad de muñeca.'
      },
      {
        title: 'Diferencial en el canal · IG-5 vs. IG-2, IG-4 e IG-11',
        text: 'Frente a IG-2 (Calor más distal y moderado o epistaxis), IG-5 se elige cuando el dolor es agudo, ardiente y tipo Fuego o cuando hay agitación del Shen (manía/delirio). Frente a IG-11 (fiebre sistémica del nivel Qi y piel), IG-5 concentra su acción en garganta por Fuego tóxico, tinnitus por Fuego y patología tendinosa local de la muñeca (De Quervain).'
      }
    ]
  },

  'IG-11': {
    name: 'Qūchí',
    spanish: 'Curva del Estanque',
    image: 'assets/img/points/IG-11.jpg',
    chinese: '曲池',
    audio: 'assets/audio/points/IG-11.mp3',
    clinicalKey: '<b>He-Mar</b> y <b>Tierra</b> del IG — <em>punto antipirético más importante de la acupuntura</em>. Localización: extremo <em>lateral</em> del pliegue del codo flexionado, entre el epícondilo y el pliegue.',
    locationSteps: [
      'Pedir al paciente que <b>flexione el codo a 90°</b> con la mano sobre el pecho contrario.',
      'Identificar el <b>extremo lateral del pliegue cubital</b> (el extremo más cercano al pulgar).',
      'Palpar la <b>depresión</b> entre ese extremo del pliegue y el <em>epícondilo lateral</em> del húmero.',
      'El punto queda en el <b>punto medio</b> de esa depresión, sobre el músculo braquiorradial.'
    ],
    indications: [
      'Fiebre alta de cualquier origen',
      'Hipertensión por ascenso de Yang/Fuego',
      'Urticaria, eccema, acné, psoriasis',
      'Prurito cutáneo generalizado',
      'Codo de tenista, dolor de hombro',
      'Atrofia muscular del brazo'
    ],
    technique: {
      depth: '1,0–1,5 cun',
      direction: 'Perpendicular hacia P-5 (medial)',
      moxa: 'Permitida (5–10 conos)',
      deqi: 'Distensión intensa irradiada al antebrazo o hombro'
    },
    combinations: [
      { points: ['IG-11', 'IG-4'], use: 'Fiebre alta y dolor sistémico' },
      { points: ['IG-11', 'B-10'], use: 'Trastornos dermatológicos por Calor en sangre' },
      { points: ['IG-11', 'VB-20', 'H-3'], use: 'Hipertensión por ascenso de Yang' }
    ],
    clinicalNote: 'Es el <em>antipirético supremo</em>: ninguna fiebre del nivel qi resiste su acción cuando se combina bien. También el <em>punto dermatológico por excelencia</em> — útil en casi todas las condiciones de piel con componente de Calor o Humedad-Calor.',
    nameOrigin: {
      chars: [
        { char: '曲', pinyin: 'qū', meaning: 'curva, doblar, flexionar, sinuoso' },
        { char: '池', pinyin: 'chí', meaning: 'estanque, charca, depósito de agua quieta y profunda' }
      ],
      explanation: 'El punto se localiza en el pliegue del codo cuando este se flexiona — la «curva» (qū) del brazo. Al flexionar el codo, se forma una depresión natural junto al epícondilo lateral que asemeja un estanque o charca recogida en la curvatura. Como punto He-Mar (合 hé-mar), el qi del canal se «deposita» aquí como agua en este estanque antes de adentrarse hacia el órgano — imagen perfecta para la naturaleza profunda y reservorio de los He-Mar.'
    },
    meridian: 'Intestino Grueso',
    element: 'Tierra',
    types: ['He-Mar (合)', 'Punto Tierra', 'Punto Madre'],
    location:
      'En el extremo lateral del pliegue del codo (con el codo flexionado), en la depresión entre el epicóndilo lateral del húmero y el músculo braquiorradial.',
    functions: [
      {
        title: 'He-Mar + Tierra · acción profunda sobre el sistema Yang Ming',
        text: 'Los He-Mar son donde el qi del canal fluye profundamente, como un río que desemboca en el mar: poderosa acción descendente y conexión directa con las vísceras. Como Tierra en canal de Metal (Tierra genera Metal), IG-11 es el punto Madre del canal — capaz de tonificar la deficiencia del Yang Ming —, aunque su fama clínica indiscutible reside en drenar el exceso de Calor y Fuego sistémico: la Tierra estable contiene y apaga el Calor que desborda el sistema Yang Ming.'
      },
      {
        title: 'Aclara Calor y Fuego · nivel Qi (el antipirético más importante)',
        text: 'Según los clásicos, el Yang Ming posee «abundante qi y sangre», y en la teoría de enfermedades febriles (Wen Bing) es la gran vía del Calor en el nivel Qi. Como He-Mar (profundo y descendente) y Tierra (enfriadora y estabilizadora), IG-11 actúa como gran compuerta de enfriamiento sistémico. Indicado en fiebre alta de cualquier origen (interna o externa — el punto antipirético más importante de la acupuntura), dolor de garganta severo, amigdalitis, ojos rojos dolorosos, dolor de muelas, y en hipertensión por ascenso de Yang o Fuego (especialmente de Hígado) por su potente vector descendente.'
      },
      {
        title: 'Enfría la sangre (Xue) · trastornos de la piel',
        text: 'El mecanismo es doble: el Metal (Pulmón/IG) gobierna la piel y el Yang Ming abunda en sangre. Cuando el Calor patógeno penetra al nivel de la sangre, produce inflamación, enrojecimiento y picazón cutánea; al enfriar la sangre del Yang Ming, IG-11 apaga la raíz del cuadro dermatológico. Punto dermatológico fundamental en urticaria, eccema, acné, psoriasis y herpes zóster (tipo Calor).'
      },
      {
        title: 'Drena Humedad-Calor · alivia el prurito y despeja nódulos',
        text: 'El Calor a menudo se mezcla con la Humedad generando cuadros pegajosos y persistentes. Como He-Mar (trata vísceras Fu) y Tierra (transforma la Humedad), IG-11 regula el Jiao Medio y seca la Humedad mientras enfría el Calor: indicado en prurito generalizado por Viento o Humedad-Calor, diarrea por Humedad-Calor y, según la experiencia clásica recogida por Deadman, en escrófula o nódulos de Flema-Calor en el cuello.'
      },
      {
        title: 'Activa el canal · síndrome Bi y síndrome Wei (atrofia)',
        text: 'Como He-Mar moviliza vigorosamente qi y sangre en toda la extremidad superior, disipando el síndrome Bi por Viento, Frío, Humedad o Calor: dolor, rigidez y espasmo de codo (codo de tenista), brazo y hombro. Además, como Punto Madre (Tierra genera Metal) en el canal Yang Ming rico en qi y sangre nutritiva, es esencial para el síndrome Wei (atrofia o debilidad muscular del brazo) al nutrir y fortalecer músculos y tendones.'
      },
      {
        title: 'Diferencial en el canal · IG-11 vs. IG-4 e IG-5',
        text: 'Frente a IG-4 (más dispersante en superficie/exterior, cabeza, boca y movilización general del Qi), IG-11 trabaja más profundamente sobre fiebre alta del nivel Qi, sangre/piel (urticaria, eccema, psoriasis), hipertensión y codo/atrofia muscular. Frente a IG-5 (más focalizado en Fuego ardiente de garganta/muñeca/Shen), IG-11 es la herramienta sistémica de enfriamiento.'
      }
    ]
  },

  'IG-6': {
    name: 'Piānlì',
    spanish: 'Pasaje Lateral',
    chinese: '偏歷',
    audio: 'assets/audio/points/IG-6.mp3',
    clinicalKey: 'Punto <b>Luo</b> del IG — conecta con el canal del Pulmón. A <b>3 cun proximal</b> al pliegue de la muñeca sobre la línea IG-5 → IG-11. Punto distintivo para <em>edema agudo</em> y <em>tinnitus</em>.',
    locationSteps: [
      'Localizar primero <b>IG-5</b> (centro de la tabaquera anatómica) e <b>IG-11</b> (extremo lateral del pliegue del codo).',
      'Trazar mentalmente una línea recta entre ambos: mide <b>12 cun</b>.',
      'Medir <b>3 cun</b> desde IG-5 hacia el codo (la cuarta parte de la línea).',
      'El punto se aloja sobre el músculo extensor del índice, en una hendidura discreta.'
    ],
    indications: [
      'Edema facial y generalizado agudo',
      'Micción dificultosa',
      'Tinnitus y sordera súbita',
      'Parálisis facial, odontalgia',
      'Sensibilidad dental al frío',
      'Dolor en codo, antebrazo y muñeca'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Perpendicular u oblicua hacia el codo',
      moxa: 'Permitida (especialmente para sensibilidad dental al frío)',
      deqi: 'Distensión local con irradiación al índice o codo'
    },
    combinations: [
      { points: ['IG-6', 'P-7'], use: 'Edema agudo facial (regula los pasajes del agua)' },
      { points: ['IG-6', 'SJ-17'], use: 'Tinnitus y sordera por Calor Yang Ming' },
      { points: ['IG-6', 'IG-1'], use: 'Sangrado: enfermedad febril Yang Ming' }
    ],
    clinicalNote: 'Función más distintiva: <em>regular los pasajes del agua</em> activando la relación Pulmón–IG (ambos Metal). El ramal Luo viaja al oído, lo que explica su eficacia inusual en <b>trastornos auditivos agudos</b>.',
    nameOrigin: {
      chars: [
        { char: '偏', pinyin: 'piān', meaning: 'oblicuo, lateral, desviado, que se aparta del centro' },
        { char: '歷', pinyin: 'lì', meaning: 'pasar a través, atravesar, recorrer un camino' }
      ],
      explanation: 'Refleja directamente la naturaleza Luo (絡) del punto. Aquí se origina un ramal que se desvía «oblicuamente» del canal principal del Intestino Grueso para «atravesar» y conectar con el canal acoplado del Pulmón. Piānlì es el «pasaje lateral» — la ruta divergente que enlaza los dos canales acoplados de Metal, manteniendo viva la comunicación entre yin y yang del sistema respiratorio.'
    },
    meridian: 'Intestino Grueso',
    element: '—',
    types: ['Luo (络)'],
    location:
      'En el antebrazo, a 3 cun proximal al pliegue de la muñeca (IG-5), sobre la línea que une IG-5 con IG-11.',
    functions: [
      {
        title: 'Luo · puente anatómico IG ↔ Pulmón, dientes y oído',
        text: 'Los Luo conectan un canal con su par acoplado interior-exterior. Según el trayecto clásico descrito por Deadman, el vaso Luo que nace en IG-6 se separa hacia el Pulmón (Tai Yin) mientras asciende por el brazo y el hombro hasta la mandíbula, donde se divide para penetrar en los dientes y entrar directamente en el oído. Este único recorrido anatómico explica por qué un punto del antebrazo trata a la vez edema agudo, tinnitus y sensibilidad dental al frío.'
      },
      {
        title: 'Regula los pasajes del agua · trata el edema (función más distintiva)',
        text: 'El Pulmón (Metal) gobierna la «regulación de los pasajes del agua» (通調水道 tōng tiáo shuǐ dào), dispersando y descendiendo los fluidos hacia la Vejiga; el Intestino Grueso (Metal) colabora reabsorbiendo líquidos en el Jiao Inferior. Cuando un patógeno bloquea la dispersión y el descenso pulmonar, los líquidos se estancan en la superficie causando edema (sobre todo facial y en la mitad superior). Como Luo, IG-6 activa la pareja Pulmón–IG y restaura la diuresis: indicado en edema facial y generalizado agudo, micción dificultosa por fallo del descenso pulmonar y como punto de apoyo en ascitis.'
      },
      {
        title: 'Expulsa Viento-Calor · aclara cara, mandíbula y oídos',
        text: 'Por el ascenso directo del vaso Luo del IG hacia la mandíbula y el oído, IG-6 drena eficazmente el Viento-Calor y el Calor Yang Ming que inflaman los órganos de los sentidos. Indicado en tinnitus y sordera de aparición aguda (tipo Exceso), dolor de muelas, hinchazón facial, parálisis facial, dolor de garganta y epistaxis.'
      },
      {
        title: 'Trata el síndrome clásico de deficiencia del colateral Luo',
        text: 'En el Ling Shu, la deficiencia del colateral Luo del Intestino Grueso se manifiesta como «sensibilidad dental al frío y obstrucción o frío del diafragma». Cuando el qi y la sangre nutritiva no llegan con fluidez por el colateral hacia la dentadura inferior, los dientes se vuelven sensibles al frío y aparecen dolores sordos (en cuyo caso IG-6 con moxa calienta y nutre el colateral), además de sensación de opresión u obstrucción en pecho/diafragma.'
      },
      {
        title: 'Activa el canal · alivia el dolor de brazo y hombro',
        text: 'Como punto clave del antebrazo, moviliza qi y sangre en todo el canal del Intestino Grueso y despeja obstrucciones por Frío, Humedad o trauma (síndrome Bi): dolor en muñeca, antebrazo, codo y hombro (punto distal para el recorrido Yang Ming).'
      },
      {
        title: 'Diferencial en el canal · IG-6 vs. IG-7 y P-7',
        text: 'Frente a IG-7 (Xi-Hendidura para crisis agudas dolorosas, cólicos intestinales y Fuego tóxico), IG-6 se distingue por regular los pasajes del agua (edema agudo facial) y actuar sobre las ramas sensoriales del vaso Luo (tinnitus/sordera y sensibilidad dental al frío). Frente a P-7 (su par Luo en Pulmón, más respiratorio/nuca/exterior), IG-6 enfatiza la vía hídrica diurética y la región oído–dientes.'
      }
    ]
  },

  'IG-7': {
    name: 'Wēnliū',
    spanish: 'Flujo Caliente · Acumulación Tibia',
    chinese: '溫溜',
    audio: 'assets/audio/points/IG-7.mp3',
    clinicalKey: 'Punto <b>Xi-Hendidura</b> del IG. A <b>5 cun proximal</b> al pliegue de la muñeca sobre la línea IG-5 → IG-11. La palpación de <em>nódulos sensibles entre IG-7 e IG-10</em> es signo clínico de faringitis crónica.',
    locationSteps: [
      'Localizar <b>IG-5</b> (tabaquera anatómica) e <b>IG-11</b> (extremo lateral del pliegue del codo).',
      'La línea entre ambos mide <b>12 cun</b>. Medir <b>5 cun</b> desde IG-5 hacia el codo.',
      'Alternativa: punto medio entre IG-5 e IG-11 menos 1 cun hacia la muñeca.',
      'Palpar sobre el músculo extensor radial del carpo y el supinador largo.'
    ],
    indications: [
      'Dolor de garganta agudo, amigdalitis severa',
      'Paperas, hinchazón facial',
      'Dolor abdominal agudo, cólicos',
      'Diarrea súbita con dolor',
      'Dolor agudo en antebrazo, codo y hombro',
      'Faringitis crónica (diagnóstico)'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión profunda con irradiación al codo'
    },
    combinations: [
      { points: ['IG-7', 'IG-4'], use: 'Dolor de garganta y muelas agudo' },
      { points: ['IG-7', 'E-25'], use: 'Dolor abdominal agudo por Calor en intestinos' },
      { points: ['IG-7', 'IG-11'], use: 'Codo de tenista agudo' }
    ],
    clinicalNote: 'Como <em>Xi de canal Yang</em>, es válvula de emergencia para Fuego patológico agudo. La <b>palpación del segmento IG-7 → IG-10</b> es ejercicio diagnóstico clásico (Wang Yu-Yi): nódulos duros sugieren faringitis crónica.',
    nameOrigin: {
      chars: [
        { char: '溫', pinyin: 'wēn', meaning: 'tibio, cálido, templado; también: enfermedad febril' },
        { char: '溜', pinyin: 'liū', meaning: 'fluir, deslizar, corriente que escurre por una pendiente' }
      ],
      explanation: 'El canal del Intestino Grueso es Yang Ming, descrito clave «con abundante qi y abundante sangre»: aquí, en el punto Xi-Hendidura (郄 xì), el qi yang — cálido por naturaleza — se acumula y se desliza profundamente como una corriente térmica que se remansa. El nombre evoca también su capacidad clásica para tratar enfermedades febriles agudas (wēn-bing) drenando el calor patológico del canal hacia abajo.'
    },
    meridian: 'Intestino Grueso',
    element: '—',
    types: ['Xi-Hendidura (郄)'],
    location:
      'En el lado radial del antebrazo, a 5 cun proximal al pliegue de la muñeca (IG-5), sobre la línea que une IG-5 con IG-11.',
    functions: [
      {
        title: 'Xi-Hendidura · «Flujo Caliente» para crisis agudas',
        text: 'Los Xi son grietas donde el qi y la sangre se reúnen profundamente para actuar con rapidez en cuadros agudos, severos y dolorosos. Como subraya Deadman, su nombre «Flujo Caliente» (Wēnliū) refleja que moviliza la corriente Yang Ming tibia y abundante cuando ésta se estanca bruscamente — tanto en Fuego tóxico agudo como en espasmos súbitos por Frío o bloqueo de alimentos.'
      },
      {
        title: 'Aclara el Fuego del Yang Ming · garganta, boca y cara (acción principal)',
        text: 'Como Xi de un canal Yang, IG-7 es válvula de drenaje de alta potencia para el Fuego tóxico agudo en el Jiao Superior, «tirando» del Calor desde la cabeza y la faringe. Indicado en dolor de garganta agudo, amigdalitis severa, paperas, estomatitis o inflamación de la lengua, y dolor de muelas con hinchazón facial. Signo diagnóstico clásico (Teoría Aplicada de Canales del Dr. Wang Yu-Yi): la palpación de nódulos duros y sensibles (como granos de arroz) entre IG-7 e IG-10 sugiere faringitis crónica.'
      },
      {
        title: 'Armoniza el Intestino Grueso · dolor abdominal agudo',
        text: 'Los Xi de los canales Yang tienen acción directa sobre las crisis de su víscera Fu. Cuando el Calor o el estancamiento de alimentos bloquean de golpe el qi intestinal, aparecen dolor abdominal agudo, cólicos, borborigmos y diarrea súbita. IG-7 rompe el atasco y restaura el transporte y el descenso intestinal, aliviando el dolor espasmódico.'
      },
      {
        title: 'Activa el canal · alivia el dolor agudo de brazo y hombro',
        text: 'Como punto Xi-Hendidura, desobstruye con rapidez el estancamiento agudo de qi y sangre en los músculos y tendones del antebrazo, el codo y el hombro, especialmente cuando el dolor es súbito y de tipo exceso.'
      },
      {
        title: 'Diferencial en el canal · IG-7 vs. IG-6 e IG-11',
        text: 'IG-7 es el punto de crisis aguda y dolor intenso (cólico intestinal súbito, amigdalitis explosiva, dolor agudo de antebrazo/codo). Frente a IG-6 (edema, oído y deficiencia Luo), IG-7 trata sobre todo plenitud dolorosa súbita. Frente a IG-11 (fiebre sistémica, dermatología y cuadros crónicos o subagudos), IG-7 actúa como desbloqueo de urgencia.'
      }
    ]
  },

  'IG-4': {
    name: 'Hégǔ',
    spanish: 'Valle de Unión',
    chinese: '合谷',
    audio: 'assets/audio/points/IG-4.mp3',
    clinicalKey: '<b>Yuán-Fuente</b> del IG y <em>Punto de Comando de la cara y la boca</em>. Punto más usado del cuerpo. Combinado con H-3 (Tàichōng) forma <em>«Las Cuatro Puertas»</em>. ⚠ <b>Contraindicado en embarazo</b>.',
    locationSteps: [
      'Pedir al paciente que <b>separe</b> el pulgar y el índice formando una «L».',
      'Localizar el <b>punto más alto</b> del músculo entre el primer y segundo metacarpiano.',
      'Cerrar los dedos: el punto queda en la <em>cima</em> de esta elevación muscular.',
      'Alternativa clásica: poner el pliegue interfalángico del pulgar de una mano sobre el borde de la membrana entre pulgar e índice de la otra; la <b>punta</b> del pulgar marca IG-4.'
    ],
    indications: [
      'Cefalea (todas las localizaciones)',
      'Dolor de muelas (mandíbula inferior)',
      'Resfriado y gripe (etapa inicial)',
      'Parálisis facial, neuralgia del trigémino',
      'Dolor en cualquier parte del cuerpo',
      'Amenorrea, parto difícil (uso obstétrico)'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida (con precaución)',
      deqi: 'Distensión intensa irradiada al brazo o dedos'
    },
    combinations: [
      { points: ['IG-4', 'H-3'], use: 'Las Cuatro Puertas — dolor sistémico, ansiedad' },
      { points: ['IG-4', 'P-7'], use: 'Resfriado común con escalofríos' },
      { points: ['IG-4', 'B-6'], use: 'Inducir parto (⚠ evitar en embarazo)' }
    ],
    clinicalNote: '<b>⚠ Contraindicación absoluta en embarazo</b> por su potente acción descendente. Por la misma razón, se combina con B-6 para inducir el parto retrasado. Es el <em>«gran eliminador del dolor»</em>: «donde haya estancamiento de qi o sangre, hay indicación para IG-4».',
    nameOrigin: {
      chars: [
        { char: '合', pinyin: 'hé', meaning: 'unir, juntar, confluir, cerrar' },
        { char: '谷', pinyin: 'gǔ', meaning: 'valle, cañón profundo entre dos montañas' }
      ],
      explanation: 'Cuando se juntan el pulgar y el índice acercándolos contra la mano, los músculos interpuestos se elevan formando dos colinas — y se cierra el «valle». Cuando se separan, se abre una depresión profunda entre ambos metacarpianos: el cañón donde se aloja el punto. Hégǔ nombra precisamente esta dinámica anatómica de unir-separar las dos eminencias óseas. La imagen del «valle confluente» también alude a su capacidad como Yuán-Fuente de reúnir el qi original de todo el sistema Yang Ming.'
    },
    meridian: 'Intestino Grueso',
    element: '—',
    types: ['Yuán-Fuente (原)', 'Punto de Comando de la Cara y la Boca (Gāo Wǔ)'],
    location:
      'En el dorso de la mano, en el punto más alto del músculo entre el primer y segundo huesos metacarpianos.',
    functions: [
      {
        title: 'Yuán-Fuente · acceso al Yuan Qi y Punto de Comando de la Cara y la Boca',
        text: 'Como Yuán-Fuente, IG-4 es donde emerge y se concentra el Yuan Qi del canal (distribuido por el San Jiao), vinculando directamente al Intestino Grueso con su par Yin, el Pulmón. Esta jerarquía le da control profundo sobre todo el sistema Yang Ming y el Jiao Superior. Es además Punto de Comando (Gāo Wǔ) de la Cara y la Boca: referencia clásica para todo trastorno de cara, boca, dientes, ojos, nariz y mandíbula.'
      },
      {
        title: 'Libera el exterior · expulsa el Viento · regula el Wei Qi y la sudoración',
        text: 'El sistema Metal (Pulmón/IG) gobierna piel, poros y Wei Qi. Cuando Viento-Frío o Viento-Calor bloquean la superficie, IG-4 activa el Wei Qi con acción dispersante: en Viento-Frío abre los poros para sudar y expulsar el frío; en Viento-Calor ventila la superficie para dispersar el calor (resfriado común o gripe inicial con fiebre, escalofríos, aversión al frío, dolor corporal, estornudos, congestión nasal y cefalea occipital). Como destaca Deadman, su combinación clásica IG-4 + R-7 (Fù-liū) permite una regulación bidireccional de la sudoración: induce el sudor si los poros están cerrados por Viento-Frío y lo detiene cuando hay sudoración espontánea o nocturna.'
      },
      {
        title: 'Aclara el Calor del Yang Ming · cara, boca y garganta (función más famosa)',
        text: 'El canal del IG asciende por el cuello, cruza la mandíbula, rodea la boca, atraviesa las encías y termina junto a la nariz; siendo Yang Ming (abundante qi y sangre), es una vía directa por donde el Calor y el Fuego se elevan. IG-4 actúa como antiinflamatorio y analgésico principal para toda la cabeza anterior: dolor de muelas (especialmente mandíbula inferior), dolor de garganta y amigdalitis, ojos rojos y dolorosos, epistaxis, sinusitis, acné facial por Calor Yang Ming, neuralgia del trigémino y parálisis facial.'
      },
      {
        title: 'Mueve qi y sangre · detiene el dolor («Las Cuatro Puertas»)',
        text: 'Conocido como el «gran eliminador del dolor», su pertenencia al Yang Ming (abundante qi y sangre) y su rango Yuán-Fuente movilizan la circulación en todos los canales bajo el principio «donde hay libre flujo, no hay dolor». Combinado con H-3 (Tàichōng) forma «Las Cuatro Puertas» (Sì Guān): H-3 (Yuán del Hígado) abre los canales Yin y el Jiao Inferior, mientras IG-4 (Yuán del IG) abre los canales Yang y el Jiao Superior. Útil en cefaleas, dolor abdominal, dismenorrea, dolor articular o crónico por estancamiento, así como espasmos, calambres y contracturas.'
      },
      {
        title: 'Induce el parto · regula el útero',
        text: 'Por su potente acción descendente sobre qi y sangre hacia el Jiao Inferior, puede desencadenar contracciones uterinas: indicado en parto difícil o prolongado (combinado clásicamente con B-6 para estimular el descenso) y en amenorrea por estancamiento de sangre.'
      },
      {
        title: '⚠ Contraindicación absoluta',
        text: 'Totalmente contraindicado durante el embarazo debido a su potente efecto descendente capaz de inducir contracciones uterinas y el parto.'
      },
      {
        title: 'Diferencial en el canal · IG-4 vs. IG-11, P-7 e IG-1',
        text: 'IG-4 lidera la dispersión superficial (resfriados, sudoración con R-7), la cara/boca y la movilización sistémica del Qi (con H-3). Frente a IG-11 (enfriador más profundo del nivel Qi, sangre y piel), IG-4 actúa más en el exterior y en el dolor. Frente a P-7 (descenso pulmonar, tos y nuca), IG-4 abarca más la cara, los dientes y el eje general Qi/Sangre.'
      }
    ]
  },

  'P-7': {
    name: 'Lièquē',
    spanish: 'Secuencia Rota',
    chinese: '列缺',
    audio: 'assets/audio/points/P-7.mp3',
    clinicalKey: 'Punto <b>Luo</b> del Pulmón y <b>Confluente del Ren Mai</b>. Uno de los <em>Cuatro Puntos de Comando</em>: <b>cabeza y nuca</b>. Localización clásica: el truco de los <em>«dedos cruzados»</em> — cruzar las manos del paciente con los pulgares entrelazados, el índice cae sobre P-7.',
    locationSteps: [
      'Pedir al paciente que <b>cruce los pulgares con los dedos entrelazados</b>: el índice de una mano cae sobre el antebrazo de la otra.',
      'Donde apoya la <b>yema del índice</b> sobre la apófisis estiloides del radio, ahí está P-7.',
      'Comprobar palpando: <b>1,5 cun proximal al pliegue</b> de la muñeca, en una hendidura entre el tendón del braquiorradial y el extensor largo del pulgar.',
      'La hendidura es palpable como una <em>pequeña brecha</em> en el borde radial del antebrazo.'
    ],
    indications: [
      'Cefalea, migraña, dolor de nuca',
      'Resfriado común, tos con escalofríos',
      'Retención de orina, cistitis',
      'Dolor de hombro y muñeca',
      'Trastornos del Ren Mai (ginecológicos)',
      'Parálisis facial, neuralgia del trigémino'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Oblicua hacia el codo',
      moxa: 'Permitida (3–5 conos)',
      deqi: 'Distensión irradiada al pulgar'
    },
    combinations: [
      { points: ['P-7', 'ID-3'], use: 'Pareja Ren Mai + Du Mai (vasos extraordinarios)' },
      { points: ['P-7', 'IG-4'], use: 'Cefalea por viento externo' },
      { points: ['P-7', 'R-6'], use: 'Trastornos genitourinarios (Ren Mai)' }
    ],
    clinicalNote: 'Su nombre <em>«secuencia rota»</em> alude a que el canal del Pulmón se <b>bifurca aquí</b> hacia el Intestino Grueso. Es por esto que P-7 expulsa eficazmente el viento de la <b>cabeza</b>, región a la que el canal del Pulmón no llega directamente.',
    nameOrigin: {
      chars: [
        { char: '列', pinyin: 'liè', meaning: 'serie, hilera, secuencia ordenada; también: descomponer, separar' },
        { char: '缺', pinyin: 'quē', meaning: 'hendidura, falta, brecha, ausencia' }
      ],
      explanation: 'El nombre tiene un sentido doble. (1) Topográfico: la trayectoria recta del canal del Pulmón se «rompe» aquí bruscamente, pues un ramal divergente sale lateralmente para conectar con el canal del Intestino Grueso (IG-1) — una «hendidura en la secuencia». (2) Mítico: Lièquē es también el nombre del dios chino del relámpago. Como una tormenta de relámpagos despeja el cielo cubierto, este punto despeja la opresión del pecho y libera el viento patogenético de la cabeza — función esencial del Pulmón como «dosel» del cuerpo.'
    },
    meridian: 'Pulmón',
    element: '—',
    types: [
      'Luo (络)',
      'Confluente del Ren Mai',
      'Una de las 11 Estrellas Celestiales (Mǎ Dān-yáng)',
      'Uno de los 4 Puntos de Comando (cabeza/nuca)'
    ],
    location:
      'A 1,5 cun proximal al pliegue de la muñeca, en el borde radial del antebrazo, en una hendidura entre los tendones del braquiorradial y del extensor largo del pulgar.',
    functions: [
      {
        title: 'Punto Luo y bifurcación · por qué comanda cabeza y nuca',
        text: 'El canal principal del Pulmón no asciende más allá de la garganta, y sin embargo P-7 es uno de los Cuatro Puntos de Comando de Gāo Wǔ para cabeza y nuca. El porqué es doble: primero, en P-7 el vaso Luo se bifurca bruscamente («secuencia rota») hacia el canal acoplado del Intestino Grueso (IG-1), que sí sube a cuello, cara y cabeza; segundo, expulsa y pacifica el Viento, patógeno Yang que asciende a lo alto del cuerpo. Por ello Mǎ Dān-yáng lo incluyó en las 11 Estrellas Celestiales (cefaleas unilaterales, obstrucción dolorosa por viento, entumecimiento de todo el cuerpo, obstrucción de flema en la parte superior del cuerpo y trismo) y la Oda del Río Obstruido en los ocho métodos terapéuticos (cabeza, flema rebelde y garganta seca).'
      },
      {
        title: 'El punto más exterior del Pulmón · Wei Qi y liberación del Viento',
        text: 'El Pulmón (Taiyin, «la apertura» de los canales Yin) es el Zang más vulnerable al ataque externo porque gobierna la piel y el Wei Qi. El Viento patógeno (con Frío, Calor o Sequedad) interfiere con tres funciones a la vez: (1) obstruye la difusión y el Wei Qi → escalofríos, fiebre, cefalea, dolor de cuello, hombros y espalda; (2) bloquea el descenso → tos, sibilancias, asma y congestión nasal; (3) trastorna los pasajes del agua → hinchazón aguda de cara o extremidades. P-7 es el punto del canal con mayor acción externa para liberar el Exterior y restablecer los tres procesos.'
      },
      {
        title: 'Confluente del Ren Mai · el puente hacia el Jiao Inferior y la Vejiga',
        text: 'Como punto Confluente (de apertura) del Ren Mai —línea media anterior, útero y órganos genitourinarios—, P-7 enlaza el Pulmón (Fuente Superior del Agua) con el descenso de líquidos hacia la Vejiga y el Jiao Inferior. Por ello trata retención de loquios, dolor genital y trastornos urinarios (sangre en la orina, micción dolorosa, caliente o difícil), especialmente emparejado con R-6.'
      },
      {
        title: 'El pecho y el Po (alma corpórea) · liberar el qi emocional retenido',
        text: 'Lièquē es también el nombre del dios chino del relámpago, imagen de cómo una tormenta despeja un cielo encapotado. En la clínica de Deadman, el Pulmón alberga el Po (alma corpórea) y se contrae ante la pena, el duelo o la tristeza contenida, estancando el qi en el pecho (opresión torácica, pesadez, suspiros, nudo en la garganta, dificultad para soltar). P-7 despeja ese estancamiento y devuelve amplitud tanto a la respiración como al plano emocional.'
      },
      {
        title: 'Trastornos del canal y síndrome Luo (exceso y deficiencia)',
        text: 'Localmente y por su ramal hacia el Intestino Grueso trata calor en las palmas, dolor de hombro y particularmente dolor en la articulación del pulgar y del dedo índice. En el síndrome del vaso Luo: el exceso produce calor en pecho y espalda, calor en palmas/muñeca, sudoración e hinchazón repentina de las cuatro extremidades; la deficiencia ocasiona escalofríos y frío en pecho y espalda, qi disminuido, falta de aire, bostezos frecuentes o incontinencia urinaria.'
      },
      {
        title: 'Diferencial en el canal · P-7 vs. P-6 y P-8',
        text: 'Dentro del canal, elige P-7 cuando predomine el Viento externo, la proyección hacia cabeza y nuca, el eje del Ren Mai o la opresión emocional del pecho; frente a P-6 (crisis pulmonar aguda, espasmo o hemorragia) y P-8 (descenso puro del qi pulmonar sin acción cefálica ni exterior amplia).'
      }
    ]
  },

  /* ====================== ESTÓMAGO ====================== */

  'E-45': {
    name: 'Lìduì',
    spanish: 'Intercambio Severo',
    image: 'assets/img/points/E-45.jpg',
    chinese: '厲兌',
    audio: 'assets/audio/points/E-45.mp3',
    clinicalKey: '<b>Jing-Pozo</b> y <b>Metal</b> (Hijo) del Estómago. Distal en el ángulo ungueal <em>lateral</em> del <b>2.º dedo</b> del pie. Punto de emergencia para fiebres altas y trastornos del Shen; técnica preferente <em>sangrado</em>.',
    locationSteps: [
      'Pedir al paciente que se acueste o se siente con el <b>pie apoyado</b>.',
      'Identificar la <b>esquina lateral</b> de la uña del segundo dedo del pie (el lado más alejado del dedo gordo).',
      'A <b>0,1 cun</b> (≈1 mm) hacia <em>proximal</em> y hacia el lado lateral de esa esquina.',
      'El punto se aloja en la transición entre <b>matriz ungueal y piel</b>.'
    ],
    indications: [
      'Pesadillas y sueños vividos perturbadores',
      'Manía, agitación psicótica aguda',
      'Fiebre alta con delirio',
      'Odontalgia (mandíbula superior)',
      'Hinchazón facial, parálisis facial',
      'Epistaxis aguda'
    ],
    technique: {
      depth: '0,1–0,2 cun (superficial)',
      direction: 'Oblicua hacia proximal o sangrado',
      moxa: 'Rara vez — punto de Calor',
      deqi: 'Dolor agudo local'
    },
    combinations: [
      { points: ['E-45', 'IG-1'], use: 'Bruxismo y sueños perturbados por Calor Yang Ming' },
      { points: ['E-45', 'Pc-9'], use: 'Reanimación en pérdida de conciencia (sangrado)' },
      { points: ['E-45', 'P-11'], use: 'Trastornos mentales agudos por Calor' }
    ],
    clinicalNote: 'Indicación clásica distintiva: <em>pesadillas con sueños de comida, peleas o discusiones</em> — patronómico de Fuego de Estómago que perturba el Shen. El sangrado nocturno antes de dormir corta el ciclo de sueños perturbadores en pacientes con esta dispepsia onirológica.',
    nameOrigin: {
      chars: [
        { char: '厲', pinyin: 'lì', meaning: 'severo, riguroso, afilado; también piedra de afilar' },
        { char: '兌', pinyin: 'duì', meaning: 'intercambio, conversión; también trigrama del I Ching asociado al lago, el oeste, el metal y la boca' }
      ],
      explanation: 'El trigrama Duì del I Ching representa el lago en el oeste — lugar de cosecha, otoño y de la boca como entrada al cuerpo. Como Jing-Pozo distal del canal del Estómago (la transición del Yang Ming hacia el Tai Yin del Bazo), Lìduì marca un «intercambio severo» donde el qi yang del Estómago entrega su carga al canal yin acoplado. La «severidad» alude tanto al poder agudo y filoso del Jing-Pozo como a la naturaleza intensa del Fuego Yang Ming que aquí culmina.'
    },
    meridian: 'Estómago',
    element: 'Metal',
    types: ['Jing-Pozo (井)', 'Punto Metal', 'Punto Hijo'],
    location:
      'En el ángulo ungueal lateral del segundo dedo del pie, a 0,1 cun de la esquina de la uña.',
    functions: [
      {
        title: 'Jing-Pozo · transición Yang↔Yin · acción rápida sobre la cabeza',
        text: 'Esta clasificación lo sitúa en el punto final del flujo del canal del Estómago, donde la energía es más superficial y dinámica y cambia de polaridad (del Yang Ming al Tai Yin del Bazo). Los Jing-Pozo tienen la acción más potente y rápida sobre el extremo opuesto del canal: como el Estómago nace bajo el ojo y atraviesa toda la cara, las encías y la frente, E-45 es primera línea para drenar el Calor y el Fuego del Yang Ming en cara y cabeza, además de reanimar en emergencias.'
      },
      {
        title: 'Metal sobre Tierra · Punto Hijo del Estómago',
        text: 'El Estómago pertenece a la Tierra. Según los Cinco Elementos, la Tierra genera al Metal: E-45 es el punto Hijo del canal. Bajo el principio terapéutico «en los casos de exceso, drena al hijo», su naturaleza Metal refuerza enormemente su poder para sedar el exceso de Calor y Fuego en el sistema del Estómago.'
      },
      {
        title: 'Aclara Calor del Yang Ming · alivia el dolor facial (acción principal)',
        text: 'El canal Yang Ming (Estómago e Intestino Grueso) tiene «abundante qi y abundante sangre»: es propenso a generar Calor y Fuego intensos que ascienden violentamente hacia cara, boca y cabeza. Como Jing-Pozo e Hijo (Metal), el sangrado de E-45 «tira» del Calor hacia abajo y afuera despejando todo el canal: indicado en odontalgia e inflamación de encías (especialmente mandíbula superior), dolor facial, neuralgia del trigémino (rama maxilar), parálisis facial, epistaxis, dolor de garganta agudo y fiebre alta (especialmente en la fase Yang Ming de enfermedades febriles).'
      },
      {
        title: 'Calma el Shen · restaura la conciencia (vía divergente al Corazón)',
        text: 'Deadman explica el mecanismo anatómico-energético detrás de sus célebres síntomas mentales: el meridiano divergente del Estómago asciende y conecta directamente con el Corazón (que alberga el Shen). Cuando el Fuego intenso del Estómago se transmite al Corazón, aparecen manía, agitación severa, comportamiento psicótico (con cara roja, sed de bebidas frías y pulso fuerte), insomnio con sueños excesivos y pesadillas clásicas de comida, peleas o discusiones (el sangrado nocturno antes de dormir corta esa dispepsia onirológica), y en casos extremos pérdida de conciencia, síncope o golpe de calor (sangrado combinado con Jing-Pozo como Pc-9 o H-1).'
      },
      {
        title: 'Armoniza el Estómago · alivia el estancamiento',
        text: 'El Calor gástrico y el estancamiento de alimentos se retroalimentan e impiden el descenso fisiológico del Estómago. Como punto Hijo (drenaje), E-45 restablece el movimiento descendente y despeja el Jiao Medio: indicado en distensión abdominal, plenitud postprandial, halitosis por Fuego de Estómago, apetito excesivo / hambre voraz y bruxismo nocturno (combinado con IG-1).'
      },
      {
        title: 'Diferencial en el canal · E-45 vs. E-44 y E-41',
        text: 'Frente a E-44 (Ying-Manantial que se punza sin sangrar para encía superior, hambre voraz y Humedad-Calor intestinal), E-45 se reserva para sangrado de urgencia en Fuego explosivo, pesadillas/manía, bruxismo y reanimación. Frente a E-41 (Punto Madre tonificante en deficiencia fría del Jiao Medio), E-45 es estrictamente dispersante.'
      }
    ]
  },

  'E-44': {
    name: 'Nèitíng',
    spanish: 'Patio Interior',
    image: 'assets/img/points/E-44.jpg',
    chinese: '內庭',
    audio: 'assets/audio/points/E-44.mp3',
    clinicalKey: '<b>Ying-Manantial</b> y <b>Agua</b> del Estómago: el punto <em>«agua sobre tierra ardiente»</em>. Apaga el Fuego de Estómago como echar agua sobre brasas — más eficaz que E-45 para <em>Calor</em> en lugar de Fuego ardiente puro.',
    locationSteps: [
      'Pedir al paciente que extienda los <b>dedos del pie</b>.',
      'Identificar la membrana interdigital entre el <b>2.º y 3.er dedo</b>.',
      'Subir <b>0,5 cun</b> hacia proximal desde el borde de la membrana, sobre el dorso del pie.',
      'Cae en una <b>depresión</b> proximal a la articulación metatarsofalángica, en la <em>unión piel roja-blanca</em>.'
    ],
    indications: [
      'Odontalgia (encía superior) por Fuego',
      'Halitosis, encías inflamadas y sangrantes',
      'Hambre voraz con sed',
      'Diarrea fétida con ardor anal',
      'Insomnio con sueños y hambre nocturna',
      'Aftas, regurgitación ácida'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular u oblicua hacia proximal',
      moxa: 'Permitida (con precaución)',
      deqi: 'Distensión local con irradiación al dorso del pie'
    },
    combinations: [
      { points: ['E-44', 'IG-2'], use: 'Fuego Yang Ming con odontalgia y faringitis' },
      { points: ['E-44', 'B-9'], use: 'Diarrea por Humedad-Calor de intestinos' },
      { points: ['E-44', 'C-7'], use: 'Insomnio por Calor de Estómago' }
    ],
    clinicalNote: '<em>Antiinflamatorio digestivo</em> por excelencia. Indicación característica: paciente con <b>halitosis intensa</b>, encías rojas/inflamadas, sed de bebidas frías y deposiciones malolientes con ardor. Cuando se combina con E-25 trata diarreas agudas por intoxicación alimentaria.',
    nameOrigin: {
      chars: [
        { char: '內', pinyin: 'nèi', meaning: 'interior, dentro, parte interna' },
        { char: '庭', pinyin: 'tíng', meaning: 'patio, atrio, antecámara de una casa tradicional china' }
      ],
      explanation: 'En la arquitectura china tradicional, el patio interior es el espacio resguardado dentro de la vivienda, al que se accede tras cruzar la puerta principal. Si las articulaciones interfalángicas del pie son las «puertas» del dedo, al cerrarlas se forma un «patio» íntimo entre el segundo y el tercer dedo — y Nèitíng se aloja precisamente allí. Como Ying-Manantial, el qi fluye aquí como agua que se desliza por el patio antes de adentrarse hacia las estancias profundas (el órgano).'
    },
    meridian: 'Estómago',
    element: 'Agua',
    types: ['Ying-Manantial (荥)', 'Punto Agua'],
    location:
      'En el dorso del pie, en la depresión proximal a la articulación entre el 2.º y 3.er dedo, en la unión piel roja-blanca.',
    functions: [
      {
        title: 'Ying-Manantial · función inherente de aclarar Calor',
        text: 'Como Ying-Manantial, el qi del canal fluye con rapidez como un arroyo: son los puntos por excelencia para aclarar el Calor del canal y tratar cuadros febriles e inflamatorios.'
      },
      {
        title: 'Agua sobre Tierra · «agua sobre la tierra ardiente»',
        text: 'El Estómago pertenece a la Tierra, que en exceso genera Calor Seco o Fuego. Como punto Agua del canal de Tierra, E-44 actúa fisiológicamente echando «agua sobre la tierra ardiente»: uno de los puntos más eficaces y específicos para enfriar y extinguir el Fuego del Estómago.'
      },
      {
        title: 'Aclara el Fuego del Estómago · cara y boca (acción principal)',
        text: 'El canal Yang Ming, rico en qi y sangre, conduce el Fuego del Estómago hacia cara, boca y encía superior (recorrido directo del Estómago, apoyando también la inferior por el eje Yang Ming). Como Ying-Manantial y Agua, E-44 «drena» este Fuego hacia abajo y afuera: indicado en odontalgia aguda e inflamación o sangrado de encías (encía superior), halitosis intensa, aftas, regurgitación ácida, parálisis facial, neuralgia del trigémino, dolor de garganta, epistaxis y hambre voraz (el Fuego «quema» los alimentos demasiado rápido y E-44 enfría el motor digestivo).'
      },
      {
        title: 'Armoniza los Intestinos · elimina Humedad-Calor',
        text: 'El Calor del Estómago desciende fácilmente a mezclarse con Humedad en los Intestinos, rompiendo la separación de lo claro y lo turbio. Como Ying-Manantial (aclara Calor) y Agua (moviliza y drena fluidos), E-44 trata diarrea aguda y disentería maloliente con ardor anal, dolor y distensión abdominal por Humedad-Calor, e intoxicación alimentaria (combinado con E-25).'
      },
      {
        title: 'Calma el Shen · trata el insomnio digestivo',
        text: 'El Fuego del Estómago asciende por el canal divergente hacia el Corazón e impide que el Shen descanse. Al enfriar el Jiao Medio, E-44 calma indirectamente el Shen en insomnio, agitación mental y sueños excesivos/pesadillas ligados a indigestión, hambre nocturna o sensación general de calor.'
      },
      {
        title: 'Diferencial en el canal · E-44 vs. E-45, E-43 e IG-2',
        text: 'Para odontalgia por Calor: E-44 se elige para encía/maxilar superior e IG-2 para mandíbula inferior. Frente a E-45 (sangrado de urgencia, reanimación y pesadillas severas), E-44 se punza para Calor-Humedad intestinal, hambre voraz, halitosis y encías inflamadas. Frente a E-43 (edema facial y pesadez por Humedad), E-44 enfría con mayor fuerza el componente de Calor.'
      }
    ]
  },

  'E-43': {
    name: 'Xiàngǔ',
    spanish: 'Valle Hundido',
    image: 'assets/img/points/E-43.jpg',
    chinese: '陷谷',
    audio: 'assets/audio/points/E-43.mp3',
    clinicalKey: '<b>Shu-Arroyo</b> y <b>Madera</b> del Estómago. Como Madera sobre Tierra, <em>restringe la hiperactividad</em> del Estómago. Acción distintiva: <em>elimina edema facial</em> como punto distal del canal que recorre toda la cara.',
    locationSteps: [
      'Localizar primero <b>E-44</b> (entre el 2.º y 3.er dedo).',
      'Subir <b>1,5 cun</b> hacia proximal sobre el dorso del pie.',
      'Palpar la <b>depresión</b> entre los huesos del <b>2.º y 3.er metatarsiano</b>, distal a la unión entre las cabezas y el cuerpo de los huesos.',
      'El punto se aloja en el <em>valleóseo profundo</em> palpable entre ambos metatarsianos.'
    ],
    indications: [
      'Edema facial, hinchazón alrededor de los ojos',
      'Pesadez corporal generalizada',
      'Dolor abdominal, distensión con borborigmos',
      'Diarrea por Humedad',
      'Dolor, hinchazón y rigidez del dorso del pie',
      'Artritis o gota metatarsiana'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local profunda'
    },
    combinations: [
      { points: ['E-43', 'B-9'], use: 'Edema facial por Humedad sistémica' },
      { points: ['E-43', 'E-44'], use: 'Diarrea por Humedad-Calor' },
      { points: ['E-43', 'E-41'], use: 'Dolor en el dorso del pie' }
    ],
    clinicalNote: 'Punto distintivo para <b>edema facial agudo</b> — acción distal a lo largo del recorrido del canal del Estómago, que cruza toda la cara. También trata la <em>pesadez corporal</em> característica de los Shu-Arroyo «…que tratan la pesadez corporal y el dolor articular» (Clásico de las Dificultades).',
    nameOrigin: {
      chars: [
        { char: '陷', pinyin: 'xiàn', meaning: 'hundido, sumergido, hueco, caer en una depresión' },
        { char: '谷', pinyin: 'gǔ', meaning: 'valle, cañón profundo entre dos montañas' }
      ],
      explanation: 'Descripción topográfica exacta: el punto se hunde en la depresión profunda entre los huesos del segundo y tercer metatarsiano del pie — un valle auténtico hundido entre dos colinas óseas. Como Shu-Arroyo y Madera, este «valle hundido» es donde el qi se profundiza y se acumula tras brotar de los Jing-Pozo distales, antes de continuar su ascenso por el canal.'
    },
    meridian: 'Estómago',
    element: 'Madera',
    types: ['Shu-Arroyo (输)', 'Punto Madera'],
    location:
      'En el dorso del pie, en la depresión distal a la unión de los huesos segundo y tercer metatarsiano.',
    functions: [
      {
        title: 'Shu-Arroyo · síndrome Bi y plenitud',
        text: 'En los Shu-Arroyo el qi se ensancha y reúne junto al Wei Qi. El Clásico de las Dificultades establece que son los principales para tratar la «pesadez corporal y el dolor en las articulaciones» (síndrome Bi), movilizando qi y sangre para expulsar factores patógenos (sobre todo Humedad).'
      },
      {
        title: 'Madera sobre Tierra · controla la hiperactividad del Estómago',
        text: 'Según los Cinco Movimientos, la Madera controla o restringe a la Tierra. Como punto Madera del canal de Tierra, E-43 actúa como freno regulador cuando el qi del Estómago se estanca, se rebela o retiene humedad.'
      },
      {
        title: 'Elimina el edema · especialmente facial (acción más notable)',
        text: 'Deadman resalta la lógica anatómica del canal: el meridiano del Estómago nace justo debajo del ojo (E-1) y recorre toda la mejilla antes de descender al tronco y al pie. Cuando el sistema Yang Ming / Bazo falla en transformar líquidos, éstos se estancan en la cara y los párpados. Como Shu-Arroyo (moviliza Humedad) y Madera (controla la Tierra y drena el exceso hacia abajo), E-43 «deshincha» el edema facial y periorbitario (combinado con B-9) y alivia la pesadez corporal generalizada.'
      },
      {
        title: 'Armoniza Estómago e Intestinos',
        text: 'El Estómago (Yang Ming del pie) y el Intestino Grueso (Yang Ming de la mano) comparten el gobierno del Jiao Medio e Inferior. Como movilizador (Shu-Arroyo) y controlador (Madera), E-43 restablece el tránsito ordenado: dolor abdominal, distensión, borborigmos y diarrea o disentería por Humedad / Humedad-Calor (donde E-44 enfría más el Calor y E-43 despeja mejor el componente de Humedad y pesadez).'
      },
      {
        title: 'Trata el síndrome Bi (dorso del pie y articulaciones)',
        text: 'Por la reunión del Wei Qi en los Shu-Arroyo, E-43 es un punto local y distal crucial para Viento, Frío y Humedad en articulaciones: dolor, hinchazón y rigidez del dorso del pie (artritis, gota o estancamiento metatarsiano) y dolor articular generalizado con pesadez.'
      },
      {
        title: 'Diferencial en el canal · E-43 vs. E-44 y E-42',
        text: 'Frente a E-44 (más potente enfriando Fuego, halitosis, encías y diarrea ardiente), E-43 destaca en edema facial/periorbitario, pesadez corporal por Humedad y artritis/gota metatarsiana. Frente a E-42 (Yuán-Fuente tonificante para vacío del Jiao Medio), E-43 se orienta a drenar Humedad y obstrucción.'
      }
    ]
  },

  'E-41': {
    name: 'Jiěxī',
    spanish: 'Valle Liberado',
    image: 'assets/img/points/E-41.jpg',
    chinese: '解溪',
    audio: 'assets/audio/points/E-41.mp3',
    clinicalKey: '<b>Jing-Río</b>, <b>Fuego</b> y <b>Punto Madre</b> del Estómago. Único punto distal del canal que <em>tonifica</em> (añade leña al fuego digestivo). Punto local cardinal para el <b>tobillo</b>.',
    locationSteps: [
      'Pedir al paciente que <b>flexione el pie</b> dorsalmente (hacia arriba): se marcan dos tendones largos en el centro del tobillo anterior.',
      'Identificar el <b>pliegue anterior del tobillo</b>, al nivel aproximado de la punta del maléolo externo.',
      'Palpar el <b>centro</b> entre los dos tendones tensos (extensor largo del dedo gordo medialmente, extensor largo de los dedos lateralmente).',
      'El punto se aloja en la <em>depresión central</em> entre los tendones, sobre el pliegue.'
    ],
    indications: [
      'Esguince y dolor del tobillo',
      'Pie caído, debilidad de la pierna',
      'Cefalea frontal, mareos',
      'Distensión abdominal por deficiencia',
      'Diarrea crónica por deficiencia',
      'Manía con risa excesiva (Fuego de Estómago)'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Perpendicular o hacia medial',
      moxa: 'Permitida (excelente para deficiencia)',
      deqi: 'Distensión profunda con irradiación al pie'
    },
    combinations: [
      { points: ['E-41', 'V-60'], use: 'Pareja anterior-posterior para esguince de tobillo' },
      { points: ['E-41', 'E-36'], use: 'Tonificar el Jiao Medio en deficiencia' },
      { points: ['E-41', 'VB-40'], use: 'Dolor lateral del tobillo' }
    ],
    clinicalNote: 'Como <em>Punto Madre</em>, es la única excepción entre los puntos distales del Estómago: <b>tonifica</b> en lugar de drenar. Útil en pacientes con <em>deficiencia digestiva fría</em> (heces sueltas, lengua pálida, fatiga postprandial) en lugar del clásico patrón de exceso Yang Ming.',
    nameOrigin: {
      chars: [
        { char: '解', pinyin: 'jiě', meaning: 'desatar, soltar, liberar, resolver, deshacer un nudo' },
        { char: '溪', pinyin: 'xī', meaning: 'arroyo, riachuelo de montaña' }
      ],
      explanation: 'El punto se aloja en el centro del pliegue anterior del tobillo, en la depresión entre los tendones del extensor largo de los dedos y del dedo gordo. En la antigüedad, las correas que ataban las sandalias pasaban justo por este «arroyo» del tobillo: al desatar el calzado, este pliegue se «liberaba». Doble sentido: anatómico (el surco por donde se desata el cordón) y terapéutico, como Jing-Río de Fuego que desata los nudos del qi y libera el calor estancado.'
    },
    meridian: 'Estómago',
    element: 'Fuego',
    types: ['Jing-Río (经)', 'Punto Fuego', 'Punto Madre'],
    location:
      'En el centro del pliegue anterior del tobillo, al nivel de la punta del maléolo externo, en la depresión entre los tendones del extensor largo de los dedos y el extensor largo del dedo gordo.',
    functions: [
      {
        title: 'Jing-Río · río caudaloso del canal',
        text: 'Los Jing-Río son donde el qi del canal fluye ampliamente: eficaces para movilizar qi y sangre en articulaciones y tendones (como el tobillo), y clásicamente para fiebres intermitentes y trastornos de la voz.'
      },
      {
        title: 'Fuego sobre Tierra · Punto Madre del Estómago',
        text: 'En el ciclo de generación, el Fuego genera a la Tierra: E-41 es el punto Madre del Estómago. A diferencia de los puntos más distales (E-43, E-44, E-45) orientados a drenar exceso, E-41 tiene la doble lógica que subraya Deadman: como Madre tonifica el Jiao Medio debilitado, y como Jing-Río del Yang Ming desata obstrucciones y despeja el Calor que sube por la frente o se acumula en el tobillo.'
      },
      {
        title: 'Tonifica Bazo y Estómago · fortalece la Tierra deficiente (acción principal)',
        text: 'Cuando el «fuego digestivo» decae (deficiencia de qi o Yang de Bazo/Estómago), los alimentos no se transforman bien. Estimular E-41 equivale a «añadir leña (Fuego) a la estufa digestiva (Tierra)»: revitaliza la recepción y transformación, útil en distensión abdominal por deficiencia, falta de apetito, fatiga postprandial y diarrea crónica por deficiencia (lengua pálida, heces sueltas).'
      },
      {
        title: 'Aclara Calor del Yang Ming · frente, ojos y cara',
        text: 'Aunque es tonificante, como Jing-Río de un canal Yang Ming «tira» hacia abajo del Calor que asciende a la cabeza (especialmente Calor sobre fondo de deficiencia del Jiao Medio): cefalea frontal, mareos, enrojecimiento y dolor ocular, dolor de muelas en la mandíbula superior e hinchazón/edema facial.'
      },
      {
        title: 'Calma el Shen',
        text: 'Cuando el Fuego del Estómago asciende y perturba el Corazón (vía meridiano divergente), agita la mente. Al drenar el calor del canal Yang Ming, E-41 apoya cuadros de manía (clásicamente con risa excesiva), agitación, delirio febril y palpitaciones ligadas a Calor de Estómago.'
      },
      {
        title: 'Activa el canal · tobillo y dorsiflexores',
        text: 'Anatómicamente en el centro del pliegue anterior del tobillo entre los tendones extensores, es punto local primario para esguinces (combinado con V-60 o VB-40), artritis, dolor, hinchazón y rigidez del tobillo, y para pie caído o debilidad/flacidez de la pierna por falta de nutrición del canal Yang Ming.'
      },
      {
        title: 'Diferencial en el canal · E-41 vs. E-42 y E-36',
        text: 'Frente a E-42 (Yuán-Fuente del dorso del pie, más enfocado en apoyar el Qi Postnatal y el pulso pedio), E-41 destaca cuando además hay deficiencia fría que necesita «calor de Madre» o patología local del tobillo. Frente a E-36 (gran tónico sistémico y regulador abdominal), E-41 es más distal y específico de tobillo, cefalea frontal y el matiz tonificante del Fuego sobre Tierra.'
      }
    ]
  },

  'E-36': {
    name: 'Zúsānlǐ',
    spanish: 'Tres Distancias del Pie',
    image: 'assets/img/points/E-36.jpg',
    chinese: '足三里',
    audio: 'assets/audio/points/E-36.mp3',
    clinicalKey: '<b>He-Mar</b>, <b>Tierra</b> y <em>Punto de Comando del Abdomen</em>. El <em>punto más importante del cuerpo para tonificar qi y sangre</em>. Estrella Celestial de Mǎ Dān-yáng — «doce veces eficaz y nunca erróneo».',
    locationSteps: [
      'Pedir al paciente que <b>flexione la rodilla</b>.',
      'Identificar <b>E-35</b> (Dúbí) en el borde inferolateral de la rótula, en la depresión lateral al tendón rotuliano.',
      'Bajar <b>3 cun</b> directamente hacia el pie desde E-35, sobre el músculo tibial anterior.',
      'El punto queda a <b>un ancho de dedo lateral</b> a la cresta tibial anterior, palpable como una hendidura entre dos vientres musculares.'
    ],
    indications: [
      'Fatiga crónica, debilidad general',
      'Trastornos digestivos (todos)',
      'Inmunidad baja, convalecencia',
      'Dolor de rodilla y pierna',
      'Insomnio, ansiedad por desnutrición',
      'Hipertensión por ascenso de Yang'
    ],
    technique: {
      depth: '1,0–1,5 cun (hasta 2 cun para tonificar)',
      direction: 'Perpendicular',
      moxa: '<em>Muy recomendada</em> — longevidad y prevención',
      deqi: 'Distensión profunda irradiada al pie o rodilla'
    },
    combinations: [
      { points: ['E-36', 'B-6'], use: 'Tonificación general de qi y sangre' },
      { points: ['E-36', 'Ren-12'], use: 'Trastornos del Jiao Medio (náuseas, dispepsia)' },
      { points: ['E-36', 'E-40'], use: 'Tos con flema (Bazo genera, Pulmón almacena)' }
    ],
    clinicalNote: 'La <b>moxibustación diaria de E-36</b> es práctica preventiva clásica para longevidad y fortalecimiento del sistema inmune. En Japón se conoce como <em>«el punto de los cien días»</em>: 100 días consecutivos de moxa producen efecto profundamente reconstituyente.',
    nameOrigin: {
      chars: [
        { char: '足', pinyin: 'zú', meaning: 'pie' },
        { char: '三', pinyin: 'sān', meaning: 'tres' },
        { char: '里', pinyin: 'lǐ', meaning: 'unidad de longitud china (∼500 m); también: aldea, dentro' }
      ],
      explanation: 'La tradición dice que punzar este punto permitía al soldado caminar «tres lǐ más» sin fatigarse — nombre que celebra su poder tonificante del qi y la sangre. El sufijo Zú («pie») lo distingue de Shǒusānlǐ (IG-10, «Tres lǐ de la mano»). El número tres tiene triple resonancia: localizado a 3 cun bajo la rótula (E-35), regula los tres jiao (calentadores), y otorga «tres lǐ» de resistencia adicional. Es el punto más célebre del canal Yang Ming — «doce veces eficaz y nunca erróneo» según los clásicos.'
    },
    meridian: 'Estómago',
    element: 'Tierra',
    types: ['He-Mar (合)', 'Punto Tierra (Raíz)', 'Punto de Comando del Abdomen (Gāo Wǔ)', 'Una de las 12 Estrellas Celestiales (Mǎ Dān-yáng)', 'Mar del Agua y los Alimentos'],
    location:
      'A 3 cun por debajo de E-35 (Dúbí, borde inferior de la rótula), un ancho de dedo lateral a la cresta tibial anterior, en el músculo tibial anterior.',
    functions: [
      {
        title: 'Punto cardinal · clasificaciones múltiples y eje Tierra posnatal',
        text: 'E-36 reúne cinco jerarquías mayores: He-Mar (conexión directa con la víscera Estómago, maestro contra el contraflujo de qi y la diarrea), Tierra / Raíz (Tierra dentro de canal de Tierra: pureza máxima para fortalecer el Jiao Medio), Punto de Comando del Abdomen (Gāo Wǔ), una de las 12 Estrellas Celestiales de Mǎ Dān-yáng y Mar del Agua y los Alimentos. Deadman sintetiza el porqué de su poder universal: al sostener la Tierra posnatal, alimenta simultáneamente la Sangre, el Qi del Pulmón (la Tierra genera el Metal) y la reserva del Riñón (lo posnatal sostiene a lo prenatal).'
      },
      {
        title: 'Armoniza el Jiao Medio · regula la digestión (función principal)',
        text: 'Fortalece la recepción/maduración del Estómago y la transformación/transporte del Bazo con acción reguladora dual (tonifica deficiencia y drena estancamiento o Humedad): dolor epigástrico, náuseas, vómitos, hipo y eructos (somete el qi rebelde hacia abajo); diarrea y constipación (bidireccional: consolida heces al fortalecer Bazo y activa el peristaltismo Yang Ming); distensión abdominal, borborigmos y falta de apetito.'
      },
      {
        title: 'Tonifica qi y sangre · apoya el Qi Correcto (Zheng Qi · función más famosa)',
        text: 'Es el punto principal del cuerpo para tonificar qi y sangre al activar la fuente de energía adquirida: repone el Yuan Qi renal, refuerza el Wei Qi y sostiene el Zheng Qi (resistencia frente a enfermedades). La moxibustión diaria en E-36 («el punto de los cien días» en Japón) es práctica preventiva clásica de longevidad e inmunidad. Indicado en fatiga crónica, debilidad general, anemia, mareos, palpitaciones por deficiencia y convalecencia.'
      },
      {
        title: 'Aclara el Fuego · somete el contraflujo · calma el Shen',
        text: 'Por su rango He-Mar con vector fuertemente descendente en el canal Yang Ming, ancla el qi rebelde y drena el Fuego que asciende al Jiao Superior: manía, agitación y comportamiento psicótico (Fuego de Estómago o Flema-Fuego), insomnio por Calor gástrico e hipertensión por ascenso de Yang o Fuego.'
      },
      {
        title: 'Activa el canal · síndrome Bi, Wei y distales',
        text: 'Moviliza qi y sangre en todo el trayecto pierna–rodilla–abdomen–pecho–cara: dolor, hinchazón y rigidez de rodilla (punto cardinal), atrofia muscular, debilidad/parálisis de la pierna y pie caído (nutre músculos vía Yang Ming), además de dolor de pecho/mamas y parálisis facial como distal.'
      },
      {
        title: 'Resuelve Humedad y Flema',
        text: 'Un Bazo fuerte transforma líquidos sin dejar residuos: al sostener la Tierra y movilizar el Yang Ming, E-36 trata edema, obesidad, Flema (incluso Flema-Calor obstinada), expectoración crónica (combinado con E-40), cuerpo pesado y mente nublada.'
      },
      {
        title: 'Diferencial en el canal · E-36 vs. Ren-12, E-40 y E-34',
        text: 'Frente a E-34 (emergencia aguda, espasmo y gastritis en crisis), E-36 es el regulador profundo y tónico estructural. Frente a E-40 (especialista específico en disolver Flema física y mental), E-36 fortalece la raíz productora del Bazo/Estómago. Frente a Ren-12 (Mu anterior y Hui de todos los Fu), E-36 tiene además mayor impacto sistémico sobre Qi/Sangre, Zheng Qi, inmunidad y extremidades.'
      }
    ]
  },

  'E-34': {
    name: 'Liángqiū',
    spanish: 'Colina de la Viga',
    chinese: '梁丘',
    audio: 'assets/audio/points/E-34.mp3',
    clinicalKey: '<b>Xi-Hendidura</b> del Estómago — válvula de emergencia para <em>gastralgia aguda</em>. Distal en la <b>colina del cuádriceps</b> contraído, 2 cun por encima de la rótula. También punto distal para <em>mastitis aguda</em>.',
    locationSteps: [
      'Pedir al paciente que <b>contraiga el cuádriceps</b> (extender la rodilla con fuerza): se eleva una colina muscular sobre la rótula.',
      'Identificar el <b>borde superolateral de la rótula</b> (la esquina superior-externa).',
      'Subir <b>2 cun</b> hacia el muslo desde ese borde, en la línea que conecta con la espina ilíaca anterosuperior.',
      'El punto se aloja sobre el <b>vasto lateral</b>, en la cresta de la elevación muscular cuando el cuádriceps está contraído.'
    ],
    indications: [
      'Dolor epigástrico agudo, espasmos gástricos',
      'Regurgitación ácida, náuseas',
      'Mastitis aguda, dolor de mama',
      'Dolor agudo de rodilla',
      'Atrofia o debilidad de la pierna',
      'Úlcera gástrica (dolor en crisis)'
    ],
    technique: {
      depth: '1,0–1,5 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión profunda con irradiación a la rodilla'
    },
    combinations: [
      { points: ['E-34', 'E-36'], use: 'Gastralgia aguda con espasmo' },
      { points: ['E-34', 'Ren-12'], use: 'Crisis ulcerosa aguda' },
      { points: ['E-34', 'VB-21'], use: 'Mastitis aguda' }
    ],
    clinicalNote: 'Punto <em>cardinal de emergencia</em> en gastralgia: alivio en minutos. <b>Diagnóstico por palpación</b> (Wang Yu-Yi): nódulos <em>suaves</em> sugieren Frío en el Estómago o úlceras tipo Frío; nódulos <em>duros</em> indican Frío crónico con cambios físicos.',
    nameOrigin: {
      chars: [
        { char: '梁', pinyin: 'liáng', meaning: 'viga, dintel, puente; cresta horizontal' },
        { char: '丘', pinyin: 'qiū', meaning: 'colina, loma, montículo' }
      ],
      explanation: 'A 2 cun por encima del borde superolateral de la rótula, en el vientre del músculo vasto lateral. Cuando se contrae el cuádriceps al extender la pierna, el músculo se eleva formando una loma con una cresta horizontal pronunciada — como una viga apoyada transversalmente sobre la colina del muslo. El nombre describe esta prominencia muscular en forma de viga que aparece sobre la rodilla. Como Xi-Hendidura, refleja también la energía acumulándose firmemente en esa elevación.'
    },
    meridian: 'Estómago',
    element: '—',
    types: ['Xi-Hendidura (郄)'],
    location:
      'A 2 cun proximal al borde superolateral de la rótula, en el músculo vasto lateral.',
    functions: [
      {
        title: 'Xi-Hendidura del Estómago · interruptor de emergencia',
        text: 'Los Xi son grietas donde el qi y la sangre del canal se acumulan profundamente: funcionan como un «interruptor de emergencia» para romper estancamientos súbitos y calmar dolores agudos, severos y espasmódicos en el órgano Fu y en todo el recorrido del meridiano.'
      },
      {
        title: 'Armoniza el Estómago · gastralgia aguda y diagnóstico por palpación (acción principal)',
        text: 'El dolor agudo de estómago nace de un bloqueo repentino del qi en el Jiao Medio (Frío, estrés o retención alimentaria). E-34 relaja el espasmo gástrico y fuerza el descenso del qi con alivio rápido: dolor epigástrico agudo, espasmos, crisis ulcerosa (combinado con E-36 o Ren-12), regurgitación ácida y náuseas. Diagnóstico clínico (Dr. Wang Yu-Yi): palpar nódulos suaves en E-34 sugiere Frío en el Estómago o úlceras tipo Frío; nódulos duros indican Frío crónico con cambios estructurales o estasis.'
      },
      {
        title: 'Activa el canal · rodilla aguda y mastitis (trayecto E-17)',
        text: 'El canal del Estómago cruza la rodilla y asciende por el pecho atravesando exactamente el pezón (E-17). Como Xi-Hendidura, drena obstrucciones agudas de qi, sangre y Fuego en ambos extremos: dolor, hinchazón y rigidez aguda de rodilla (local), atrofia o debilidad de la pierna, y mastitis aguda o dolor mamario agudo (distal cardinal, combinado a menudo con VB-21).'
      },
      {
        title: 'Diferencial en el canal · E-34 vs. E-36 y Ren-12',
        text: 'E-34 es el punto de crisis aguda y espasmo (gastralgia súbita, crisis ulcerosa, mastitis aguda, dolor agudo de rodilla). Frente a E-36 (regulación profunda y tonificación crónica del Jiao Medio) y Ren-12 (armonización central y de todos los Fu), E-34 desbloquea primero el dolor agudo tipo exceso.'
      }
    ]
  },

  'E-42': {
    name: 'Chōngyáng',
    spanish: 'Asalto Yang',
    chinese: '衝陽',
    audio: 'assets/audio/points/E-42.mp3',
    clinicalKey: '<b>Yuán-Fuente</b> del Estómago. La referencia palpable es el <em>latido</em> de la arteria dorsal del pie. La pulsología clásica evalúa aquí el qi del Estómago: <b>pulso fuerte</b> = buen pronóstico; <b>ausente</b> = deficiencia grave.',
    locationSteps: [
      'Acostar al paciente con el <b>tobillo extendido</b>.',
      'Localizar el <b>punto más alto</b> del dorso del pie, entre los huesos del 2.º y 3.er metatarsiano.',
      'Palpar suavemente hasta encontrar el <b>latido de la arteria pedia</b>.',
      'El punto se aloja <em>justo al lado</em> de la arteria (no encima), entre los tendones del extensor largo del dedo gordo y de los dedos.'
    ],
    indications: [
      'Deficiencia de qi de Estómago (inapetencia, fatiga)',
      'Distensión postprandial',
      'Anemia, complexión pálida',
      'Parálisis facial',
      'Dolor del dorso del pie',
      'Depresión por deficiencia'
    ],
    technique: {
      depth: '0,3–0,5 cun (evitar arteria)',
      direction: 'Perpendicular, lateral a la arteria',
      moxa: 'Permitida (5–7 conos)',
      deqi: 'Distensión local discreta'
    },
    combinations: [
      { points: ['E-42', 'B-3'], use: 'Yuán + Yuán del Jiao Medio' },
      { points: ['E-42', 'E-36'], use: 'Tonificar el qi de Estómago' },
      { points: ['E-42', 'E-4'], use: 'Parálisis facial' }
    ],
    clinicalNote: '<b>Evitar punzar la arteria</b> — insertar lateralmente. El <em>pulso pedio</em> es signo pronóstico clásico: su ausencia o debilidad extrema en pacientes graves anticipa colapso del qi adquirido.',
    nameOrigin: {
      chars: [
        { char: '衝', pinyin: 'chōng', meaning: 'embestir, golpear, surgir con fuerza; también pulsación, latido' },
        { char: '陽', pinyin: 'yáng', meaning: 'yang — luminoso, dorsal, ascendente' }
      ],
      explanation: 'En este punto se palpa con nítidez la pulsación de la arteria dorsal del pie — un «asalto» rítmico del qi yang del Estómago que surge desde el suelo. Como Yuán-Fuente del canal Yang Ming, Chōngyáng refleja el Qi Original «embistiendo» desde la tierra hacia arriba. La pulsología clásica usa esta pulsación para evaluar el estado del qi de Estómago: pulso fuerte indica buen pronóstico, pulso ausente indica deficiencia grave del qi adquirido.'
    },
    meridian: 'Estómago',
    element: '—',
    types: ['Yuán-Fuente (原)'],
    location:
      'En el punto más alto del dorso del pie, en la depresión entre los tendones del extensor largo de los dedos y el extensor largo del dedo gordo, donde se palpa la pulsación de la arteria dorsal del pie.',
    functions: [
      {
        title: 'Yuán-Fuente · conexión con el Qi Postnatal y pulso clásico',
        text: 'En los Yuán-Fuente emerge el Yuan Qi distribuido por el San Jiao. Como Yuán-Fuente del Estómago («Raíz del Qi Postnatal» y «Mar del Agua y los Alimentos»), E-42 tonifica y regula profundamente el Jiao Medio. Deadman destaca además que la pulsación de la arteria dorsal del pie en Chōngyáng es uno de los pulsos diagnósticos clásicos para evaluar la fuerza vital del qi de Estómago.'
      },
      {
        title: 'Tonifica el Jiao Medio · fortalece qi de Estómago y Bazo (acción principal)',
        text: 'Atrae el Qi Original del San Jiao para revitalizar la recepción, maduración y transformación digestiva: indicado en falta de apetito, distensión abdominal postprandial por deficiencia, fatiga, lasitud, debilidad general, anemia y complexión pálida (se combina clásicamente con B-3 como pareja Yuán+Yuán del Jiao Medio).'
      },
      {
        title: 'Aclara el Calor del Yang Ming · cara y cabeza',
        text: 'A diferencia de E-44 y E-45 (más específicos para Calor por exceso), E-42 es ideal cuando el Calor asciende sobre un fondo de deficiencia del Jiao Medio: dolor de muelas (mandíbula superior), dolor de encías, hinchazón/parálisis facial y cefalea frontal.'
      },
      {
        title: 'Calma el Shen · exceso y deficiencia anímica',
        text: 'Por un lado, al aclarar el Calor del Yang Ming que perturba al Corazón ayuda en manía, agitación, delirio y habla incoherente (sed, halitosis, pulso fuerte). Por otro, como Yuán-Fuente tonificante puede «elevar» el ánimo en depresión tipo deficiencia con apatía y fatiga.'
      },
      {
        title: 'Activa el canal · síndrome Bi y Wei del pie',
        text: 'Moviliza qi y sangre en el dorso del pie y la cara anterior de la pierna: dolor, hinchazón y rigidez del mediopié (artritis, gota, esguince), y atrofia muscular, debilidad de pierna o pie caído (síndrome Wei). ⚠ Precaución: evitar punzar la arteria dorsal del pie (insertar lateralmente).'
      },
      {
        title: 'Diagnóstico del qi de Estómago (pulso pedio)',
        text: 'La pulsación palpable en E-42 tiene valor pronóstico clásico: pulso fuerte indica buen pronóstico y reservas digestivas sólidas; pulso débil o ausente indica deficiencia grave o colapso del qi adquirido.'
      },
      {
        title: 'Diferencial en el canal · E-42 vs. E-36 y E-41',
        text: 'Frente a E-36 (punto maestro sistémico para tonificar Qi/Sangre e inmunidad y regular abdomen), E-42 es más distal y aporta el valor diagnóstico del pulso pedio y la pareja Yuán–Yuán con B-3. Frente a E-41 (Punto Madre de Fuego en el tobillo), E-42 se enfoca más en el dorso del pie y la nutrición directa del Yuan Qi.'
      }
    ]
  },

  'E-25': {
    name: 'Tiānshū',
    spanish: 'Pivote Celeste',
    chinese: '天樞',
    audio: 'assets/audio/points/E-25.mp3',
    clinicalKey: '<b>Mu del Intestino Grueso</b> — punto principal del cuerpo para regular las funciones intestinales. <em>Bidireccional</em>: trata tanto diarrea como estreñimiento. A <b>2 cun lateral al ombligo</b>.',
    locationSteps: [
      'Acostar al paciente boca arriba, el abdomen relajado y descubierto.',
      'Localizar el <b>centro del ombligo</b> (punto Ren-8, Shénquè).',
      'Medir <b>2 cun</b> lateralmente desde el ombligo (aproximadamente 3 dedos del paciente).',
      'El punto se aloja sobre el músculo <b>recto del abdomen</b>, en su borde lateral.'
    ],
    indications: [
      'Diarrea (aguda y crónica)',
      'Estreñimiento',
      'Síndrome de intestino irritable',
      'Disentería con sangre y moco',
      'Dolor periumbilical, borborigmos',
      'Trastornos menstruales con dolor abdominal'
    ],
    technique: {
      depth: '0,8–1,5 cun',
      direction: 'Perpendicular',
      moxa: '<em>Excelente</em> (moxa indirecta sobre sal en el ombligo para diarrea crónica)',
      deqi: 'Distensión profunda con sensación abdominal generalizada'
    },
    combinations: [
      { points: ['E-25', 'V-25'], use: 'Trastornos intestinales (pareja Mu + Shu del IG)' },
      { points: ['E-25', 'E-36'], use: 'Diarrea con deficiencia de qi del Jiao Medio' },
      { points: ['E-25', 'SJ-6'], use: 'Estreñimiento por estancamiento de qi' }
    ],
    clinicalNote: 'Como punto Mu, refleja el estado del IG: <em>dolor a la palpación</em> indica patrón del Intestino Grueso. La <b>moxa indirecta con sal sobre el ombligo</b> (Ren-8) más aguja en E-25 bilateral es técnica clásica para diarrea crónica por deficiencia de Yang.',
    nameOrigin: {
      chars: [
        { char: '天', pinyin: 'tiān', meaning: 'cielo, lo celeste, lo de arriba' },
        { char: '樞', pinyin: 'shū', meaning: 'pivote, eje, gozne, punto de articulación cardinal' }
      ],
      explanation: 'El punto se localiza a 2 cun lateral al ombligo (Shénquè, «Palacio del Espíritu»), considerado el centro del cuerpo. Tiānshū marca el eje cardinal donde el Cielo (Jiao Superior, arriba del diafragma) pivota con la Tierra (Jiao Inferior, abajo del ombligo). Como punto Mu del Intestino Grueso, gobierna la separación de lo «claro» (que asciende al Cielo) y lo «turbio» (que desciende a la Tierra) — el gozne celestial que articula los dos mundos del cuerpo.'
    },
    meridian: 'Estómago',
    element: '—',
    types: ['Mu del Intestino Grueso (募)'],
    location:
      'A 2 cun lateral al ombligo.',
    functions: [
      {
        title: 'Mu del Intestino Grueso · «Pivote Celeste» entre Cielo y Tierra',
        text: 'Como punto Mu anterior, concentra directamente el qi del Intestino Grueso: ideal para diagnóstico (sensibilidad a la palpación) y tratamiento de afecciones de la víscera. Deadman recalca el significado de «Pivote Celeste» (Tiānshū): situado al nivel del ombligo, articula el Jiao Superior y Medio (Cielo) con el Jiao Inferior (Tierra), haciendo pivotar el qi para separar lo claro (que asciende) de lo turbio (que desciende a la eliminación).'
      },
      {
        title: 'Regula los intestinos · acción bidireccional (diarrea y estreñimiento)',
        text: 'Regula directamente el descenso y la eliminación del Intestino Grueso, tratando tanto exceso como deficiencia: diarrea aguda o crónica (especialmente diarrea matinal con dolor periumbilical — la moxa indirecta con sal sobre Ren-8 más aguja en E-25 bilateral es técnica clásica para vacío de Yang), estreñimiento, disentería, dolor periumbilical, borborigmos, distensión abdominal y síndrome de intestino irritable.'
      },
      {
        title: 'Aclara Calor-Humedad · disentería',
        text: 'Muy eficaz cuando el Calor-Humedad se estanca en la mucosa intestinal: heces malolientes con moco y sangre, ardor anal, tenesmo y fiebre. El sangrado local o la moxa se eligen según el predominio de Calor o Frío en el cuadro.'
      },
      {
        title: 'Regula el qi · alivia el estancamiento abdominal',
        text: 'Como pivote central del abdomen, moviliza el qi y la retención alimentaria estancada en todo el Jiao Medio y el abdomen bajo: distensión abdominal, dolor cólico, plenitud y eructos.'
      },
      {
        title: 'Regula la menstruación y el Jiao Inferior',
        text: 'Por su ubicación en la frontera con el Jiao Inferior y su relación con la sangre abundante del canal Yang Ming (Estómago), desbloquea estancamiento de Qi/Sangre y Humedad-Calor pélvica: indicado en dismenorrea, amenorrea, masas abdominales, leucorrea y trastornos fértiles ligados a desarmonía Hígado-Bazo o Calor-Humedad en la pelvis.'
      },
      {
        title: 'Diferencial clínico · E-25 vs. V-25 (pareja Shu-Mu)',
        text: 'Frente a V-25 (Shu dorsal en L4, preferente en cuadros crónicos, debilidad lumbar baja o hemorroides), E-25 (Mu anterior) sobresale en cuadros agudos, exceso/Humedad-Calor intestinal, dolor periumbilical y desórdenes ginecológicos. Combinados (E-25 + V-25) forman la pareja clásica Shu-Mu del Intestino Grueso.'
      }
    ]
  },

  /* ====================== BAZO ====================== */

  'B-1': {
    name: 'Yǐnbái',
    spanish: 'Blanco Oculto',
    image: 'assets/img/points/B-1.jpg',
    chinese: '隱白',
    audio: 'assets/audio/points/B-1.mp3',
    clinicalKey: '<b>Jing-Pozo</b> y <b>Madera</b> del Bazo. Distal en el ángulo ungueal <em>medial</em> del <b>dedo gordo</b> del pie. Uno de los <em>Trece Puntos Fantasma</em>. Indicación cardinal: <em>metrorragia</em> y sangrado uterino disfuncional.',
    locationSteps: [
      'Pedir al paciente que apoye el <b>pie en la camilla</b>.',
      'Identificar la <b>esquina medial</b> de la uña del dedo gordo (lado interno, el que mira al otro pie).',
      'A <b>0,1 cun</b> (≈1 mm) hacia <em>proximal</em> y hacia el lado medial de esa esquina.',
      'El punto se aloja en la transición entre <b>matriz ungueal y piel</b>.'
    ],
    indications: [
      'Metrorragia y sangrado uterino profuso',
      'Pesadillas y sueños aterradores',
      'Llanto nocturno en bebés',
      'Diarrea con comida no digerida',
      'Convulsiones febriles infantiles',
      'Manía-abstinencia con extremidades frías'
    ],
    technique: {
      depth: '0,1–0,2 cun (superficial)',
      direction: 'Oblicua hacia proximal o sangrado',
      moxa: '<em>Muy recomendada</em> para detener sangrado uterino',
      deqi: 'Dolor agudo local'
    },
    combinations: [
      { points: ['B-1', 'H-1'], use: 'Hemorragias agudas (Bazo controla + Hígado almacena sangre)' },
      { points: ['B-1', 'E-45'], use: 'Sueños prolijos e intranquilos' },
      { points: ['B-1', 'DU-20'], use: 'Desmayos, coma — reanimación' }
    ],
    clinicalNote: 'La <b>moxa directa con grano de arroz</b> en B-1 bilateral durante varios minutos es técnica clásica para <em>detener metrorragia aguda</em>. Frecuentemente cura la diarrea no bacteriana pediátrica en un solo sangrado.',
    nameOrigin: {
      chars: [
        { char: '隱', pinyin: 'yǐn', meaning: 'oculto, escondido, recluido' },
        { char: '白', pinyin: 'bái', meaning: 'blanco; color asociado al Pulmón/Metal; también claro, puro' }
      ],
      explanation: 'El punto se aloja en el ángulo ungueal medial del dedo gordo, justo en la «línea» donde la piel de color carne se vuelve «blanca» (la plantar, más pálida): aquí lo blanco se oculta bajo la uña. El nombre también alude a que aquí comienza el canal del Bazo, que se vincula con el Pulmón (blanco/metal) y «almacena el yi» — el pensamiento que opera oculto detrás de toda actividad consciente.'
    },
    meridian: 'Bazo',
    element: 'Madera',
    types: ['Jing-Pozo (井)', 'Punto Madera'],
    location:
      'En el ángulo ungueal medial del dedo gordo del pie, a 0,1 cun de la esquina de la uña.',
    functions: [
      {
        title: 'Jing-Pozo · Madera sobre Tierra · naturaleza dual Bazo-Hígado',
        text: 'Como punto inicial del flujo del canal del Bazo (Tierra), donde el qi es más superficial y dinámico y cambia de polaridad (del Yang Ming del Estómago al Tai Yin del Bazo), B-1 actúa con gran rapidez sobre el extremo opuesto y superior del canal. Por ser punto Madera sobre un meridiano Tierra, posee una naturaleza dual Tierra-Madera que regula simultáneamente al Bazo (que contiene la sangre en los vasos) y al Hígado (que la almacena).'
      },
      {
        title: 'Fortifica el Bazo · regula y controla la sangre (acción principal)',
        text: 'Cuando el qi del Bazo se debilita pierde su función de «retener la sangre dentro de los vasos», provocando extravasación. B-1 eleva el Yang del Bazo y restaura ese control: indicado en sangrado uterino profuso (menorragia), sangrado uterino disfuncional, espasmos uterinos y menstruación excesiva, así como sangrados sistémicos por deficiencia de Bazo (hematuria, sangre en heces, epistaxis). La moxibustión directa con grano de arroz eleva el Yang y detiene el sangrado; la combinación con H-1 (Dàdūn) es muy potente para enfermedades hemorrágicas, especialmente agudas.'
      },
      {
        title: 'Elimina la Humedad · trastornos digestivos y pediátricos',
        text: 'Si la Tierra está debilitada y deja de transformar y transportar, surge Humedad con vómitos, diarrea y distensión abdominal. Indicado en dificultad para retener comida, diarrea, distensión, vómitos y diarrea súbita. El sangrado de B-1 es especialmente útil para Calor gastrointestinal, gastritis aguda, inflamación hepática o de vesícula e ictericia; un solo tratamiento con sangrado a menudo cura la diarrea no bacteriana, particularmente en niños.'
      },
      {
        title: 'Aquieta el Shen · abre los orificios (Trece Puntos Fantasma)',
        text: 'El canal del Bazo asciende al pecho y se conecta con el Corazón, y su naturaleza dual Tierra-Madera ayuda a despejar Calor/estancamiento y calmar la mente. Como Jing-Pozo y uno de los Trece Puntos Fantasma, tiene acción muy fuerte en situaciones agudas: sueños aterradores, sueño intranquilo, manía-abstinencia (también con extremidades frías), depresión, insomnio, mareos, viento pediátrico con convulsiones, llanto nocturno en bebés, desmayos y coma (combinar con DU-20). La combinación con E-45 trata sueños prolijos e intranquilos; con moxa, deseo de dormir durante el día por deficiencia de Bazo.'
      },
      {
        title: 'Activa el canal · pie y miembros inferiores',
        text: 'Indicado en hemiplejía post-ACV (especialmente miembros inferiores), dolor del pulgar o índice, dolor en planta del pie y dolor del dedo gordo.'
      },
      {
        title: 'Diferencial en el canal · B-1 vs. B-2 y B-8',
        text: 'Elige B-1 (Jing-Pozo + moxa o sangrado) en urgencias hemorrágicas por incapacidad del Bazo de contener la sangre (metrorragia), trastornos agudos del Shen/pesadillas y diarrea pediátrica aguda; frente a B-8 (Xi-Hendidura, dismenorrea aguda por estasis de sangre con coágulos y dolor intenso) y B-2 (Ying-Manantial Fuego Madre, orientado a calentar/tonificar en frío o despejar Calor digestivo y frío de contraflujo).'
      }
    ]
  },

  'B-2': {
    name: 'Dàdū',
    spanish: 'Gran Capital',
    image: 'assets/img/points/B-2.jpg',
    chinese: '大都',
    audio: 'assets/audio/points/B-2.mp3',
    clinicalKey: '<b>Ying-Manantial</b>, <b>Fuego</b> y <b>Punto Madre</b> del Bazo. Punto tonificante distal: el Fuego genera Tierra. Indicado en <em>frío de contracorriente reverso</em> de las cuatro extremidades.',
    locationSteps: [
      'Pedir al paciente que apoye el <b>pie</b> con el lado medial visible.',
      'Identificar la <b>articulación metatarsofalángica</b> del dedo gordo (el nudillo del juanete).',
      'Deslizar el dedo desde el nudillo hacia la <em>punta del dedo</em>: cae en una depresión distal al nudillo.',
      'El punto queda en el <b>lado medial</b>, en la <em>unión piel roja-blanca</em> (línea de color de la piel).'
    ],
    indications: [
      'Distensión abdominal con vómitos',
      'Espasmos gástricos',
      'Estreñimiento por deficiencia (con moxa)',
      'Frío en las cuatro extremidades',
      'Lumbago agudo y crónico',
      'Fístulas sangrantes'
    ],
    technique: {
      depth: '0,2–0,3 cun',
      direction: 'Perpendicular u oblicua',
      moxa: '<em>Excelente</em> (excepto en embarazo y 100 días postparto)',
      deqi: 'Distensión local'
    },
    combinations: [
      { points: ['B-2', 'Pc-9', 'SJ-1'], use: 'Frío de contracorriente reverso (extremidades heladas)' },
      { points: ['B-2', 'B-1'], use: 'Protuberancias y dolor en región umbilical' },
      { points: ['B-2', 'IG-4', 'H-3'], use: 'Las Cuatro Puertas + B-2 para circulación periférica' }
    ],
    clinicalNote: '<em>El Espejo Dorado</em>: la moxa en B-2 está <b>contraindicada en mujeres embarazadas o dentro de los 100 días postparto</b>. Por su naturaleza Fuego que genera Tierra, es punto Madre del Bazo: tonifica en deficiencia (mejor con moxa) y drena en exceso (con aguja).',
    nameOrigin: {
      chars: [
        { char: '大', pinyin: 'dà', meaning: 'grande, mayor, importante' },
        { char: '都', pinyin: 'dū', meaning: 'capital, metrópolis, ciudad principal donde se concentra la actividad' }
      ],
      explanation: 'En la cartografía clásica del canal, los puntos se nombran como aldeas, valles, capitales y mares según la magnitud del qi que allí circula. Dàdū marca la primera gran concentración del qi del Bazo tras brotar en el Jing-Pozo — una «gran capital» donde el flujo se vuelve robusto. Como Ying-Manantial y Punto Madre del canal de Tierra, este es el lugar donde el Fuego genera abundancia: la metrópolis del Bazo desde donde irradia su nutrición.'
    },
    meridian: 'Bazo',
    element: 'Fuego',
    types: ['Ying-Manantial (荥)', 'Punto Fuego', 'Punto Madre'],
    location:
      'En el lado medial del dedo gordo del pie, en la depresión distal a la articulación metatarsofalángica, en la unión piel roja-blanca.',
    functions: [
      {
        title: 'Ying-Manantial · Fuego sobre Tierra · Punto Madre del Bazo',
        text: 'En el ciclo de generación de los Cinco Elementos, el Fuego genera a la Tierra: B-2 es el Punto Madre del Bazo, ideal para tonificar la deficiencia (especialmente con moxa). Al mismo tiempo, según la regla clásica del Nan Jing («los Ying-Manantial tratan el calor en el cuerpo»), su categoría Ying-Manantial le permite drenar el Calor patogénico (con aguja). Esta doble polaridad explica por qué tanto calienta y suplementa como despeja Fuego.'
      },
      {
        title: 'Tonifica el Bazo · armoniza el Jiao Medio en deficiencia',
        text: 'Al aportar Fuego a la Tierra debilitada, revitaliza el «fuego digestivo» del Jiao Medio. Trata especialmente bien patrones de deficiencia: enfermedades de estómago e intestinos, distensión abdominal con vómitos y espasmos gástricos. La moxibustión trata el estreñimiento por deficiencia. Contraindicación clásica (El Espejo Dorado): la moxa en B-2 está contraindicada en mujeres embarazadas y dentro de los 100 días postparto.'
      },
      {
        title: 'Drena Fuego · despeja Calor febril y digestivo',
        text: 'Como Ying-Manantial drena el fuego en órganos digestivos con Calor y trata fístulas sangrantes. En el registro clásico (Deadman) también despeja Calor febril: enfermedades febriles sin sudoración, fiebre con inquietud e irritabilidad, calor epigástrico y agitación en el pecho.'
      },
      {
        title: 'Calienta · trata el frío de contraflujo reverso de las cuatro extremidades',
        text: 'El Bazo gobierna las cuatro extremidades y los músculos; cuando su Yang no calienta la periferia o el qi queda bloqueado en el interior sin alcanzar las puntas, manos y pies se hielan. Como Ying-Manantial y Fuego, B-2 tanto despeja como suplementa el Fuego, siendo especialmente eficaz en frío de contraflujo reverso de las cuatro extremidades, sobre todo combinado con PC-9, SJ-1 o las Cuatro Puertas (H-3, IG-4).'
      },
      {
        title: 'Trata el lumbago agudo y crónico · abdomen umbilical y 1.ª articulación MTF',
        text: 'Según el "Verso de Xi Hong", B-2 es efectivo para lumbago tanto en enfermedades viejas como nuevas. La combinación con B-1 es muy efectiva para protuberancias y dolor en la región umbilical. A nivel local, al situarse distal a la articulación metatarsofalángica del dedo gordo, trata dolor, inflamación y gota de esa articulación.'
      },
      {
        title: 'Diferencial en el canal · B-2 vs. B-3 y B-5',
        text: 'Elige B-2 (Fuego Madre + Ying-Manantial) cuando necesites encender el Fuego digestivo en deficiencia/frío, tratar frío de contraflujo de las extremidades o despejar Calor febril; frente a B-3 (Shu-Arroyo, Tierra y Yuán-Fuente, regulador central más completo del Qi del Bazo y del intelecto Yì) y B-5 (Jing-Río Metal Hijo, drenador de exceso de Humedad-Calor y rigidez articular).'
      }
    ]
  },

  'B-3': {
    name: 'Tàibái',
    spanish: 'Gran Blanco',
    image: 'assets/img/points/B-3.jpg',
    chinese: '太白',
    audio: 'assets/audio/points/B-3.mp3',
    clinicalKey: '<b>Shu-Arroyo</b>, <b>Tierra</b> y <b>Yuán-Fuente</b> del Bazo — punto representativo del canal para el Yuan Qi. Verdadero punto Tierra. Trata <em>tanto exceso como deficiencia</em>.',
    locationSteps: [
      'Pedir al paciente que apoye el <b>pie</b> con el lado medial visible.',
      'Identificar la <b>cabeza del primer metatarsiano</b> (el hueso del juanete).',
      'Deslizar el dedo desde la cabeza hacia el <em>tobillo</em>: cae en una depresión proximal e inferior a la cabeza del primer metatarsiano.',
      'El punto queda en el <b>lado medial</b>, en la <em>unión piel roja-blanca</em>.'
    ],
    indications: [
      'Mala digestión, distensión y dolor abdominal',
      'Fatiga, somnolencia postprandial',
      'Fístula anal, estreñimiento',
      'Vómitos, náuseas crónicas',
      'Trastornos mentales (manía, insomnio)',
      'Trastornos del dedo gordo del pie'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida (excelente para tonificar)',
      deqi: 'Distensión local con irradiación al pie'
    },
    combinations: [
      { points: ['B-3', 'B-6', 'E-36', 'Pc-6'], use: 'Distensión y dolor abdominales' },
      { points: ['B-3', 'E-43'], use: 'Diarrea crónica' },
      { points: ['B-3', 'B-9'], use: 'Mala digestión pediátrica' }
    ],
    clinicalNote: '<em>El Espejo Dorado</em>: «B-3 trata fístula anal, estreñimiento y todos los dolores abdominales». Como Yuán del canal de la Tierra, es punto de referencia para evaluar el qi del Bazo — dolor a la palpación indica deficiencia del Jiao Medio.',
    nameOrigin: {
      chars: [
        { char: '太', pinyin: 'tài', meaning: 'supremo, máximo, grandioso' },
        { char: '白', pinyin: 'bái', meaning: 'blanco; planeta Venus' }
      ],
      explanation: 'Tàibái es también el nombre chino del planeta Venus, conocido como «la Gran Estrella Blanca». En la cosmología china, Venus se asocia con el oeste, el otoño y el metal — y por extensión con el blanco luminoso del cielo crepuscular. Topográficamente, el punto se aloja sobre el lado medial del pie en la unión de la piel «blanca» (plantar pálida) y la piel «roja» (dorsal), justo bajo la prominencia del primer metatarsiano. Como Yuán-Fuente y verdadero punto Tierra, Tàibái brilla en el canal del Bazo como Venus en el cielo: el máximo punto de «blancura» (claridad y pureza) del meridiano de la Tierra.'
    },
    meridian: 'Bazo',
    element: 'Tierra',
    types: ['Shu-Arroyo (输)', 'Punto Tierra', 'Yuán-Fuente (原)'],
    location:
      'En el lado medial del pie, en la depresión proximal e inferior a la cabeza del primer metatarsiano, en la unión piel roja-blanca.',
    functions: [
      {
        title: 'Shu-Arroyo · Tierra sobre Tierra (Raíz) · Yuán-Fuente del Bazo',
        text: 'Verdadero punto Tierra (punto raíz/equilibrio puro del elemento) del canal Tierra y Yuán-Fuente: es el punto más representativo del Bazo para el Yuan Qi, por lo que su sensibilidad a la palpación refleja el estado del Jiao Medio. Esta doble jerarquía le permite regular tanto deficiencia como exceso. Además, según la regla del Nan Jing («los Shu-Arroyo tratan la pesadez del cuerpo y el dolor articular»), alivia la pesadez corporal típica de la Humedad.'
      },
      {
        title: 'Tonifica el Bazo · regula el mecanismo del qi y la digestión',
        text: 'Fortalece el ascenso de lo puro del Bazo y armoniza el descenso del Estómago, corrigiendo fatiga y somnolencia postprandial. Combinado con B-6, E-36, PC-6 y similares, trata distensión y dolor abdominales; con E-43, diarrea crónica. El Espejo Dorado afirma: «B-3 trata fístula anal, estreñimiento y todos los dolores abdominales». Eficaz en estreñimiento con fístula, mala digestión (especialmente en niños, mejor con B-9), dolor abdominal, náuseas crónicas y vómitos.'
      },
      {
        title: 'Resuelve el estancamiento del qi y la Humedad turbia',
        text: 'Indicado en distensión y dolor en abdomen, epigastrio, pecho, corazón y región costal, ya sea por deficiencia de qi (que impide mover el Jiao Medio) o por acumulación de Humedad turbia que obstruye el mecanismo del qi.'
      },
      {
        title: 'Nutre el Yì · calma el Shen y despeja la mente',
        text: 'En la fisiología clásica el Bazo alberga el Yì (pensamiento claro, concentración y memoria de estudio). Cuando el Bazo se debilita o la Humedad turbia asciende y lo bloquea, aparecen niebla mental, rumiación obsesiva y agotamiento intelectual. B-3 trata neurastenia, insomnio, enfermedades intestinales y mentales, y a veces se usa para la locura/manía, a menudo con efectividad.'
      },
      {
        title: 'Activa el canal · articulación del dedo gordo',
        text: 'Indicado en trastornos de la articulación del dedo gordo y de la cabeza del primer metatarsiano (dolor, inflamación, hallux valgus, gota) y en pesadez de los miembros inferiores.'
      },
      {
        title: 'Diferencial en el canal · B-3 vs. B-4 y B-9',
        text: 'Elige B-3 (Yuán-Fuente y Tierra en Tierra) como gran regulador central y tónico puro del Qi del Bazo y del Yì (deficiencia digestiva, fatiga postprandial, niebla mental); frente a B-4 (Luo y Chōng Mài, superior en estancamiento agudo, ginecología y eje Corazón-Estómago) y B-9 (He-Mar Agua, líder en drenaje de Humedad y líquidos del Jiao Inferior).'
      }
    ]
  },

  'B-5': {
    name: 'Shāngqiū',
    spanish: 'Montículo del Comerciante',
    image: 'assets/img/points/B-5.jpg',
    chinese: '商丘',
    audio: 'assets/audio/points/B-5.mp3',
    clinicalKey: '<b>Jing-Río</b>, <b>Metal</b> y <b>Punto Hijo</b> del Bazo. Drena el exceso de la Tierra. Indicado en <em>Calor-Humedad</em> con pesadez corporal, distensión, ictericia, y obstrucción dolorosa por Humedad.',
    locationSteps: [
      'Localizar el <b>maléolo medial</b> (la protuberancia interna del tobillo).',
      'Identificar el <b>borde anteroinferior</b> del maléolo y la <b>tuberosidad del navicular</b> (un saliente óseo distal y anterior).',
      'El punto se aloja en el <b>punto medio</b> entre ambos.',
      'Confirmar palpando una depresión clara <em>justo bajo</em> el maléolo medial, anteroinferior.'
    ],
    indications: [
      'Distensión abdominal con dolor por Humedad',
      'Ictericia',
      'Diarrea, pérdida de apetito, letargo',
      'Obstrucción dolorosa por Humedad (Bi)',
      'Articulación del tobillo hinchada e inflamada',
      'Tos débil en pacientes deficientes'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local con irradiación al pie'
    },
    combinations: [
      { points: ['B-5', 'B-9'], use: 'Calor-Humedad del Jiao Inferior' },
      { points: ['B-5', 'P-9'], use: 'Tos con flema delgada por deficiencia (Tierra genera Metal)' },
      { points: ['B-5', 'E-41'], use: 'Dolor anterior del tobillo' }
    ],
    clinicalNote: 'El <em>Pivote Espiritual</em>: «cuando la enfermedad está en el yin dentro del yang (tendones y huesos), pincha los Jing-Río de los canales yin». B-5 trata por tanto la <b>obstrucción dolorosa por Humedad</b> que afecta tendones, músculos y huesos — rigidez articular que empeora con clima húmedo.',
    nameOrigin: {
      chars: [
        { char: '商', pinyin: 'shāng', meaning: 'segunda nota de la escala pentatónica china, asociada al Metal y al Pulmón; también: comerciante' },
        { char: '丘', pinyin: 'qiū', meaning: 'colina, loma, montículo redondeado' }
      ],
      explanation: 'El punto se aloja en la depresión anteroinferior al maléolo medial — justo bajo el «montículo» redondeado del hueso. Como Jing-Río del Bazo (Tierra) y punto Metal del canal, Shāngqiū nombra esta colina ósea con la «nota Shang» del Metal: la Tierra (Bazo) generando Metal (Pulmón) en su loma anatómica. Refleja la afinidad terapéutica de B-5 para tratar simultáneamente Bazo y Pulmón: la madre y su hijo dialógicos.'
    },
    meridian: 'Bazo',
    element: 'Metal',
    types: ['Jing-Río (经)', 'Punto Metal', 'Punto Hijo'],
    location:
      'En la depresión anteroinferior al maléolo medial, en el punto medio entre el extremo anterior del maléolo y la tuberosidad del navicular.',
    functions: [
      {
        title: 'Jing-Río · Metal sobre Tierra · Punto Hijo del Bazo',
        text: 'En el ciclo de generación de los Cinco Elementos, la Tierra genera al Metal: B-5 es el Punto Hijo del Bazo. Bajo el principio «en casos de exceso, drena al hijo», su naturaleza Metal drena eficazmente el exceso y el Calor-Humedad de la Tierra; a la vez, esta relación madre-hijo le otorga una afinidad directa para comunicar y equilibrar el eje Bazo-Pulmón.'
      },
      {
        title: 'Drena el exceso del Bazo · resuelve Humedad y Calor-Humedad',
        text: 'Drena patrones de exceso del Bazo, especialmente Calor-Humedad: pesadez corporal, distensión y dolor abdominales, ictericia, escalofríos y fiebre con vómitos, diarrea con pérdida de apetito y letargo (combinar con B-9 en Calor-Humedad del Jiao Inferior). En el registro clásico (Deadman) incluye también borborigmos, hemorroides y rigidez de la raíz de la lengua, ya que el canal del Bazo asciende hasta la base y superficie inferior lingual.'
      },
      {
        title: 'Tonifica el eje Bazo-Pulmón · qi del Jiao Medio',
        text: 'Como punto Metal del canal Tierra, suplementa Tierra y Metal a la vez siempre que la deficiencia de Bazo cause insuficiencia de qi del Jiao Medio o debilidad del Pulmón: tos blanca y delgada en pacientes de constitución deficiente (combinar con P-9), debilidad gastrointestinal, fatiga y pulsos deficientes de Pulmón y Bazo. En la esfera emocional Tierra-Metal apoya cuadros de preocupación, tristeza y suspiros frecuentes.'
      },
      {
        title: 'Beneficia tendones y huesos · obstrucción dolorosa por Humedad (Bi)',
        text: 'Según el Pivote Espiritual: «cuando la enfermedad está en el yin dentro del yang (tendones y huesos), pincha los Jing-Río de los canales yin». B-5 es clave en trastornos de tendones, músculos y huesos por invasión y retención de Humedad: rigidez, hinchazón y pesadez articular que empeora con clima húmedo.'
      },
      {
        title: 'Activa el canal · punto local del tobillo',
        text: 'Eficaz para enfermedades locales: articulaciones del pie y tobillo hinchadas o inflamadas (combinar con E-41 para dolor anterior del tobillo).'
      },
      {
        title: 'Diferencial en el canal · B-5 vs. B-9 y B-3',
        text: 'Elige B-5 (Jing-Río Metal Hijo) cuando la Humedad se aloja en tendones, huesos y articulaciones (síndrome Bi húmedo, tobillo inflamado), en exceso de Humedad-Calor con ictericia o en el eje Tierra-Metal (Bazo débil que genera flema fina en Pulmón); frente a B-9 (He-Mar Agua, más potente para drenar edema, micción y fluidos del Jiao Inferior) y B-3 (Yuán-Fuente Tierra, más tonificante de la raíz del Bazo).'
      }
    ]
  },

  'B-9': {
    name: 'Yīnlíngquán',
    spanish: 'Fuente de la Colina Yin',
    image: 'assets/img/points/B-9.jpg',
    chinese: '陰陵泉',
    audio: 'assets/audio/points/B-9.mp3',
    clinicalKey: '<b>He-Mar</b> y <b>Agua</b> del Bazo — verdadero punto Agua del canal. <em>Punto esencial para todos los trastornos de Humedad</em> y enfermedades del agua. La máxima: <em>«para enfermedades que son altas y en el interior, trátalas con B-9»</em>.',
    locationSteps: [
      'Pedir al paciente que <b>flexione la rodilla</b>.',
      'Localizar el <b>cóndilo medial de la tibia</b> (la prominencia ósea grande en la cara interna de la rodilla, bajo la rótula).',
      'Palpar el <b>borde inferior</b> del cóndilo, hacia la cara posterior.',
      'El punto se aloja en la <b>depresión</b> entre el borde posterior de la tibia y el músculo gastrocnemio, anteroinferior al cóndilo — al mismo nivel que VB-34 pero medial.'
    ],
    indications: [
      'Edema, micción difícil, retención urinaria',
      'Diarrea aguda y crónica',
      'Hipertensión, mareos, cefalea',
      'Dolor de rodilla con hinchazón',
      'Leucorrea, vaginitis',
      'Ascitis, distensión abdominal'
    ],
    technique: {
      depth: '1,0–1,5 cun',
      direction: 'Perpendicular hacia VB-34',
      moxa: 'Permitida',
      deqi: 'Distensión profunda con irradiación al pie o tobillo'
    },
    combinations: [
      { points: ['B-9', 'E-36'], use: 'Mejora la función renal y digestiva' },
      { points: ['B-9', 'IG-11'], use: 'Diarrea aguda y crónica' },
      { points: ['B-9', 'Ren-3'], use: 'Retención urinaria, micción difícil' }
    ],
    clinicalNote: 'La <b>retención de orina</b> responde a B-9 en pocos minutos con estimulación fuerte. Aplicación moderna: <em>diabetes, proteinuria, insuficiencia renal</em> — por su acción dual sobre Bazo y Riñón. También se usa para drenar sangre local en úlceras de pantorrilla.',
    nameOrigin: {
      chars: [
        { char: '陰', pinyin: 'yīn', meaning: 'yin — sombrío, medial, oscuro, interno; la cara sombreada de la montaña' },
        { char: '陵', pinyin: 'líng', meaning: 'colina elevada, monte sepulcral, túmulo' },
        { char: '泉', pinyin: 'quán', meaning: 'manantial, fuente que brota del suelo' }
      ],
      explanation: 'El cóndilo medial de la tibia forma una «colina» prominente en el lado Yin (medial) de la pierna. Justo bajo su borde inferior se aloja una depresión natural — el «manantial». Yīnlíngquán nombra esta «fuente al pie de la colina yin», en contraparte exacta a su gemelo yang Yánglíngquán (VB-34, en el cóndilo lateral del peroné). Como punto He-Mar y Agua del Bazo, refleja su función de drenar y regular los fluidos: la fuente medial donde el agua del cuerpo emerge y se redistribuye.'
    },
    meridian: 'Bazo',
    element: 'Agua',
    types: ['He-Mar (合)', 'Punto Agua'],
    location:
      'En el borde inferior del cóndilo medial de la tibia, en la depresión entre el borde posterior de la tibia y el músculo gastrocnemio.',
    functions: [
      {
        title: 'He-Mar · Agua del Bazo · líder en el metabolismo de líquidos',
        text: 'El Bazo transforma y transporta los fluidos; cuando falla, el agua se estanca formando Humedad turbia y pesada que tiende a descender al Jiao Inferior. Como punto He-Mar (donde el qi del canal penetra profundamente hacia el interior) y verdadero punto Agua, B-9 abre y drena las vías del agua regulando simultáneamente al Bazo y al Riñón.'
      },
      {
        title: 'Drena la Humedad · enfermedades del agua y vías urinarias (acción principal)',
        text: 'Punto esencial para edema, micción difícil, retención urinaria (suele responder en pocos minutos con estimulación fuerte; combinar con Ren-3), bloqueo urinario por goteo, ascitis, enuresis, incontinencia, edema de piernas y ombligo sobresalido. Aplicación moderna: eficaz en diabetes, proteinuria y falla/insuficiencia renal; combinado con E-36 mejora aún más la función renal.'
      },
      {
        title: 'Regula Bazo y Estómago · diarrea y plenitud',
        text: 'Los He-Mar tratan «qi de contraflujo y diarrea»: esencial para diarrea aguda y crónica, disentería bacilar (buscar puntos sensibles entre B-6 y B-9), estómago ácido y plenitud de corazón, pecho, costillas y abdomen. Con IG-11 funciona muy bien tanto en diarrea aguda como crónica.'
      },
      {
        title: 'Enfermedades altas e internas · eje pecho y cabeza',
        text: '«Para enfermedades que son altas y en el interior, trátalas con B-9». Al despejar la Humedad que obstruyendo el centro asciende o turba el pecho y la cabeza, y regular el eje Tierra-Fuego (la Tierra contiene al Fuego), resulta eficaz en enfermedades cardíacas, hipertensión, mareos, cefalea, dolor e inflamación de hombro, insomnio derivado de patología cardíaca y enfermedades crónicas de cabeza y cara.'
      },
      {
        title: 'Trastornos ginecológicos · Humedad en el Jiao Inferior',
        text: 'Por drenar la Humedad turbia que se acumula en la pelvis, es eficaz en leucorrea, vaginitis y en todas las enfermedades ginecológicas de los órganos reproductivos y el útero, así como en lumbago, rodilla y pie.'
      },
      {
        title: 'Activa el canal · rodilla y úlceras de pantorrilla',
        text: 'Punto clave para trastornos de rodilla, especialmente con hinchazón o derrame (emparejable con su gemelo lateral VB-34). También se puntura para ulceraciones de pantorrilla por su capacidad de hacer circular fluidos y drenar sangre local.'
      },
      {
        title: 'Diferencial en el canal · B-9 vs. B-5, B-3 y E-40',
        text: 'B-9 es el drenador supremo de Humedad pura y líquidos estancados (edema, micción, leucorrea, rodilla hinchada); frente a E-40 (Luo del Estómago, líder cuando la Humedad se condensa en Flema sustancial o insustancial), B-5 (Humedad en tendones/huesos y eje Bazo-Pulmón) y B-3 (tonificar la raíz del Bazo que origina la Humedad — de ahí la sinergia B-3 + B-9).'
      }
    ]
  },

  'B-4': {
    name: 'Gōngsūn',
    spanish: 'Nieto y Abuelo',
    chinese: '公孫',
    audio: 'assets/audio/points/B-4.mp3',
    clinicalKey: '<b>Luo</b> del Bazo y <b>Punto Maestro del Chōng Mài</b> (Mar de Sangre). Pareja clásica con Pc-6 (Maestro del Yin Wei Mài): trata cualquier trastorno del <em>tronco anterior</em> (pecho, abdomen, útero).',
    locationSteps: [
      'Pedir al paciente que apoye el <b>pie</b> con el lado medial visible.',
      'Localizar la <b>cabeza del primer metatarsiano</b> y la <b>base del primer metatarsiano</b>.',
      'Deslizar el dedo desde la base del primer metatarsiano hacia atrás (hacia el talón).',
      'El punto se aloja en la <b>depresión</b> distal e inferior a la base del primer metatarsiano, en la <em>unión piel roja-blanca</em>.'
    ],
    indications: [
      'Dolor abdominal, distensión, vómitos',
      'Diarrea, disentería, agitación súbita',
      'Trastornos ginecológicos (Chōng Mài)',
      'Dolor de pecho, palpitaciones',
      'Manía-depresión, insomnio',
      'Edema facial'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión profunda con irradiación al pie'
    },
    combinations: [
      { points: ['B-4', 'Pc-6'], use: 'Pareja Chōng + Yin Wei — trastornos del tronco anterior' },
      { points: ['B-4', 'E-25'], use: 'Trastorno de agitación súbita (diarrea/vómitos agudos)' },
      { points: ['B-4', 'Ren-4'], use: 'Trastornos uterinos y menstruales' }
    ],
    clinicalNote: 'El <em>Clásico del Dragón de Jade</em>: «B-4 puede usarse para todos los trastornos ginecológicos». La pareja <b>B-4 + Pc-6</b> es la combinación más usada en práctica clínica: cubre estómago, intestinos, pecho, corazón, útero, mente — una pareja, todo el tronco anterior.',
    nameOrigin: {
      chars: [
        { char: '公', pinyin: 'gōng', meaning: 'abuelo, ancestro venerable; también: público, principal' },
        { char: '孫', pinyin: 'sūn', meaning: 'nieto, descendiente, ramal menor' }
      ],
      explanation: 'En la teoría clásica de los canales, los meridianos principales son los «ancestros» y los colaterales que se ramifican de ellos son los «nietos» (sūn-luo, ramales menores). Gōngsūn marca el punto desde donde el canal del Bazo se ramifica para conectarse simultáneamente con su «ancestro» (el chōng mài, «mar de sangre», del que B-4 es punto maestro) y con su «nieto» (el ramal luo que viaja al Estómago acoplado). Nombre que celebra esta posición nodal de tres generaciones — abuelo, padre, nieto — en el linaje energético del cuerpo.'
    },
    meridian: 'Bazo',
    element: '—',
    types: ['Luo (络)', 'Punto Maestro del Chōng Mài'],
    location:
      'En el lado medial del pie, en la depresión distal e inferior a la base del primer metatarsiano, en la unión piel roja-blanca.',
    functions: [
      {
        title: 'Luo del Bazo · Punto Maestro del Chōng Mài (eje vertical del tronco)',
        text: 'Doble arquitectura nodal explicada por Deadman: como Luo enlaza al Bazo con el Estómago y asciende hacia los intestinos y el Estómago; como punto de confluencia del Chōng Mài (Mar de Sangre y Mar de los Doce Canales) gobierna el eje profundo Útero → Abdomen → Pecho → Corazón → Cara. Emparejado con Pc-6 (Maestro del Yin Wei Mài) cubre todo el tronco anterior: estómago, intestinos, pecho, corazón, útero y mente.'
      },
      {
        title: 'Armoniza el Jiao Medio · Bazo y Estómago',
        text: 'Equilibra la polaridad entre el zang y el fu emparejados (el Bazo asciende y aborrece la Humedad; el Estómago desciende y aborrece la sequedad). Indicado en vómitos, frío de Estómago, constricción esofágica y trastorno de agitación repentina (inicio súbito de diarrea, vómitos y dolor abdominal por alimentos impuros, frío, calor estival o Humedad; combinar con E-25).'
      },
      {
        title: 'Regula el qi estancado · transforma Humedad · abdomen',
        text: 'Punto importante para distensión o dolor abdominal superior e inferior por estancamiento de qi, estasis de sangre u obstrucción por Humedad. Según la Oda del Río Obstruido, está particularmente indicado para dolor abdominal por debajo del ombligo. Trata tanto dolor epigástrico como periumbilical.'
      },
      {
        title: 'Gobierna el Chōng Mài · ginecología, qi rebelde y edema facial',
        text: 'El Chōng Mài (Mar de Sangre) se origina en el abdomen inferior y ejerce efecto directo sobre el útero: el Clásico del Dragón de Jade indica que B-4 puede usarse para «todos los trastornos ginecológicos» (combinar con Ren-4). También controla el qi rebelde del Chōng Mài (Bēntún / «lechón que corre»: oleadas ascendentes desde el abdomen inferior hacia el pecho y el corazón con opresión torácica y palpitaciones). Como una trayectoria del Chōng Mài asciende a la cara, B-4 está indicado para edema, especialmente hinchazón facial.'
      },
      {
        title: 'Calma el Shen · trastornos emocionales',
        text: 'El canal del Bazo se conecta con el Corazón. Cuando la Humedad se transforma en Flema-Calor y obstruye el Corazón, agita al Shen: manía-depresión, delirios maníacos, insomnio, inquietud y epilepsia. Si el qi del Bazo es deficiente, la sangre falta y el Shen no se nutre: insomnio e inquietud. También indicado, inusualmente, en deficiencia de Vesícula Biliar y suspiros frecuentes.'
      },
      {
        title: 'Síndrome del canal Luo · exceso, deficiencia y contraflujo',
        text: 'Según el Gran Compendio: exceso → dolor cortante en intestinos; deficiencia → distensión en tambor. El Ling Shu añade el síndrome de contraflujo del Luo: trastorno de agitación súbita con vómitos y diarrea.'
      },
      {
        title: 'Diferencial en el canal · B-4 vs. B-3 y B-8',
        text: 'Elige B-4 para la comunicación Bazo↔Estómago y el eje vertical del Chōng Mài (trastornos mixtos digestivos, torácicos, ginecológicos y qi rebelde, sobre todo en pareja con Pc-6); frente a B-3 (tónico central de la deficiencia de Bazo y del Yì) y B-8 (más focalizado y agudo en dismenorrea severa y estasis de sangre uterina).'
      }
    ]
  },

  'B-8': {
    name: 'Dìjī',
    spanish: 'Pivote de la Tierra',
    chinese: '地機',
    audio: 'assets/audio/points/B-8.mp3',
    clinicalKey: '<b>Xi-Hendidura</b> del Bazo — válvula de emergencia para <em>dismenorrea aguda</em> y trastornos menstruales con estasis de sangre. «No hay trastorno de la región inferior que no pueda tratarse con Dìjī» (Yan Zhen-shi).',
    locationSteps: [
      'Localizar primero <b>B-9</b> (anteroinferior al cóndilo medial de la tibia).',
      'Bajar <b>3 cun</b> desde B-9 sobre el borde posterior de la tibia hacia el tobillo.',
      'Trazar la línea entre B-9 y el maléolo medial: el punto se aloja en esa línea.',
      'Palpar contra el <b>borde medial de la tibia</b>, en una hendidura discreta sobre el músculo sóleo.'
    ],
    indications: [
      'Dismenorrea aguda con dolor severo',
      'Menstruación irregular, amenorrea',
      'Masas abdominales en mujeres',
      'Distensión abdominal, falta de apetito',
      'Edema, leucorrea',
      'Dificultad para orinar'
    ],
    technique: {
      depth: '0,8–1,2 cun',
      direction: 'Perpendicular contra la tibia',
      moxa: 'Permitida',
      deqi: 'Distensión profunda con irradiación al muslo interno'
    },
    combinations: [
      { points: ['B-8', 'IG-4'], use: 'Dismenorrea aguda con dolor severo' },
      { points: ['B-8', 'B-6'], use: 'Trastornos menstruales con estasis' },
      { points: ['B-8', 'B-10'], use: 'Hemorragia uterina con estasis' }
    ],
    clinicalNote: '<em>Signo clínico clásico</em> del <em>Hombre de Bronce</em>: al palpar masas abdominales en mujeres, una <b>sensación de flujo caliente</b> que se extiende por la cara interna del muslo hasta la rodilla confirma el diagnóstico de estasis de sangre y la indicación para B-8.',
    nameOrigin: {
      chars: [
        { char: '地', pinyin: 'dì', meaning: 'tierra, suelo, región inferior del cuerpo (jiao inferior)' },
        { char: '機', pinyin: 'jī', meaning: 'mecanismo, pivote, resorte, momento clave de transformación' }
      ],
      explanation: 'El Bazo gobierna la Tierra y rige el jiao medio, pero a través de su canal conecta con el útero y la región pélvica (el jiao inferior, llamado «tierra» del cuerpo). Dìjī es el «pivote mecánico» que regula esta región inferior: como punto Xi-Hendidura, controla las transformaciones bruscas y dolorosas de la sangre en el útero (dismenorrea, estasis). La «Investigación sobre los Puntos» dice: «no hay trastorno de la región inferior que no pueda tratarse con Dìjī» — el pivote de la Tierra.'
    },
    meridian: 'Bazo',
    element: '—',
    types: ['Xi-Hendidura (郄)'],
    location:
      'A 3 cun distal a B-9, en el borde posterior de la tibia, sobre la línea que une B-9 con el maléolo medial.',
    functions: [
      {
        title: 'Xi-Hendidura del Bazo · válvula aguda de la Sangre',
        text: 'En los canales Yin (según la lógica de Deadman), los puntos Xi-Hendidura son lugares profundos donde el qi y la sangre del meridiano se concentran y se remansan. Eso les confiere una potencia sobresaliente en cuadros agudos y dolorosos relacionados con la Sangre (estasis aguda o hemorragia).'
      },
      {
        title: 'Resuelve estasis de sangre en útero y abdomen inferior (acción principal)',
        text: 'El Bazo controla la sangre y su canal entra al abdomen inferior conectando con Ren-3 y Ren-4. Como Xi-Hendidura, B-8 es primera línea para condiciones agudas: dismenorrea aguda con dolor severo (a menudo combinado con IG-4), menstruación irregular, amenorrea, trastornos menstruales con estasis (con B-6), hemorragia uterina con estasis (con B-10) y masas abdominales en mujeres por estasis de sangre o estancamiento de qi.'
      },
      {
        title: 'Signo clínico característico (Hombre de Bronce)',
        text: 'Según el Clásico Ilustrado de Puntos en el Hombre de Bronce: una sensación de flujo caliente que se extiende por la cara interna del muslo hasta la rodilla cuando se aplica presión a las masas abdominales en mujeres. Este signo confirma el diagnóstico de estasis de sangre y la indicación precisa de B-8.'
      },
      {
        title: 'Armoniza el Bazo · resuelve Humedad',
        text: 'Acción secundaria útil cuando la deficiencia de Bazo y la Humedad se superponen a la estasis pélvica: distensión abdominal, falta de apetito, dificultad para orinar, edema y leucorrea, especialmente cuando acompañan trastornos menstruales.'
      },
      {
        title: 'Domina la región inferior · «Pivote de la Tierra»',
        text: 'Según la Oda para Aclarar Misterios: B-8 domina la región inferior, B-21 (Dàbāo) la superior y E-25 (Tiānshū) la media. La Investigación sobre los Puntos a lo Largo de los Canales (Yan Zhen-shi) afirma: «no hay trastorno de la región inferior que no pueda tratarse con Dìjī B-8». De ahí su nombre, «Pivote de la Tierra».'
      },
      {
        title: 'Diferencial en el canal · B-8 vs. B-1, B-4 y B-9',
        text: 'Elige B-8 en dismenorrea aguda, dolor con coágulos y masas uterinas por estasis de sangre; frente a B-1 (sangrado uterino profuso por incapacidad del Bazo de contener la sangre, ideal con moxa), B-4 (regulación más amplia del Chōng Mài sobre digestión, pecho y ginecología) y B-9 (Humedad pura, edema y micción sin componente principal de estasis dolorosa).'
      }
    ]
  },

  'E-40': {
    name: 'Fēnglóng',
    spanish: 'Abundancia Exuberante',
    chinese: '豐隆',
    audio: 'assets/audio/points/E-40.mp3',
    clinicalKey: '<b>Luo</b> del Estómago — conecta con el Bazo. <em>Punto distal más importante del cuerpo para eliminar la Flema</em>, tanto sustancial (mucosidad) como insustancial (que nubla la mente).',
    locationSteps: [
      'Localizar primero <b>E-35</b> (borde inferolateral de la rótula) y la <b>punta del maléolo externo</b>.',
      'Marcar el <b>punto medio</b> entre ambas referencias en la cara lateral de la pierna (esto da el nivel de altura).',
      'A esa altura, palpar <b>2 dedos lateral</b> a la cresta tibial anterior (sobre el músculo tibial anterior).',
      'El punto se aloja sobre el vientre más prominente del músculo — la <em>«abundancia exuberante»</em> que da nombre al punto.'
    ],
    indications: [
      'Tos con expectoración abundante',
      'Asma, opresión torácica con flema',
      'Mareos, vértigo por Flema',
      'Nódulos, bocio, lipomas',
      'Manía, psicosis por Flema-Calor',
      'Obesidad por humedad-flema'
    ],
    technique: {
      depth: '1,0–1,5 cun',
      direction: 'Perpendicular hacia la cresta tibial',
      moxa: 'Permitida',
      deqi: 'Distensión profunda con irradiación al tobillo o pie'
    },
    combinations: [
      { points: ['E-40', 'P-9'], use: 'Tos con flema (Pulmón almacena, Bazo genera)' },
      { points: ['E-40', 'Ren-12'], use: 'Flema-Humedad del Jiao Medio' },
      { points: ['E-40', 'C-7'], use: 'Trastornos mentales por Flema (manía)' }
    ],
    clinicalNote: 'La <em>máxima clásica</em>: «el Bazo es la fuente de la Flema, el Pulmón la almacena». E-40, al conectar Estómago con Bazo (Luo), trata la <b>raíz</b> de la Flema. Trata tanto la Flema física como la Flema sutil que obstruye los orificios del Corazón.',
    nameOrigin: {
      chars: [
        { char: '豐', pinyin: 'fēng', meaning: 'abundante, exuberante, lleno, fértil' },
        { char: '隆', pinyin: 'lóng', meaning: 'elevado, alto, prominente, próspero' }
      ],
      explanation: 'El punto se aloja en la zona donde el músculo tibial anterior se vuelve más prominente y abultado — una «abundancia muscular elevada». Triple resonancia del nombre: (1) anatómica (la carne abultada del músculo); (2) energética (el canal Yang Ming es «rico en qi y sangre»); (3) patológica (es el punto principal del cuerpo para tratar la Flema, sustancia patológica «abundante y densa»). Fēnglóng nombra el lugar donde toda esta plenitud se concentra y desde donde puede ser drenada.'
    },
    meridian: 'Estómago',
    element: '—',
    types: ['Luo (络)'],
    location:
      'En la cara anterolateral de la pierna, a 8 cun distal a E-35 (o a medio camino entre E-35 y la punta del maléolo lateral), a dos dedos lateral a la cresta tibial.',
    functions: [
      {
        title: 'Luo · trayecto anatómico Estómago ↔ Bazo, garganta y cabeza',
        text: 'Deadman describe la doble ruta del vaso Luo que nace en E-40: internamente se conecta con el canal acoplado del Bazo (Tai Yin), y superficialmente asciende por el canal hacia el cuello/garganta y la cabeza (nuca y vértex). Este único recorrido anatómico explica por qué un punto de la pierna resuelve a la vez flema pulmonar, «qi de hueso de ciruela» en la garganta, vértigo y manía.'
      },
      {
        title: 'Transforma la Flema (Tan) en todo el cuerpo (acción principal · más famosa)',
        text: 'Bajo la máxima «el Bazo es la fuente de la Flema y el Pulmón la almacena», E-40 reactiva la transformación del Jiao Medio para secar la Humedad y disolver la Flema en su raíz. Trata tanto Flema sustancial como insustancial: tos con expectoración abundante (espesa y fácil de expectorar), asma y opresión torácica, mareos/vértigo y cabeza pesada por Viento-Flema o Flema-Humedad, y acumulaciones físicas (nódulos, bocio, lipomas y obesidad por humedad-flema).'
      },
      {
        title: 'Calma el Shen · trastornos mentales por Flema',
        text: 'La Flema insustancial (a menudo como Flema-Calor) «nubla los orificios del Corazón» bloqueando la claridad del Shen. E-40 es el punto distal principal para despejarla: manía, comportamiento psicótico, risa inapropiada, epilepsia, depresión tipo Flema (apatía y embotamiento mental) e insomnio por Flema-Calor (combinado con C-7).'
      },
      {
        title: 'Armoniza el Estómago · garganta y estancamiento',
        text: 'Restablece el descenso del Estómago y la fluidez del Jiao Medio: distensión abdominal, plenitud, náuseas, constipación por estancamiento de Flema o qi en el Yang Ming, y dolor o sensación de obstrucción en garganta por Flema («qi de hueso de ciruela»). '
      },
      {
        title: 'Activa el canal · síndrome Bi y Wei por Humedad',
        text: 'Al drenar la Humedad y la Flema pesadas y obstructivas del canal Yang Ming, permite que qi y sangre nutritiva regresen a músculos y articulaciones: dolor, hinchazón y pesadez en rodilla y pierna (Bi por Humedad) y atrofia/debilidad muscular de las piernas (Wei).'
      },
      {
        title: 'Diferencial en el canal · E-40 vs. E-36 y B-9',
        text: 'E-40 es el especialista absoluto en Flema (sustancial en pulmón/nódulos e insustancial en cabeza/Shen). Frente a E-36 (que tonifica la Tierra y el Zheng Qi general), E-40 drena con mayor fuerza la turbidez ya formada. Frente a B-9 (líder en drenar Humedad acuosa/edema sobre todo del Jiao Inferior), E-40 transforma la Flema más densa y alta (pecho, garganta y mente).'
      }
    ]
  },

  /* ====================== CORAZÓN ====================== */

  'C-9': {
    name: 'Shàochōng',
    spanish: 'Pequeño Salto',
    chinese: '少衝',
    audio: 'assets/audio/points/C-9.mp3',
    clinicalKey: '<b>Jing-Pozo</b> y <b>Madera</b> del Corazón. Distal en el ángulo ungueal <em>radial</em> del <b>meñique</b> (lado del anular). Punto de emergencia para reanimación y trastornos agudos del Shen.',
    locationSteps: [
      'Pedir al paciente que apoye la mano con la <b>palma hacia arriba</b>.',
      'Identificar la <b>esquina radial</b> de la uña del <b>meñique</b> (el lado que mira al anular).',
      'A <b>0,1 cun</b> (≈1 mm) hacia <em>proximal</em> y hacia el lado radial de esa esquina.',
      'El punto se aloja en la transición entre <b>matriz ungueal y piel</b>.'
    ],
    indications: [
      'Pérdida de conciencia, síncope (reanimación)',
      'Dolor de Corazón agudo, palpitaciones severas',
      'Fiebre alta con delirio, golpe de calor',
      'Manía, agitación psicótica aguda',
      'Hipertensión severa con congestión cerebral',
      'Dolor de garganta, lengua hinchada'
    ],
    technique: {
      depth: '0,1–0,2 cun (superficial)',
      direction: 'Oblicua o sangrado',
      moxa: 'Rara vez',
      deqi: 'Dolor agudo local'
    },
    combinations: [
      { points: ['C-9', 'IG-11'], use: 'Sangrado en fiebre alta' },
      { points: ['C-9', 'SJ-1', 'V-67'], use: 'Retención de orina con agitación' },
      { points: ['C-9', 'DU-26', 'Pc-9'], use: 'Reanimación en pérdida de conciencia' }
    ],
    clinicalNote: 'El <em>sangrado de C-9</em> es muy efectivo para <b>mastitis</b> y para <em>congestión sanguínea cerebral</em> (ACV con Yang ascendente). Por la relación con la Vesícula Biliar, trata deficiencia VB-Corazón con palpitaciones severas y retraimiento.',
    nameOrigin: {
      chars: [
        { char: '少', pinyin: 'shào', meaning: 'pequeño, menor, joven; también nombre dado al canal Shao Yin' },
        { char: '衝', pinyin: 'chōng', meaning: 'embestir, surgir, pulsar con fuerza; también nombre del Chōng Mài' }
      ],
      explanation: 'El sufijo Shào lo identifica como punto del canal Shào Yīn del Corazón. Chōng evoca el «salto» o pulsación del qi en el extremo del meñique — una embestida «pequeña» porque es aún naciente, como un manantial recién brotado. Como Jing-Pozo del Corazón, Shàochōng marca el momento exacto donde el qi del soberano emerge a la superficie en su forma más dinámica y a la vez incipiente.'
    },
    meridian: 'Corazón',
    element: 'Madera',
    types: ['Jing-Pozo (井)', 'Punto Madera'],
    location:
      'En el ángulo ungueal radial del dedo meñique, a 0,1 cun de la esquina de la uña.',
    functions: [
      {
        title: 'Naturaleza dual madera-fuego · Punto Madre',
        text: 'Como Jing-Pozo del canal del Corazón posee a la vez naturaleza Madera y Fuego. En los Cinco Elementos, la Madera genera al Fuego: C-9 es el Punto Madre del canal, por lo que según el principio «tratar la madre para nutrir al hijo», la Madera (madre) tonifica al Fuego (hijo). Aunque el uso clínico moderno enfatiza los trastornos de exceso, los textos clásicos le dan igual peso a su capacidad para tratar la deficiencia de qi del Corazón.'
      },
      {
        title: 'Congestión cerebral · hipertensión',
        text: 'Excelente para tratar la congestión sanguínea en el cerebro y la hipertensión, particularmente con técnica de sangrado. Estos cuadros suelen asociarse a hiperactividad del Yang del Hígado (enfermedad de Madera) y a Flema que empaña los orificios del Corazón (enfermedad de Fuego), razón por la cual C-9 es doblemente eficaz.'
      },
      {
        title: 'Cardiopatía y trastornos del Shen',
        text: 'De uso común para opresión torácica, espíritu inquieto, tristeza recurrente, respiración débil y todas las enfermedades del Corazón. Los efectos mejoran notoriamente con sangrado. Trata deficiencia dual de Corazón y Vesícula Biliar (palpitaciones severas, retraimiento maníaco) por la conexión alterna Corazón-VB.'
      },
      {
        title: 'Aclara Calor del extremo opuesto del canal',
        text: 'Tiene una acción potente para eliminar el Calor del extremo opuesto del canal. El canal primario del Corazón asciende junto al esófago y se conecta con los tejidos que rodean el ojo; el divergente asciende por la garganta; el luo asciende a la raíz de la lengua y al ojo. Indicado en lengua hinchada y dolorosa, obstrucción dolorosa y sequedad de garganta, calor en la boca, ojos enrojecidos y dolorosos, además del calor febril que agita el Shen.'
      },
      {
        title: 'Plenitud bajo el Corazón',
        text: 'El Lingshu señala que los puntos Jing-Pozo tratan la «plenitud bajo el Corazón» (ápice del epigastrio, pero también toda la región del pecho). Indicado en dolor de corazón, pecho y región costal lateral.'
      },
      {
        title: 'Aplicaciones agudas · sangrado',
        text: 'Como Jing-Pozo es efectivo en inflamación aguda, especialmente para aclarar Calor y asentar el Corazón. Sangrar C-9 junto con IG-11 da muy buen resultado en fiebres altas; para reanimación en pérdida de conciencia se combina con DU-26 y Pc-9. También trata calor en palmas y boca; sangrar C-9 es muy efectivo para mastitis; combinado con SJ-1 y V-67 trata la retención de orina.'
      },
      {
        title: 'Diferencial en el canal · C-9 vs. C-8 y C-7',
        text: 'Elige C-9 (Jing-Pozo Madre + sangrado) como opción de urgencia aguda en síncope/reanimación, fiebre alta con delirio, congestión cerebral hipertensiva, mastitis y Calor en garganta, ojos o lengua; frente a C-8 (Ying-Manantial Fuego que despeja Calor descendido al Jiao Inferior y genitales) y C-7 (Yuán-Fuente regulador de fondo del Shen, insomnio y deficiencia de Corazón).'
      }
    ]
  },

  'C-8': {
    name: 'Shàofǔ',
    spanish: 'Pequeño Palacio',
    chinese: '少府',
    audio: 'assets/audio/points/C-8.mp3',
    clinicalKey: '<b>Ying-Manantial</b> y <b>Fuego</b> (Punto Raíz) del Corazón — <em>Fuego dentro de Fuego</em>. Su acción principal: aclarar Fuego del Corazón que <em>desciende</em> al Intestino Delgado y la Vejiga (síntomas urogenitales).',
    locationSteps: [
      'Pedir al paciente que <b>cierre el puño suavemente</b>.',
      'Identificar dónde la <b>punta del meñique</b> toca la palma.',
      'El punto se aloja exactamente en ese lugar de contacto, entre el <b>4.º y 5.º metacarpiano</b>.',
      'Confirmar abriendo la mano: el punto queda en el <em>centro de la palma</em>, hacia el lado del meñique.'
    ],
    indications: [
      'Picazón y dolor genital',
      'Uretritis, dificultad para orinar',
      'Palpitaciones con latidos rápidos',
      'Llagas en boca y lengua (aftas)',
      'Calor en las palmas',
      'Prolapso uterino, dolor genital'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida (con precaución — punto sensible)',
      deqi: 'Distensión local intensa'
    },
    combinations: [
      { points: ['C-8', 'R-3'], use: 'Calor del Corazón transmitido al Jiao Inferior' },
      { points: ['C-8', 'B-6'], use: 'Insomnio con palpitaciones por Fuego de Corazón' },
      { points: ['C-8', 'Ren-3'], use: 'Cistitis con dolor uretral' }
    ],
    clinicalNote: 'Máxima clásica: <em>«cuando el Corazón se libera del calor, la orina fluirá»</em>. C-8 es <b>más específico</b> que C-7 para síntomas que combinan agitación mental con trastornos urogenitales (insomnio + cistitis, p. ej.).',
    nameOrigin: {
      chars: [
        { char: '少', pinyin: 'shào', meaning: 'pequeño, menor; nombre del Shào Yīn' },
        { char: '府', pinyin: 'fǔ', meaning: 'palacio, mansión oficial, residencia donde se aloja un dignatario' }
      ],
      explanation: 'El Corazón es el «emperador» del cuerpo (君主 jūn zhǔ), y todo emperador habita un palacio. Shàofǔ nombra la «pequeña residencia» donde el Shén se aloja en su forma más recogida e íntima, en el centro de la palma. La palma cerrada en puño lleva la punta del meñique justo a este punto — imagen del palacio resguardado por las murallas digitales. Como Ying-Manantial y Fuego dentro de Fuego (Punto Raíz), aquí el Shén se manifiesta en su sede más pura.'
    },
    meridian: 'Corazón',
    element: 'Fuego',
    types: ['Ying-Manantial (荥)', 'Punto Fuego'],
    location:
      'En la palma, entre el cuarto y quinto huesos metacarpianos, donde la punta del meñique toca la palma al cerrar el puño.',
    functions: [
      {
        title: 'Fuego dentro del Fuego · Punto Raíz',
        text: 'Punto de Fuego dentro del Fuego (Punto Raíz del elemento): «muy útil y efectivo para todas las afecciones dolorosas y pruriginosas, especialmente de la región genital, así como para la uretritis». Fortalece el Corazón y trata palpitaciones con latidos rápidos.'
      },
      {
        title: 'Aclara Fuego del Corazón · vías urogenitales',
        text: 'Según el Lingshu los Ying-Manantial están indicados para «calor en el cuerpo». Un dicho clásico afirma: «Cuando el corazón se libera del calor, la orina fluirá». C-8 elimina el Fuego del Corazón que se transmite al Intestino Delgado (Taiyang de la mano) y luego a la Vejiga (Taiyang del pie), causando dificultad para orinar, enuresis, picazón o dolor genital. Suelen acompañar: insomnio, disturbios emocionales, sed, llagas en boca y lengua. Aunque también aclara Fuego del Corazón en el jiao superior, Pc-7 y Pc-8 son más indicados para ese fin; la aplicación principal de C-8 es eliminar Calor del jiao inferior.'
      },
      {
        title: 'Regula el qi del Corazón · estancamiento y deficiencia',
        text: 'Segunda acción mayor. El estancamiento de qi en pecho y Corazón (típicamente transmitido desde el Hígado por factores emocionales) se manifiesta con dolor y opresión torácica, suspiros excesivos, temor, incluso qi de ciruela (globus hystericus) — todos clásicamente indicados. La deficiencia de qi del Corazón, tras shock o miedo, da palpitaciones, tristeza y preocupación (deficiencia Corazón-Pulmón) o temor excesivo (deficiencia Corazón-Vesícula).'
      },
      {
        title: 'Trastornos del canal',
        text: 'Indicado en dolor de garganta, lengua rígida, contractura del codo y axila, y especialmente calor en las palmas y contractura y dolor del dedo meñique.'
      },
      {
        title: 'Bao Mai · prolapso uterino',
        text: 'Según el Su Wen, «el bao mai (canal uterino) pertenece al Corazón y está conectado con el útero». Por ello C-8 está indicado para el prolapso uterino.'
      },
      {
        title: 'Diferencial en el canal · C-8 vs. C-7 y C-9',
        text: 'Elige C-8 cuando el Fuego del Corazón desciende al Jiao Inferior (cistitis, prurito o dolor genital, enuresis acompañada de insomnio/aftas) o hay estancamiento torácico y prolapso uterino vía Bao Mai; frente a C-7 (más amplio y nutritivo en insomnio y deficiencia de sangre/yin del Corazón) y C-9 (sangrado agudo en reanimación y congestión cefálica).'
      }
    ]
  },

  'C-7': {
    name: 'Shénmén',
    spanish: 'Puerta del Espíritu',
    chinese: '神門',
    audio: 'assets/audio/points/C-7.mp3',
    clinicalKey: '<b>Shu-Arroyo</b>, <b>Tierra</b> y <b>Yuán-Fuente</b> del Corazón. <em>Punto más importante del cuerpo para tratar el Shen</em>. La «puerta del espíritu»: por aquí se accede directamente al Shen para calmarlo, nutrirlo o despertarlo.',
    locationSteps: [
      'Pedir al paciente que apoye la mano con la <b>palma hacia arriba</b>.',
      'Identificar el <b>pliegue transversal de la muñeca</b>.',
      'Palpar el <b>tendón del flexor cubital del carpo</b> (cordón tenso en el lado cubital del antebrazo, hacia el meñique).',
      'El punto se aloja en el <b>extremo cubital del pliegue</b>, en el lado radial del tendón, contra el <em>hueso pisiforme</em>.'
    ],
    indications: [
      'Insomnio crónico',
      'Ansiedad, miedo, ataques de pánico',
      'Palpitaciones (todas las causas)',
      'Mala memoria, neurastenia',
      'Manía-depresión, epilepsia',
      'Cardiopatías funcionales'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular o oblicua hacia el codo',
      moxa: 'Permitida (3–5 conos pequeños)',
      deqi: 'Distensión local con sensación hacia el meñique'
    },
    combinations: [
      { points: ['C-7', 'B-6'], use: 'Insomnio con deficiencia de sangre' },
      { points: ['C-7', 'Pc-6'], use: 'Ansiedad y palpitaciones' },
      { points: ['C-7', 'VB-34', 'C-1', 'C-4'], use: 'Insomnio, mareos y trastorno mental' }
    ],
    clinicalNote: 'Punto <em>universal</em> para cualquier trastorno del Shen: <b>en deficiencia tonifica</b> (sangre/yin del Corazón para anclar el Shen); <b>en exceso seda</b> (Fuego o Flema-Fuego que agita el Shen). Como Yuán del Corazón, accede al Yuan Qi del soberano.',
    nameOrigin: {
      chars: [
        { char: '神', pinyin: 'shén', meaning: 'espíritu, mente, conciencia, lo divino; lo que reside en el Corazón y anima al ser' },
        { char: '門', pinyin: 'mén', meaning: 'puerta, portal, umbral por donde se entra y se sale' }
      ],
      explanation: 'El Corazón alberga al Shén (espíritu/mente), y Shénmén es la «puerta» por la que el espíritu entra y sale del corazón — el punto de comunicación por excelencia entre el mundo interior del Shén y el cuerpo. Como Yuán-Fuente y Shu-Arroyo del Corazón, este es el portal directo para regular el espíritu, tranquilizarlo cuando está agitado y reabrirle el paso cuando se ha extraviado. Punto más emblemático para el trabajo terapéutico con el Shén.'
    },
    meridian: 'Corazón',
    element: 'Tierra',
    types: ['Shu-Arroyo (输)', 'Yuán-Fuente (原)', 'Punto Tierra'],
    location:
      'En el extremo cubital del pliegue transversal de la muñeca, en el lado radial del tendón del flexor cubital del carpo, próximo al hueso pisiforme.',
    functions: [
      {
        title: 'Punto esencial para enfermedades mentales',
        text: 'El Corazón gobierna el Shen. C-7 suplementa el qi del Corazón y aquieta el Shen, drena el Fuego del Corazón y abre los orificios para potenciar las funciones mentales. Punto esencial en enfermedades mentales. Trata neurastenia con insomnio y pérdida de memoria (deficiencia dual Corazón-Bazo), palpitaciones severas, vejación, ausencia mental, demencia con dolor, manía-abstinencia y epilepsia.'
      },
      {
        title: 'Naturaleza Tierra · Punto Hijo · afinidad Corazón-Bazo',
        text: 'Como punto Tierra del canal del Corazón (en los Cinco Elementos el Fuego genera a la Tierra), C-7 es además el Punto Hijo del meridiano: por eso no solo tonifica y suplementa el Yuán Qi en deficiencia, sino que también seda el exceso de Fuego del Corazón («en exceso, drena al hijo»). Especialmente apto para pacientes con capacidad cardíaca reducida y qi débil, y aún más en enfermedades mentales acompañadas de debilidad gastrointestinal. El Fuego gobierna la mente y la Tierra el Bazo-Estómago, lo que explica la afinidad: C-7 trata enfermedades relacionadas Corazón-Bazo. Combinado con VB-34 (o C-1 con C-4) trata insomnio, mareos y trastorno mental.'
      },
      {
        title: 'Detiene hemorragias · vómito de sangre y epistaxis',
        text: 'Al calmar la mente y asentar el Corazón, C-7 aclara el Corazón y rectifica el qi del Bazo (que controla la sangre). Hacer descender y enfriar la sangre que fluye y aclarar el Fuego del Corazón hace que qi y sangre dejen de fluir a contracorriente: el vómito de sangre y la epistaxis se detienen automáticamente.'
      },
      {
        title: 'Nervio cubital · muñeca',
        text: 'Por su ubicación es efectivo para neuralgia o parálisis del nervio cubital, y para artritis o reumatismo de la articulación de la muñeca.'
      },
      {
        title: 'Deficiencia de yin y sangre del Corazón',
        text: 'Cuando la sangre o el yin del Corazón son deficientes, no pueden nutrir al Corazón ni proveer la base material para anclar el Shen: el Shen pierde su armonía, se vuelve inquieto y agitado, con ansiedad y miedo, mala memoria, trastorno zang inquieto, insomnio y sueño perturbado.'
      },
      {
        title: 'Trastornos de la emoción asociada · alegría',
        text: 'Según Lingshu 14: «Cuando el qi del Corazón es deficiente hay tristeza; cuando hay exceso hay risa incesante». Si el Corazón pierde contacto con su emoción asociada, el paciente cae en risa incesante e inapropiada. Cuando el Fuego del Corazón se descontrola agita al Shen → insomnio severo, hiperactividad mental. Cuando la Flema (o Flema-Fuego) obstruye los orificios → desde insomnio, hablar dormido, desorientación, agitación, hasta demencia, manía, risa desquiciada, comportamiento insultante y epilepsia. En cualquier patrón, C-7 ayuda a restaurar paz y armonía al Shen.'
      },
      {
        title: 'Cuatro tipos de deficiencia del Corazón',
        text: 'El Corazón es único en ser susceptible a los cuatro tipos principales de deficiencia (qi, sangre, yin y yang). Como Shu-Arroyo y Yuán-Fuente del canal, C-7 puede usarse en cualquiera de estas situaciones, especialmente en deficiencia de sangre y de yin. La acción tonificante se potencia y enfoca según las combinaciones.'
      },
      {
        title: 'Palpitaciones · garganta · enuresis por Calor en Vejiga',
        text: 'Indicado en todo tipo de palpitaciones (incluidas palpitaciones por susto y latidos fuertes). Aclara el Calor del canal del Corazón en la garganta (hinchazón, congestión, sequedad, dolor). Por la conexión Corazón → Intestino Delgado → Vejiga Taiyang, trata la enuresis por acumulación de Calor en la Vejiga.'
      },
      {
        title: 'Diferencial en el canal · C-7 vs. C-5, C-6 y C-8',
        text: 'Elige C-7 (Yuán-Fuente y Punto Hijo) como punto universal del Shen, el sueño, la memoria y la deficiencia de sangre/yin del Corazón; frente a C-5 (Luo, superior en arritmias/ritmo, trastornos del habla y la lengua post-ACV y bloqueo emocional sin predominio de insomnio), C-6 (Xi-Hendidura, líder en sudoración nocturna y susto agudo) y C-8 (Fuego descendido a vías urogenitales).'
      }
    ]
  },

  'C-4': {
    name: 'Língdào',
    spanish: 'Camino del Espíritu',
    chinese: '靈道',
    audio: 'assets/audio/points/C-4.mp3',
    clinicalKey: '<b>Jing-Río</b> y <b>Metal</b> del Corazón. Indicado cuando hay <em>enfermedad mental con jadeo o tos</em>. Clásico para <em>pérdida súbita de la voz</em> y «trastorno de inquietud» (neurosis histérica).',
    locationSteps: [
      'Localizar primero <b>C-7</b> (extremo cubital del pliegue de la muñeca, lado radial del tendón del flexor cubital del carpo).',
      'Subir <b>1,5 cun</b> proximal desde C-7 sobre la línea hacia el codo.',
      'Mantener la posición en el <b>lado radial</b> del tendón del flexor cubital del carpo.',
      'Palpar contra el hueso, en una hendidura discreta entre el tendón y la masa muscular.'
    ],
    indications: [
      'Pérdida súbita de la voz',
      'Trastornos de inquietud (neurosis histérica)',
      'Dolor del nervio cubital, parálisis',
      'Contracción del codo y brazo',
      'Sensación de frío profundo en médula',
      'Tristeza y miedo'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular u oblicua hacia el codo',
      moxa: 'Permitida',
      deqi: 'Distensión local hacia el meñique'
    },
    combinations: [
      { points: ['C-4', 'C-7'], use: 'Insomnio, inquietud emocional y neuralgia cubital' },
      { points: ['C-4', 'Ren-23'], use: 'Pérdida de voz aguda' },
      { points: ['C-4', 'C-5'], use: 'Trastorno de inquietud emocional' }
    ],
    clinicalNote: 'Su capacidad para la <em>pérdida repentina de voz</em> refleja su estatus de Jing-Río (el <em>Lingshu</em>: «punza los Jing-Río para cambios en la voz»). El nombre <em>«camino del espíritu»</em> alude a su función de despejar la vía por donde transita el Shen.',
    nameOrigin: {
      chars: [
        { char: '靈', pinyin: 'líng', meaning: 'espíritu, alma, eficacia espiritual; sinónimo refinado de Shén' },
        { char: '道', pinyin: 'dào', meaning: 'camino, vía, ruta; también: el Tao, el principio rector' }
      ],
      explanation: 'Si C-7 (Shénmén) es la «Puerta del Espíritu», Língdào es el «Camino del Espíritu» que conduce hasta esa puerta. El punto se aloja a 1,5 cun proximal a la muñeca, en el trayecto del canal del Corazón donde el qi del espíritu transita hacia su sede. Como Jing-Río, refleja el flujo amplio y profundo del Líng circulando por su vía apropiada. Indicado para trastornos en los que el espíritu ha «perdido su camino»: pérdida súbita de la voz, demencia, inquietud emocional.'
    },
    meridian: 'Corazón',
    element: 'Metal',
    types: ['Jing-Río (经)', 'Punto Metal'],
    location:
      'A 1,5 cun proximal al pliegue de la muñeca, en el lado radial del tendón del flexor cubital del carpo.',
    functions: [
      {
        title: 'Enfermedad del canal con tos o jadeo',
        text: 'Como punto Metal del canal del Corazón se usa cuando hay enfermedad del canal o trastorno mental acompañados de jadeo o tos.'
      },
      {
        title: 'Nervio cubital · combinación con C-7',
        text: 'Siguiendo el curso del canal, C-4 es efectivo para dolor del nervio cubital o parálisis. La sinergia clásica de C-4 junto con C-7 refuerza el efecto sobre el insomnio, la inquietud emocional y los trastornos del nervio cubital.'
      },
      {
        title: '«Camino del Espíritu» · trastorno de inquietud',
        text: 'Su nombre sugiere capacidad para calmar el Shen. Indicado en trastornos de inquietud, tristeza y miedo. El «trastorno inquietud» surge por exceso de pensamiento, preocupación y ansiedad que dañan Corazón, Bazo e Hígado: respuestas emocionales impredecibles, melancolía, comportamiento perturbado, inquietud, insomnio, pérdida de voz e incluso manía (equivalente moderno: neurosis histérica).'
      },
      {
        title: 'Pérdida súbita de la voz',
        text: 'Su capacidad para tratar la pérdida repentina de voz refleja su estatus de Jing-Río: el Lingshu afirma que los puntos Jing-Río deben puncionarse cuando hay cambios en la voz del paciente (excelente junto con Ren-23).'
      },
      {
        title: 'Yin dentro del Yang · tendones, huesos y frío profundo',
        text: 'Según el Lingshu: «cuando la enfermedad está en el yin dentro del yang (tendones y huesos), punza el punto Jing-Río del yin». Esto indica patología en estructuras yin de soporte (tendones, huesos) que funcionan dentro del contexto yang del cuerpo. C-4 está indicado para contracción del codo y el brazo, así como para una sensación de frío intenso profundo en la médula y los huesos.'
      },
      {
        title: 'Diferencial en el canal · C-4 vs. C-5 y C-7',
        text: 'Elige C-4 (Jing-Río Metal) ante pérdida súbita de la voz, cuadro psicoemocional acompañado de tos o jadeo, o contracción/frío profundo de brazo y huesos; frente a C-5 (más potente en rigidez lingual post-ACV y arritmias) y C-7 (base para insomnio crónico y deficiencia de sangre/yin).'
      }
    ]
  },

  'C-3': {
    name: 'Shàohǎi',
    spanish: 'Mar Inferior',
    chinese: '少海',
    audio: 'assets/audio/points/C-3.mp3',
    clinicalKey: '<b>He-Mar</b> y <b>Agua</b> del Corazón. Por su naturaleza Agua dentro de canal Fuego, restaura la <em>interacción Corazón-Riñón</em> (Shao Yin). Principal aplicación clínica: <em>trastornos del miembro superior</em> (codo, brazo, mano).',
    locationSteps: [
      'Pedir al paciente que <b>flexione el codo a 90°</b>.',
      'Identificar el <b>pliegue cubital del codo</b>.',
      'Localizar el <b>extremo cubital</b> del pliegue (el extremo más cercano al cuerpo).',
      'El punto se aloja en una <b>depresión</b> entre el extremo del pliegue y el <em>epicóndilo medial</em> del húmero, formando pareja con ID-8 (al otro lado del olecranon).'
    ],
    indications: [
      'Entumecimiento y temblor del brazo y mano',
      'Dolor del nervio cubital, codo doloroso',
      'Hemiplejía post-ACV (m. superior)',
      'Manía, risa inapropiada, epilepsia',
      'Ojos rojos, dolor de dientes con escalofríos',
      'Lumbago (por correspondencia codo-rodilla)'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Perpendicular, evitar nervio cubital',
      moxa: 'Permitida',
      deqi: 'Distensión irradiada al meñique'
    },
    combinations: [
      { points: ['C-3', 'IG-11'], use: 'Hemiplejía post-ACV (puntura a través)' },
      { points: ['C-3', 'E-44', 'IG-4'], use: 'Congestión sanguínea facial (ojos inyectados)' },
      { points: ['C-3', 'E-33'], use: 'Dolor agudo de manos y brazos' }
    ],
    clinicalNote: 'Para hemiplejía, se <em>punza a través</em> desde C-3 hacia IG-11 para activar simultáneamente los canales yin y yang del brazo. Por la correspondencia <b>codo-rodilla</b>, C-3 trata eficazmente el <em>lumbago</em> que impide agacharse.',
    nameOrigin: {
      chars: [
        { char: '少', pinyin: 'shào', meaning: 'pequeño, menor; nombre del Shào Yīn' },
        { char: '海', pinyin: 'hǎi', meaning: 'mar, gran cuerpo de agua donde confluyen los ríos' }
      ],
      explanation: 'Como He-Mar del canal Shào Yīn del Corazón, Shàohǎi es el «mar pequeño» donde el qi del canal se profundiza y desemboca hacia el interior — en contraparte exacta a su gemelo Yang Xiǎohǎi (ID-8, «Pequeño Mar» del Intestino Delgado, en el otro extremo del codo). Ambos puntos se localizan en el codo, formando una pareja Yin-Yang del nivel Shào. La imagen del «mar» también alude al qi Agua del punto (He-Mar Agua de canal de Fuego), capaz de enfriar al Shén agitado.'
    },
    meridian: 'Corazón',
    element: 'Agua',
    types: ['He-Mar (合)', 'Punto Agua'],
    location:
      'Con el codo flexionado, en el extremo cubital del pliegue del codo, en la depresión entre el pliegue y el epicóndilo medial del húmero.',
    functions: [
      {
        title: 'Calma el Shen · transforma Flema · aclara Calor',
        text: 'Primera área de acción. Indicado en manía y risa, epilepsia, «empuje de la lengua» (la lengua sale repetidamente como la de una serpiente) y mala memoria, así como otras manifestaciones de Flema: vómitos de saliva espumosa y escrófula.'
      },
      {
        title: 'Drena Calor de la cabeza',
        text: 'Como punto Agua de un canal de Fuego, drena el Calor de la cabeza: ojos enrojecidos, erosión e hinchazón de las encías, dolor de dientes acompañado de escalofríos y fiebre. Trata síntomas que surgen del Fuego en la cabeza: cefalea, mareos, náuseas y dolor de garganta. Se combina con E-44 e IG-4 para tratar congestión sanguínea en cabeza o cara (ej. ojos inyectados en sangre).'
      },
      {
        title: 'Trastornos del canal en el miembro superior',
        text: 'Tercera y principal aplicación clínica. Punto importante para entumecimiento y temblor del brazo y la mano, y trastornos del codo. Según el Clásico del Dragón de Jade, indicado para «plenitud en el pecho con agitación del corazón acompañada de entumecimiento y dificultad para levantar el hombro y el brazo».'
      },
      {
        title: 'Atrofia y hemiplejía post-viento',
        text: 'En el tratamiento de la atrofia y hemiplejía tras un ataque de viento se han enfatizado tradicionalmente los puntos Yang Ming («abundante en qi y sangre»), pero la práctica clínica muestra mejores resultados al incluir puntos yin. Por la importancia de C-3 en trastornos de todo el brazo, a menudo se puntura a través de IG-11 en estos cuadros.'
      },
      {
        title: 'Agua dentro del Fuego · Corazón y Riñón',
        text: 'Como punto Agua de un canal de Fuego, trata irregularidades mentales (el Corazón gobierna el Shen) con deficiencia de Riñón: se usa técnica de suplementación para mejores resultados, reflejando la afinidad qi de C-3.'
      },
      {
        title: 'Dolor de brazo · neuralgia cubital · lumbago',
        text: 'Muy efectivo para dolor en manos y brazos, con mejores resultados al combinar E-33 o SJ-3. Trata neuralgia del nervio cubital y enfermedades del codo. Por correspondencia locacional (codo-rodilla), también es un punto efectivo para el lumbago.'
      },
      {
        title: 'Diferencial en el canal · C-3 vs. C-7 e ID-8',
        text: 'Elige C-3 (He-Mar Agua) como el gran punto del miembro superior (temblor, entumecimiento, hemiplejía punturado hacia IG-11), de la Flema que nubla el Shen y de la desarmonía Corazón-Riñón; frente a C-7 (más específico de muñeca, insomnio y nutrición de sangre/yin) e ID-8 (su gemelo Yang al otro lado del codo, más dispersante de Calor del Tai Yang y afectación directa del surco cubital).'
      }
    ]
  },

  'C-5': {
    name: 'Tōnglǐ',
    spanish: 'Comunicación con el Interior',
    chinese: '通里',
    audio: 'assets/audio/points/C-5.mp3',
    clinicalKey: '<b>Luo</b> del Corazón. Su acción distintiva: <em>regular el qi del Corazón para arritmias y palpitaciones</em>, y tratar <em>trastornos de la lengua</em> (rigidez, pérdida de habla por ACV).',
    locationSteps: [
      'Localizar primero <b>C-7</b> en el extremo cubital del pliegue de la muñeca.',
      'Subir <b>1 cun</b> proximal desde C-7 sobre la línea hacia C-3 (codo).',
      'Mantener la posición en el <b>lado radial</b> del tendón del flexor cubital del carpo.',
      'El punto se aloja entre C-7 (muñeca) y C-4 (1,5 cun arriba).'
    ],
    indications: [
      'Palpitaciones, arritmias',
      'Rigidez de lengua, pérdida de voz (post-ACV)',
      'Tartamudeo',
      'Trastornos emocionales (miedo, vejación)',
      'Viento en la cabeza, mareos con ojos rojos',
      'Muñeca dolorida'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local con irradiación al meñique'
    },
    combinations: [
      { points: ['C-5', 'Ren-23'], use: 'Pérdida de voz por ACV' },
      { points: ['C-5', 'C-7'], use: 'Palpitaciones con ansiedad' },
      { points: ['C-5', 'ID-4'], use: 'Pareja Luo-Yuán para regular Corazón-ID' }
    ],
    clinicalNote: 'Máxima clásica: <em>«la lengua es el brote del Corazón»</em>. El ramal Luo de C-5 asciende a la raíz de la lengua, lo que explica su acción distintiva en trastornos del habla. Ideal para <b>secuelas de ACV</b> con disartria.',
    nameOrigin: {
      chars: [
        { char: '通', pinyin: 'tōng', meaning: 'comunicar, pasar a través, conectar, atravesar libremente' },
        { char: '里', pinyin: 'lǐ', meaning: 'interior, dentro; también: aldea, hogar, lugar íntimo' }
      ],
      explanation: 'Como Luo del Corazón, este punto es donde el canal principal emite un ramal que penetra hacia el órgano interior. Tōnglǐ nombra exactamente esta función: «el paso que comunica con el interior». Es por aquí donde la red colateral del Corazón se hunde al órgano y asciende hasta la lengua y los ojos. El nombre subraya su papel como puente entre el canal superficial y la profundidad del zang del soberano — crítico para tratar la lengua («la flor del Corazón») y las emociones del Shén.'
    },
    meridian: 'Corazón',
    element: '—',
    types: ['Luo (络)'],
    location:
      'A 1 cun proximal al pliegue de la muñeca, en el lado radial del tendón del flexor cubital del carpo, sobre la línea C-3 — C-7.',
    functions: [
      {
        title: 'Comunicación canal-zang',
        text: 'Punto de conexión luo desde donde el vaso luo penetra profundamente al zang del Corazón, fortaleciendo la relación canal-zang — de ahí su nombre «Comunicación con el Interior». Dos acciones principales: calmar el Shen y regular el qi del Corazón.'
      },
      {
        title: 'Calma el Shen · trastornos emocionales amplios',
        text: 'C-5 comparte con la mayoría de los Luo yin (P-7, B-4, R-4, Pc-6) la habilidad especial de tratar trastornos psicoemocionales, pero como Luo del propio Corazón es especialmente adecuado y de efecto amplio. Su acción se centra en trastornos emocionales más que en sueño o memoria (donde C-7 es más efectivo). Clásicamente indicado para miedo, agitación, vejación, enojo, tristeza y depresión — atribuidos no solo al Corazón sino a lesión de otros zang fu. Sobre la relación Corazón-miedo: «el pensamiento excesivo genera aprensión, y la aprensión lesiona el corazón; un corazón lesionado genera pérdida de Shen, y la pérdida de Shen genera miedo y temor».'
      },
      {
        title: 'Regula el qi del Corazón · palpitaciones y arritmias',
        text: 'Papel importante en palpitaciones, palpitaciones por susto, palpitaciones del Corazón (las más graves, que pueden sentirse desde el Corazón hasta el ombligo — punto de terminación del canal tendinomuscular) y trastornos del ritmo cardíaco. Como trastorno del latido rítmico, las palpitaciones siempre involucran el qi del Corazón.'
      },
      {
        title: 'Lengua y voz · «la lengua es el brote del Corazón»',
        text: 'El canal luo del Corazón, tras entrar al zang, asciende a la raíz de la lengua. Por ello C-5 es el punto principal para tratar pérdida de voz y rigidez de lengua que afecta el habla — típicamente por trastornos mentales o secuelas de ACV por viento. También indicado para tartamudeo.'
      },
      {
        title: 'Ojos y cabeza · viento en la cabeza',
        text: 'El canal del Corazón se conecta con los tejidos que rodean el ojo, y el luo desde C-5 se extiende hacia el canal del Intestino Delgado (acoplado interior-exteriormente; pareja Luo-Yuán con ID-4). Indicado para viento en la cabeza, cefalea y mareos, frecuentemente con enrojecimiento o dolor de ojos — reflejando desarmonía de ambos canales acoplados.'
      },
      {
        title: 'Diferencial en el canal · C-5 vs. C-7, C-4 y C-6',
        text: 'Elige C-5 (Luo) cuando lideran los trastornos del ritmo cardíaco (arritmias), la rigidez lingual, afasia o tartamudeo y la desregulación emocional diurna; frente a C-7 (sueño, memoria y deficiencia de sangre/yin), C-4 (afonía súbita y tendones/huesos del brazo) y C-6 (sudoración nocturna y crisis aguda por susto).'
      }
    ]
  },

  'C-6': {
    name: 'Yīnxī',
    spanish: 'Grieta del Yin',
    chinese: '陰郄',
    audio: 'assets/audio/points/C-6.mp3',
    clinicalKey: '<b>Xi-Hendidura</b> del Corazón. Su fortaleza distintiva: <em>tratar los fluidos yin del Corazón</em>. Punto esencial para <b>sudoración nocturna</b> por deficiencia de yin o sangre del Corazón.',
    locationSteps: [
      'Localizar primero <b>C-7</b> en el extremo cubital del pliegue de la muñeca.',
      'Subir <b>0,5 cun</b> proximal desde C-7 (la mitad de la distancia a C-5).',
      'Mantener la posición en el <b>lado radial</b> del tendón del flexor cubital del carpo.',
      'El punto se aloja muy próximo al pliegue de la muñeca, entre C-7 y C-5.'
    ],
    indications: [
      'Sudoración nocturna por deficiencia de yin',
      'Sudoración espontánea de origen cardiaco',
      'Susto agudo con palpitaciones',
      'Qi de susto de inversión de contraflujo (síncope por ira/miedo)',
      'Sangrado por Calor en sangre (hematemesis)',
      'Dolor agudo precordial'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida (con precaución)',
      deqi: 'Distensión local'
    },
    combinations: [
      { points: ['C-6', 'R-7'], use: 'Sudoración nocturna por deficiencia de yin' },
      { points: ['C-6', 'IG-4'], use: 'Sudoración profusa (cerrar los poros)' },
      { points: ['C-6', 'C-7'], use: 'Susto agudo con palpitaciones severas' }
    ],
    clinicalNote: 'Máxima del <em>Lecturas Esenciales</em>: «lo que es almacenado por el Corazón internamente es sangre, externamente es emitido como sudor; el sudor es el fluido del Corazón». C-6 controla el <b>«sudor ladrón»</b> nocturno que agrava la deficiencia de yin.',
    nameOrigin: {
      chars: [
        { char: '陰', pinyin: 'yīn', meaning: 'yin — sombrío, interno, frío, profundo, femenino' },
        { char: '郄', pinyin: 'xī', meaning: 'hendidura, grieta, fisura profunda; nombre genérico de los Xi-Hendidura' }
      ],
      explanation: 'Refleja directamente su naturaleza Xi-Hendidura (郄 xī) en un canal yin: el lugar donde el qi y la sangre del canal se hunden profundamente en una «grieta» donde se acumulan y se reservan. El prefijo Yīn enfatiza tanto la afinidad con el aspecto más recogido y profundo del Corazón como su capacidad específica para tratar los fluidos yin del Corazón — indicación clásica para la sudoración nocturna por deficiencia de yin de Corazón.'
    },
    meridian: 'Corazón',
    element: '—',
    types: ['Xi-Hendidura (郄)'],
    location:
      'A 0,5 cun proximal al pliegue de la muñeca, en el lado radial del tendón del flexor cubital del carpo, sobre la línea C-3 — C-7.',
    functions: [
      {
        title: 'Naturaleza Xi-Hendidura yin',
        text: 'Los Xi-Hendidura son donde el qi y la sangre se reúnen profundamente. Indicados en condiciones agudas y dolor; los Xi de canales yin tienen acción adicional sobre trastornos de la sangre.'
      },
      {
        title: 'Dolor del Corazón por estasis · hemorragias por Calor',
        text: 'Indicado en dolor de Corazón por estasis de sangre y trastornos hemorrágicos por Calor que agita la sangre. En estos dos aspectos, Pc-4 (Xi del Pericardio) es clínicamente más importante: el dolor agudo severo por estasis que amenaza el Corazón se trata con el Pericardio, el «protector» del Corazón. Lingshu: «El Corazón es el gran maestro de los cinco zang y seis fu y la residencia del espíritu-esencia. Si el Corazón es lesionado, el espíritu partirá; si el espíritu parte, la persona morirá, por tanto el qi patogénico que ataca al Corazón será desviado para residir en el Pericardio».'
      },
      {
        title: 'Fluidos yin del Corazón · sudoración nocturna (acción principal)',
        text: 'Fortaleza distintiva de C-6: tratar los fluidos yin del Corazón. Lecturas Esenciales de la Tradición Médica: «Lo que es almacenado por el Corazón internamente es sangre, externamente es emitido como sudor; el sudor es el fluido del Corazón». Por esta relación entre sangre del Corazón y sudoración, y la capacidad del Xi yin de armonizar la sangre, C-6 es punto esencial para sudoración nocturna por deficiencia de yin o sangre del Corazón.'
      },
      {
        title: 'Mecánica del «sudor ladrón»',
        text: 'La noche es el tiempo de máximo yin; durante el sueño el qi defensivo entra profundamente al yin para nutrirse. Si el yin es deficiente, no puede atraerlo y retenerlo: el calor por deficiencia flota al exterior y fuerza la salida de fluidos como sudor. Alternativamente, si la sangre del Corazón es deficiente, el equilibrio qi-sangre se altera y el qi flota a la superficie causando sudoración nocturna (con sensaciones de calor menos intensas que la deficiencia de yin). Controlarla es prioridad: el «sudor ladrón» contiene nutriente yin y agrava la deficiencia. C-6 también se aplica en sudoración nocturna por Calor-Humedad, deficiencia de Bazo con retención de humedad, patógeno semi-interior/semi-exterior y desarmonía qi-defensivo / qi-nutritivo.'
      },
      {
        title: 'Susto agudo · inversión por contraflujo',
        text: 'Como Xi del Corazón calma y tranquiliza al Corazón en agudo: susto agudo con o sin palpitaciones. Específicamente indicado para «qi de susto de inversión de contraflujo»: pérdida de conciencia (patrón de inversión) cuando la ira severa deprime el qi, o el susto y miedo lo descienden rápida y violentamente.'
      },
      {
        title: 'Diferencial en el canal · C-6 vs. C-7, C-5 y Pc-4',
        text: 'Elige C-6 (Xi-Hendidura) como primera opción en sudoración nocturna («sudor ladrón», especialmente junto con R-7 o ID-3), susto agudo y hematemesis por Calor en sangre; frente a Pc-4 (superior en dolor anginoso agudo severo por estasis precordial), C-7 (insomnio crónico) y C-5 (arritmias y trastornos del habla/lengua).'
      }
    ]
  },

  /* ====================== INTESTINO DELGADO ====================== */

  'ID-1': {
    name: 'Shàozé',
    spanish: 'Pequeño Pantano',
    chinese: '少澤',
    audio: 'assets/audio/points/ID-1.mp3',
    clinicalKey: '<b>Jing-Pozo</b> y <b>Metal</b> del ID. Distal en el ángulo ungueal <em>cubital</em> del <b>meñique</b>. Indicación cardinal: <em>insuficiencia de lactancia</em> y mastitis aguda.',
    locationSteps: [
      'Pedir al paciente que apoye la mano con la <b>palma hacia arriba</b>.',
      'Identificar la <b>esquina cubital</b> de la uña del meñique (lado externo, alejado del anular).',
      'A <b>0,1 cun</b> (≈1 mm) hacia <em>proximal</em> y hacia el lado cubital de esa esquina.',
      'El punto se aloja en la transición entre <b>matriz ungueal y piel</b>.'
    ],
    indications: [
      'Insuficiencia de lactancia (agalactia)',
      'Mastitis aguda, absceso mamario',
      'Pérdida de conciencia, coma',
      'Dolor de garganta agudo, amigdalitis',
      'Tinnitus, sordera súbita',
      'Ojos rojos, dolor ocular'
    ],
    technique: {
      depth: '0,1–0,2 cun (superficial)',
      direction: 'Oblicua hacia proximal o sangrado',
      moxa: 'Rara vez',
      deqi: 'Dolor agudo local'
    },
    combinations: [
      { points: ['ID-1', 'E-18'], use: 'Insuficiencia de lactancia' },
      { points: ['ID-1', 'VB-21'], use: 'Mastitis aguda' },
      { points: ['ID-1', 'DU-26', 'Pc-9'], use: 'Reanimación' }
    ],
    clinicalNote: 'Función más específica y famosa: <em>promover la lactancia</em>. El canal del ID tiene conexión energética con las mamas y el Corazón (acoplado) gobierna la sangre que forma la leche. El sangrado libera el <em>«estancamiento por ataduras»</em> (Wang Yu-Yi) que impide el flujo de leche.',
    nameOrigin: {
      chars: [
        { char: '少', pinyin: 'shào', meaning: 'pequeño, menor, joven' },
        { char: '澤', pinyin: 'zé', meaning: 'pantano, marisma, charca rica en humedad' }
      ],
      explanation: 'Shào marca el extremo distal del canal del Intestino Delgado en la punta del meñique — donde el qi aún es «pequeño» y naciente. Zé alude al pantano: aquí brota el qi del canal como agua que comienza a humedecer un terreno. Clínicamente refleja su capacidad para promover los fluidos corporales — sobre todo la leche materna en los conductos mamarios «secos», su indicación más famosa.'
    },
    meridian: 'Intestino Delgado',
    element: 'Metal',
    types: ['Jing-Pozo (井)', 'Punto Metal'],
    location:
      'En el ángulo ungueal cubital del dedo meñique, a 0,1 cun de la esquina de la uña.',
    functions: [
      {
        title: 'Naturaleza Jing-Pozo · Metal sobre Fuego',
        text: 'Como Jing-Pozo tiene la capacidad más potente y rápida para tratar el extremo opuesto del canal (cabeza y órganos de los sentidos) y para restaurar la conciencia; trata además la «plenitud bajo el Corazón». Como punto Metal en canal de Fuego, el Fuego controla al Metal: esta relación dinámica, junto con la naturaleza descendente y purificadora del Metal, le confiere una capacidad especial para aclarar el Calor y «abrir» bloqueos agudos, particularmente los relacionados con la secreción de fluidos (como la leche materna).'
      },
      {
        title: 'Promueve la lactancia · beneficia las mamas (acción principal)',
        text: 'Función más famosa y específica de ID-1. La leche se forma de Sangre y qi: el Corazón (acoplado con el ID) gobierna la sangre, y el canal del ID tiene conexión energética con el pecho y las mamas. La insuficiencia de lactancia o la mastitis aguda suelen deberse a estancamiento de qi que impide el flujo de leche, o a Calor que obstruye los conductos. ID-1 desbloquea vigorosamente los canales de la mama y estimula la secreción. El Dr. Wang Yu-Yi describe esta acción como «abrir ataduras», liberando el estancamiento por emociones reprimidas (ira, resentimiento) que bloquean el pecho. Indicado en agalactia (estancamiento o deficiencia de sangre), mastitis aguda, absceso mamario y dolor/hinchazón de los senos.'
      },
      {
        title: 'Aclara Calor · beneficia los orificios (ojos, oídos, garganta)',
        text: 'El canal del ID (Tai Yang) asciende por el cuello a la mejilla, entra en el oído y se conecta con los cantos del ojo. El Viento-Calor o el Fuego del Corazón que asciende causa inflamación aguda en estos orificios. Como Jing-Pozo distal, ID-1 «tira» del Calor hacia abajo. Indicado en dolor de garganta agudo y amigdalitis, ojos enrojecidos y dolorosos, pterigión, tinnitus y sordera aguda, epistaxis y dolor de lengua.'
      },
      {
        title: 'Reanima · restaura la conciencia',
        text: 'Como todo Jing-Pozo, se usa en emergencias para abrir los orificios y despertar el Shen. La estimulación fuerte o el sangrado rompen el bloqueo de Flema o Calor que obstruye la conciencia, reactivando la circulación de qi y sangre hacia cerebro y Corazón. Indicado en pérdida de conciencia, coma (combinar con DU-26 y Pc-9), desmayo, epilepsia y manía.'
      },
      {
        title: 'Activa el canal · dedo meñique',
        text: 'Como punto local, mueve qi y sangre en el extremo del canal tratando el estancamiento local. Indicado en dolor, entumecimiento o frío en el dedo meñique.'
      },
      {
        title: 'Diferencial en el canal · ID-1 vs. ID-2 e ID-3',
        text: 'ID-1 (Jing-Pozo + sangrado) es insustituible para lactancia insuficiente, mastitis aguda y reanimación de urgencia; frente a ID-2 (Ying-Manantial Agua, mejor en otitis, parotiditis o fiebre Tai Yang sin necesidad de sangrado) e ID-3 (Shu-Arroyo y llave del Du Mai, líder en columna, cuello y epilepsia).'
      }
    ]
  },

  'ID-2': {
    name: 'Qiángǔ',
    spanish: 'Valle Anterior',
    chinese: '前谷',
    audio: 'assets/audio/points/ID-2.mp3',
    clinicalKey: '<b>Ying-Manantial</b> y <b>Agua</b> del ID. <em>Agua que controla el Fuego Ministerial</em> del Tai Yang. Pareja topográfica con ID-3 («Valle anterior» / «Arroyo posterior» del nudillo del meñique).',
    locationSteps: [
      'Pedir al paciente que cierre ligeramente el puño.',
      'Identificar la <b>articulación metacarpofalángica del meñique</b> (el nudillo).',
      'Deslizar el dedo desde el nudillo hacia la <em>punta del dedo</em>: cae en una depresión distal al nudillo.',
      'El punto queda en el <b>borde cubital</b>, en la <em>unión piel roja-blanca</em>.'
    ],
    indications: [
      'Dolor de oído agudo, otitis',
      'Tinnitus y sordera súbita',
      'Dolor de garganta, amigdalitis',
      'Parotiditis (paperas)',
      'Cefalea temporal (migraña)',
      'Fiebre y escalofríos alternados'
    ],
    technique: {
      depth: '0,2–0,3 cun',
      direction: 'Perpendicular u oblicua',
      moxa: 'Permitida (con precaución)',
      deqi: 'Distensión local'
    },
    combinations: [
      { points: ['ID-2', 'SJ-3'], use: 'Sordera súbita por Fuego Shao Yang' },
      { points: ['ID-2', 'P-10'], use: 'Dolor de garganta agudo' },
      { points: ['ID-2', 'VB-2'], use: 'Otitis aguda con fiebre' }
    ],
    clinicalNote: 'La <em>sensibilidad entre ID-2 e ID-3</em> al palpar (Wang Yu-Yi) sugiere <b>estancamiento Shao Yang</b> con manifestaciones auditivas. Punto distal de primera línea para inflamaciones del oído agudas con Calor.',
    nameOrigin: {
      chars: [
        { char: '前', pinyin: 'qián', meaning: 'anterior, delante, hacia adelante' },
        { char: '谷', pinyin: 'gǔ', meaning: 'valle, cañón entre dos elevaciones' }
      ],
      explanation: 'Topográfico: el punto se aloja en el «valle» (depresión) anterior a la articulación metacarpofalángica del meñique, en la unión piel roja-blanca. Forma pareja con Hòuxī (ID-3, «Arroyo Posterior»): los dos puntos topográficamente simétricos a uno y otro lado del nudillo del meñique — valle anterior, arroyo posterior.'
    },
    meridian: 'Intestino Delgado',
    element: 'Agua',
    types: ['Ying-Manantial (荥)', 'Punto Agua'],
    location:
      'En el borde cubital del dedo meñique, en la depresión justo distal a la articulación metacarpofalángica, en la unión de la piel dorsal y palmar.',
    functions: [
      {
        title: 'Agua sobre Fuego · regulador térmico del Tai Yang',
        text: 'Como Ying-Manantial aclara el Calor del canal y del órgano («calor en el cuerpo» y cambios en la complexión). Como punto Agua en canal de Fuego, el Agua controla al Fuego: esta relación intrínseca le confiere capacidad para someter el Fuego excesivo dentro del Tai Yang y de su pareja interna (Corazón), actuando como un potente regulador térmico que enfría la inflamación aguda en el recorrido del canal.'
      },
      {
        title: 'Aclara Calor del Jiao Superior · orificios sensoriales',
        text: 'El canal del ID asciende por cuello, mejilla y oído, conectándose con el ojo. Cuando el Fuego del ID (o del Corazón) asciende, o cuando el Viento-Calor externo invade el Tai Yang, hay inflamación aguda en los orificios. ID-2 drena este Calor hacia abajo. Indicado en dolor de garganta agudo y parotiditis (paperas), ojos enrojecidos y dolorosos por Fuego, tinnitus y dolor de oído, epistaxis por Calor que fuerza la sangre.'
      },
      {
        title: 'Expulsa Viento-Calor · enfermedades febriles',
        text: 'El sistema Tai Yang (ID y Vejiga) es la capa más externa del cuerpo y la primera atacada por patógenos externos. Eficaz para expulsar Viento-Calor de la superficie. Indicado en enfermedades febriles, especialmente con ausencia de sudoración o agitación, y fiebre y escalofríos alternados (la sensibilidad entre ID-2 e ID-3 al palpar, según Wang Yu-Yi, sugiere estancamiento Shao Yang con síntomas auditivos). En el registro clásico (Deadman) apoya también de forma secundaria la insuficiencia de lactancia cuando acompaña Calor.'
      },
      {
        title: 'Activa el canal · dedo meñique',
        text: 'Como punto local promueve la circulación de qi y sangre en el extremo distal del canal. Indicado en dolor y entumecimiento de los dedos, especialmente el meñique.'
      },
      {
        title: 'Diferencial en el canal · ID-2 vs. ID-1, ID-3 e ID-5',
        text: 'Elige ID-2 (Ying-Manantial Agua) cuando predomina Calor agudo o Viento-Calor en oídos (combinar con SJ-3 o VB-2), garganta (con P-10), parótidas y enfermedades febriles; frente a ID-1 (lactancia/mastitis y reanimación por sangrado), ID-3 (columna, tortícolis y Du Mai) e ID-5 (Calor-Fuego más profundo en cuello, mandíbula, dientes y muñeca cubital).'
      }
    ]
  },

  'ID-3': {
    name: 'Hòuxī',
    spanish: 'Arroyo Posterior',
    chinese: '後溪',
    audio: 'assets/audio/points/ID-3.mp3',
    clinicalKey: '<b>Shu-Arroyo</b>, <b>Madera</b> y <em>Confluente del Du Mài</em>. <b>Llave del Mar del Yang</b>: regula toda la columna y el cerebro. Pareja clásica con V-62 para dolor de espalda, cuello y ciática.',
    locationSteps: [
      'Pedir al paciente que <b>cierre el puño suavemente</b>.',
      'Identificar el <b>pliegue palmar distal</b> al cerrar el puño: termina en una marca en el borde cubital de la mano.',
      'El punto se aloja en el <b>extremo cubital de ese pliegue</b>, en la depresión proximal a la cabeza del 5.º metacarpiano.',
      'En la <em>unión piel roja-blanca</em> del borde cubital de la mano.'
    ],
    indications: [
      'Rigidez y dolor agudo de cuello (tortícolis)',
      'Dolor lumbar agudo, rigidez espinal',
      'Dolor de hombro y escápula',
      'Resfriado común en fase Tai Yang',
      'Epilepsia (especialmente diurna)',
      'Ojos rojos, tinnitus, sordera'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Perpendicular hacia IG-4 (a través de la mano)',
      moxa: 'Permitida',
      deqi: 'Distensión intensa irradiada a todo el brazo'
    },
    combinations: [
      { points: ['ID-3', 'V-62'], use: 'Pareja Du Mai + Yang Qiao — dolor de espalda y columna' },
      { points: ['ID-3', 'V-10'], use: 'Tortícolis agudo' },
      { points: ['ID-3', 'DU-14'], use: 'Epilepsia, agitación por Calor en Du Mai' }
    ],
    clinicalNote: '<b>Punto distal más importante para tortícolis agudo</b>: con estimulación fuerte mientras el paciente intenta mover el cuello suavemente, la rigidez se libera en minutos. Como confluente del Du Mai, accede a toda la columna desde la mano.',
    nameOrigin: {
      chars: [
        { char: '後', pinyin: 'hòu', meaning: 'posterior, atrás, lo que sigue' },
        { char: '溪', pinyin: 'xī', meaning: 'arroyo, riachuelo de montaña' }
      ],
      explanation: 'Pareja simétrica de Qiángǔ (ID-2): el «arroyo posterior» a la cabeza del 5º metacarpiano. Al cerrar el puño, el pliegue palmar distal se profundiza terminando en este surco — un «arroyo» anatómico real. Como Shu-Arroyo y Confluente del Du Mài, refleja su capacidad para conectar el canal del Intestino Delgado con el «río mayor» del Yang dorsal: el cauce posterior por donde fluye el Yang Qi de la espalda.'
    },
    meridian: 'Intestino Delgado',
    element: 'Madera',
    types: ['Shu-Arroyo (输)', 'Punto Madera', 'Confluente del Du Mai'],
    location:
      'En el borde cubital de la mano, en la depresión proximal a la cabeza del quinto metacarpiano, en la unión de la piel dorsal y palmar. Coincide con el extremo del pliegue palmar distal al cerrar el puño.',
    functions: [
      {
        title: 'Llave del Du Mai · Punto Madre · gobierna el Yang sistémico',
        text: 'Su clasificación más potente. El Du Mai («Mar del Yang») gobierna todo el qi Yang del cuerpo y recorre la columna vertebral hasta el cerebro. ID-3 es la llave que abre el Vaso Gobernador, permitiéndole regular el Yang Qi sistémico, tratar la columna y afectar directamente al cerebro y al Shen. Como Shu-Arroyo donde se reúne el Wei Qi y como punto Madera (Punto Madre del canal: Madera genera Fuego), añade capacidad de tonificación intrínseca sobre el canal para mover qi y sangre.'
      },
      {
        title: 'Beneficia occipucio, cuello y espalda (acción principal)',
        text: 'Función más famosa. El canal del ID recorre escápula y cuello, conectándose con el canal de la Vejiga (Tai Yang del pie) y el Du Mai en la zona cervical y occipital. Al «abrir» el Du Mai y activar el Tai Yang, ID-3 moviliza vigorosamente qi y Yang a lo largo de toda la columna. Indicado en rigidez y dolor agudo de cuello y occipucio (tortícolis · punto distal principal cuando impide girar la cabeza), dolor lumbar agudo y rigidez de la columna, dolor de hombro y escápula.'
      },
      {
        title: 'Expulsa Viento del Tai Yang · libera el exterior',
        text: 'El Tai Yang es la primera defensa contra patógenos externos. Como Shu-Arroyo (reúne el Wei Qi) y Madera (Viento), expulsa el Viento patógeno (Frío o Calor) que invade el exterior, activa la superficie y promueve la sudoración. Indicado en resfriado común, fiebre y escalofríos del síndrome Tai Yang (especialmente con rigidez nucal y cefalea occipital) y urticaria.'
      },
      {
        title: 'Calma el Shen · epilepsia y manía',
        text: 'El canal se conecta internamente con el Corazón y, vía Du Mai, entra al cerebro. Doble acción: aclara Calor del Corazón (que agita al Shen) y desobstruye el Du Mai para «despertar» el cerebro y calmar el Viento interno. Indicado en epilepsia (combinado con DU-14 en agitación por Calor en Du Mai, o con V-62 para tratar día y noche) y manía/locura.'
      },
      {
        title: 'Combinación clásica ID-3 + V-62 · sudoración nocturna y malaria',
        text: 'Una de las ocho parejas de los Vasos Extraordinarios. ID-3 abre el Du Mai (gobierna Yang, espalda, columna); V-62 abre el Yang Qiao Mai (gobierna movilidad, lado lateral, ojos). Juntos activan todo el aspecto Yang y posterior del cuerpo: pareja suprema para dolor de espalda, cuello, columna, ciática, epilepsia y problemas del sistema nervioso. Deadman destaca además dos usos clásicos clave de ID-3: la sudoración nocturna (combinado con C-6) y la malaria/fiebre alternante por regular la frontera entre Tai Yang y Shao Yang.'
      },
      {
        title: 'Beneficia orificios · ojos y oídos',
        text: 'El canal recorre mejilla y entra en oído y ojo. El Calor del ID puede ascender y bloquear estos orificios. Indicado en ojos rojos y dolorosos, tinnitus y sordera.'
      },
      {
        title: 'Diferencial en el canal · ID-3 vs. ID-6 e ID-7',
        text: 'ID-3 (llave del Du Mai) domina el eje central posterior completo (columna, occipucio, tortícolis, epilepsia y síndrome Tai Yang); frente a ID-6 (Xi-Hendidura, más focalizado en hombro congelado, dolor agudo localizado y vista cansada del anciano) e ID-7 (Luo, más orientado a ansiedad y trastornos emocionales vía Corazón y a la debilidad para cerrar el puño).'
      }
    ]
  },

  'ID-5': {
    name: 'Yánggǔ',
    spanish: 'Valle Yang',
    chinese: '陽谷',
    audio: 'assets/audio/points/ID-5.mp3',
    clinicalKey: '<b>Jing-Río</b>, <b>Fuego</b> y <em>Punto Raíz</em> del ID — Fuego dentro de Fuego. Drena potentemente el Fuego del Tai Yang que asciende a cabeza, cuello y mandíbula.',
    locationSteps: [
      'Pedir al paciente que apoye la mano con el <b>borde cubital</b> de la muñeca hacia arriba.',
      'Identificar la <b>apófisis estiloides del cúbito</b> (la prominencia ósea grande en el lado del meñique).',
      'Localizar el <b>hueso piramidal</b> (justo distal a la estiloides).',
      'El punto se aloja en la <b>depresión profunda</b> entre ambos huesos, sobre el pliegue de la muñeca dorsal.'
    ],
    indications: [
      'Hinchazón de cuello y región submandibular',
      'Odontalgia (mandíbula inferior y superior)',
      'Tinnitus y sordera por Fuego',
      'Manía y locura por Fuego',
      'Dolor de muñeca (lado cubital)',
      'Dolor de hombro y cuello'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular en la hendidura ósea',
      moxa: 'Permitida',
      deqi: 'Distensión local con irradiación al meñique'
    },
    combinations: [
      { points: ['ID-5', 'IG-5'], use: 'Dolor de muñeca dorsal' },
      { points: ['ID-5', 'VB-12'], use: 'Hinchazón submandibular (paperas)' },
      { points: ['ID-5', 'IG-11'], use: 'Fuego Yang Ming + Tai Yang con dolor facial' }
    ],
    clinicalNote: 'Como punto local, esencial para <b>tenosinovitis</b> del extensor cubital del carpo y dolor de muñeca cubital. Como punto distal, drena Fuego desde el Tai Yang con eficacia particular para <em>paperas</em>.',
    nameOrigin: {
      chars: [
        { char: '陽', pinyin: 'yáng', meaning: 'yang — dorsal, soleado, ascendente; lado luminoso' },
        { char: '谷', pinyin: 'gǔ', meaning: 'valle, cañón entre prominencias óseas' }
      ],
      explanation: 'El punto se aloja en la depresión profunda entre la apófisis estiloides del cúbito y el hueso piramidal, en la cara dorsal (Yang) y cubital de la muñeca — un auténtico valle entre dos prominencias óseas en el lado Yang. Como Jing-Río y Punto Fuego dentro del canal de Fuego, Yánggǔ es el Punto Raíz (Ben): el valle donde el Fuego puro del Tai Yang se asienta y desde donde irradia su capacidad antiinflamatoria.'
    },
    meridian: 'Intestino Delgado',
    element: 'Fuego',
    types: ['Jing-Río (经)', 'Punto Fuego', 'Punto Raíz (Ben)'],
    location:
      'En el borde cubital de la muñeca, en la depresión entre la apófisis estiloides del cúbito y el hueso piramidal.',
    functions: [
      {
        title: 'Punto Raíz (Ben) · Fuego dentro del Fuego',
        text: 'Como Jing-Río el qi fluye amplio, profundo y fuerte como un río caudaloso: potente para movilizar qi y sangre, tratar dolor articular (muñeca) y, según los clásicos, tratar enfermedades de la voz, tos y sensaciones alternantes de frío y calor. Como Fuego en canal de Fuego es el punto Raíz (Ben), resuena con la naturaleza elemental más pura del canal y posee capacidad excepcional para aclarar Calor y Fuego del Tai Yang y de su pareja interna (Corazón).'
      },
      {
        title: 'Aclara Calor · reduce hinchazón de cabeza, cuello y mandíbula (acción principal)',
        text: 'Función central como Fuego del Tai Yang. El canal recorre cuello, mejilla y oído. Cuando el Fuego asciende causa inflamación aguda y dolor. ID-5, al ser punto Fuego, regula directamente el Calor en el canal drenando el Fuego excesivo. Indicado en hinchazón de cuello y región submandibular (ganglios y tejidos por Fuego-Tóxico o Viento-Calor), dolor de muelas (mandíbula superior e inferior) por Calor que irradia, tinnitus y sordera por Calor que bloquea los oídos.'
      },
      {
        title: 'Calma el Shen',
        text: 'El ID está acoplado internamente con el Corazón (Fuego): el Fuego del ID puede transmitirse al Corazón y agitar al Shen. Al aclarar el Fuego del Tai Yang, ID-5 enfría el sistema y calma la agitación mental. Indicado en manía y locura por Fuego que perturba el Shen.'
      },
      {
        title: 'Activa el canal · muñeca y brazo',
        text: 'Como Jing-Río en la muñeca tiene fuerte acción local para desobstruir el estancamiento de qi y sangre en la articulación y a lo largo del canal. Indicado en dolor y debilidad en la muñeca (lado cubital, incluida tenosinovitis del extensor cubital del carpo; combinar con IG-5), dolor en brazo, codo y hombro a lo largo del Tai Yang.'
      },
      {
        title: 'Diferencial en el canal · ID-5 vs. ID-4, ID-6 e ID-2',
        text: 'ID-5 (Jing-Río Fuego Raíz) destaca en hinchazón febril o inflamatoria de cuello, mandíbula y parótidas (paperas con VB-12), odontalgia y dolor dorsal-cubital de muñeca; frente a ID-4 (Yuán-Fuente, específico para ictericia y Humedad-Calor de Hígado-VB), ID-6 (Xi-Hendidura para hombro agudo y visión senil) e ID-2 (Ying-Manantial distal más centrado en oído agudo y fiebre inicial).'
      }
    ]
  },

  'ID-8': {
    name: 'Xiǎohǎi',
    spanish: 'Pequeño Mar',
    chinese: '小海',
    audio: 'assets/audio/points/ID-8.mp3',
    clinicalKey: '<b>He-Mar</b>, <b>Tierra</b> y <em>Punto Hijo</em> del ID. Sedación principal del canal: drena Fuego del Corazón acoplado. Punto local sobre el <em>nervio cubital</em> («hueso de la risa»).',
    locationSteps: [
      'Pedir al paciente que <b>flexione el codo</b>.',
      'Identificar el <b>olécranon</b> (la punta del codo) y el <b>epicóndilo medial</b> del húmero (la prominencia ósea interna).',
      'El punto se aloja en la <b>depresión profunda</b> entre ambos huesos.',
      'Palpar el <em>nervio cubital</em> como un cordón rodante — el punto está sobre él, en el fondo del surco.'
    ],
    indications: [
      'Epilepsia (especialmente diurna)',
      'Manía y agitación',
      'Dolor de encías e inflamación',
      'Dolor del codo, neuralgia cubital',
      'Dolor de hombro y cuello',
      'Hinchazón cervical y submandibular'
    ],
    technique: {
      depth: '0,3–0,5 cun (⚠ cuidado con el nervio)',
      direction: 'Perpendicular suave',
      moxa: 'Permitida (preferible sobre aguja por proximidad nerviosa)',
      deqi: 'Sensación eléctrica irradiada al meñique (característica)'
    },
    combinations: [
      { points: ['ID-8', 'C-3'], use: 'Pareja Shao del codo — epilepsia, dolor cubital' },
      { points: ['ID-8', 'DU-14'], use: 'Calor del Corazón con agitación' },
      { points: ['ID-8', 'IG-11'], use: 'Codo doloroso con inflamación' }
    ],
    clinicalNote: 'Por la proximidad al nervio cubital, la <em>sensación eléctrica irradiada al meñique</em> es signo clásico de buena puntura. Manipular con cuidado para evitar lesión nerviosa — estimulación breve y suave.',
    nameOrigin: {
      chars: [
        { char: '小', pinyin: 'xiǎo', meaning: 'pequeño; también: el nombre del propio órgano Intestino Delgado (Xiǎocháng)' },
        { char: '海', pinyin: 'hǎi', meaning: 'mar, gran cuerpo de agua donde confluyen los ríos' }
      ],
      explanation: 'Como He-Mar del canal Xiǎocháng (Intestino Delgado), Xiǎohǎi nombra literalmente el «mar del pequeño» — el lugar donde el qi del canal se profundiza y «desemboca» hacia su órgano. Forma pareja exacta con Shàohǎi (C-3, «Mar Inferior»): ambos He-Mar de los canales Shao del codo, gemelos Yin/Yang colocados a uno y otro lado del olecranon — dos mares del mismo nivel energético que se reflejan a través de la articulación.'
    },
    meridian: 'Intestino Delgado',
    element: 'Tierra',
    types: ['He-Mar (合)', 'Punto Tierra', 'Punto Hijo'],
    location:
      'En el codo, en la depresión entre el olécranon del cúbito y el epicóndilo medial del húmero. Coloquialmente «hueso de la risa»; el punto se sitúa directamente sobre el nervio cubital en el surco epitrocleo-olecraniano.',
    functions: [
      {
        title: 'Tierra dentro del Fuego · Punto Hijo de sedación',
        text: 'Los He-Mar son maestros para tratar contraflujo de qi y enfermedades de las vísceras Fu; además el canal del ID se conecta internamente con el Corazón. Como Tierra en canal de Fuego (Fuego genera Tierra) ID-8 es el punto Hijo: «en exceso, drena al hijo» — es el punto principal de sedación del canal, con capacidad potente para drenar el exceso de Fuego y Calor del ID y, por extensión, del Corazón.'
      },
      {
        title: 'Aclara Calor del Corazón · calma el Shen',
        text: 'El ID y el Corazón están acoplados interior-exterior y ambos son Fuego. Cuando el Fuego del Corazón es excesivo agita al Shen (ansiedad, manía, epilepsia) y puede descender al ID. ID-8 actúa como válvula de liberación para el exceso de Calor del sistema. Indicado en epilepsia por Viento-Flema/Calor (calmar Shen y aclarar Calor que agita el Viento interno, especialmente convulsiones diurnas), manía y agitación, dolor e hinchazón de encías por Calor que asciende a la boca.'
      },
      {
        title: 'Activa el canal · codo y nervio cubital',
        text: 'Como He-Mar en el codo, fuerte acción local. El Tai Yang recorre el aspecto posterior del brazo y el hombro; el dolor aquí suele deberse a Viento-Frío-Humedad (síndrome Bi) o trauma. Estimular ID-8 moviliza vigorosamente el qi en la articulación del codo y el nervio cubital. Indicado en dolor e hinchazón del codo (especialmente afectaciones del nervio cubital), dolor de hombro, escápula y cuello.'
      },
      {
        title: 'Resuelve Flema-Calor y Humedad-Calor · acumulaciones cervicales',
        text: 'Como Tierra tiene influencia sobre la Humedad (Tierra controla Humedad). El canal recorre cuello y axila, zonas propensas a nódulos por Flema-Fuego o Humedad-Calor (escrófula, paperas). Dispersa estas acumulaciones aclarando el Calor y transformando la Humedad. Indicado en hinchazón de mejillas (paperas), nódulos cervicales e hinchazón axilar.'
      },
      {
        title: 'Diferencial en el canal · ID-8 vs. C-3 e ID-5',
        text: 'ID-8 (He-Mar Tierra Hijo) es el punto principal de sedación del ID para drenar Fuego del Corazón/ID (epilepsia, encías, nódulos cervicales) y tratar directamente el surco del nervio cubital («hueso de la risa»); frente a C-3 (su gemelo Yin al otro lado del codo, más enfocado en hemiplejía, temblor y eje Corazón-Riñón) e ID-5 (muñeca, mandíbula y cuello).'
      }
    ]
  },

  'ID-7': {
    name: 'Zhīzhèng',
    spanish: 'Rama de la Corrección',
    chinese: '支正',
    audio: 'assets/audio/points/ID-7.mp3',
    clinicalKey: '<b>Luo</b> del ID — conecta con el Corazón. Por esta conexión, su acción distintiva es <em>calmar el Shen</em> a través del canal yang acoplado (en lugar de tratar directamente el zang).',
    locationSteps: [
      'Localizar primero <b>ID-5</b> (depresión cubital de la muñeca) e <b>ID-8</b> (entre el olécranon y el epicóndilo medial del codo).',
      'La línea entre ambos mide <b>12 cun</b>. Medir <b>5 cun</b> desde ID-5 hacia el codo.',
      'Alternativa: punto medio entre ID-5 e ID-8 menos 1 cun hacia la muñeca.',
      'El punto se aloja sobre el <b>borde cubital del antebrazo</b>, junto al borde posterior del cúbito.'
    ],
    indications: [
      'Manía-depresión, ansiedad y miedo',
      'Inquietud mental, agitación',
      'Fiebre y escalofríos, rigidez nucal',
      'Debilidad del brazo, no puede cerrar el puño',
      'Dolor en codo y dedos',
      'Visión borrosa, mareos visuales'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Perpendicular u oblicua',
      moxa: 'Permitida',
      deqi: 'Distensión local con irradiación al meñique'
    },
    combinations: [
      { points: ['ID-7', 'C-7'], use: 'Trastornos emocionales con palpitaciones' },
      { points: ['ID-7', 'ID-4'], use: 'Pareja Luo + Yuán del ID' },
      { points: ['ID-7', 'V-57'], use: 'Rigidez nucal con fiebre' }
    ],
    clinicalNote: 'Inusual entre los Luo de canales yang: tiene <b>acción psicoemocional fuerte</b> por el vínculo con el Corazón. Útil cuando hay <em>resistencia al tratamiento directo del Corazón</em> (puntos C) y se prefiere actuar vía canal yang acoplado.',
    nameOrigin: {
      chars: [
        { char: '支', pinyin: 'zhī', meaning: 'rama, ramal, ramificación que se separa del tronco' },
        { char: '正', pinyin: 'zhèng', meaning: 'lo correcto, lo recto, lo principal; también: el Zhèng Qi (qi correcto)' }
      ],
      explanation: 'Como Luo del Intestino Delgado, este punto es donde el canal principal emite una «rama» (zhī) que se separa para conectar con su pareja acoplada — el canal del Corazón (Shào Yīn). Zhèng alude al canal Shào Yīn del Corazón como «el correcto» o «el principal» (el soberano), y al qi recto. Zhīzhèng nombra entonces «el ramal que va hacia el correcto» — el pasaje desde Tai Yang hacia el Corazón, base de su acción sobre el Shén.'
    },
    meridian: 'Intestino Delgado',
    element: '—',
    types: ['Luo (络)'],
    location:
      'En el borde cubital del antebrazo, a 5 cun proximal al pliegue dorsal de la muñeca (ID-5), sobre la línea que une ID-5 con ID-8, junto al borde posterior del cúbito.',
    functions: [
      {
        title: 'Puente al Corazón · «Rama hacia lo correcto»',
        text: 'Como Luo conecta el ID (Tai Yang) con el Corazón (Shao Yin) — su pareja Yin acoplada. Esta conexión permite a ID-7 influir directamente sobre el zang del Corazón y, por ende, sobre el Shen. Su nombre sugiere su capacidad para rectificar el flujo de qi hacia el Corazón y restaurar el equilibrio mental y emocional.'
      },
      {
        title: 'Calma el Shen · trastornos psicoemocionales (acción distintiva)',
        text: 'Función más característica. Aunque pertenece al ID, como Luo crea un puente directo al canal del Corazón, donde se aloja el Shen. Cuando el Corazón está agitado por Calor, Fuego o deficiencia, el Shen se desestabiliza (ansiedad, manía, depresión). ID-7 drena el exceso del ID y armoniza el qi del Corazón, actuando como vía de escape para el Calor o la agitación que perturba al espíritu. Indicado en manía-depresión, ansiedad y miedo, inquietud mental.'
      },
      {
        title: 'Libera el exterior · Tai Yang',
        text: 'El ID pertenece al sistema Tai Yang. Cuando Viento-Frío o Viento-Calor invaden la superficie bloquean el flujo de Wei Qi causando fiebre, escalofríos y rigidez. ID-7 libera la superficie y expulsa el patógeno, restaurando la circulación en la capa externa. Indicado en fiebre y escalofríos, rigidez de cuello y cefalea en la etapa Tai Yang.'
      },
      {
        title: 'Beneficia dedos y codo · debilidad del canal (Luo clásico)',
        text: 'Patología clásica de los colaterales del ID (Ling Shu): en exceso produce relajación articular y atrofia o debilidad del codo (incapacidad para agarrar objetos o cerrar el puño); en deficiencia se manifiesta con pequeñas verrugas o excrecencias cutáneas. ID-7 tonifica y mueve el qi en el canal y sus colaterales fortaleciendo tendones y músculos del antebrazo y la mano. Indicado en debilidad del brazo, imposibilidad de apretar el puño, dolor en codo, brazo y dedos (especialmente meñique).'
      },
      {
        title: 'Beneficia los ojos',
        text: 'El canal del ID asciende hasta el ojo. ID-7 mejora la circulación de qi hacia la cabeza y órganos sensoriales por su conexión con el canal principal. Indicado en visión borrosa y mareos visuales.'
      },
      {
        title: 'Diferencial en el canal · ID-7 vs. ID-3, ID-4 y C-5',
        text: 'ID-7 (Luo) es el punto psicoemocional distintivo del canal del ID (ansiedad, miedo o depresión vía puente al Corazón, muy útil cuando se prefiere actuar desde el canal Yang acoplado) y clave en incapacidad para cerrar el puño y verrugas; frente a ID-3 (columna, tortícolis y Du Mai), ID-4 (ictericia y Humedad-Calor; combinables como pareja Luo-Yuán ID-7 + ID-4) y C-5 (Luo del Corazón, más directo sobre arritmias y habla).'
      }
    ]
  },

  'ID-6': {
    name: 'Yǎnglǎo',
    spanish: 'Sostén del Anciano',
    chinese: '養老',
    audio: 'assets/audio/points/ID-6.mp3',
    clinicalKey: '<b>Xi-Hendidura</b> del ID. Punto distintivo para <em>vista cansada</em> (cataratas, presbicia) y <em>hombro congelado</em>. Localización requiere posicionar la palma <b>hacia el pecho</b> para que la hendidura ósea se abra.',
    locationSteps: [
      'Pedir al paciente que apoye la palma <b>contra el pecho</b> (gesto de «llevarse la mano al corazón»).',
      'En esta posición, la <b>apófisis estiloides del cúbito</b> se eleva y aparece una hendidura ósea evidente en su <em>cara radial</em>.',
      'Palpar contra el hueso: se siente una <em>fisura clara</em> que solo es palpable en esta posición.',
      'Si la palma está hacia abajo, el tendón cubre la hendidura y el punto se vuelve difícil de localizar.'
    ],
    indications: [
      'Dolor agudo de hombro y escápula',
      'Tortícolis, cuello rígido',
      'Visión borrosa, vista cansada del anciano',
      'Dolor ocular',
      'Dolor agudo en brazo y codo',
      'Lumbalgia aguda'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular hacia el epicóndilo medial',
      moxa: 'Permitida',
      deqi: 'Distensión profunda con irradiación al hombro'
    },
    combinations: [
      { points: ['ID-6', 'V-2'], use: 'Visión borrosa del anciano' },
      { points: ['ID-6', 'V-57'], use: 'Lumbalgia aguda' },
      { points: ['ID-6', 'VB-21'], use: 'Hombro congelado' }
    ],
    clinicalNote: 'Nombre clínicamente literal: <em>«sostiene al anciano»</em> en las dolencias propias de la edad (visión, articulaciones, hombro). Punto de elección para <b>hombro congelado</b> («hombro de cincuenta años»): con estimulación mientras el paciente mueve el hombro suavemente, la movilidad mejora notablemente en una sesión.',
    nameOrigin: {
      chars: [
        { char: '養', pinyin: 'yǎng', meaning: 'nutrir, sostener, cuidar, criar' },
        { char: '老', pinyin: 'lǎo', meaning: 'anciano, viejo, senescencia' }
      ],
      explanation: 'Nombre que celebra directamente su indicación clínica más célebre: el cuidado de las dolencias propias de la vejez — vista cansada, hombro congelado, dolor articular del anciano. La medicina clásica observó que este punto restauraba el qi y la sangre en pacientes mayores como un bastón energético que «sostiene» a quien ya envejece. Topográficamente, la hendidura ósea donde se aloja solo se abre claramente al girar la palma hacia el pecho — gesto del anciano que se lleva la mano al corazón.'
    },
    meridian: 'Intestino Delgado',
    element: '—',
    types: ['Xi-Hendidura (郄)'],
    location:
      'En la cara dorsal de la muñeca, en una hendidura ósea en el lado radial de la apófisis estiloides del cúbito. Se localiza con la palma mirando al pecho: la hendidura se abre claramente en esa posición.',
    functions: [
      {
        title: 'Naturaleza Xi-Hendidura · acumulación profunda',
        text: 'Los Xi son lugares donde qi y sangre fluyen profundamente y tienden a «acumularse», como agua en una grieta profunda. Acción potente, rápida y penetrante para condiciones agudas, severas y dolorosas que afectan al canal y al órgano Fu asociado. Puntos de elección para desobstruir el estancamiento agudo de qi y sangre.'
      },
      {
        title: 'Activa el canal · dolor agudo de hombro, brazo y espalda (acción principal)',
        text: 'Función clásica de los Xi. El Tai Yang recorre brazo, escápula, hombro y cuello. El dolor agudo aquí suele deberse a obstrucción súbita de qi y sangre por Viento-Frío, trauma o tensión. ID-6 desbloquea vigorosamente este estancamiento agudo. Indicado en dolor agudo de hombro y escápula (punto distal esencial), tortícolis y dolor agudo de cuello, dolor en brazo y codo, y dolor lumbar agudo (a veces, por la conexión Tai Yang ID-Vejiga).'
      },
      {
        title: 'Beneficia los ojos y la visión («Sostén del Anciano»)',
        text: 'Su nombre alude a su capacidad para tratar dolencias propias de la vejez como vista cansada y visión borrosa. El canal del ID asciende al ojo. ID-6 mejora la circulación de qi y sangre hacia cabeza y ojos «iluminando» la visión. Útil tanto en deficiencia (visión borrosa crónica en ancianos) como en exceso (dolor ocular agudo).'
      },
      {
        title: 'Calma el Shen en dolor agudo',
        text: 'Como punto del canal del ID (acoplado al Corazón) y Xi (condiciones agudas), trata el dolor o la opresión aguda que afectan al espíritu o causan ansiedad. Indicado en ansiedad y agitación en situaciones de dolor agudo o crisis.'
      },
      {
        title: 'Diferencial en el canal · ID-6 vs. ID-3 e ID-4',
        text: 'Elige ID-6 (Xi-Hendidura) ante dolor agudo y limitación súbita del hombro o la escápula («hombro congelado», «hombro de cincuenta años»), lumbalgia aguda (con V-57) y trastornos visuales del anciano (presbicia, cataratas, visión borrosa con V-2); frente a ID-3 (eje espinal completo, tortícolis por Du Mai y epilepsia) e ID-4 (muñeca cubital e ictericia por Humedad-Calor).'
      }
    ]
  },

  'ID-4': {
    name: 'Wàngǔ',
    spanish: 'Hueso de la Muñeca',
    chinese: '腕骨',
    audio: 'assets/audio/points/ID-4.mp3',
    clinicalKey: '<b>Yuán-Fuente</b> del ID. Indicación clásica y específica: <em>ictericia</em> por Humedad-Calor. Nombre puramente anatómico («hueso de la muñeca») anclado a referencias óseas claras.',
    locationSteps: [
      'Pedir al paciente que apoye la mano con el <b>borde cubital</b> hacia arriba.',
      'Identificar la <b>base del 5.º metacarpiano</b> (saliente óseo proximal en el borde cubital).',
      'Localizar el <b>hueso ganchoso</b> (justo proximal a la base del metacarpiano).',
      'El punto se aloja en la <b>depresión</b> entre ambos huesos, en la <em>unión piel roja-blanca</em>.'
    ],
    indications: [
      'Ictericia por Humedad-Calor',
      'Colecistitis, dolor en hipocondrio',
      'Hinchazón y dolor de mejilla y cuello',
      'Dolor de muñeca (lado cubital)',
      'Tinnitus, dolor de oído',
      'Cefalea, rigidez de nuca'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular hacia la palma',
      moxa: 'Permitida',
      deqi: 'Distensión local con irradiación al meñique'
    },
    combinations: [
      { points: ['ID-4', 'VB-34'], use: 'Ictericia por Humedad-Calor del Hígado-VB' },
      { points: ['ID-4', 'ID-6'], use: 'Dolor lateral cubital de muñeca' },
      { points: ['ID-4', 'SJ-5'], use: 'Cefalea Shao Yang con tinnitus' }
    ],
    clinicalNote: 'Punto distintivo para <b>ictericia</b>: como Yuán del ID (involucrado en separar lo claro de lo turbio), drena Humedad-Calor sistémica. Indicación inusual para un punto del miembro superior — patrimonio clásico del <em>Jia Yi Jing</em>.',
    nameOrigin: {
      chars: [
        { char: '腕', pinyin: 'wàn', meaning: 'muñeca' },
        { char: '骨', pinyin: 'gǔ', meaning: 'hueso' }
      ],
      explanation: 'Nombre puramente anatómico y descriptivo: el punto se aloja justo contra el hueso ganchoso de la muñeca, en la depresión entre la base del 5º metacarpiano y el ganchoso. «El hueso de la muñeca» señala con precisión la prominencia palpable que sirve de guía para localizarlo. Esta simplicidad nominal refleja una norma clásica: los puntos Yuán-Fuente suelen llevar nombres topográficos directos por estar anclados a referencias óseas claras.'
    },
    meridian: 'Intestino Delgado',
    element: '—',
    types: ['Yuán-Fuente (原)'],
    location:
      'En el borde cubital de la mano, en la depresión entre la base del quinto metacarpiano y el hueso ganchoso.',
    functions: [
      {
        title: 'Yuán-Fuente · qi original del canal Yang',
        text: 'En los canales Yang los Yuán-Fuente se usan tradicionalmente para expulsar patógenos y tratar exceso, pero también tonifican el qi del canal en deficiencia crónica. ID-4 es fundamental para regular el qi del ID y su relación con el Corazón (Shao Yin).'
      },
      {
        title: 'Aclara Calor y Humedad-Calor · ictericia (indicación clásica)',
        text: 'El ID participa en la separación de lo «claro» y lo «turbio». Cuando la Humedad-Calor se acumula en el canal u órgano produce inflamación, dolor y disfunción. Como Yuán activa el qi Original para expulsar estos patógenos y drenar la Humedad-Calor, especialmente en el Jiao Superior (ojos, oídos) y a lo largo del canal. Indicación clásica y específica: ictericia (la Humedad-Calor obstruye Hígado-Vesícula, pero el ID también participa en eliminar lo turbio; excelente con VB-34). También colecistitis con dolor en hipocondrio (algunos textos lo indican para dolor en el costado que impide respirar), hinchazón y dolor de cuello y mejilla, y según el registro clásico (Deadman) sed excesiva / síndrome de desgaste (Xiāo Kě) por Calor que consume fluidos.'
      },
      {
        title: 'Activa el canal · mano, muñeca y brazo',
        text: 'Como punto local en la muñeca, esencial para dolor y obstrucción a lo largo del Tai Yang de la mano. Mueve vigorosamente qi y sangre desobstruyendo el estancamiento por Viento-Frío-Humedad (síndrome Bi); como Yuán, acción profunda y duradera. Indicado en dolor y debilidad de muñeca y mano (artritis, dolor del lado cubital, dificultad para agarrar), dolor en brazo, hombro y cuello.'
      },
      {
        title: 'Beneficia los sentidos · aclara la cabeza',
        text: 'Como punto distal, tiene efecto en el extremo opuesto del canal. Aclara Calor y Viento que obstruyen los orificios sensoriales. Indicado en tinnitus y dolor de oído, cefalea y rigidez de nuca.'
      },
      {
        title: 'Diferencial en el canal · ID-4 vs. ID-5, ID-6 e ID-7',
        text: 'ID-4 (Yuán-Fuente) es el punto elegido en ictericia, colecistitis o dolor costal por Humedad-Calor y dolor crónico del borde cubital de la muñeca; frente a ID-5 (Fuego agudo en cuello, mandíbula y dientes), ID-6 (hombro congelado y vista senil) e ID-7 (trastornos emocionales vía Corazón).'
      }
    ]
  },

  /* ====================== VEJIGA ====================== */

  'V-67': {
    name: 'Zhìyīn',
    spanish: 'Llegada del Yin',
    chinese: '至陰',
    audio: 'assets/audio/points/V-67.mp3',
    clinicalKey: '<b>Jing-Pozo</b> y <b>Metal</b> del canal más largo del cuerpo. Distal en el ángulo ungueal <em>lateral</em> del <b>5.º dedo</b> del pie. Indicación cardinal y única: <em>corregir la malposición fetal</em> con moxa.',
    locationSteps: [
      'Pedir al paciente que apoye el <b>pie en la camilla</b>.',
      'Identificar la <b>esquina lateral</b> de la uña del <b>5.º dedo</b> (meñique del pie, lado externo).',
      'A <b>0,1 cun</b> (≈1 mm) hacia <em>proximal</em> y hacia el lado lateral de esa esquina.',
      'El punto se aloja en la transición entre <b>matriz ungueal y piel</b>.'
    ],
    indications: [
      'Malposición fetal (presentación de nalgas)',
      'Parto difícil, retención de placenta',
      'Cefalea occipital o del vértice',
      'Dolor y congestión ocular',
      'Obstrucción nasal',
      'Dolor del 5.º dedo o borde lateral del pie'
    ],
    technique: {
      depth: '0,1–0,2 cun (superficial)',
      direction: 'Oblicua hacia proximal',
      moxa: '<em>Tratamiento de elección</em> para versión fetal',
      deqi: 'Dolor agudo local'
    },
    combinations: [
      { points: ['V-67'], use: 'Moxa indirecta 15–20 min/día (sem 34–38) para girar el feto' },
      { points: ['V-67', 'V-60'], use: 'Inducir parto, expulsar placenta' },
      { points: ['V-67', 'VB-20'], use: 'Cefalea occipital aguda' }
    ],
    clinicalNote: '<b>⚠ Contraindicado en embarazo</b> excepto para corregir presentación o inducir el parto. La <em>moxibustación para versión fetal</em> (feto de nalgas) tiene respaldo de estudios clínicos modernos: 15–20 min diarios entre las semanas 34 y 38 de gestación.',
    nameOrigin: {
      chars: [
        { char: '至', pinyin: 'zhì', meaning: 'llegar, alcanzar, extremo, lo más; punto culminante' },
        { char: '陰', pinyin: 'yīn', meaning: 'yin — lo sombrío, interno, descendente, receptivo' }
      ],
      explanation: 'El canal de la Vejiga es el más largo y más Yang del cuerpo. Su último punto, Zhìyīn, marca el lugar donde el Yang máximo termina y el Yin comienza — la «llegada al Yin» que da paso al canal del Riñón (Shào Yīn del pie). Es el momento de transformación cósmica del Yang en Yin en el extremo del 5º dedo. Esta posición de transición fundamenta su capacidad única para mover y voltear: indicación clásica para girar el feto en presentación de nalgas (mover lo Yang descendente hacia su rotación natural).'
    },
    meridian: 'Vejiga',
    element: 'Metal',
    types: ['Jing-Pozo (井)', 'Punto Metal', 'Punto Madre'],
    location:
      'En el ángulo ungueal lateral del quinto dedo del pie, a 0,1 cun de la esquina de la uña.',
    functions: [
      {
        title: 'Punto de transición Yang→Yin · Metal genera Agua',
        text: 'Punto donde el Yang (Tai Yang) termina y «llega» al Yin (Shao Yin del Riñón) — de ahí su nombre. Esta posición de transición le confiere una poderosa capacidad para restaurar el orden, cambiar la polaridad energética y despejar el extremo opuesto del canal (cabeza y ojos). Como punto Metal en canal Agua, el Metal es la «madre» del Agua: V-67 es el punto Madre del canal de la Vejiga, capaz de tonificar y reforzar su función — relevante para su efecto sobre el feto y el útero, que requieren fuerza y energía para el movimiento.'
      },
      {
        title: 'Corrige la malposición fetal · facilita el parto (acción única)',
        text: 'Indicación clásica y específica de la acupuntura. Mecanismos: (1) V-67 es el punto donde el Yang máximo se transforma en Yin (Riñón) — el Riñón gobierna el desarrollo fetal y el útero; la estimulación envía señal de «actividad Yang» al Riñón y al útero, estimulando el movimiento fetal. (2) Como Jing-Pozo tiene fuerte efecto dinámico sobre el qi; la moxa introduce calor y Yang que descienden por el canal de la Vejiga hasta el útero (el canal pasa por el sacro) incrementando la actividad uterina y fetal. Indicado en feto en presentación de nalgas (moxa indirecta 15–20 min/día, semanas 34–38 de gestación) y parto difícil o prolongado, retención de placenta.'
      },
      {
        title: 'Aclara la cabeza y los ojos (Jing-Pozo del extremo opuesto)',
        text: 'El canal de la Vejiga comienza en el canto interno del ojo, sube por la frente y cruza el vértice. Los Jing-Pozo tratan el extremo opuesto del canal. V-67 drena el exceso de Yang, Viento o Calor que asciende a cabeza y ojos a lo largo del Tai Yang, «tirando» de la energía hacia el pie. Indicado en cefalea en el vértice u occipital (especialmente pesada o dolorosa), dolor de ojos y dolor supraorbital, obstrucción nasal.'
      },
      {
        title: 'Expulsa Viento · síndrome Bi del canal',
        text: 'El Tai Yang es la capa más externa del cuerpo y la primera defensa contra el Viento-Frío. Como Jing-Pozo distal, V-67 activa todo el canal, moviliza el Wei Qi y desbloquea el estancamiento. Indicado en dolor de cuello y espalda a lo largo de la columna, dolor en el quinto dedo o borde lateral del pie.'
      },
      {
        title: '⚠ Contraindicación',
        text: 'Contraindicado durante el embarazo (excepto para corregir presentación o inducir el parto) por su fuerte acción descendente.'
      },
      {
        title: 'Diferencial en el canal · V-67 vs. V-65 y V-60',
        text: 'V-67 (Jing-Pozo Madre) es irreemplazable para la versión fetal con moxa y muy eficaz para despejar el extremo cefálico y ocular del canal; frente a V-65 (Shu-Arroyo Hijo, sedación principal de cefalea occipital con calor o tensión) y V-60 (Jing-Río, gran analgésico distal lumbar/ciático y del tobillo externo, también combinado con V-67 para inducir el parto).'
      }
    ]
  },

  'V-66': {
    name: 'Zú Tōnggǔ',
    spanish: 'Valle de Paso del Pie',
    chinese: '足通谷',
    audio: 'assets/audio/points/V-66.mp3',
    clinicalKey: '<b>Ying-Manantial</b> y <b>Agua</b> (Punto Raíz) del canal Vejiga — Agua dentro de Agua. Aclara Calor del Tai Yang en cabeza y cuello; trata el <em>miedo</em> (emoción del Agua).',
    locationSteps: [
      'Pedir al paciente que apoye el <b>pie</b> con el borde lateral visible.',
      'Identificar la <b>articulación metatarsofalángica del 5.º dedo</b> (el nudillo del meñique del pie).',
      'Deslizar el dedo desde el nudillo hacia la <em>punta</em>: cae en una depresión distal al nudillo.',
      'El punto queda en el <b>borde lateral</b>, en la <em>unión piel roja-blanca</em>.'
    ],
    indications: [
      'Cefalea occipital, rigidez nucal',
      'Vértigo y mareos por ascenso de Yang',
      'Epistaxis por Calor',
      'Miedo, propensión al susto, palpitaciones',
      'Manía y agitación',
      'Dolor del borde lateral del pie'
    ],
    technique: {
      depth: '0,2–0,3 cun',
      direction: 'Perpendicular u oblicua',
      moxa: 'Permitida',
      deqi: 'Distensión local'
    },
    combinations: [
      { points: ['V-66', 'V-60'], use: 'Cefalea occipital por Tai Yang' },
      { points: ['V-66', 'R-1'], use: 'Miedo y agitación (regular el Agua)' },
      { points: ['V-66', 'VB-20'], use: 'Vértigo por ascenso de Yang' }
    ],
    clinicalNote: 'Como punto Agua del canal acoplado al Riñón, regula la <em>emoción del miedo</em>: indicado clásicamente para pacientes que se asustan fácilmente o sufren pavor irracional con palpitaciones.',
    nameOrigin: {
      chars: [
        { char: '足', pinyin: 'zú', meaning: 'pie' },
        { char: '通', pinyin: 'tōng', meaning: 'pasar, comunicar, fluir libremente' },
        { char: '谷', pinyin: 'gǔ', meaning: 'valle, depresión entre prominencias óseas' }
      ],
      explanation: 'El sufijo Zú («pie») lo distingue de Tōnggǔ (R-20) en el abdomen. El «valle de paso» es la depresión anterior a la articulación metatarsofalángica del 5º dedo — lugar donde el qi del canal Tai Yang «pasa» y fluye libre tras emerger de su Jing-Pozo. Como Ying-Manantial y Agua dentro de Agua (Punto Raíz), refleja la naturaleza acuática esencial del canal de la Vejiga: el valle por donde corre el agua que irá a regular todos los fluidos del cuerpo.'
    },
    meridian: 'Vejiga',
    element: 'Agua',
    types: ['Ying-Manantial (荥)', 'Punto Agua', 'Punto Raíz (Ben)'],
    location:
      'En el borde lateral del pie, en la depresión anterior a la quinta articulación metatarsofalángica.',
    functions: [
      {
        title: 'Punto Raíz · Agua dentro del Agua',
        text: 'Como Ying-Manantial, función inherente de aclarar Calor del canal — vital en el Tai Yang, capa más superficial y primera defensa contra el Viento-Frío (que puede transformarse en Calor) y vía de ascenso del Yang. Como Agua en canal Agua es el punto Raíz (Ben): resuena con la naturaleza elemental más pura del canal y regula y armoniza la función del Agua en el sistema Tai Yang — controlando el ascenso del Yang (Agua controla Fuego) y calmando el Espíritu (el miedo daña el Riñón/Agua).'
      },
      {
        title: 'Aclara Calor y Viento de cabeza y cuello',
        text: 'El Tai Yang cubre toda la parte posterior de la cabeza y el cuello. Cuando el Viento-Calor externo invade la capa Tai Yang o el Calor interno asciende, hay dolor intenso, rigidez y congestión en cabeza y cuello. Como Ying-Manantial enfriador y punto Agua descendente, V-66 «tira» de la energía excesiva hacia abajo. Indicado en cefalea occipital y rigidez nucal (especialmente con sensación de calor o pesadez), vértigo y mareos por ascenso de Yang o Calor, epistaxis por Calor que fuerza la sangre.'
      },
      {
        title: 'Calma el Shen · trata el miedo (emoción del Agua)',
        text: 'En MTC el Riñón y la Vejiga son Agua, y su emoción es el miedo. Cuando el qi del sistema Agua está desequilibrado o deficiente, hay miedo, pánico o sobresaltos. Como Agua del canal Vejiga (acoplado con Riñón), V-66 regula directamente la emoción del Agua: armoniza el qi del sistema Riñón/Vejiga, calma el miedo y estabiliza el Shen. Indicado en miedo, propensión al susto y palpitaciones (indicación clásica), manía y agitación (aclara Calor que agita el Shen y regula el Agua que controla el Fuego del Corazón).'
      },
      {
        title: 'Activa el canal · dolor del Tai Yang',
        text: 'Como punto distal mueve qi y sangre a lo largo del canal, desobstruyendo el estancamiento por Viento-Frío-Humedad. Indicado en dolor de espalda y cuello, dolor en quinto dedo o borde lateral del pie, sensación de pesadez en la cabeza.'
      },
      {
        title: 'Diferencial en el canal · V-66 vs. V-65 y V-64',
        text: 'Elige V-66 (Ying-Manantial Agua Raíz) cuando la cefalea occipital, la epistaxis o la agitación/miedo cursan con signo claro de Calor en el Tai Yang; frente a V-65 (Punto Hijo de sedación en exceso de Yang/Viento y dolor lumbar/ciático) y V-64 (Yuán-Fuente, regulación más profunda y crónica del eje Vejiga-Riñón y el miedo).'
      }
    ]
  },

  'V-65': {
    name: 'Shùgǔ',
    spanish: 'Hueso Atado',
    chinese: '束骨',
    audio: 'assets/audio/points/V-65.mp3',
    clinicalKey: '<b>Shu-Arroyo</b>, <b>Madera</b> y <em>Punto Hijo</em> del Vejiga. Sedación principal del canal: drena el exceso de Yang, Calor y Viento del Tai Yang que asciende a la cabeza.',
    locationSteps: [
      'Pedir al paciente que apoye el <b>pie</b> con el borde lateral visible.',
      'Identificar la <b>cabeza del 5.º metatarsiano</b> (saliente óseo en el borde lateral del pie).',
      'Deslizar el dedo desde la cabeza hacia el <em>talón</em>: cae en una depresión proximal al hueso.',
      'El punto queda en el <b>borde lateral</b>, en la <em>unión piel roja-blanca</em>.'
    ],
    indications: [
      'Cefalea occipital y rigidez nucal severa',
      'Mareos y vértigo por ascenso de Yang',
      'Ojos rojos y dolorosos',
      'Dolor de espalda y lumbar, ciática',
      'Manía, epilepsia',
      'Dolor del 5.º metatarsiano'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local'
    },
    combinations: [
      { points: ['V-65', 'V-60'], use: 'Cefalea occipital y rigidez nucal' },
      { points: ['V-65', 'VB-20', 'H-3'], use: 'Mareos por ascenso de Yang' },
      { points: ['V-65', 'V-40'], use: 'Dolor lumbar y ciática' }
    ],
    clinicalNote: 'Como <em>Punto Hijo</em> del Tai Yang, es la principal opción para drenar el exceso del canal más largo del cuerpo. Útil en cefaleas occipitales con sensación de calor o distensión.',
    nameOrigin: {
      chars: [
        { char: '束', pinyin: 'shù', meaning: 'atar, ceñir, vendar, restringir' },
        { char: '骨', pinyin: 'gǔ', meaning: 'hueso' }
      ],
      explanation: 'El punto se aloja proximal a la cabeza del 5º metatarsiano — un hueso compacto y «atado», prominente en el borde lateral del pie. En la antigüedad, las correas de las sandalias y vendajes ceñían justo este saliente óseo, dejando una marca de «atado» sobre la piel. Por extensión, como Shu-Arroyo y Punto Hijo (sedación principal del canal Tai Yang), Shùgǔ «ata y restringe» el exceso de Yang ascendente — frena el viento y el calor que suben patológicamente a la cabeza.'
    },
    meridian: 'Vejiga',
    element: 'Madera',
    types: ['Shu-Arroyo (输)', 'Punto Madera', 'Punto Hijo'],
    location:
      'En el borde lateral del pie, en la depresión posterior a la cabeza del quinto metatarsiano.',
    functions: [
      {
        title: 'Punto Hijo · principal sedación del canal',
        text: 'Como Shu-Arroyo el qi fluye con más fuerza y profundidad; el Clásico de las Dificultades los señala primordiales para «pesadez corporal y dolor articular» (síndrome Bi) — su estimulación moviliza el Wei Qi para expulsar patógenos. Como Madera en canal Agua, el Agua genera Madera: V-65 es el punto Hijo del canal. «En exceso, drena al hijo»: punto principal de sedación, con potente capacidad para drenar el exceso de Yang, Calor y Viento del sistema Tai Yang.'
      },
      {
        title: 'Aclara Calor · expulsa Viento · beneficia cabeza y cuello (acción principal)',
        text: 'Función central como punto de sedación. El Tai Yang es la primera defensa contra el Viento externo. Cuando el Viento-Calor invade o hay ascenso de Yang interno, hay dolor intenso y rigidez en cabeza y cuello. Como Madera (Hijo) tiene fuerte acción de drenaje y dispersión: «tira» del exceso de Yang y Viento hacia abajo. Indicado en cefalea occipital y rigidez nucal severa (punto distal clave, especialmente con calor o distensión), mareos y vértigo por ascenso de Yang o Viento, ojos rojos y dolorosos por Calor que llega al canto interno.'
      },
      {
        title: 'Activa el canal · síndrome Bi',
        text: 'Como Shu-Arroyo trata la obstrucción a lo largo del extenso recorrido del canal (toda la espalda y parte posterior de la pierna). Mueve vigorosamente qi y sangre para desobstruir el estancamiento por Viento-Frío-Humedad. Indicado en dolor de espalda y lumbar, ciática (dolor que irradia por la parte posterior de la pierna), dolor en el quinto metatarsiano.'
      },
      {
        title: 'Manía y trastornos mentales',
        text: 'El exceso de Calor en el Tai Yang puede transmitirse al cerebro o al Corazón, agitando el Shen. Al drenar el Calor y el Yang excesivo, V-65 calma la agitación mental y el comportamiento maníaco. Indicado en manía y epilepsia.'
      },
      {
        title: 'Diferencial en el canal · V-65 vs. V-66, V-63 y V-40',
        text: 'Elige V-65 (Punto Hijo) para dispersar exceso de Yang y Calor ascendente en cefalea occipital tensiva y rigidez cervical; frente a V-66 (Calor más puro y miedo), V-63 (Xi-Hendidura para esguince lumbar súbito y convulsiones) y V-40 (Comando supremo lumbar y sangrado de Calor en sangre).'
      }
    ]
  },

  'V-60': {
    name: 'Kūnlún',
    spanish: 'Montañas Kunlun',
    chinese: '崑崙',
    audio: 'assets/audio/points/V-60.mp3',
    clinicalKey: '<b>Jing-Río</b> y <b>Fuego</b> del Vejiga — <em>«la Aspirina de la acupuntura»</em>. Ancla descendente del canal más largo: punto cardinal para <b>dolor lumbar y ciática</b>. Punto local del tobillo externo.',
    locationSteps: [
      'Pedir al paciente que apoye el pie con el <b>tobillo externo visible</b>.',
      'Identificar la <b>prominencia del maléolo externo</b> (la «montaña» del tobillo).',
      'Localizar el <b>tendón de Aquiles</b> por detrás.',
      'El punto se aloja en la <b>depresión</b> entre el punto más alto del maléolo externo y el tendón de Aquiles, al mismo nivel que la punta del maléolo.'
    ],
    indications: [
      'Dolor lumbar y ciática',
      'Cefalea occipital, rigidez de nuca',
      'Dolor de hombro y espalda superior',
      'Dolor y esguince del tobillo, dolor de talón',
      'Parto difícil, retención de placenta',
      'Epistaxis, mareos por ascenso de Yang'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Perpendicular hacia R-3 (medial)',
      moxa: 'Permitida',
      deqi: 'Distensión local con irradiación al talón o dedos'
    },
    combinations: [
      { points: ['V-60', 'V-40'], use: 'Dolor lumbar y ciática (clásico)' },
      { points: ['V-60', 'VB-20'], use: 'Cefalea occipital por ascenso de Yang' },
      { points: ['V-60', 'B-6'], use: 'Inducir parto (⚠ evitar en embarazo)' }
    ],
    clinicalNote: '<b>⚠ Contraindicado en embarazo</b> por su fuerte acción descendente (excepto para inducir el parto). Punto distal de primera línea para <em>cualquier dolor del recorrido del Tai Yang</em> — desde la cabeza hasta el talón.',
    nameOrigin: {
      chars: [
        { char: '崑', pinyin: 'kūn', meaning: 'primera sílaba del nombre' },
        { char: '崙', pinyin: 'lún', meaning: 'segunda sílaba; juntos: Kunlun, cordillera mítica del oeste de China' }
      ],
      explanation: 'Kunlun es la cordillera mítica del oeste de China, considerada en la tradición taoísta el eje del mundo — la «montaña celestial» más alta, residencia de los inmortales y origen de las aguas que descienden y nutren la tierra. El maléolo externo, prominencia ósea junto a la que se aloja el punto, es la «montaña» del tobillo — imagen evocadora del Kunlun en miniatura. Como Jing-Río y Fuego del canal Agua, refleja la potencia descendente del canal más largo del cuerpo: las aguas que bajan del eje del mundo para regar y aliviar lo que está arriba (cefaleas, ciática, parto).'
    },
    meridian: 'Vejiga',
    element: 'Fuego',
    types: ['Jing-Río (经)', 'Punto Fuego'],
    location:
      'En la depresión entre la prominencia del maléolo externo y el tendón de Aquiles.',
    functions: [
      {
        title: 'Fuego sobre Agua · ancla descendente del Tai Yang',
        text: 'Como Jing-Río el qi fluye amplio y profundo: mueve vigorosamente qi y sangre a lo largo del extenso recorrido (de la cabeza al pie) para tratar obstrucción y dolor. Como Fuego en canal Agua, el Agua controla al Fuego: esta relación dinámica le confiere capacidad para equilibrar temperaturas (Frío o Calor) y, sobre todo, drenar el exceso de Yang y Calor de la parte superior haciendo descender el Fuego — actúa como un «ancla» distal del canal.'
      },
      {
        title: 'Aclara Calor · desciende el Yang · beneficia cabeza y cuello',
        text: 'El Tai Yang es el canal más largo del cuerpo y cubre toda la zona posterior, ascendiendo a cabeza y cuello. Cuando Fuego, Viento o Yang ascienden patológicamente por este canal, hay congestión, dolor y rigidez en la parte superior. Como Fuego con fuerte acción descendente, V-60 «tira» del qi excesivo, Viento y Calor desde la cabeza hacia abajo. Indicado en cefalea occipital y rigidez de nuca (alivia el dolor severo en la base del cráneo), mareos y vértigo por ascenso de Yang o Viento, epistaxis por Calor en la sangre que asciende.'
      },
      {
        title: 'Activa el canal · dolor lumbar, espalda, pierna (acción principal clínica)',
        text: 'Como Jing-Río en el tobillo tiene poderosa acción para movilizar qi y sangre a lo largo de todo el canal. Desobstruye el estancamiento en músculos y tendones de espalda, lumbar y piernas. Esencial para el dolor ciático que sigue el recorrido del Tai Yang. Indicado en dolor lumbar y ciática (punto clave para el dolor que irradia de la espalda baja a la parte posterior de la pierna y el talón), dolor de hombro y espalda superior, dolor de talón y tobillo (punto local fundamental para el maléolo externo).'
      },
      {
        title: 'Promueve el parto · expulsa la placenta',
        text: 'Al igual que IG-4, V-60 tiene acción descendente extremadamente fuerte. Estimula el movimiento descendente del qi y la sangre en el Jiao Inferior y el útero, induciendo el parto en distocia y facilitando la expulsión de placenta retenida.'
      },
      {
        title: '⚠ Contraindicación',
        text: 'Contraindicado durante el embarazo por su fuerte acción descendente (excepto cuando se busca inducir el parto).'
      },
      {
        title: 'Diferencial en el canal · V-60 vs. V-40, V-63 y V-58',
        text: 'V-60 es el gran punto distal analgésico para toda la cadena posterior (desde occipucio y hombro hasta ciática y tobillo externo); frente a V-40 (Comando lumbar más proximal y punto de sangrado en Calor en sangre y golpe de calor), V-63 (crisis aguda paralizante/esguince lumbar) y V-58 (dolor lumbar crónico con trasfondo de deficiencia de Riñón y calambres de gemelo).'
      }
    ]
  },

  'V-40': {
    name: 'Wěizhōng',
    spanish: 'Medio del Pliegue',
    chinese: '委中',
    audio: 'assets/audio/points/V-40.mp3',
    clinicalKey: '<b>He-Mar</b>, <b>Tierra</b> y <em>Punto de Comando de la espalda baja</em>. Punto clásico de <em>sangrado</em>. Máxima: <em>«el dolor lumbar busca a Wěizhōng»</em>.',
    locationSteps: [
      'Pedir al paciente que se acueste boca abajo o <b>flexione ligeramente la rodilla</b>.',
      'Identificar el <b>pliegue transversal del hueco poplíteo</b> (detrás de la rodilla).',
      'Localizar el <b>centro exacto</b> de ese pliegue.',
      'El punto se aloja entre los tendones del bíceps femoral (lateral) y el semitendinoso (medial), sobre la arteria poplítea — <em>palpar el pulso</em> para evitarla.'
    ],
    indications: [
      'Dolor lumbar agudo y crónico, ciática',
      'Rigidez de columna, dolor de rodilla',
      'Urticaria, eccema agudo (sangrado)',
      'Golpe de calor, gastroenteritis aguda',
      'Hemorroides',
      'Erisipela, prurito severo por Calor en sangre'
    ],
    technique: {
      depth: '0,5–1,0 cun (o sangrado)',
      direction: 'Perpendicular, evitar arteria poplítea',
      moxa: 'Generalmente no — punto de sangrado',
      deqi: 'Distensión irradiada hacia el pie'
    },
    combinations: [
      { points: ['V-40', 'V-60'], use: 'Dolor lumbar y ciática' },
      { points: ['V-40', 'B-10'], use: 'Trastornos cutáneos por Calor en sangre (sangrado)' },
      { points: ['V-40', 'P-5'], use: 'Golpe de calor con vómitos y diarrea (sangrado)' }
    ],
    clinicalNote: 'El <b>sangrado de las venas visibles</b> en el hueco poplíteo es técnica clásica para erisipela, golpe de calor y dolor lumbar agudo con estasis. <em>Punto de Comando supremo de la espalda baja</em> — todo dolor lumbar tiene indicación para V-40.',
    nameOrigin: {
      chars: [
        { char: '委', pinyin: 'wěi', meaning: 'doblar, plegar, encorvar; también: pliegue poplíteo' },
        { char: '中', pinyin: 'zhōng', meaning: 'medio, centro, punto medio' }
      ],
      explanation: 'Descripción anatómica exacta: el punto se aloja en el centro del pliegue transversal del hueco poplíteo (la fosa detrás de la rodilla), entre los tendones del bíceps femoral y el semitendinoso. «El medio del pliegue» señala con precisión esta posición central. Como He-Mar y Punto de Comando supremo de la espalda baja, Wěizhōng es el «pivote central» desde donde se accede a toda la columna del canal Tai Yang — punto esencial para sangrar y aliviar el dolor lumbar.'
    },
    meridian: 'Vejiga',
    element: 'Tierra',
    types: ['He-Mar (合)', 'Punto Tierra', 'Punto de Comando de la Espalda y Región Lumbar (Gāo Wǔ)', 'Punto clásico de sangrado'],
    location:
      'En el centro del pliegue transversal del hueco poplíteo (detrás de la rodilla), entre los tendones del bíceps femoral y el semitendinoso.',
    functions: [
      {
        title: 'Tierra sobre Agua · Punto de Comando supremo de la espalda',
        text: 'Los He-Mar son donde el qi se profundiza y se une al interior. Como Tierra en canal Agua (Tierra controla Agua) tiene poderosa relación de control para regular profundamente canal y órgano. Es el Punto de Comando supremo para todos los trastornos de la espalda baja y región lumbar, con conexión distal directa con toda la columna vertebral a través del Tai Yang. Es también un punto clásico de sangrado para eliminar rápidamente Calor y estasis sanguínea.'
      },
      {
        title: 'Beneficia espalda lumbar y rodillas (función más famosa)',
        text: 'El canal de la Vejiga recorre toda la espalda, flanqueando la columna. El dolor lumbar agudo o crónico suele deberse a bloqueo de qi y sangre (estasis) o invasión de Viento-Frío-Humedad en el Tai Yang. V-40 actúa como válvula de liberación distal para toda la espalda: su estimulación vigorosa moviliza qi y sangre a lo largo del canal, «abriéndolo» desde la rodilla hasta la zona lumbar, dispersando el estancamiento y relajando los tendones de la espalda. Indicado en dolor lumbar agudo y crónico, ciática (punto principal para cualquier dolor en espalda baja, sacro y piernas), rigidez y dolor de columna, dificultad para mover la espalda o levantar las piernas, dolor y rigidez de rodilla.'
      },
      {
        title: 'Enfría la sangre · trastornos de la piel (sangrado clásico)',
        text: 'Uno de los puntos más importantes para enfriar la sangre. El Calor en la sangre se manifiesta como enfermedades cutáneas rojas, calientes y pruriginosas, o como hemorragias. Sangrar V-40 drena físicamente el Calor tóxico y la estasis de sangre directamente del nivel profundo del canal: al liberar unas gotas de sangre oscura se reduce la presión y la temperatura en el sistema vascular. Indicado en erisipela, urticaria, eccema agudo, forúnculos, prurito severo por Calor en la sangre, epistaxis incesante.'
      },
      {
        title: 'Aclara Calor de Verano · golpe de calor · gastroenteritis aguda',
        text: 'El «Calor de Verano» (huo luan) ataca causando fiebre, sudoración, sed y trastornos digestivos agudos (vómitos y diarrea repentinos). Como He-Mar tiene fuerte acción descendente que armoniza Estómago e Intestinos y elimina Calor patógeno del sistema. Indicado en golpe de calor e insolación con fiebre, inquietud y vómitos, gastroenteritis aguda con vómito y diarrea súbitos (especialmente en verano o por intoxicación alimentaria).'
      },
      {
        title: 'Beneficia la Vejiga · trata hemorroides',
        text: 'Como punto del canal de la Vejiga influye sobre el órgano Fu; además el canal tiene ramas que conectan con el ano. El estancamiento de qi y sangre en el canal o la acumulación de Humedad-Calor causan hemorroides y problemas urinarios. V-40 mueve la sangre estancada y aclara Calor-Humedad del Jiao Inferior. Indicado en hemorroides (especialmente dolorosas, sangrantes o inflamadas — el sangrado del punto es técnica clásica), enuresis y micción difícil.'
      },
      {
        title: 'Diferencial en el canal · V-40 vs. V-60, V-63 y V-58',
        text: 'V-40 (He-Mar y Comando Lumbar) es insustituible en cualquier lumbalgia o ciática —aguda o crónica— y único en el canal para enfriar Calor en la sangre (piel, erisipela) y golpe de calor mediante sangrado; frente a V-60 (más distal y clave en cefalea occipital y tobillo), V-63 (Xi-Hendidura para esguince agudo y epilepsia) y V-58 (Luo para raíz renal y pantorrilla).'
      }
    ]
  },

  'V-58': {
    name: 'Fēiyáng',
    spanish: 'Volando hacia Arriba · Vuelo del Yang',
    chinese: '飛揚',
    audio: 'assets/audio/points/V-58.mp3',
    clinicalKey: '<b>Luo</b> del Vejiga — puente al Riñón acoplado. Trata el dolor lumbar con <em>componente de deficiencia de Riñón</em> subyacente. También libera el exterior (cefaleas) y trata hemorroides.',
    locationSteps: [
      'Localizar primero <b>V-60</b> (entre el maléolo externo y el tendón de Aquiles).',
      'Subir <b>7 cun</b> proximal desde V-60 sobre la cara posterolateral de la pierna.',
      'Palpar el <b>borde inferior del vientre del músculo gastrocnemio</b> (gemelo).',
      'El punto se aloja a 1 cun lateral y distal a V-57, en el borde del músculo.'
    ],
    indications: [
      'Ciática y dolor lumbar (con deficiencia de Riñón)',
      'Dolor, debilidad y calambres del gastrocnemio',
      'Cefalea, mareos, dolor occipital',
      'Congestión nasal, epistaxis',
      'Hemorroides dolorosas o sangrantes',
      'Fiebre y escalofríos en fase Tai Yang'
    ],
    technique: {
      depth: '0,7–1,0 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local con irradiación por la pantorrilla'
    },
    combinations: [
      { points: ['V-58', 'R-3'], use: 'Dolor lumbar crónico con deficiencia de Riñón' },
      { points: ['V-58', 'V-57'], use: 'Calambres del gastrocnemio, hemorroides' },
      { points: ['V-58', 'VB-20'], use: 'Cefalea por Viento externo' }
    ],
    clinicalNote: 'Como Luo que comunica con el Riñón, es útil cuando el <em>dolor de espalda crónico</em> tiene raíz en deficiencia de Riñón (dolor sordo, peor con el cansancio) en lugar de obstrucción aguda.',
    nameOrigin: {
      chars: [
        { char: '飛', pinyin: 'fēi', meaning: 'volar, elevarse en el aire' },
        { char: '揚', pinyin: 'yáng', meaning: 'levantar, elevar, alzar; también: dispersar al viento' }
      ],
      explanation: 'El nombre evoca el vuelo del qi Yang. Como Luo del canal Tai Yang, Fēiyáng es el punto desde donde se ramifica un colateral que «vuela» hacia el canal acoplado del Riñón (Shào Yīn). El qi Yang del canal más largo del cuerpo «alza el vuelo» aquí para conectar con su Yin contraparte. Esta imagen del vuelo también alude a su capacidad para tratar el qi rebelde que asciende patológicamente (cefaleas) y para liberar el exterior (despejar el cielo nublado del Tai Yang).'
    },
    meridian: 'Vejiga',
    element: '—',
    types: ['Luo (络)'],
    location:
      'En la pantorrilla, a 7 cun proximal a V-60 (detrás del maléolo externo), en el borde inferior del músculo gastrocnemio.',
    functions: [
      {
        title: 'Puente Tai Yang ↔ Shao Yin',
        text: 'Como Luo conecta el canal de la Vejiga (Tai Yang) con el del Riñón (Shao Yin) — su par acoplado interior-exterior. Esta conexión le permite tratar trastornos del propio canal de la Vejiga (exceso) e influir sobre el Riñón (deficiencia), armonizando la relación Exterior–Interior. Su nombre «Vuelo del Yang» sugiere su capacidad para dispersar el exceso de Yang o los patógenos que atrapan la parte superior o exterior del cuerpo.'
      },
      {
        title: 'Expulsa Viento · aclara Calor del Tai Yang',
        text: 'El Tai Yang es la primera barrera contra patógenos externos. Cuando el Viento-Frío o Viento-Calor invaden, obstruyen el flujo de Wei Qi causando síntomas en el recorrido superior (cabeza, cuello, nariz). Como Luo, V-58 activa la circulación en los colaterales y dispersa el patógeno atrapado, liberando la superficie y aclarando el Calor que congestiona la cabeza. Indicado en cefalea y mareos (especialmente dolor occipital o sensación de pesadez por Viento o ascenso de Yang), congestión nasal y epistaxis, fiebre y escalofríos en etapas iniciales (síndrome Tai Yang).'
      },
      {
        title: 'Activa el canal · dolor lumbar y ciática (uso clínico más común)',
        text: 'El canal recorre zona lumbar, glúteos y parte posterior de la pierna. Situado estratégicamente en la pantorrilla entre tendón y músculo, V-58 tiene fuerte acción distal para movilizar qi y sangre a lo largo de todo el canal. Como Luo comunica con el Riñón, permitiendo tratar el dolor de espalda con componente de deficiencia de Riñón subyacente (crónico y sordo). Indicado en ciática y dolor lumbar (punto distal fundamental para el dolor que irradia desde la espalda baja por glúteo, muslo y pantorrilla), dolor, debilidad y calambres del gastrocnemio («pierna de atleta»).'
      },
      {
        title: 'Trata las hemorroides',
        text: 'Indicación clásica de los puntos distales del canal de la Vejiga. El canal tiene ramas que rodean el ano: el Calor o Humedad-Calor acumulados pueden descender y estancarse en el recto causando hemorroides. V-58 drena este Calor y estancamiento del extremo inferior del tronco activando el canal. Indicado en hemorroides dolorosas o sangrantes.'
      },
      {
        title: 'Tonifica el Riñón vía conexión Luo',
        text: 'En insuficiencia de qi de Riñón que se manifiesta con síntomas de exceso en el canal de la Vejiga (dolor crónico de espalda con agudizaciones, nefritis crónica), V-58 sirve como puente para armonizar ambos. El Gran Compendio indica: exceso en el Luo → congestión nasal y dolor de cabeza; deficiencia → epistaxis. V-58 regula ambos estados a través de la conexión Tai Yang / Shao Yin.'
      },
      {
        title: 'Diferencial en el canal · V-58 vs. V-40, V-60 y V-63',
        text: 'Elige V-58 (Luo) cuando el dolor lumbar o la ciática cursan sobre un terreno de deficiencia de Riñón (sordo, crónico, con fatiga), en calambres del gemelo o en congestión nasal y hemorroides; frente a V-40 (Comando general lumbar y sangrado), V-60 (analgesia distal de toda la línea posterior) y V-63 (bloqueo agudo súbito).'
      }
    ]
  },

  'V-63': {
    name: 'Jīnmén',
    spanish: 'Puerta Dorada',
    chinese: '金門',
    audio: 'assets/audio/points/V-63.mp3',
    clinicalKey: '<b>Xi-Hendidura</b> del Vejiga y reunión con el <em>Yang Wei Mài</em>. Válvula de emergencia para <em>lumbalgia aguda</em> y epilepsia (especialmente convulsiones diurnas).',
    locationSteps: [
      'Pedir al paciente que apoye el <b>pie</b> con el borde lateral visible.',
      'Identificar la <b>tuberosidad del 5.º metatarsiano</b> (el saliente óseo grande del borde lateral del pie).',
      'Palpar la <b>depresión</b> posterior e inferior a esa tuberosidad (hacia el talón).',
      'El punto se aloja en esa hendidura, en el <em>borde lateral del pie</em>.'
    ],
    indications: [
      'Lumbalgia aguda, esguince lumbar',
      'Epilepsia, convulsiones infantiles (diurnas)',
      'Dolor en pierna y maléolo externo',
      'Calambres y rigidez de las piernas',
      'Palpitaciones y agitación',
      'Cefalea occipital o lateral'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local'
    },
    combinations: [
      { points: ['V-63', 'V-40'], use: 'Lumbalgia aguda con espasmo' },
      { points: ['V-63', 'VB-34'], use: 'Calambres y rigidez de las piernas' },
      { points: ['V-63', 'DU-26'], use: 'Convulsiones agudas, epilepsia' }
    ],
    clinicalNote: 'Como <em>Xi-Hendidura</em>, es punto de elección para el <b>dolor lumbar agudo</b> que paraliza al paciente (esguince súbito). La conexión con el Yang Wei Mài y la entrada del Tai Yang al cerebro fundamentan su uso en epilepsia.',
    nameOrigin: {
      chars: [
        { char: '金', pinyin: 'jīn', meaning: 'oro, metal, dorado; lo preciado y resistente' },
        { char: '門', pinyin: 'mén', meaning: 'puerta, portal, umbral de entrada' }
      ],
      explanation: 'El nombre evoca un portal precioso al cuerpo. Como Xi-Hendidura del canal de la Vejiga y punto de reunión con el Yang Wei Mài (vaso enlace yang), Jīnmén es una «puerta dorada» que abre el acceso a niveles profundos del Yang: tanto al canal principal (donde acumula qi y sangre como Xi) como a la red yang sistémica del Yang Wei Mài. Por aquí se entra en emergencias para condiciones agudas (lumbalgia súbita, epilepsia diurna). El «oro» también alude a su valor clínico: punto de elección cuando el dolor lumbar agudo paraliza al paciente.'
    },
    meridian: 'Vejiga',
    element: '—',
    types: ['Xi-Hendidura (郄)', 'Reunión con el Yang Wei Mai'],
    location:
      'En la depresión posterior a la tuberosidad del quinto metatarsiano, en el borde lateral del pie.',
    functions: [
      {
        title: 'Xi-Hendidura · puerta de emergencia',
        text: 'Los Xi son lugares donde qi y sangre fluyen profundamente y se acumulan. Acción potente, rápida y penetrante para condiciones agudas, severas y dolorosas que afectan canal y órgano Fu — válvula de emergencia para aliviar dolor intenso. Además es punto de reunión con el Yang Wei Mai, que enlaza todos los canales Yang y gobierna el Exterior: esta conexión refuerza su capacidad para tratar patologías que afectan la superficie del cuerpo, la coordinación de los canales Yang y trastornos neurológicos (epilepsia).'
      },
      {
        title: 'Alivia dolor agudo · lumbalgia aguda (acción principal)',
        text: 'Función más destacada como Xi del Tai Yang. El canal de la Vejiga domina espalda y región lumbar. Cuando patógenos (Viento-Frío-Humedad) o trauma causan bloqueo agudo, qi y sangre se estancan provocando dolor severo e inmovilidad. V-63 desbloquea vigorosamente este estancamiento agudo, rompiendo el síndrome Bi y relajando los tendones espasmódicos a lo largo de la columna y la pierna. Indicado en lumbalgia aguda y esguince lumbar (punto distal esencial para el dolor de espalda repentino y severo con dificultad para agacharse o levantarse), dolor en pierna y maléolo externo, dolor en pantorrilla y talón.'
      },
      {
        title: 'Calma el Shen · extingue Viento interno · epilepsia',
        text: 'El canal de la Vejiga entra en el cerebro (Mar de la Médula) en la parte superior de la cabeza. Como reunión con el Yang Wei, V-63 tiene influencia sobre el equilibrio del Yang en el cuerpo. Cuando el Viento interno agita el cerebro o el Yang se descontrola, hay convulsiones, epilepsia y agitación. V-63 pacifica el Viento interno, desciende el Yang y «despierta» el cerebro. Indicado en epilepsia y convulsiones infantiles (especialmente ataques diurnos, asociados al Yang), palpitaciones y agitación.'
      },
      {
        title: 'Relaja los tendones · espasmos del canal',
        text: 'El canal de la Vejiga gobierna gran parte de la musculatura extensora del cuerpo. La obstrucción por Frío o Humedad causa contracción y calambres. Como punto de acumulación, V-63 es particularmente eficaz para los espasmos agudos y la rigidez de los tendones a lo largo del canal. Indicado en calambres y rigidez de las piernas, incapacidad para flexionar o extender por tensión tendinosa.'
      },
      {
        title: 'Beneficia cabeza y sentidos',
        text: 'Como punto distal drena el exceso de la cabeza: al activar el extremo inferior del canal «tira» de la energía estancada en la parte superior. Indicado en cefalea occipital o lateral (por su conexión con Yang Wei), sordera súbita y tinnitus (auxiliar para desbloquear los canales Yang que nutren los oídos).'
      },
      {
        title: 'Diferencial en el canal · V-63 vs. V-64, V-60 y V-40',
        text: 'V-63 (Xi-Hendidura proximal a la tuberosidad del 5.º metatarsiano) es la válvula de emergencia en esguince lumbar agudo paralizante, espasmos tendinosos y convulsiones diurnas; frente a V-64 (Yuán distal a la tuberosidad, regulación más estable del eje Vejiga-Riñón y el miedo), V-60 (dolor subagudo/crónico de toda la línea posterior) y V-40 (Comando lumbar y Calor en sangre).'
      }
    ]
  },

  'V-64': {
    name: 'Jīnggǔ',
    spanish: 'Hueso Capital',
    chinese: '京骨',
    audio: 'assets/audio/points/V-64.mp3',
    clinicalKey: '<b>Yuán-Fuente</b> del Vejiga — único Yuán de canal Yang que se aloja junto a una gran prominencia ósea. Aclara Calor y Viento del Tai Yang; trata el miedo (emoción del Agua).',
    locationSteps: [
      'Pedir al paciente que apoye el <b>pie</b> con el borde lateral visible.',
      'Identificar la <b>tuberosidad del 5.º metatarsiano</b> («el hueso capital», gran prominencia del borde lateral).',
      'El punto se aloja en la depresión <b>distal e inferior</b> a esa tuberosidad (hacia los dedos).',
      'En la <em>unión piel roja-blanca</em> del borde lateral del pie. (Nota: V-63 está proximal a la tuberosidad; V-64 está distal).'
    ],
    indications: [
      'Cefalea occipital, rigidez nucal',
      'Mareos y vértigo',
      'Epistaxis por Calor',
      'Dolor de espalda, lumbar y ciática',
      'Miedo, propensión al susto, palpitaciones',
      'Dolor del borde lateral del pie'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local'
    },
    combinations: [
      { points: ['V-64', 'V-60'], use: 'Cefalea occipital con rigidez' },
      { points: ['V-64', 'R-3'], use: 'Pareja Yuán Vejiga-Riñón (Tai Yang / Shao Yin)' },
      { points: ['V-64', 'DU-20'], use: 'Mareos por ascenso de Yang' }
    ],
    clinicalNote: 'Como Yuán-Fuente, accede al Yuan Qi del canal Vejiga. Útil para <em>regular el miedo</em> (emoción del sistema Agua Riñón-Vejiga) en pacientes con sobresaltos fáciles. <em>Diferenciación con V-63</em>: V-64 distal a la tuberosidad, V-63 proximal.',
    nameOrigin: {
      chars: [
        { char: '京', pinyin: 'jīng', meaning: 'capital, gran ciudad, sede principal' },
        { char: '骨', pinyin: 'gǔ', meaning: 'hueso' }
      ],
      explanation: 'El «hueso capital» es la tuberosidad del 5º metatarsiano — una prominencia ósea grande, visible y palpable en el borde lateral del pie, conocida clásicamente como el «hueso mayor» del pie. Jīnggǔ se aloja distal e inferior a esta prominencia. Como Yuán-Fuente del canal de la Vejiga, su nombre señala el principal hito óseo de la región: la «capital» topográfica desde la cual se accede al Yuan Qi del canal Tai Yang — sede principal del qi original de la Vejiga.'
    },
    meridian: 'Vejiga',
    element: '—',
    types: ['Yuán-Fuente (原)'],
    location:
      'En el borde lateral del pie, en la depresión distal e inferior a la tuberosidad del quinto metatarsiano, en la unión de la piel roja y blanca.',
    functions: [
      {
        title: 'Yuán-Fuente · qi original del canal Yang',
        text: 'Los Yuán-Fuente son donde el qi Original (Yuan Qi) emerge y se concentra, con conexión directa al Sanjiao que lo distribuye a los doce canales. En los canales Yang se usan tradicionalmente para expulsar patógenos y tratar exceso, pero también para tonificar el qi del canal en deficiencia crónica. V-64 es fundamental para regular el qi de la Vejiga y su relación con el Riñón (Shao Yin).'
      },
      {
        title: 'Aclara Calor · expulsa Viento · beneficia cabeza y cuello',
        text: 'El canal recorre toda la parte posterior de cabeza y cuello. Cuando el Viento-Calor externo invade el Tai Yang o el Calor interno asciende, hay dolor intenso, rigidez y congestión. Como Yuán-Fuente tiene fuerte capacidad para movilizar el qi del canal y expulsar patógenos: «tira» de la energía excesiva hacia abajo. Indicado en cefalea occipital y rigidez nucal (especialmente con calor o pesadez), mareos y vértigo por ascenso de Yang o Viento, epistaxis por Calor que fuerza la sangre.'
      },
      {
        title: 'Activa el canal · dolor lumbar y pierna',
        text: 'Como punto distal en el pie mueve qi y sangre a lo largo del extenso recorrido del canal. Desobstruye el estancamiento por Viento-Frío-Humedad. Indicado en dolor de espalda y lumbar, ciática que irradia por la parte posterior de la pierna, dolor en el borde lateral del pie.'
      },
      {
        title: 'Calma el Shen · trata el miedo (emoción del Agua)',
        text: 'El Riñón y la Vejiga son Agua y su emoción es el miedo. Cuando el qi del sistema Agua está desequilibrado, hay miedo, pánico o sobresaltos fáciles. Como Yuán-Fuente del canal Vejiga (acoplado con Riñón), V-64 regula directamente el qi del sistema Agua y la emoción del miedo. Indicado en miedo, propensión al susto y palpitaciones, manía y agitación (aclara Calor que agita el Shen y regula el Agua que controla el Fuego del Corazón).'
      },
      {
        title: 'Diferencial en el canal · V-64 vs. V-63, V-65 y V-66',
        text: 'V-64 (Yuán-Fuente) regula el Yuan Qi del Tai Yang en cefaleas occipitales, dolor dorsal persistente y sobresaltos o miedo ligados al eje Agua (pareja Yuán V-64 + R-3); frente a V-63 (Xi-Hendidura para esguince lumbar agudo y epilepsia), V-65 (sedación de exceso de Yang/Viento) y V-66 (Ying-Manantial enfriador de Calor agudo).'
      }
    ]
  },

  /* ====================== RIÑÓN ====================== */

  'R-1': {
    name: 'Yǒngquán',
    spanish: 'Manantial Burbujeante',
    chinese: '湧泉',
    audio: 'assets/audio/points/R-1.mp3',
    clinicalKey: '<b>Jing-Pozo</b> y <b>Madera</b> del Riñón — único punto del canal en la <em>planta del pie</em>. Punto de emergencia y de descenso: <em>ancla el Yang ascendente</em> y restaura la conciencia.',
    locationSteps: [
      'Pedir al paciente que apoye el pie o se acueste boca abajo.',
      'Flexionar los dedos del pie hacia la planta: se forma una <b>depresión en forma de «V»</b> en el centro anterior de la planta.',
      'El punto se aloja en esa depresión, en la <b>unión del tercio anterior con los dos tercios posteriores</b> de la línea que va del 2.º dedo al talón.',
      'Entre el <b>2.º y 3.er metatarsiano</b>, en el punto más hundido al flexionar los dedos.'
    ],
    indications: [
      'Pérdida de conciencia, síncope, golpe de calor',
      'Hipertensión, cefalea por ascenso de Yang',
      'Insomnio, ansiedad, agitación',
      'Convulsiones infantiles, epilepsia',
      'Dolor de garganta, sequedad de boca',
      'Dolor y frialdad de la planta del pie'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida (preferible indirecta — punto muy sensible)',
      deqi: 'Distensión local intensa, a veces dolorosa'
    },
    combinations: [
      { points: ['R-1', 'DU-26'], use: 'Reanimación en pérdida de conciencia' },
      { points: ['R-1', 'H-3', 'VB-20'], use: 'Hipertensión por ascenso de Yang del Hígado' },
      { points: ['R-1', 'C-3'], use: 'Insomnio por desarmonía Corazón-Riñón' }
    ],
    clinicalNote: 'Punto muy sensible: <b>evitar punción profunda o moxa prolongada</b>. La moxa o emplastos herbales en R-1 «conducen el Fuego hacia abajo» — técnica clásica para hipertensión y fuego ascendente. Como punto más inferior del cuerpo, ancla el Yang rebelde.',
    meridian: 'Riñón',
    element: 'Madera',
    types: ['Jing-Pozo (井)', 'Punto Madera', 'Uno de los Nueve Puntos Yang Restauradores'],
    location:
      'En la planta del pie, en la depresión que se forma al flexionar los dedos, entre el segundo y tercer metatarsiano, aproximadamente en el tercio anterior de la línea media plantar.',
    functions: [
      {
        title: 'Punto de emergencia · Punto Hijo · calienta el Yang del Shao Yin',
        text: 'Como Jing-Pozo del canal Shao Yin y punto Madera sobre un canal Agua (Agua genera Madera), R-1 es el Punto Hijo del Riñón — lo que explica su excepcional capacidad para drenar excesos y anclar hacia abajo. Abre los orificios, elimina el frío, calienta el Yang del Shao Yin y es punto comúnmente usado en emergencias (reanimación con DU-26). Conecta los canales del Hígado (Madera) y del Riñón (Agua): suplementa Agua y humedece la Madera, deteniendo espasmos y convulsiones — útil en epilepsia, convulsiones pediátricas y todo cuadro donde el agua no irriga la madera y el fuego restringido genera viento.'
      },
      {
        title: 'Yin que no restringe el Yang · enfermedades penetrantes hacia arriba',
        text: 'Idóneo cuando el yin no restringe el yang en pacientes constitucionalmente deficientes de yin y en síncope de qi inducido por agitación emocional. Como Madera en canal Agua, suplementa Agua para humedecer la Madera y nutre el yin para restringir el yang: alivia naturalmente el contraflujo y el caos. Indicado en hipertensión, arteriosclerosis, insomnio, cefalea Yang, sordera, tinnitus y todas las enfermedades de naturaleza ascendente. La moxibustión o yesos herbales aplicados externamente en R-1 conducen el calor hacia abajo (hipertensión, fuego ascendente, lumbago, calor abdominal contraído).'
      },
      {
        title: 'Detiene hemorragias por contraflujo',
        text: 'Punzar R-1 hace que el yin se calme y el yang se estabilice, deteniendo naturalmente la epistaxis. En expectoración de sangre (Fuego que abrasa el Pulmón, exceso arriba y deficiencia abajo con qi de contraflujo), R-1 nutre el agua para humedecer la madera, por lo que la madera deja de ser hiperactiva y no agita el fuego del viento.'
      },
      {
        title: 'Abre los orificios · lactancia y oído',
        text: 'Como Jing-Pozo abre los orificios. En sordera y tinnitus por qi restringido que bloquea el orificio del oído, R-1 suaviza el Hígado, mueve el qi, drena el fuego y abre el orificio. En mujeres postparto con lactancia bloqueada, según el principio de «seleccionar puntos abajo para tratar enfermedades arriba», punzar R-1 hace que el pecho secrete leche, eficaz tanto en lactancia insuficiente como bloqueada.'
      },
      {
        title: 'Calma el Shen · uno de los Nueve Yang Restauradores',
        text: 'Tiene fuerte acción calmante: comúnmente usado para qi de contraflujo, caos y sangre. El insomnio en pacientes neurasténicos (patrón de deficiencia del Hígado) a menudo se cura con acupuntura en R-1 o V-18.'
      },
      {
        title: 'Trastornos del jiao inferior · órganos reproductivos',
        text: 'Como Madera en canal Agua, comúnmente usado para enfermedades de los órganos reproductivos. Eficaz en dolor frío de pies, lumbago, abdomen inferior (especialmente mujeres con bultos y dolor), dolor de vejiga/genitales/intestinos, infertilidad.'
      },
      {
        title: 'Trastornos sistémicos múltiples',
        text: 'Efectivo en enfermedades respiratorias (fiebre, tos), cardíacas (carditis, palpitaciones, desmayo), renales (crónicas y agudas) y como Jing-Pozo para inflamación aguda del canal (tonsilitis e inflamación periamigdalina).'
      },
      {
        title: '⚠ Precauciones de punción',
        text: 'R-1 puede ser muy sensible: si se punza profundo o se aplica moxibustión mucho tiempo, el paciente fácilmente siente calor o dolor. Evitar punción excesiva o moxibustión prolongada; preferir moxibustión indirecta con jengibre, sal o ajo.'
      },
      {
        title: 'Diferencial en el canal · R-1 vs. R-2 y R-3',
        text: 'R-1 (Jing-Pozo Hijo en la planta) es el ancla descendente de urgencia para reanimación, hipertensión (con H-3 y VB-20), cefalea de vértice, fuego ascendente e insomnio por exceso arriba/vacío abajo (con C-3); frente a R-2 (Ying-Manantial Fuego que despeja Calor por deficiencia de yin en el Jiao Inferior) y R-3 (Yuán-Fuente tónico de fondo que reconstruye yin y yang del Riñón sin la intensidad dolorosa plantar de R-1).'
      }
    ]
  },

  'R-2': {
    name: 'Rángǔ',
    spanish: 'Valle de Fuego',
    chinese: '然谷',
    audio: 'assets/audio/points/R-2.mp3',
    clinicalKey: '<b>Ying-Manantial</b> y <b>Fuego</b> del Riñón. Su nombre «Valle de Fuego» refleja su acción cardinal: <em>aclarar el Calor por deficiencia de yin</em> y el fuego deficiente del Ming Men.',
    locationSteps: [
      'Pedir al paciente que apoye el <b>pie</b> con el lado medial visible.',
      'Identificar la <b>tuberosidad del hueso navicular</b> (saliente óseo prominente en el medio del borde interno del pie).',
      'El punto se aloja en la <b>depresión inferior</b> a esa tuberosidad.',
      'En la <em>unión piel roja-blanca</em> del borde medial del pie.'
    ],
    indications: [
      'Trastorno de desgaste y sed (diabetes)',
      'Pies calientes e inquietos, picazón genital',
      'Menstruación irregular, infertilidad',
      'Emisión seminal, sudores nocturnos',
      'Diarrea con comida no digerida (fuego Ming Men deficiente)',
      'Prolapso uterino, dolor de garganta'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida (útil para fuego Ming Men deficiente)',
      deqi: 'Distensión local con irradiación al pie'
    },
    combinations: [
      { points: ['R-2', 'C-3'], use: 'Insomnio (restaura interacción Agua-Fuego)' },
      { points: ['R-2', 'B-6'], use: 'Drenar Calor del Riñón, trastornos ginecológicos' },
      { points: ['R-2', 'R-1'], use: 'Dolor intenso de los dedos del pie' }
    ],
    clinicalNote: 'Punto distintivo: aclara el <b>Calor por deficiencia de yin</b> en lugar de nutrir el yin. Su nombre alternativo significa «cocinar comida» — alude a su uso en diarrea con comida no digerida por fuego deficiente del Ming Men.',
    meridian: 'Riñón',
    element: 'Fuego',
    types: ['Ying-Manantial (荥)', 'Punto Fuego'],
    location:
      'En el lado medial del pie, en la depresión inferior a la tuberosidad del hueso navicular, en la unión piel roja-blanca.',
    functions: [
      {
        title: 'Aclara Calor por deficiencia de yin (acción principal)',
        text: 'Los Riñones son la raíz del yin y el yang del cuerpo. Cuando el yin del Riñón es deficiente, sus funciones de nutrir y humedecer se afectan y el fuego Ming Men puede arder fuera de control. La fortaleza de R-2 — como su nombre («Valle de Fuego») implica — es aclarar este Calor por deficiencia, en lugar de nutrir el yin. Indicado en trastorno de desgaste y sed, pies calientes e inquietos, picazón genital por deficiencia de yin. Su acción se centra particularmente en el jiao inferior.'
      },
      {
        title: 'Ren Mai · Chong Mai · trastornos reproductivos',
        text: 'Cuando el yin del Riñón falla en nutrir el Ren Mai y el Chong Mai puede haber menstruación irregular e infertilidad. Cuando el Calor por deficiencia agita la puerta de la esencia, en hombres puede haber emisión seminal o emisiones nocturnas (con o sin sueños); en ambos sexos puede haber deseo sexual excesivo. Si el qi del Riñón es deficiente, puede haber prolapso uterino.'
      },
      {
        title: 'Miedo y temor del Shao Yin',
        text: 'La emoción asociada al Riñón es el miedo. En deficiencia del Riñón hay propensión al miedo y susto, con sentimiento constante de alarma «como si uno fuera a punto de ser aprehendido». R-2 está indicado para estos sentimientos de presentimiento.'
      },
      {
        title: 'Fuego deficiente del Ming Men · «cocinar comida»',
        text: 'Como Fuego en canal Agua, R-2 es extremadamente efectivo para fuego deficiente en el Ming Men — patrón de fuego deficiente dentro del agua. Habitualmente se manifiesta con diarrea crónica con comida no digerida en las heces; un nombre alternativo del punto significa «cocinar comida».'
      },
      {
        title: 'Restaura la interacción Agua-Fuego · Shao Yin Corazón-Riñón',
        text: 'Como Fuego de un canal Agua, restaura la interacción entre Agua y Fuego. Usado en combinación con el punto Agua de un canal de Fuego (C-3) es muy bueno para tratar insomnio. Las Obras Completas de Jing-yue: «Yin y yang son del mismo origen. El fuego es el gobernante del agua, el agua es la fuente del fuego».'
      },
      {
        title: 'Drena Calor del Riñón · combinaciones útiles',
        text: 'Drena principalmente Calor del Riñón; los resultados mejoran combinado con B-6. Eficaz para enfermedades ginecológicas, sistema urinario, garganta y enfermedades del Corazón (especialmente síntomas de Calor del canal del Riñón). Alta tasa de efectividad al drenar en inflamación uterina, infecciones urinarias (uretritis, cistitis), tonsilitis y carditis. Combinarlo con R-1 para dolor intenso de los dedos del pie.'
      },
      {
        title: 'Diferencial en el canal · R-2 vs. R-3 y R-1',
        text: 'Elige R-2 (Ying-Manantial Fuego) cuando domina el Calor por vacío de yin (pies calientes, prurito genital, diabetes/sed, infecciones urinarias con ardor) o el fuego deficiente del Ming Men con diarrea de alimentos sin digerir; frente a R-3 (reconstruye la raíz del yin y el yang del Riñón) y R-1 (ancla el Yang/Fuego que ya ha subido violentamente a la cabeza o al Shen).'
      }
    ]
  },

  'R-3': {
    name: 'Tàixī',
    spanish: 'Arroyo Supremo',
    chinese: '太溪',
    audio: 'assets/audio/points/R-3.mp3',
    clinicalKey: '<b>Shu-Arroyo</b>, <b>Tierra</b> y <b>Yuán-Fuente</b> del Riñón — <em>punto representativo del qi congénito</em>. Trata tanto deficiencia de yin como de yang del Riñón. Uno de los puntos más importantes del cuerpo.',
    locationSteps: [
      'Pedir al paciente que apoye el pie con el <b>tobillo interno visible</b>.',
      'Identificar la <b>prominencia del maléolo medial</b> y el <b>tendón de Aquiles</b> por detrás.',
      'El punto se aloja en la <b>depresión</b> entre el punto más alto del maléolo medial y el tendón de Aquiles.',
      'Al nivel de la punta del maléolo — forma pareja con V-60 (al otro lado del tobillo).'
    ],
    indications: [
      'Lumbago crónico por deficiencia de Riñón',
      'Tinnitus, sordera, vértigo',
      'Asma crónica (Riñón no recibe el qi)',
      'Impotencia, emisión seminal, infertilidad',
      'Sudores nocturnos, sequedad de garganta',
      'Insomnio, mala memoria (Corazón-Riñón)'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Perpendicular hacia V-60',
      moxa: '<em>Muy recomendada</em> (tonifica yang del Riñón)',
      deqi: 'Distensión local con irradiación al talón o planta'
    },
    combinations: [
      { points: ['R-3', 'V-23'], use: 'Tonificar el Riñón (Yuán + Shu)' },
      { points: ['R-3', 'Pc-7'], use: 'Emisión seminal (restaura Corazón-Riñón)' },
      { points: ['R-3', 'C-7'], use: 'Sofocos menopáusicos' }
    ],
    clinicalNote: 'Punto cardinal para tonificar el Riñón — base de toda la energía congénita. Indicado en lumbago por deficiencia, dolor de talón, y todo patrón de <em>«exceso arriba y deficiencia abajo»</em>. Recomendado por Sūn Sī-miǎo para asma crónica.',
    meridian: 'Riñón',
    element: 'Tierra',
    types: ['Shu-Arroyo (输)', 'Yuán-Fuente (原)', 'Punto Tierra'],
    location:
      'En la depresión entre la prominencia del maléolo medial y el tendón de Aquiles, al nivel de la punta del maléolo.',
    functions: [
      {
        title: 'Punto representativo del Riñón · qi congénito',
        text: 'Como Yuán-Fuente del canal del Riñón, R-3 es donde el qi congénito emerge: regula los órganos internos. Se usa para todas las enfermedades del canal del Riñón, ya sea por yin del Riñón dañado o yang del Riñón insuficiente. El yin es la raíz de todos los fluidos yin del cuerpo; el yang es el poder detrás de todas las actividades de la vida.'
      },
      {
        title: 'Trastornos reproductivos · genitourinarios',
        text: 'En mujeres: descarga vaginal anormal, menstruación irregular. En hombres: impotencia, emisión seminal, agotamiento sexual. En ambos: micción urinaria difícil, retención de orina, edema. La estrecha relación Riñón-función sexual subraya su uso en impotencia, emisión seminal y agotamiento por actividad sexual excesiva.'
      },
      {
        title: 'Suplementa el Riñón · estimula el cerebro · trata cefaleas',
        text: 'Trata cefalea por deficiencia del Riñón con mareos: suplementa el Riñón, estimula el cerebro, humedece el yin y desciende el Fuego. Si la insuficiencia del Riñón y la vacuidad de la médula dan lugar a cefalea y mareos, mientras la sangre no llena los oídos (sordera, tinnitus), R-3 suplementa Hígado y Riñón resolviendo naturalmente el cuadro.'
      },
      {
        title: 'Regula la micción · poliuria y retención',
        text: 'Como Tierra de un canal Agua, fuerte en regular la micción. La poliuria por qi del Riñón deficiente con función pobre de la Vejiga (orina no controlada y micción frecuente) se trata punzando R-3 para suplementar e impulsar el qi del Riñón y asegurar la retención urinaria.'
      },
      {
        title: 'Restaura interacción Corazón-Riñón · Shao Yin',
        text: 'Combinar R-3 con Pc-7 (Yuán del Pericardio) para emisión seminal restaurando la interacción Riñón-Corazón. Con C-7 (Yuán del Corazón) para sofocos menopáusicos. Cuando el Corazón y los Riñones pierden la armonía, el yang del Corazón no desciende a calentar los Riñones, y el yin del Riñón no nutre el yin del Corazón ni controla el fuego del Corazón: hay insomnio, sueños excesivos y mala memoria, graves y crónicos. R-3 refuerza el Riñón para apoyar al Corazón.'
      },
      {
        title: 'Cólico renal · piedras urinarias',
        text: 'Cuando el Riñón no gobierna el agua, los fluidos se estancan y el calor de la Vejiga los transforma en piedras. El cólico renal surge cuando el qi húmedo-calor y los cálculos obstruyen las vías urinarias. R-3 fortalece el lumbar y la función renal, favorece la eliminación del calor húmedo, mueve el qi y transforma el agua: libera las vías urinarias y detiene el dolor. Combinado con hierbas chinas, las piedras pueden expulsarse.'
      },
      {
        title: 'Disarmonía Agua-Tierra · diarrea previa al amanecer',
        text: 'Como Tierra de un canal Agua, esencial para enfermedades del Riñón con síntomas del Bazo (dolor de estómago, estreñimiento). En deficiencia del Riñón con frío y fuego que no genera tierra: muy efectivo para diarrea previa al amanecer. Trata también diabetes, albuminuria e insuficiencia renal por su capacidad de tratar simultáneamente qi congénito (Riñón) y postnatal (Tierra).'
      },
      {
        title: 'Deficiencia de yin del Riñón · garganta, intestinos, dientes, oídos',
        text: 'R-3 es el punto principal para tratar la deficiencia de yin que afecta áreas alcanzadas por el canal o dominadas por el Riñón: dolor de garganta crónico de bajo grado (peor por la tarde, noche o con cansancio), dificultad en la defecación por intestinos secos, dolor dental crónico con aflojamiento de los dientes («los dientes son el excedente de los huesos»), tinnitus y sordera («el qi de Riñón se abre en los oídos»).'
      },
      {
        title: 'Pulmón-Riñón · «exceso arriba, deficiencia abajo»',
        text: 'El Pulmón es el «dosel» y los Riñones la raíz. Dos patrones: (1) Deficiencia de yin de Riñón que no humedece y enfría el Pulmón → sibilancias, tos seca, esputo con sangre. (2) Los Riñones no anclan el qi del Pulmón → disnea, tos y asma. R-3 está indicado en ambos (recomendado por Sūn Sī-miǎo).'
      },
      {
        title: 'Lumbar · talón · colapso de Yang',
        text: 'El canal primario, el luo y los tendinomusculares del Riñón ascienden por la columna: cualquier deficiencia del Riñón desnutre tendones, músculos y huesos, especialmente la región lumbar (residencia del Riñón). Usado en dolor lumbar por deficiencia (pareja Yuán + Shu con V-23) y dolor de talón (deficiencia, lesión traumática o bloqueo doloroso) — punturar hasta que la sensación irradie fuertemente al talón. Citado en el Canto de las Nueve Agujas para Retornar el Yang en el colapso de yang (pérdida de conciencia, aversión al frío, contraflujo frío de extremidades).'
      },
      {
        title: 'Diferencial en el canal · R-3 vs. R-7, R-2 y R-4',
        text: 'R-3 (Yuán-Fuente) es el pilar universal y más equilibrado del canal para nutrir yin, yang y esencia del Riñón (lumbago crónico, tinnitus, asma, fertilidad, garganta seca); frente a R-7 (Jing-Río Madre, superior en regulación de la sudoración, edema y tonificación pura del Yang/eje Metal-Agua), R-2 (despeja Calor por vacío) y R-4 (Luo, más centrado en asma por exceso arriba y miedo/agorafobia).'
      }
    ]
  },

  'R-7': {
    name: 'Fùliū',
    spanish: 'Corriente de Retorno',
    chinese: '復溜',
    audio: 'assets/audio/points/R-7.mp3',
    clinicalKey: '<b>Jing-Río</b>, <b>Metal</b> y <b>Punto Madre</b> del Riñón. Su acción especial y distintiva: <em>regular la sudoración</em> (falta de sudor, sudoración profusa o sudores nocturnos).',
    locationSteps: [
      'Localizar primero <b>R-3</b> (entre el maléolo medial y el tendón de Aquiles).',
      'Subir <b>2 cun</b> proximal desde R-3 sobre el borde anterior del tendón de Aquiles.',
      'El punto se aloja en el <b>borde anterior del tendón de Aquiles</b>, sobre la cara medial de la pierna.',
      'Aproximadamente 2 cun por encima del maléolo medial.'
    ],
    indications: [
      'Sudores nocturnos, sudoración espontánea',
      'Falta de sudoración en fiebre',
      'Edema, micción difícil',
      'Lumbago agudo y crónico',
      'Diarrea con ruidos intestinales',
      'Trastornos oculares (cataratas, fatiga visual)'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida (útil para edema y diarrea)',
      deqi: 'Distensión local con irradiación al talón'
    },
    combinations: [
      { points: ['R-7', 'IG-4'], use: 'Regular la sudoración (detener o promover)' },
      { points: ['R-7', 'P-5'], use: 'Interacción Metal-Agua, edema, asma' },
      { points: ['R-7', 'B-6'], use: 'Sudores nocturnos por deficiencia de yin' }
    ],
    clinicalNote: 'Punto rey de la <b>sudoración</b>: con IG-4 se modula bidireccionalmente. Como Punto Madre, se tonifica siempre que el canal del Riñón tenga deficiencia. Al nutrir el Yin del Riñón y la esencia, destaca también en trastornos oculares crónicos (cataratas, fatiga visual, flotadores).',
    meridian: 'Riñón',
    element: 'Metal',
    types: ['Jing-Río (经)', 'Punto Metal', 'Punto Madre'],
    location:
      'A 2 cun proximal a R-3, en la cara medial de la pierna, en el borde anterior del tendón de Aquiles.',
    functions: [
      {
        title: 'Punto Madre · Metal genera Agua',
        text: 'Como Metal y Madre del Riñón (canal Agua), trata las enfermedades por deficiencia del Riñón: suplementa el Riñón, calienta el yang y promueve la micción. También nutre y suplementa el yin del Riñón; efectivo en patrones de deficiencia pulmonar. Combinado con P-5 promueve la interacción Metal-Agua. Indicado en xerostomía, emisiones seminales, insomnio y patologías oculares — mejores resultados cuando garganta y lengua presentan sequedad simultáneamente.'
      },
      {
        title: 'Regula la sudoración (acción especial)',
        text: 'Punto excelente para falta de sudoración, sudoración profusa y sudores nocturnos. Como Jing-Río Metal: «los Jing-Río tratan jadeo, tos con escalofríos o fiebre»; el Metal corresponde al Pulmón, piel y vello, y regula agua y fluidos. Eficaz en fiebre sin sudoración o con sudoración profusa, sudoración espontánea, sudores nocturnos y diarrea con ruidos intestinales. Para detener la sudoración, combinar con IG-4. R-7 restaura el yang y calienta el frío: trata el frío de contracorriente de las cuatro extremidades.'
      },
      {
        title: 'Lumbago agudo y crónico',
        text: 'Como Metal del canal Riñón es el punto Madre: siempre que el canal Riñón tenga deficiencia, se suplementa R-7. Además de lumbago por depleción renal, muy efectivo en esguince lumbar con dolor al respirar (relacionado con el qi del Riñón). Por la conexión Riñón-huesos, frecuente en dolor del talón y espolones óseos.'
      },
      {
        title: 'Enfermedades oculares',
        text: 'Como Madre del canal del Riñón, nutre y suplementa el yin del Riñón: trata astigmatismo, cataratas, miodesopsia (flotadores), fatiga ocular y dolor ocular (resultados extraordinarios).'
      },
      {
        title: 'Entumecimiento de los dedos · regulación del agua',
        text: 'Como Madre del canal del Riñón, genera Agua y humedece la Madera, enriqueciendo y suplementando el qi del Riñón. Eficaz en entumecimiento bilateral de las puntas de los dedos de manos o pies. Trata también edema de piernas, jadeo y contraflujo por frío retenido, edema, incapacidad de cerrar los párpados y dolor de nuca.'
      },
      {
        title: 'Edema agudo y crónico',
        text: 'En edema agudo por patógenos externos que afectan al Pulmón o por penetración a Tai Yang afectando la transformación del qi de la Vejiga, R-7 actúa por sus acciones duales de promover sudoración y micción. En edema crónico por deficiencia de yang del Riñón (raíz del yang del Bazo), tonifica el yang del Riñón y promueve la micción — particularmente indicado para edema crónico de la parte inferior del cuerpo.'
      },
      {
        title: 'Hemorragias · astringencia',
        text: 'Indicado tradicionalmente para varios tipos de sangrado: sangre en la orina, sangre en las heces, hemorroides sangrantes, epistaxis, sangrado uterino y menorragia. Refleja su capacidad para astringir la sangre del mismo modo que astringe la sudoración.'
      },
      {
        title: 'Calor-Humedad de Vejiga e Intestinos',
        text: 'Riñón y Vejiga están relacionados interior-exteriormente. Los ataques repetidos de Calor-Humedad en la Vejiga a menudo involucran deficiencia subyacente del Riñón. Por sus acciones duales (regular el Riñón y drenar Calor-Humedad moviendo y ajustando las vías del agua), R-7 es ideal para estos casos. La acción de drenar Calor-Humedad también se extiende a los intestinos: diarrea, trastorno disentérico, pus y sangre en las heces, hemorroides sangrantes.'
      },
      {
        title: 'Diferencial en el canal · R-7 vs. R-3 y R-10',
        text: 'Elige R-7 (Punto Madre Metal) como rey de la sudoración (con IG-4 o C-6/B-6), en edema crónico por vacío de Yang renal, esguince lumbar al respirar o patología ocular crónica; frente a R-3 (más equilibrado para nutrir yin y esencia del Riñón en general) y R-10 (He-Mar Agua, líder en retención urinaria aguda y Calor-Humedad genitourinaria).'
      }
    ]
  },

  'R-10': {
    name: 'Yīngǔ',
    spanish: 'Valle del Yin',
    chinese: '陰谷',
    audio: 'assets/audio/points/R-10.mp3',
    clinicalKey: '<b>He-Mar</b> y <b>Agua</b> del Riñón — verdadero punto Agua del canal. <em>Mayor capacidad del canal para promover la micción</em>. Drena Calor-Humedad del sistema genitourinario.',
    locationSteps: [
      'Pedir al paciente que <b>flexione la rodilla</b>.',
      'Identificar el <b>extremo medial del pliegue poplíteo</b> (detrás de la rodilla, lado interno).',
      'Palpar los <b>dos tendones</b> del semitendinoso y semimembranoso en ese extremo.',
      'El punto se aloja en la <b>depresión entre ambos tendones</b>, sobre el pliegue.'
    ],
    indications: [
      'Retención de orina (acción más potente del canal)',
      'Micción difícil o urgente, orina oscura',
      'Impotencia (por Calor-Humedad)',
      'Leucorrea, prurito genital',
      'Sangrado uterino, dificultad para concebir',
      'Dolor periumbilical y de cara interna del muslo'
    ],
    technique: {
      depth: '0,8–1,2 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local con irradiación al muslo interno'
    },
    combinations: [
      { points: ['R-10', 'Ren-3'], use: 'Retención urinaria aguda' },
      { points: ['R-10', 'B-9'], use: 'Calor-Humedad del Jiao Inferior' },
      { points: ['R-10', 'H-8'], use: 'Trastornos genitourinarios con prurito' }
    ],
    clinicalNote: 'Tiene la <b>mayor capacidad del canal para promover la micción</b>: en retención urinaria, el paciente siente necesidad de orinar pocos minutos tras estimulación fuerte. Comparte con H-8 y B-9 (He-Mar yin de la pierna) la función de drenar Calor-Humedad del Jiao Inferior.',
    meridian: 'Riñón',
    element: 'Agua',
    types: ['He-Mar (合)', 'Punto Agua'],
    location:
      'En el extremo medial del pliegue poplíteo, entre los tendones del semitendinoso y el semimembranoso.',
    functions: [
      {
        title: 'Verdadero punto Agua · Punto Raíz (Ben) del canal',
        text: 'Como He-Mar y punto Agua del canal del Riñón (Agua), es el verdadero punto Agua (Punto Raíz / Ben) que posee las características más representativas del elemento. Comúnmente usado en enfermedades ginecológicas, sangrado persistente, distensión abdominal y dificultad para respirar; eficaz también en impotencia masculina.'
      },
      {
        title: 'Promueve la micción (acción más potente)',
        text: 'R-10 tiene la mayor capacidad para promover la micción. Muy eficaz en retención de orina: el paciente tendrá necesidad de orinar pocos minutos después de aplicar una fuerte estimulación en el punto.'
      },
      {
        title: 'Dolor periumbilical y abdominal',
        text: 'Por la afinidad locacional codo↔rodilla y la correspondencia rodilla↔ombligo, y dado que el canal del Riñón viaja junto al Ren Mai, el «Verso sobre el Dominio de lo Esencial y Profundo» y el Espejo Dorado recomiendan R-10 para tratar dolor abdominal alrededor del ombligo.'
      },
      {
        title: 'Drena Calor-Humedad del sistema genitourinario',
        text: 'Comparte con los He-Mar de los otros canales yin de la pierna (H-8, B-9) la función de eliminar Humedad y Calor-Humedad del jiao inferior. H-8 actúa sobre el sistema genital (canal del Hígado); B-9 sobre todos los trastornos de humedad del jiao inferior; R-10 elimina predominantemente Calor-Humedad del sistema genitourinario. Indicado en micción difícil o urgente, orina oscura, leucorrea y prurito genital.'
      },
      {
        title: 'Dolor por obstrucción · qi estancado',
        text: '«Sin movimiento hay dolor, con movimiento no hay dolor». La acumulación de Calor-Humedad impide el flujo suave del qi causando dolor. R-10 está indicado en dolor al orinar, micción urgente con dolor que se extiende a los muslos, dolor genital, dolor periumbilical y dolor hipogástrico que se irradia a la cara interna del muslo y a los genitales.'
      },
      {
        title: 'Impotencia y sangrado uterino por Calor-Humedad',
        text: 'La impotencia se debe más comúnmente al declive del fuego del Ming Men, pero también puede deberse a Calor-Humedad (Hígado, Bazo descendido o Vejiga) que causa flacidez. R-10 está indicado principalmente para estos patrones de exceso. En mujeres, el Calor-Humedad puede dar lugar a sangrado uterino y dificultad para concebir — ambas indicaciones para R-10.'
      },
      {
        title: 'Patrón dual deficiencia-Calor-Humedad',
        text: 'Existe estrecha relación entre Calor-Humedad del jiao inferior y deficiencia del Riñón: la deficiencia de yin puede dar Calor que se combina con Humedad; el Calor-Humedad prolongado consume primero el yin y luego el yang del Riñón. Por su acción secundaria de beneficiar el Riñón, R-10 está indicado cuando ambos patrones coexisten, frecuente en trastornos urinarios repetidos.'
      },
      {
        title: 'Diferencial en el canal · R-10 vs. R-7, B-9 y H-8',
        text: 'R-10 (He-Mar Agua Raíz) lidera dentro del canal del Riñón en retención urinaria aguda (con Ren-3), impotencia o sangrado uterino por Calor-Humedad y dolor periumbilical/inguinal; frente a R-7 (más enfocado en edema, sudoración y tonificación Yang), B-9 (Humedad pura y digestión) y H-8 (prurito y genitales externos del canal del Hígado).'
      }
    ]
  },

  'R-4': {
    name: 'Dàzhōng',
    spanish: 'Gran Campana',
    chinese: '大鐘',
    audio: 'assets/audio/points/R-4.mp3',
    clinicalKey: '<b>Luo</b> del Riñón — conecta con la Vejiga. Acciones distintivas: armoniza la relación <em>Riñón-Pulmón</em> (recepción del qi) y trata el <em>miedo y la falta de voluntad</em> (incluso agorafobia).',
    locationSteps: [
      'Localizar primero <b>R-3</b> (entre el maléolo medial y el tendón de Aquiles).',
      'Bajar ligeramente hacia el talón, posterior e inferior a R-3.',
      'El punto se aloja en la <b>depresión medial al tendón de Aquiles</b>, sobre su inserción en el calcáneo (hueso del talón).',
      'Justo por encima del borde superior del hueso del talón.'
    ],
    indications: [
      'Asma, disnea (Riñón no recibe el qi)',
      'Tos con sangre, garganta seca',
      'Miedo, falta de confianza, agorafobia',
      'Somnolencia por deficiencia de Riñón',
      'Rigidez y dolor lumbar',
      'Dolor de talón, retención urinaria'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular u oblicua',
      moxa: 'Permitida',
      deqi: 'Distensión local con irradiación al talón'
    },
    combinations: [
      { points: ['R-4', 'P-7'], use: 'Asma por Riñón que no recibe el qi del Pulmón' },
      { points: ['R-4', 'C-7'], use: 'Miedo y falta de voluntad' },
      { points: ['R-4', 'V-64'], use: 'Pareja Luo-Yuán Riñón-Vejiga' }
    ],
    clinicalNote: 'El <em>Pivote Espiritual</em>: «la deficiencia de qi del canal del Riñón da lugar a susceptibilidad al miedo». Punto esencial para el <b>miedo por deficiencia de Riñón</b> — desde la falta de confianza hasta la agorafobia (incapacidad de salir de casa).',
    meridian: 'Riñón',
    element: '—',
    types: ['Luo (络)'],
    location:
      'En la cara medial del pie, posterior e inferior al maléolo medial, en la depresión sobre la inserción del tendón de Aquiles en el calcáneo.',
    functions: [
      {
        title: 'Armoniza Pulmón-Riñón · «exceso arriba, deficiencia abajo»',
        text: 'Como Luo del canal del Riñón regula la función del Riñón de dos maneras principales: refuerza la relación Riñón-Pulmón y estabiliza las emociones. Obras Completas de Jing-yue: «El Pulmón es el maestro del qi, los Riñones son la raíz del qi. El Pulmón domina la exhalación, los Riñones la recepción». Indicado cuando el qi del Riñón no recibe ni ancla el qi del Pulmón (tos, sibilancias, asma, falta de aliento) o cuando el yin del Riñón no humedece ni enfría el Pulmón, boca y garganta (sibilancias, tos con sangre, garganta seca y dolorosa). Comparado con R-3, tiene efecto relativamente más fuerte en abordar la plenitud arriba y menos en nutrir los Riñones.'
      },
      {
        title: 'Miedo · falta de confianza · agorafobia',
        text: 'Como muchos Luo, tiene fuerte acción sobre las emociones. Pivote Espiritual: «La deficiencia de qi en el Canal del Riñón del pie Shao Yin puede dar lugar a susceptibilidad al miedo». Cuando el qi del Riñón no está animado, la voluntad es deficiente: la persona sufre fácilmente de miedo y falta de confianza, llegando a ser tan severo que no quiere o no puede dejar la seguridad de su hogar (agorafobia). La esencia congénita deficiente puede dar miedo, función mental pobre, mal desarrollo y declive de las facultades mentales. R-4 es esencial en miedo por deficiencia del Riñón y juega papel importante en patrones combinados (deficiencia de qi/sangre que no nutre el espíritu, deficiencia de Hígado y Vesícula Biliar).'
      },
      {
        title: 'Somnolencia por deficiencia del Riñón',
        text: 'El deseo excesivo de dormir puede provenir de deficiencia del Bazo con acumulación de flema y humedad, o de deficiencia del yang del Riñón o de la esencia del Riñón. R-4 es punto importante para la somnolencia por deficiencia del Riñón.'
      },
      {
        title: 'Lumbar y talón',
        text: 'El canal luo del Riñón se eleva desde R-4 hacia la columna lumbar, acentuando la relación cercana de los Riñones con esta región: indicado para rigidez y dolor lumbar (pareja Luo-Yuán con V-64). Como R-3, también se usa para dolor del talón y retención urinaria.'
      },
      {
        title: 'Diferencial en el canal · R-4 vs. R-3 y R-5',
        text: 'R-4 (Luo) es la elección específica para el eje psicoemocional del Riñón (miedo paralizante, falta de voluntad, agorafobia, somnolencia) y para asma con plenitud torácica superior (con P-7); frente a R-3 (tónico base más nutritivo del Riñón) y R-5 (Xi-Hendidura centrado en trastornos menstruales y sangre uterina).'
      }
    ]
  },

  'R-5': {
    name: 'Shuǐquán',
    spanish: 'Fuente del Agua',
    chinese: '水泉',
    audio: 'assets/audio/points/R-5.mp3',
    clinicalKey: '<b>Xi-Hendidura</b> del Riñón. Como Xi de canal yin, trata <em>trastornos de la sangre en condiciones agudas</em>. Acción cardinal: regular el útero, el Ren Mai y el Chong Mai en <em>trastornos menstruales</em>.',
    locationSteps: [
      'Localizar primero <b>R-3</b> (entre el maléolo medial y el tendón de Aquiles).',
      'Bajar <b>1 cun</b> directamente hacia el talón desde R-3.',
      'El punto se aloja en la <b>depresión anterosuperior a la tuberosidad medial del calcáneo</b> (hueso del talón).',
      'En la cara medial del pie, sobre el hueso del talón.'
    ],
    indications: [
      'Amenorrea, menstruación irregular',
      'Dismenorrea con dolor antes de la regla',
      'Menstruación retrasada con opresión',
      'Masas abdominales por estasis de sangre',
      'Dificultad para orinar',
      'Visión borrosa'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local'
    },
    combinations: [
      { points: ['R-5', 'B-6'], use: 'Dismenorrea, amenorrea' },
      { points: ['R-5', 'Ren-4'], use: 'Trastornos menstruales por deficiencia de Riñón' },
      { points: ['R-5', 'B-10'], use: 'Amenorrea por estasis de sangre' }
    ],
    clinicalNote: 'Máxima clásica (Maestro Sha): «la fuente de la sangre son los Riñones». Como Xi del Riñón, regula el qi y la sangre en los vasos del útero, Ren Mai y Chong Mai — punto de elección para trastornos menstruales tanto por deficiencia como por estasis.',
    meridian: 'Riñón',
    element: '—',
    types: ['Xi-Hendidura (郄)'],
    location:
      'A 1 cun directamente distal a R-3, en la depresión sobre la tuberosidad medial del calcáneo.',
    functions: [
      {
        title: 'Naturaleza Xi yin · trastornos de la sangre',
        text: 'Los Xi-Hendidura son donde qi y sangre fluyen relativamente superficiales desde los Jing-Pozo y se reúnen profundamente. En canales yang los Xi están indicados para condiciones agudas y dolor; los Xi de canales yin tienen acción adicional de tratar trastornos de la sangre.'
      },
      {
        title: 'Riñón · útero · Ren Mai · Chong Mai (acción principal)',
        text: 'Relación íntima entre Riñones, útero, sangre y menstruación. Su Wen: «El vaso del útero se conecta con los Riñones» y «A la edad de catorce años, el tian gui madura, el Ren Mai fluye y el Chong Mai se llena, la menstruación viene según sus tiempos, así la concepción es posible». El desarrollo normal del útero y de Ren/Chong Mai depende del Riñón y del Jing del Riñón. La menstruación armoniosa depende de la formación adecuada de sangre, especialmente la sangre del Hígado que fluye a Ren y Chong Mai. Según Mecanismos de Enfermedad Según el Maestro Sha: «La fuente de la sangre son los Riñones».'
      },
      {
        title: 'Trastornos menstruales · regulación de qi y sangre',
        text: 'Como Xi del canal del Riñón, capaz de tratar trastornos de la sangre, regula qi y sangre en los vasos del Riñón, Ren Mai y Chong Mai. Indicado en variedad de trastornos menstruales: amenorrea, menstruación irregular, dismenorrea (dolor antes de la regla; excelente con B-6, Ren-4 o B-10), masas abdominales por estasis y menstruación retrasada (con opresión y dolor debajo del Corazón al inicio de la menstruación), tanto por deficiencia (de sangre o qi) como por exceso (estasis de sangre). Entre sus indicaciones clásicas figuran también la dificultad para orinar y la visión borrosa (el Jing renal nutre los ojos).'
      },
      {
        title: 'Diferencial en el canal · R-5 vs. R-3, R-4 y B-8',
        text: 'R-5 (Xi-Hendidura) es el punto ginecológico focalizado del canal del Riñón (amenorrea, dismenorrea y retraso menstrual por raíz renal o estasis en Ren y Chong); frente a R-3 (tonificación global del Riñón), R-4 (asma y miedo) y B-8 (Xi del Bazo, más potente en crisis aguda de dismenorrea con coágulos y estasis uterina intensa).'
      }
    ]
  },

  /* ====================== PERICARDIO ====================== */

  'Pc-9': {
    name: 'Zhōngchōng',
    spanish: 'Asalto Central',
    chinese: '中衝',
    audio: 'assets/audio/points/Pc-9.mp3',
    clinicalKey: '<b>Jing-Pozo</b> y <b>Madera</b> del Pericardio. Distal en el <em>centro de la punta del dedo medio</em>. Punto de emergencia: <em>restaura la conciencia</em> y abre los orificios del Corazón bloqueados por Calor o Flema.',
    locationSteps: [
      'Pedir al paciente que apoye la mano con la <b>palma hacia arriba</b>.',
      'Identificar el <b>dedo medio</b>.',
      'El punto se aloja en el <b>centro exacto de la punta</b> del dedo medio.',
      'Algunas escuelas lo ubican a 0,1 cun del ángulo ungueal radial — la versión central es la más usada.'
    ],
    indications: [
      'Pérdida de conciencia, coma, ACV',
      'Golpe de calor, síncope',
      'Fiebre alta con delirio',
      'Convulsiones febriles infantiles',
      'Insomnio severo, ansiedad extrema',
      'Úlceras bucales y linguales'
    ],
    technique: {
      depth: '0,1 cun o sangrado',
      direction: 'Superficial o sangrado',
      moxa: 'Rara vez',
      deqi: 'Dolor agudo intenso'
    },
    combinations: [
      { points: ['Pc-9', 'DU-26'], use: 'Reanimación en pérdida de conciencia' },
      { points: ['Pc-9', 'P-11'], use: 'Trastornos mentales agudos (sangrado)' },
      { points: ['Pc-9', 'IG-11'], use: 'Fiebre alta con delirio' }
    ],
    clinicalNote: 'Punto de <em>reanimación de emergencia</em> por excelencia: el sangrado actúa como un «reinicio» del sistema Corazón-Mente. Como protector del Corazón (Pericardio), tiene la vía más directa para desbloquear los orificios y «despertar» el Shen.',
    meridian: 'Pericardio',
    element: 'Madera',
    types: ['Jing-Pozo (井)', 'Punto Madera'],
    location:
      'En el centro de la punta del dedo medio.',
    functions: [
      {
        title: 'Jing-Pozo · estímulo de shock para el Shen',
        text: 'Como Jing-Pozo, el qi del canal es más superficial, extremadamente dinámico y cambia de polaridad (de Yin a Yang). Los Jing-Pozo son los más potentes para actuar sobre el extremo opuesto del canal — Corazón, pecho y cabeza — y para tratar emergencias agudas. Capacidad inigualable para restaurar la conciencia, aclarar el Calor del sistema Corazón/Pericardio y calmar el Shen de forma rápida y contundente: su acción es como un estímulo de shock energético para revertir un colapso.'
      },
      {
        title: 'Madera genera Fuego · Punto Madre del Pericardio',
        text: 'Como punto Madera de un canal de Fuego Ministerial, la Madera es la madre del Fuego (Cinco Movimientos): Pc-9 es el Punto Madre del Pericardio y tiene la capacidad intrínseca de fortalecer y dar soporte al Pericardio y al Corazón en casos de deficiencia, aunque esta función tonificante es menos prominente que su poderosa acción de aclarar Calor.'
      },
      {
        title: 'Restaura la conciencia · abre los orificios del Corazón (acción más espectacular)',
        text: 'La pérdida de conciencia (síncope, coma, ACV, golpe de calor) se entiende como Calor extremo o Flema-Calor que «obstruye los orificios del Corazón»: el Shen queda atrapado, incapaz de manifestarse. Como Jing-Pozo del canal del Pericardio (protector directo del Corazón), Pc-9 tiene la capacidad más directa y rápida para desbloquear estos orificios y drenar el Calor que los obstruye. La estimulación fuerte (típicamente sangrado) provoca un estímulo intenso que viaja instantáneamente por el canal al Corazón, dispersando el bloqueo, enfriando el Calor y permitiendo que el Shen «despierte». Reinicio de emergencia del sistema Corazón-Mente. Indicado en pérdida de conciencia por ACV, golpe de calor, síncope y epilepsia (combinar con DU-26); fiebre alta con delirio o confusión (con IG-11); convulsiones febriles infantiles.'
      },
      {
        title: 'Calma el Shen · agitación mental severa',
        text: 'Incluso sin pérdida de conciencia, el Calor en Corazón/Pericardio provoca inquietud severa del Shen: ansiedad extrema, pánico, insomnio severo, manía. Al aclarar potentemente el Calor (función Jing-Pozo), Pc-9 ejerce un efecto sedante directo sobre el Shen reduciendo la hiperactividad del sistema Corazón-Mente. Punto distal más eficaz para apaciguar un Shen gravemente perturbado por Calor. Indicado en insomnio severo, ansiedad extrema y ataques de pánico (especialmente con calor u opresión torácica); manía, histeria y comportamiento psicótico agudo (a menudo combinado con P-11 para efecto calmante máximo).'
      },
      {
        title: 'Aclara Calor del Jiao Superior · lengua y garganta',
        text: 'El canal interno del Pericardio tiene conexiones con pecho, garganta y raíz de la lengua; además, el Corazón «se abre a la lengua». Cuando el Calor del Corazón/Pericardio asciende por estas vías, se manifiesta como inflamación, dolor, hinchazón, rigidez o úlceras. Como punto distal, Pc-9 «tira» del Calor hacia abajo y afuera, alejándolo del Jiao Superior. Indicado en úlceras bucales y linguales, lengua hinchada o rígida e incapacidad para hablar (sangrar acelera la curación); dolor de garganta agudo y severo (actúa como antiinflamatorio y analgésico a distancia).'
      },
      {
        title: 'Diferencial en el canal · Pc-9 vs. Pc-8 y C-9',
        text: 'Pc-9 (Jing-Pozo Madre + sangrado en la punta del dedo medio) es la primera opción de emergencia para reanimar, cortar convulsiones febriles y enfriar lengua o garganta; frente a Pc-8 (Ying-Manantial Fuego en la palma, más enfocado en Fuego intenso del Corazón, psicosis/manía, aftas y Calor gástrico) y C-9 (Jing-Pozo del Corazón, más vinculado a hipertensión/congestión cerebral y mastitis).'
      }
    ]
  },

  'Pc-8': {
    name: 'Láogōng',
    spanish: 'Palacio del Trabajo',
    chinese: '勞宮',
    audio: 'assets/audio/points/Pc-8.mp3',
    clinicalKey: '<b>Ying-Manantial</b> y <b>Fuego</b> (Punto Raíz) del Pericardio — Fuego dentro de Fuego. Uno de los <em>13 Puntos Fantasma</em>. Drena potentemente el <em>Fuego del Corazón</em>.',
    locationSteps: [
      'Pedir al paciente que <b>cierre el puño suavemente</b>.',
      'Identificar dónde la <b>punta del dedo medio</b> toca la palma.',
      'El punto se aloja en ese lugar, entre el <b>2.º y 3.er metacarpiano</b>.',
      'Al abrir la mano, queda en el <em>centro de la palma</em>, ligeramente hacia el lado radial.'
    ],
    indications: [
      'Manía, agitación psicótica, epilepsia',
      'Ansiedad, insomnio, palpitaciones por Calor',
      'Úlceras bucales y linguales (punta de la lengua)',
      'Halitosis, sed intensa, vómitos por Calor',
      'Enfermedades de la piel por Calor en sangre',
      'Sudoración excesiva de las palmas'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular',
      moxa: 'Rara vez (punto de Calor)',
      deqi: 'Distensión local intensa (punto sensible)'
    },
    combinations: [
      { points: ['Pc-8', 'DU-26'], use: 'Manía y agitación psicótica' },
      { points: ['Pc-8', 'C-8'], use: 'Fuego del Corazón con úlceras bucales' },
      { points: ['Pc-8', 'Ren-12'], use: 'Vómitos y halitosis por Calor de Estómago' }
    ],
    clinicalNote: 'Como Punto Fantasma, trata trastornos mentales severos con Flema-Fuego. Punto muy sensible — la punción es dolorosa. Eficaz para <b>aftas en la punta de la lengua</b> (zona del Corazón) y sudoración nerviosa de las palmas.',
    meridian: 'Pericardio',
    element: 'Fuego',
    types: ['Ying-Manantial (荥)', 'Punto Fuego', 'Punto Raíz (Ben)', 'Uno de los 13 Puntos Fantasma'],
    location:
      'En el centro de la palma de la mano, entre el segundo y tercer metacarpiano, donde la punta del dedo medio toca la palma al cerrar el puño.',
    functions: [
      {
        title: 'Fuego dentro del Fuego · Punto Raíz',
        text: 'Como Ying-Manantial el qi fluye con rapidez, lo que confiere capacidad inherente para aclarar Calor del canal y del órgano relacionado (Corazón/Pericardio): ideal para síndromes de Calor agudos o con manifestaciones mentales. Como Fuego en canal de Fuego es el punto Raíz (Ben): comparte la misma naturaleza elemental que el propio canal y órgano. Esto lo convierte en uno de los puntos más potentes del cuerpo para drenar el Fuego directamente desde Corazón y Pericardio. Como Punto Fantasma (Guǐ Kū · «Cueva Fantasma» en los 13 Puntos Fantasma de Sūn Sī-miǎo), está vinculado al tratamiento de trastornos mentales severos, especialmente con Flema o Calor que obstruyen el Shen.'
      },
      {
        title: 'Aclara Fuego del Corazón · calma el Shen (acción principal)',
        text: 'El «Fuego del Corazón» es un estado patológico de hiperactividad extrema que consume el yin y agita violentamente al Shen. Como punto Fuego de un canal de Fuego, Pc-8 actúa como una «chimenea» o «ventilación» directa para este Fuego: con dispersión o sangrado libera el Calor del Jiao Superior de forma rápida y eficaz, reduciendo la «temperatura» y la «presión» del sistema Corazón/Pericardio. Indicado en trastornos mentales graves (manía, agitación psicótica con DU-26, epilepsia — sedación potente del Corazón y la mente), ansiedad/insomnio/palpitaciones por Calor que agita el Corazón, úlceras bucales/linguales (aftas) — especialmente en la punta de la lengua (combinar con C-8) — y sudoración excesiva o nerviosa de las palmas.'
      },
      {
        title: 'Enfría la sangre · trastornos cutáneos y hemorragias',
        text: 'El Fuego del Corazón intenso y prolongado puede transmitirse al nivel de la Sangre (Xue): la «sangre caliente» se agita causando manifestaciones dermatológicas (erupciones, forúnculos) o hemorragias. Al aclarar el Fuego del Corazón (la fuente del Calor), Pc-8 enfría directamente la Sangre. Indicado en enfermedades de la piel por Calor (forúnculos, eccema, herpes con componente de Calor en la Sangre) y en epistaxis o hematemesis por Calor en la Sangre.'
      },
      {
        title: 'Armoniza el Estómago · aclara Calor del Jiao Medio',
        text: 'El canal interno del Pericardio desciende a través del diafragma y conecta con el Jiao Medio (Estómago y Bazo). El Fuego del Corazón puede transmitirse hacia abajo, afectando al Estómago. Al aclarar el Fuego en su origen, Pc-8 elimina el Calor transmitido al Estómago y restaura su función descendente. Indicado en vómitos, náuseas y mal aliento por Calor de Estómago (combinar con Ren-12); sed intensa por Calor interno que consume fluidos.'
      },
      {
        title: 'Diferencial en el canal · Pc-8 vs. Pc-7, Pc-9 y C-8',
        text: 'Pc-8 (Fuego Raíz y Punto Fantasma) es la «chimenea» más directa para el Fuego del Corazón en el Jiao Superior (aftas en punta lingual, manía, halitosis, palmas sudorosas); frente a Pc-7 (Yuán Hijo, más equilibrado en cuadros crónicos por Fuego y túnel carpiano), Pc-9 (urgencia de reanimación por sangrado) y C-8 (Fuego del Corazón descendido al Jiao Inferior y vías urogenitales).'
      }
    ]
  },

  'Pc-7': {
    name: 'Dàlíng',
    spanish: 'Gran Montículo',
    chinese: '大陵',
    audio: 'assets/audio/points/Pc-7.mp3',
    clinicalKey: '<b>Shu-Arroyo</b>, <b>Tierra</b>, <b>Yuán-Fuente</b> y <em>Punto Hijo</em> del Pericardio. Drena y seda el <em>Fuego del Corazón</em>; punto local del síndrome del túnel carpiano.',
    locationSteps: [
      'Pedir al paciente que apoye la mano con la <b>palma hacia arriba</b>.',
      'Identificar el <b>centro del pliegue transversal de la muñeca</b>.',
      'Palpar los <b>dos tendones</b> centrales (palmar largo y flexor radial del carpo).',
      'El punto se aloja exactamente <b>entre ambos tendones</b>, en el centro del pliegue.'
    ],
    indications: [
      'Manía, epilepsia, psicosis (Fuego/Flema-Fuego)',
      'Ansiedad severa, insomnio, palpitaciones',
      'Úlceras bucales, dolor de garganta',
      'Síndrome del túnel carpiano (punto local)',
      'Dolor epigástrico, náuseas por Calor',
      'Halitosis por Calor de Estómago'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular (evitar el nervio mediano)',
      moxa: 'Permitida (con precaución)',
      deqi: 'Distensión hacia los dedos'
    },
    combinations: [
      { points: ['Pc-7', 'C-7'], use: 'Insomnio y ansiedad por Fuego del Corazón' },
      { points: ['Pc-7', 'SJ-5'], use: 'Síndrome del túnel carpiano' },
      { points: ['Pc-7', 'E-44'], use: 'Halitosis y vómitos por Calor' }
    ],
    clinicalNote: 'Como <em>Punto Hijo</em> (Tierra) drena el Fuego del Corazón/Pericardio. Punto local clave para el <b>túnel carpiano</b>: punzar entre los tendones evitando el nervio mediano. Más indicado que Pc-4 para trastornos crónicos del Shen por Fuego.',
    meridian: 'Pericardio',
    element: 'Tierra',
    types: ['Shu-Arroyo (输)', 'Yuán-Fuente (原)', 'Punto Tierra', 'Punto Hijo'],
    location:
      'En el centro del pliegue transversal de la muñeca, entre los tendones del palmar largo y el flexor radial del carpo.',
    functions: [
      {
        title: 'Yuán-Fuente · Tierra como Hijo del Fuego · Punto Fantasma (Guǐ Xīn)',
        text: 'Como Yuán-Fuente conecta directamente con el Yuan Qi del sistema funcional Pericardio/Corazón: capacidad para regular profundamente la función del Pericardio (y por extensión del Corazón), tratando tanto exceso como deficiencia. Como Shu-Arroyo es eficaz para «pesadez corporal y dolor articular». Como Tierra de un canal de Fuego es el punto Hijo (Cinco Movimientos: Fuego genera Tierra): poderosa capacidad de drenar y sedar el Fuego excesivo del Corazón/Pericardio — punto clave para «apagar el Fuego» cuando causa agitación o afecta al Estómago. Es además uno de los 13 Puntos Fantasma de Sūn Sī-miǎo (Guǐ Xīn · «Corazón Fantasma»).'
      },
      {
        title: 'Aclara Fuego del Corazón · calma el Shen',
        text: 'Doble acción: drena el Fuego excesivo (como punto Hijo) y regula la función fundamental del Pericardio/Corazón (como Yuán-Fuente). Enfría el sistema Corazón-Shen y estabiliza su actividad. Especialmente potente cuando el Fuego se combina con Flema que obstruye la mente. Indicado en trastornos mentales (manía, epilepsia, psicosis con risa inapropiada, llanto incontrolado o confusión por Fuego o Flema-Fuego), ansiedad severa/insomnio/palpitaciones por Fuego del Corazón, y dolor e hinchazón de garganta o úlceras bucales (Fuego ascendente del Corazón).'
      },
      {
        title: 'Armoniza el Estómago · Jiao Medio',
        text: 'Aunque pertenece al Jiao Superior, el canal interno del Pericardio desciende al Jiao Medio conectándose con el Estómago. El Fuego del Corazón/Pericardio puede transmitirse hacia abajo «quemando» el Estómago y perturbando su función descendente; además, las emociones intensas afectan directamente al Estómago. Como punto Tierra del canal del Pericardio, Pc-7 tiene afinidad especial con el Estómago (también Tierra) y armoniza la relación Jiao Superior–Jiao Medio. Indicado en dolor epigástrico, vómitos y náuseas por Calor o por emociones; halitosis por Calor acumulado en el Estómago.'
      },
      {
        title: 'Enfría la sangre · detiene hemorragias',
        text: 'El Fuego del Corazón/Pericardio puede transmitirse al nivel de la Sangre haciéndola circular imprudentemente y causando hemorragias. Como potente punto para aclarar Fuego del Corazón, Pc-7 enfría la sangre y la contiene, especialmente en la parte superior del cuerpo. Indicado en hematemesis y epistaxis por Calor que asciende de forma rebelde.'
      },
      {
        title: 'Desobstruye el canal · muñeca y brazo',
        text: 'Como Shu-Arroyo es eficaz para el dolor y la obstrucción a lo largo del canal, especialmente en la muñeca donde se localiza. Promueve la circulación de qi y sangre aliviando el estancamiento por Frío, Humedad o Calor. Indicado en dolor, hinchazón y restricción de movimiento de la muñeca (síndrome del túnel carpiano — punto local clave evitando el nervio mediano; combinar con SJ-5), dolor en brazo y codo.'
      },
      {
        title: 'Diferencial en el canal · Pc-7 vs. Pc-6, Pc-4 y C-7',
        text: 'Pc-7 (Yuán-Fuente Hijo) destaca en cuadros subagudos y crónicos por Fuego de Corazón/Estómago (halitosis con E-44, insomnio caluroso con C-7, psicosis) y túnel carpiano; frente a Pc-6 (Luo, líder en náuseas, opresión torácica y estrés emocional), Pc-4 (Xi-Hendidura para dolor precordial agudo por estasis) y C-7 (Yuán del Corazón, más nutritivo en deficiencia pura de sangre/yin e insomnio por vacío).'
      }
    ]
  },

  'Pc-5': {
    name: 'Jiānshǐ',
    spanish: 'Mensajero Intermediario',
    chinese: '間使',
    audio: 'assets/audio/points/Pc-5.mp3',
    clinicalKey: '<b>Jing-Río</b> y <b>Metal</b> del Pericardio. Acción distintiva: <em>transformar la Flema que obstruye el Corazón y la mente</em>. También trata fiebres intermitentes (tipo malaria).',
    locationSteps: [
      'Pedir al paciente que apoye la mano con la <b>palma hacia arriba</b>.',
      'Localizar el <b>pliegue transversal de la muñeca</b> y subir <b>3 cun</b> proximal (4 dedos del paciente).',
      'Identificar los <b>dos tendones</b> centrales del antebrazo (palmar largo y flexor radial del carpo).',
      'El punto se aloja <b>entre ambos tendones</b>, a 3 cun de la muñeca.'
    ],
    indications: [
      'Manía, esquizofrenia, epilepsia (por Flema)',
      'Comportamiento errático, habla incoherente',
      'Nódulos en cuello, bocio (por Flema)',
      'Palpitaciones, ansiedad, insomnio',
      'Dolor de pecho (angina), dolor epigástrico',
      'Fiebres intermitentes (tipo malaria)'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión irradiada hacia los dedos o el codo'
    },
    combinations: [
      { points: ['Pc-5', 'C-7'], use: 'Trastornos mentales graves por Flema' },
      { points: ['Pc-5', 'Ren-22'], use: 'Nódulos en garganta, bocio' },
      { points: ['Pc-5', 'DU-13'], use: 'Fiebres intermitentes (malaria)' }
    ],
    clinicalNote: 'Punto distal más importante para <b>trastornos mentales con Flema</b> como factor causal: «barre» la Flema que nubla los orificios del Corazón. Como Jing-Río, indicación clásica para fiebres intermitentes.',
    meridian: 'Pericardio',
    element: 'Metal',
    types: ['Jing-Río (经)', 'Punto Metal'],
    location:
      'En la cara anterior del antebrazo, a 3 cun proximal al pliegue de la muñeca, entre los tendones del palmar largo y el flexor radial del carpo.',
    functions: [
      {
        title: 'Jing-Río · Metal sobre Fuego · acción transformadora',
        text: 'Como Jing-Río el qi fluye amplio, profundo y fuerte como un río caudaloso: muy dinámico, con fuerte capacidad para tratar trastornos de la voz y la garganta y manejar fiebres intermitentes; acción penetrante y movilizadora. Como Metal en canal de Fuego (Fuego controla al Metal), Pc-5 tiene naturaleza reguladora sobre el Metal (Pulmón) que le permite dirigir el qi del Pulmón hacia abajo y tratar tos y disnea. Además, el Metal se asocia con transformación y disolución, lo que refuerza su capacidad para resolver la Flema.'
      },
      {
        title: 'Transforma Flema que obstruye Corazón y mente (acción más distintiva)',
        text: 'La «Flema» (Tan) no es solo mucosidad física sino una sustancia patológica más sutil que puede «nublar» o velar los orificios del Corazón, obstruyendo la residencia del Shen e impidiendo la claridad mental. Como Jing-Río (fuerte acción movilizadora) y punto Metal (naturaleza transformadora), Pc-5 tiene capacidad inigualable para disolver y transformar esta Flema. Activa la circulación del qi en el Jiao Superior «barriendo» la Flema y restaurando la claridad del Shen. Punto distal principal para trastornos mentales o neurológicos con Flema como factor causal. Indicado en trastornos mentales graves (manía, esquizofrenia, epilepsia, comportamiento errático con habla incoherente o risa/llanto inapropiados), qi de hueso de ciruela (globus hystericus) con componente de Flema, nódulos o bocio en el cuello.'
      },
      {
        title: 'Calma el Shen · detiene las palpitaciones',
        text: 'El Pericardio protege al Corazón, donde reside el Shen. Cuando Corazón o Pericardio están afectados (por Flema, Calor o estancamiento de qi), el Shen se agita causando ansiedad, insomnio y palpitaciones. Pc-5 actúa directamente sobre el canal del Pericardio y, con su fuerte acción movilizadora y transformadora, elimina los factores patógenos que irritan al Corazón. Al limpiar el «palacio» del Shen, le permite asentarse. Indicado en ansiedad, miedo e insomnio (especialmente con opresión torácica o confusión mental), palpitaciones (regulariza el ritmo al eliminar factores perturbadores).'
      },
      {
        title: 'Regula el qi · armoniza el Estómago · alivia el dolor',
        text: 'El canal del Pericardio tiene conexiones internas con el Jiao Medio (Estómago) y el Jiao Inferior. El estancamiento del qi en el canal (a menudo de origen emocional) puede afectar al Estómago causando dolor, o descender causando dolor en hipocondrio o abdomen. Con su fuerte capacidad para mover el qi (Jing-Río), Pc-5 desbloquea el estancamiento a lo largo de todo el canal — pecho y abdomen. Indicado en dolor de pecho (angina) por estancamiento de qi y sangre, dolor epigástrico y abdominal, dolor en el brazo a lo largo del canal del Pericardio.'
      },
      {
        title: 'Fiebres intermitentes (indicación clásica de los Jing-Río)',
        text: 'Las fiebres intermitentes (alternancia de escalofríos y fiebre, tipo malaria; combinar con DU-13) se entienden como un patógeno alojado en un nivel intermedio del cuerpo, entre el interior y el exterior (a menudo asociado al nivel Shaoyang o, en este caso, Jueyin). Como Jing-Río, Pc-5 moviliza el Wei Qi para expulsar el patógeno: su acción penetrante «arrastra» el patógeno fuera de su escondite intermedio.'
      },
      {
        title: 'Diferencial en el canal · Pc-5 vs. Pc-6, Pc-7 y E-40',
        text: 'Elige Pc-5 (Jing-Río Metal) cuando el eje causal es la Flema que nubla el Corazón y la mente (habla incoherente, epilepsia, globus hystericus, bocio con Ren-22) o en fiebres intermitentes; frente a Pc-6 (estancamiento de qi emocional, pecho y náuseas), Pc-7 (Fuego puro de Corazón/Estómago) y E-40 (gran transformador de Flema sistémica y pulmonar desde el Estómago; combinables Pc-5 + E-40).'
      }
    ]
  },

  'Pc-3': {
    name: 'Qūzé',
    spanish: 'Manantial en la Curva',
    chinese: '曲澤',
    audio: 'assets/audio/points/Pc-3.mp3',
    clinicalKey: '<b>He-Mar</b> y <b>Agua</b> del Pericardio. Aclara Calor de los niveles <em>Qi, Ying y Xue</em> (incluso Calor profundo en sangre). Punto de <em>sangrado</em> para fiebre alta y golpe de calor.',
    locationSteps: [
      'Pedir al paciente que <b>flexione ligeramente el codo</b>.',
      'Identificar el <b>pliegue transversal del codo</b>.',
      'Palpar el <b>tendón del bíceps braquial</b> (el cordón central tenso del pliegue).',
      'El punto se aloja en el <b>lado cubital</b> del tendón (hacia el meñique), sobre el pliegue.'
    ],
    indications: [
      'Fiebre alta, delirio, golpe de calor',
      'Náuseas, vómitos, diarrea aguda por Calor',
      'Dolor de Corazón (angina)',
      'Hematemesis, epistaxis por Calor en sangre',
      'Dolor, espasmo y temblor del codo y brazo',
      'Gastroenteritis aguda (sangrado)'
    ],
    technique: {
      depth: '0,5–1,0 cun (o sangrado)',
      direction: 'Perpendicular, evitar arteria braquial',
      moxa: 'Generalmente no — punto de Calor',
      deqi: 'Distensión irradiada al antebrazo'
    },
    combinations: [
      { points: ['Pc-3', 'V-40'], use: 'Golpe de calor con vómitos (sangrado)' },
      { points: ['Pc-3', 'Pc-6'], use: 'Náuseas y vómitos agudos por Calor' },
      { points: ['Pc-3', 'IG-11'], use: 'Fiebre alta con agitación' }
    ],
    clinicalNote: 'El <em>sangrado de Pc-3</em> es técnica drástica pero muy eficaz para «ventilar» el Calor intenso que ha penetrado a niveles profundos (Ying/Xue). Punto distal clave para gastroenteritis aguda por Calor de Verano.',
    meridian: 'Pericardio',
    element: 'Agua',
    types: ['He-Mar (合)', 'Punto Agua'],
    location:
      'En el pliegue del codo, en el lado cubital del tendón del bíceps braquial.',
    functions: [
      {
        title: 'He-Mar · Agua que controla al Fuego',
        text: 'Como He-Mar el qi se profundiza significativamente, como un río que desemboca en el mar: conexión fuerte y directa con el órgano Zang correspondiente, maestro para tratar contraflujo del qi y enfermedades de los órganos internos. La acción He-Mar de Pc-3 permite actuar profundamente sobre pecho y estómago. Como Agua en canal de Fuego (Agua controla Fuego), tiene poderosa capacidad para enfriar y controlar el Fuego patológico en el sistema Corazón/Pericardio — agente enfriador directo especialmente eficaz a nivel de la Sangre (Xue).'
      },
      {
        title: 'Aclara Calor de los niveles Qi, Ying y Xue (acción principal)',
        text: 'Capacidad única de eliminar el Calor desde los niveles más profundos: Ying (nutritivo) y Xue (sanguíneo). Actúa como un disipador de calor para el sistema cardiovascular y la sangre. El sangrado de Pc-3 es técnica tradicional drástica pero efectiva para «ventilar» el Calor intenso que ha penetrado profundamente y amenaza con dañar el yin y agitar el Shen. Indicado en enfermedades febriles agudas con Calor intenso (fiebre alta, delirio, agitación, piel roja, sed intensa — sangrado actúa como antipirético potente), golpe de calor con Calor que penetra profundamente causando colapso, y vómito/diarrea súbitos por Calor en el Jiao Medio.'
      },
      {
        title: 'Armoniza el Estómago · detiene los vómitos',
        text: 'Como He-Mar, fuerte acción sobre las «enfermedades de los órganos Fu», especialmente el Estómago. El canal del Pericardio desciende al Jiao Medio. Cuando el Calor (Calor de Verano o Fuego del Corazón transmitido) ataca el Estómago, perturba su función descendente provocando que el qi del Estómago se rebele hacia arriba: náuseas y vómitos. Con su potente acción descendente y enfriadora (Agua y He-Mar), Pc-3 somete el qi rebelde y elimina el Calor. Indicado en náuseas, vómitos y diarrea aguda especialmente por Calor o Calor de Verano (punto distal clave para trastornos agudos del Jiao Medio por Calor), dolor epigástrico por Calor o estancamiento.'
      },
      {
        title: 'Enfría la sangre · detiene hemorragias por Calor en la Sangre',
        text: 'El Calor en la Sangre la agita y puede forzarla a salir de los vasos causando hemorragias. Como punto Agua con potente capacidad para enfriar la sangre, Pc-3 actúa como hemostático eficaz reduciendo la «temperatura» de la sangre, calmando su movimiento errático y permitiendo que se contenga en los vasos. Indicado en hematemesis y epistaxis por Calor que agita la sangre.'
      },
      {
        title: 'Activa el canal · dolor en brazo, codo y pecho',
        text: 'Como He-Mar localizado en el codo, fuerte acción local y distal para desobstruir el canal y aliviar el dolor. Promueve circulación de qi y sangre disipando el estancamiento por trauma, Frío, Humedad o Calor. Su conexión con el Corazón lo hace útil para ciertos tipos de dolor cardíaco. Indicado en dolor, espasmo y temblor en codo y brazo (punto local clave a lo largo del canal del Pericardio), dolor de corazón/angina (mejora la circulación de qi y sangre en el canal que envuelve al Corazón).'
      },
      {
        title: 'Diferencial en el canal · Pc-3 vs. Pc-8, Pc-6 y Pc-4',
        text: 'Pc-3 (He-Mar Agua + sangrado) es la herramienta principal del canal para Calor profundo en Ying y Xue, golpe de calor y gastroenteritis aguda calurosa (combinado con V-40, IG-11 o Pc-6); frente a Pc-8 (Fuego agitado en boca, palma y Shen), Pc-6 (náuseas de cualquier causa y pecho) y Pc-4 (estasis sanguínea precordial aguda).'
      }
    ]
  },

  'Pc-6': {
    name: 'Nèiguān',
    spanish: 'Barrera Interna',
    chinese: '內關',
    audio: 'assets/audio/points/Pc-6.mp3',
    clinicalKey: '<b>Luo</b> del Pericardio y <em>Punto Maestro del Yin Wei Mài</em>. Uno de los puntos más usados del cuerpo. <em>Antiemético supremo</em>; calma el Corazón y el Shen; abre el pecho.',
    locationSteps: [
      'Pedir al paciente que apoye la mano con la <b>palma hacia arriba</b>.',
      'Localizar el <b>pliegue transversal de la muñeca</b> y subir <b>2 cun</b> proximal (3 dedos del paciente).',
      'Identificar los <b>dos tendones</b> centrales (palmar largo y flexor radial del carpo).',
      'El punto se aloja <b>entre ambos tendones</b>, a 2 cun de la muñeca (pareja interna-externa con SJ-5).'
    ],
    indications: [
      'Náuseas y vómitos (de cualquier causa)',
      'Dolor de pecho, opresión torácica, angina',
      'Palpitaciones, arritmias',
      'Ansiedad, insomnio, depresión',
      'Mareo por movimiento, náuseas del embarazo',
      'Dolor epigástrico, hipo'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión irradiada hacia los dedos o el codo'
    },
    combinations: [
      { points: ['Pc-6', 'B-4'], use: 'Pareja Yin Wei + Chōng — trastornos del tronco anterior' },
      { points: ['Pc-6', 'E-36'], use: 'Náuseas y vómitos, debilidad digestiva' },
      { points: ['Pc-6', 'C-7'], use: 'Ansiedad y palpitaciones' }
    ],
    clinicalNote: '<em>Antiemético universal</em>: eficaz para náuseas de cualquier etiología (embarazo, quimioterapia, mareo por movimiento, gastroenteritis). Como Maestro del Yin Wei Mài, regula el pecho y las emociones. Es el punto más versátil del Pericardio.',
    meridian: 'Pericardio',
    element: '—',
    types: ['Luo (络)', 'Punto Maestro del Yin Wei Mai'],
    location:
      'En la cara anterior del antebrazo, a 2 cun proximal al pliegue de la muñeca, entre los tendones del palmar largo y el flexor radial del carpo.',
    functions: [
      {
        title: 'Luo + Maestro del Yin Wei Mai · doble capacidad reguladora',
        text: 'Como Luo, conecta el canal del Pericardio (Jueyin) con su par acoplado interior-exterior, el San Jiao (Shaoyang), armonizando la relación entre ambos canales. Los Luo tienen además influencia especial sobre la Sangre y los colaterales (microcirculación) y son cruciales para tratar trastornos emocionales y patologías crónicas «atascadas» en la red de canales. Como Punto Maestro del Yin Wei Mai, activa este Vaso Extraordinario que enlaza todos los canales Yin del cuerpo y tiene profunda influencia sobre Corazón, pecho, estómago y estado psicoemocional. Es uno de los puntos más importantes para tratar el impacto de las emociones sobre el cuerpo.'
      },
      {
        title: 'Calma el Corazón y el Shen (función renombrada)',
        text: 'El Pericardio protege al Corazón, donde reside el Shen. Las emociones intensas o el estrés prolongado agitan el Corazón y perturban el Shen: ansiedad, insomnio, palpitaciones, trastornos mentales graves. Como Maestro del Yin Wei Mai (enlaza canales yin, fuerte conexión con Corazón y emociones) y Luo del Pericardio, Pc-6 tiene capacidad excepcional para estabilizar y tranquilizar el Corazón y el Shen. Regula el flujo de qi en el Jiao Superior, relaja la constricción emocional y permite que el Shen se asiente. Indicado en insomnio, ansiedad, agitación y mala memoria (especialmente de origen emocional o por estrés); palpitaciones y opresión torácica por ansiedad o estrés; trastornos mentales (depresión, histeria, epilepsia).'
      },
      {
        title: 'Armoniza el Estómago · alivia náuseas y vómitos (segunda función principal)',
        text: 'El canal interno del Pericardio desciende al Jiao Medio conectándose con el Estómago. El qi del Estómago debe descender; cuando este descenso se ve impedido (patógenos externos, estancamiento de alimentos, Calor, qi de Hígado que ataca al Estómago), el qi se rebela hacia arriba causando náuseas y vómitos. Con su conexión interna y fuerte capacidad para regular el qi (Luo + Maestro del Yin Wei Mai), Pc-6 restaura la función descendente del Estómago. Actúa como antiemético potente armonizando el flujo de qi entre Jiao Superior y Medio. Indicado en náuseas y vómitos de cualquier etiología (mareo por movimiento, embarazo, indigestión, efectos secundarios de quimioterapia, gastroenteritis — punto distal más importante), dolor epigástrico, eructos e hipo.'
      },
      {
        title: 'Abre y relaja el pecho',
        text: 'El canal del Pericardio recorre el pecho y tiene relación íntima con Corazón y Pulmón. El estancamiento del qi en el pecho (por emociones reprimidas o patógenos) provoca opresión, suspiros, dolor o dificultad para respirar. Como Luo y Maestro del Yin Wei Mai (que también influye en el pecho), Pc-6 mueve y libera el qi estancado en el Jiao Superior, relaja la tensión diafragmática e intercostal. Indicado en dolor de pecho (angina), opresión torácica y suspiros (libera estancamiento de qi y sangre), asma y tos con componente de estancamiento de qi.'
      },
      {
        title: 'Regula el qi · alivia el dolor',
        text: 'Como Luo, capacidad general para regular y armonizar el flujo de qi en el Pericardio, en su canal acoplado (San Jiao) y, a través del Yin Wei Mai, en todos los canales Yin (potenciado en pareja con B-4 para todo el tronco anterior). «Donde no hay libre flujo, hay dolor»: al restablecer el flujo suave de qi, Pc-6 alivia eficazmente el dolor por bloqueo en pecho, abdomen, brazo o cabeza. Indicado en dolor de hipocondrio (qi estancado del Hígado), dolor de brazo y muñeca (síndrome del túnel carpiano — punto local y distal clave), cefaleas por ascenso de qi o estancamiento.'
      },
      {
        title: 'Diferencial en el canal · Pc-6 vs. Pc-7, Pc-5 y Pc-4',
        text: 'Pc-6 (Luo + Yin Wei Mai) es el punto más versátil del canal para náuseas y vómitos (embarazo, quimioterapia, mareo por movimiento), opresión torácica y somatización emocional (con B-4 cubre todo el tronco anterior); frente a Pc-7 (Fuego en boca/mente y túnel carpiano local), Pc-5 (Flema densa que nubla el Shen y malaria) y Pc-4 (dolor isquémico/anginoso agudo por estasis).'
      }
    ]
  },

  'Pc-4': {
    name: 'Xìmén',
    spanish: 'Puerta de la Hendidura',
    chinese: '郄門',
    audio: 'assets/audio/points/Pc-4.mp3',
    clinicalKey: '<b>Xi-Hendidura</b> del Pericardio. Válvula de emergencia para <em>dolor agudo de Corazón por estasis de sangre</em> (angina). Como Xi de canal yin, trata hemorragias por Calor.',
    locationSteps: [
      'Pedir al paciente que apoye la mano con la <b>palma hacia arriba</b>.',
      'Localizar el <b>pliegue transversal de la muñeca</b> y subir <b>5 cun</b> proximal.',
      'Identificar los <b>dos tendones</b> centrales (palmar largo y flexor radial del carpo).',
      'El punto se aloja <b>entre ambos tendones</b>, a 5 cun de la muñeca (punto medio aproximado del antebrazo).'
    ],
    indications: [
      'Dolor de Corazón agudo (angina, dolor precordial)',
      'Opresión torácica severa, palpitaciones',
      'Hematemesis, epistaxis por Calor en sangre',
      'Ansiedad o pánico con dolor de pecho',
      'Insomnio agudo, inquietud severa',
      'Forúnculos, mastitis (enfría la sangre)'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión irradiada hacia el codo o los dedos'
    },
    combinations: [
      { points: ['Pc-4', 'Pc-6'], use: 'Dolor agudo de Corazón (angina)' },
      { points: ['Pc-4', 'V-17'], use: 'Hematemesis por Calor en sangre' },
      { points: ['Pc-4', 'Ren-17'], use: 'Opresión torácica severa con estasis' }
    ],
    clinicalNote: 'Punto de <em>emergencia cardiaca</em>: como Xi donde la sangre del canal se acumula, vigoriza la sangre y rompe la estasis en el Corazón y el pecho — alivio rápido del dolor isquémico. Más indicado que Pc-7 para dolor agudo por estasis.',
    meridian: 'Pericardio',
    element: '—',
    types: ['Xi-Hendidura (郄)'],
    location:
      'En la cara anterior del antebrazo, a 5 cun proximal al pliegue de la muñeca, entre los tendones del palmar largo y el flexor radial del carpo.',
    functions: [
      {
        title: 'Xi-Hendidura del Pericardio · afinidad por emergencias cardíacas',
        text: 'Los Xi son lugares donde qi y sangre fluyen profundamente y tienden a acumularse o estancarse, como agua en una grieta profunda. Acción potente y rápida para condiciones agudas, severas y dolorosas que afectan canal y órgano correspondiente. Particularmente efectivos para vigorizar la circulación de qi y sangre, eliminar el estancamiento (especialmente de sangre) y detener el dolor. Pc-4 tiene afinidad especial por las emergencias cardíacas y los trastornos de la sangre relacionados con Corazón y pecho.'
      },
      {
        title: 'Vigoriza la sangre · disipa la estasis · alivia dolor del pecho (acción principal)',
        text: 'El Pericardio envuelve y protege al Corazón, y su canal atraviesa el pecho. La «Estasis de Sangre» en Corazón o pecho es una condición grave que obstruye la circulación causando dolor agudo, punzante, fijo y a menudo insoportable (característico de la angina de pecho). Como Xi donde la sangre del canal se acumula, Pc-4 tiene capacidad inigualable para movilizar vigorosamente la sangre y romper la estasis en Corazón y pecho. Su estimulación envía una fuerte señal a través del canal Jueyin para desbloquear vasos obstruidos, restaurar la circulación y aliviar el dolor isquémico de forma rápida y potente. Actúa como un «desatascador» de emergencia para la circulación en el pecho. Indicado en dolor de Corazón agudo (angina) — punto distal principal para dolor precordial punzante y fijo por estasis de sangre; opresión torácica severa por estancamiento; palpitaciones por estasis que obstruye el flujo normal del qi del Corazón.'
      },
      {
        title: 'Calma el Corazón y el Shen en condiciones agudas',
        text: 'El Shen reside en el Corazón y es protegido por el Pericardio. Cuando la estasis de sangre obstruye el Corazón, o cuando un dolor agudo e intenso impacta al Corazón, el Shen se agita violentamente: ansiedad extrema, pánico, inquietud severa, insomnio agudo. Al resolver la estasis y aliviar el dolor (la causa de la agitación), Pc-4 calma indirectamente el Shen eliminando el factor irritante. Acción más adecuada para agitación aguda por dolor o estasis, a diferencia de Pc-7 que calma el Shen en condiciones más crónicas o por Fuego. Indicado en ansiedad o pánico asociados con dolor de pecho, inquietud severa e insomnio agudo por estasis de sangre o dolor subyacente, epilepsia con estasis de sangre que afecta al Corazón.'
      },
      {
        title: 'Enfría la sangre · detiene hemorragias por Calor',
        text: 'Por su profunda conexión con la Sangre, los Xi tratan trastornos hemorrágicos, particularmente cuando el sangrado es causado por Calor intenso que ha penetrado en el nivel de la Sangre (Xue), agitándola y forzándola a salir de los vasos. Aunque no es primariamente enfriador como Pc-3, Pc-4 ayuda a enfriar el nivel de la sangre y a contenerla por su profunda acción en este nivel. Indicado en hematemesis (combinar con V-17) y epistaxis por Calor extremo en la sangre (especialmente con afectación del Corazón/Pericardio), mastitis y forúnculos dolorosos (carbunco) — enfría la sangre y reduce inflamación severa.'
      },
      {
        title: 'Diferencial en el canal · Pc-4 vs. Pc-6, Pc-7 y C-6',
        text: 'Pc-4 (Xi-Hendidura) es la válvula de emergencia en dolor precordial agudo o punzante por estasis de sangre (angina, con Pc-6 o Ren-17) y hemorragias por Calor en sangre; frente a Pc-6 (regulación más amplia de pecho, estómago y emociones), Pc-7 (Fuego crónico del Shen) y C-6 (Xi del Corazón, líder en sudoración nocturna y susto agudo).'
      }
    ]
  },

  /* ====================== SAN JIAO ====================== */

  'SJ-1': {
    name: 'Guānchōng',
    spanish: 'Asalto de la Barrera',
    chinese: '關衝',
    audio: 'assets/audio/points/SJ-1.mp3',
    clinicalKey: '<b>Jing-Pozo</b> y <b>Metal</b> del San Jiao. Distal en el ángulo ungueal <em>cubital</em> del <b>4.º dedo</b> (anular). Punto de emergencia para Calor del Jiao Superior; técnica preferente <em>sangrado</em>.',
    locationSteps: [
      'Pedir al paciente que apoye la mano con la <b>palma hacia abajo</b>.',
      'Identificar la <b>esquina cubital</b> de la uña del <b>4.º dedo</b> (anular, lado del meñique).',
      'A <b>0,1 cun</b> (≈1 mm) hacia <em>proximal</em> y hacia el lado cubital de esa esquina.',
      'El punto se aloja en la transición entre <b>matriz ungueal y piel</b>.'
    ],
    indications: [
      'Dolor de garganta agudo, amigdalitis',
      'Dolor de oído, sordera súbita',
      'Cefalea, ojos rojos',
      'Rigidez y dolor de lengua',
      'Pérdida de conciencia, golpe de calor',
      'Fiebre sin sudoración'
    ],
    technique: {
      depth: '0,1–0,2 cun o sangrado',
      direction: 'Oblicua hacia proximal',
      moxa: 'Rara vez — punto de Calor',
      deqi: 'Dolor agudo local'
    },
    combinations: [
      { points: ['SJ-1', 'IG-1'], use: 'Amigdalitis aguda (sangrado)' },
      { points: ['SJ-1', 'DU-26'], use: 'Reanimación en golpe de calor' },
      { points: ['SJ-1', 'SJ-3'], use: 'Sordera súbita por Fuego Shao Yang' }
    ],
    clinicalNote: 'Como Jing-Pozo del Shao Yang, drena el Fuego que asciende a garganta y oídos. El sangrado en cuadros febriles agudos con dolor de garganta produce alivio rápido.',
    meridian: 'San Jiao',
    element: 'Metal',
    types: ['Jing-Pozo (井)', 'Punto Metal'],
    location:
      'En el ángulo ungueal cubital del cuarto dedo (anular), a 0,1 cun de la esquina de la uña.',
    functions: [
      {
        title: 'Jing-Pozo · transición Yin↔Yang',
        text: 'El qi del canal «brota» y cambia de polaridad. Esta ubicación les confiere la acción más potente y rápida sobre el extremo opuesto del canal. El canal del Sanjiao asciende por el cuello, rodea la oreja y termina en el canto externo del ojo: SJ-1 es punto de primera línea para drenar Calor y Fuego del Jiao Superior, especialmente garganta y oídos. Como todos los Jing-Pozo, restaura la conciencia en emergencias.'
      },
      {
        title: 'Metal sobre Fuego Ministerial',
        text: 'El Sanjiao es Fuego Ministerial. Según los Cinco Movimientos, el Metal es controlado por el Fuego, pero el Metal tiene una naturaleza clara, purificadora y descendente. Esto le confiere a SJ-1 una capacidad especial para aclarar Calor y purificar el Jiao Superior (dominio del Pulmón, Metal), reforzando su habilidad para tratar la garganta.'
      },
      {
        title: 'Aclara Calor del Jiao Superior · garganta y oídos (acción principal)',
        text: 'El canal Shao Yang (Sanjiao y Vesícula Biliar) actúa como pivote para el qi del cuerpo y es una vía común para invasión de Viento-Calor o generación de Calor interno. Cuando el Calor patógeno asciende por el canal, ataca garganta, oídos y ojos. Como Jing-Pozo en el extremo opuesto, SJ-1 actúa como válvula de drenaje de emergencia: el sangrado «tira» del Calor hacia abajo y afuera. Indicado en dolor de garganta agudo, amigdalitis y faringitis con Fuego-Tóxico (sangrar reduce inflamación y dolor rápidamente); dolor de oído agudo (otitis), sordera súbita y tinnitus por Calor/Viento-Calor que bloquea el Shao Yang en el oído; enrojecimiento y dolor ocular (Calor que asciende al canto externo).'
      },
      {
        title: 'Beneficia la lengua',
        text: 'Una rama interna del canal del Sanjiao se conecta con la raíz de la lengua. Cuando el Calor intenso del Shao Yang asciende por esta vía «quema» los fluidos y obstruye los colaterales de la lengua causando rigidez, hinchazón o dolor. SJ-1 drena el Calor de todo el canal, eliminando la causa y restaurando la movilidad. Indicado en rigidez lingual (especialmente durante o tras enfermedad febril alta) y dolor o hinchazón de la lengua por Calor en el Sanjiao.'
      },
      {
        title: 'Reanima · abre los orificios',
        text: 'Función clásica de los Jing-Pozo. La pérdida de conciencia (síncope, golpe de calor, coma febril) se considera bloqueo agudo de los orificios por Viento, Flema o Calor. El canal del Sanjiao está íntimamente relacionado con el Pericardio (Jueyin) que protege al Corazón. La estimulación fuerte rompe el bloqueo agudo en el Jiao Superior y restablece la conexión Yin-Yang. Indicado en pérdida de conciencia, desmayo y golpe de calor (a menudo sangrado junto con otros Jing-Pozo para reanimar).'
      },
      {
        title: 'Activa el canal · alivia el dolor',
        text: 'Como punto de origen del canal, su estimulación mueve el qi y la sangre estancados en todo el recorrido, especialmente en el Jiao Superior. Indicado en dolor en la punta del dedo, mano, brazo y hombro a lo largo del Shao Yang, y cefalea (migraña temporal) por exceso del canal Shao Yang que rodea la cabeza.'
      },
      {
        title: 'Diferencial en el canal · SJ-1 vs. SJ-2 y SJ-3',
        text: 'SJ-1 (Jing-Pozo + sangrado) es la opción de urgencia aguda en amigdalitis con Fuego-Tóxico (con IG-1), rigidez lingual febril y golpe de calor/reanimación (con DU-26); frente a SJ-2 (Ying-Manantial Agua, mejor en otitis aguda y síndrome Shao Yang sin sangrado) y SJ-3 (Shu-Arroyo Madera, líder en tinnitus/sordera de exceso y dolor del brazo).'
      }
    ]
  },

  'SJ-2': {
    name: 'Yèmén',
    spanish: 'Puerta del Fluido',
    chinese: '液門',
    audio: 'assets/audio/points/SJ-2.mp3',
    clinicalKey: '<b>Ying-Manantial</b> y <b>Agua</b> del San Jiao — Agua que controla el Fuego Ministerial. Punto distal de primera línea para <em>trastornos auditivos agudos por Calor</em>.',
    locationSteps: [
      'Pedir al paciente que cierre ligeramente el puño, dorso de la mano hacia arriba.',
      'Identificar la membrana entre el <b>4.º y 5.º dedo</b> (anular y meñique).',
      'El punto se aloja <b>proximal al borde</b> de esa membrana, en el dorso de la mano.',
      'En la <em>unión piel roja-blanca</em>, distal a la articulación metacarpofalángica.'
    ],
    indications: [
      'Dolor de oído agudo, otitis',
      'Tinnitus y sordera súbita',
      'Dolor de garganta, amigdalitis',
      'Cefalea temporal (migraña)',
      'Ojos rojos y dolorosos',
      'Fiebre y escalofríos alternados'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Oblicua hacia la muñeca',
      moxa: 'Permitida (con precaución)',
      deqi: 'Distensión local'
    },
    combinations: [
      { points: ['SJ-2', 'SJ-3'], use: 'Sordera súbita por Fuego Shao Yang' },
      { points: ['SJ-2', 'VB-2'], use: 'Otitis aguda con fiebre' },
      { points: ['SJ-2', 'P-10'], use: 'Dolor de garganta agudo' }
    ],
    clinicalNote: 'La <em>sensibilidad entre SJ-2 y SJ-3</em> al palpar (Wang Yu-Yi) sugiere estancamiento Shao Yang con manifestaciones auditivas (dolor, bloqueo, exceso de cerumen).',
    meridian: 'San Jiao',
    element: 'Agua',
    types: ['Ying-Manantial (荥)', 'Punto Agua'],
    location:
      'En el dorso de la mano, proximal al borde de la membrana entre el cuarto y quinto dedo, en la unión de la piel roja y blanca.',
    functions: [
      {
        title: 'Agua que controla al Fuego Ministerial',
        text: 'Como Ying-Manantial, el qi fluye con rapidez y la función inherente es aclarar Calor del canal y del órgano correspondiente: punto de primera elección para síndromes febriles e inflamatorios agudos. Como Agua en canal de Fuego Ministerial, el Agua controla el Fuego: esta relación de control le confiere a SJ-2 una capacidad excepcionalmente fuerte para «apagar» o controlar el Fuego patológico dentro del sistema Shao Yang. Punto clave para drenar Calor por exceso.'
      },
      {
        title: 'Aclara Calor del Jiao Superior · oídos, ojos y garganta (acción principal)',
        text: 'El canal Shao Yang transporta fácilmente Viento-Calor o genera Calor interno por estancamiento que asciende. Como Ying-Manantial enfriador y punto Agua controlador del Fuego, SJ-2 actúa como potente punto distal: «tira» del Calor hacia abajo y lo expulsa. Indicado en dolor de oído agudo (otalgia), tinnitus y sordera súbita por Calor (la teoría del Dr. Wang Yu-Yi señala que la sensibilidad entre SJ-2 y SJ-3 indica estancamiento de qi que impide la dispersión del Calor de Shao Yang, manifestándose en los oídos como dolor, sensación de bloqueo o exceso de cerumen). También dolor de garganta y amigdalitis, ojos rojos y dolorosos (conjuntivitis) y cefalea (migraña temporal en los costados de la cabeza).'
      },
      {
        title: 'Expulsa Viento-Calor · libera el nivel Shao Yang (pivote)',
        text: 'El nivel Shao Yang es el «pivote» (bisagra) entre el Exterior (Tai Yang) y el Interior (Yang Ming). Cuando un patógeno externo (Viento-Calor) queda atrapado en este nivel intermedio, causa la clásica alternancia de escalofríos y fiebre. Como Ying-Manantial, SJ-2 es excelente para aclarar el Calor de este nivel bisagra, resolviendo la fiebre y «ventilando» el patógeno estancado en su etapa intermedia. Indicado en fiebre y escalofríos alternados (síntoma cardinal del síndrome Shao Yang) y gripe/resfriado con fiebre y dolor de garganta.'
      },
      {
        title: 'Activa el canal · brazo y hombro',
        text: 'Como punto distal, eficaz para tratar la obstrucción de qi y sangre (síndrome Bi) a lo largo del canal Shao Yang en la extremidad superior. Indicado en dolor, rigidez e hinchazón de los nudillos (4.º y 5.º dedo) y dorso de la mano, dolor en brazo y hombro.'
      },
      {
        title: 'Diferencial en el canal · SJ-2 vs. SJ-1, SJ-3 y SJ-5',
        text: 'Elige SJ-2 (Ying-Manantial Agua) cuando predomina Calor agudo o inflamación en oídos (con VB-2 o SJ-3), garganta (con P-10) y fase febril Shao Yang; frente a SJ-1 (sangrado de emergencia en amigdalitis y coma), SJ-3 (más movilizador del qi estancado en tinnitus/sordera y articulaciones) y SJ-5 (libera el exterior amplio y migrañas vía Yang Wei Mai).'
      }
    ]
  },

  'SJ-3': {
    name: 'Zhōngzhǔ',
    spanish: 'Islote Central',
    chinese: '中渚',
    audio: 'assets/audio/points/SJ-3.mp3',
    clinicalKey: '<b>Shu-Arroyo</b> y <b>Madera</b> del San Jiao. <em>El punto más importante del canal para los trastornos del oído</em> (Wang Yu-Yi). Pareja clásica con VB-41.',
    locationSteps: [
      'Pedir al paciente que cierre el puño, dorso de la mano hacia arriba.',
      'Identificar las <b>articulaciones metacarpofalángicas del 4.º y 5.º dedo</b> (nudillos del anular y meñique).',
      'Deslizar hacia la muñeca: cae en la <b>depresión proximal</b> a ambos nudillos.',
      'El punto se aloja entre el 4.º y 5.º metacarpiano, en el dorso de la mano.'
    ],
    indications: [
      'Tinnitus y sordera (tipo exceso, súbita)',
      'Dolor de oído (otitis)',
      'Cefalea temporal, migraña',
      'Ojos rojos, dolor de garganta',
      'Dolor de dedos, mano, muñeca, codo y hombro',
      'Rigidez de los dedos'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular o hacia la muñeca',
      moxa: 'Permitida',
      deqi: 'Distensión local irradiada al dorso de la mano'
    },
    combinations: [
      { points: ['SJ-3', 'VB-41'], use: 'Pareja Madera-genera-Fuego para Calor Shao Yang' },
      { points: ['SJ-3', 'SJ-17'], use: 'Tinnitus y sordera' },
      { points: ['SJ-3', 'V-62'], use: 'Dolor de cuello y hombro' }
    ],
    clinicalNote: 'Como punto Madera (movimiento), desobstruye vigorosamente el estancamiento Shao Yang que bloquea el oído. Punto distal de elección para <b>tinnitus y sordera de tipo exceso</b>, especialmente súbitos o por estrés.',
    meridian: 'San Jiao',
    element: 'Madera',
    types: ['Shu-Arroyo (输)', 'Punto Madera'],
    location:
      'En el dorso de la mano, en la depresión proximal a la cuarta y quinta articulación metacarpofalángica (palpable al cerrar el puño).',
    functions: [
      {
        title: 'Shu-Arroyo + Madera (Punto Madre) · transporte y movimiento',
        text: 'SJ-3 combina la naturaleza de un Shu-Arroyo (que transporta) con la de un punto Madera sobre un canal de Fuego Ministerial (Madera genera Fuego: Punto Madre del San Jiao), promoviendo movimiento y libre flujo. Esta doble naturaleza le confiere una capacidad excepcional para mover vigorosamente el qi en todo el canal Shao Yang: su función principal es regular el qi.'
      },
      {
        title: 'Beneficia los oídos · aclara Calor del Shao Yang (acción principal)',
        text: 'El canal del Sanjiao asciende por el cuello y rodea la oreja antes de terminar en el canto externo del ojo. El nivel Shao Yang actúa como pivote y es propenso al estancamiento, que se transforma fácilmente en Calor o Fuego. Cuando este Calor asciende, «quema» y bloquea los orificios del oído. Como Madera (movimiento), SJ-3 desobstruye vigorosamente este estancamiento: «abre» el canal desde su extremo distal y «tira» del Calor hacia abajo. El Dr. Wang Yu-Yi lo considera el punto más importante del canal del Sanjiao para tratar todos los trastornos del oído. Indicado en tinnitus y sordera (especialmente de tipo exceso, aparición repentina o que empeora con el estrés), dolor de oído (otitis) por Fuego del canal.'
      },
      {
        title: 'Aclara la cabeza y los ojos',
        text: 'La misma acción de desobstruir el Shao Yang y aclarar Calor se aplica al resto del Jiao Superior y la cabeza. El Dr. Young Wei-Chieh señala que, dado que la Madera genera Fuego, la naturaleza Madera de SJ-3 lo hace excelente para tratar el Calor de Shao Yang, a menudo combinado con VB-41 (Zúlínqì). Indicado en cefalea (particularmente migraña o dolor en la sien y parte posterior de la oreja — territorio Shao Yang), ojos rojos, dolorosos e hinchados, dolor de garganta por Calor.'
      },
      {
        title: 'Activa el canal · síndrome Bi (Shu-Arroyo clásico)',
        text: 'Función clásica de los Shu-Arroyo. El Clásico de las Dificultades establece que estos puntos son primordiales para «pesadez corporal y dolor en las articulaciones» (síndrome Bi) — el Wei Qi se reúne en ellos. Con su fuerte naturaleza Madera (movimiento), SJ-3 desobstruye el estancamiento de qi y sangre y expulsa Viento, Frío o Humedad del canal. Indicado en dolor en dedos, mano, muñeca, codo, brazo, hombro y cuello (combinar con V-62; punto distal clave para todo el canal Shao Yang de la mano), rigidez de los dedos e incapacidad para flexionar/extender.'
      },
      {
        title: 'Diferencial en el canal · SJ-3 vs. SJ-2, SJ-5 y SJ-7',
        text: 'SJ-3 (Shu-Arroyo Madre) es la primera línea en tinnitus y sordera por estancamiento o estrés (con SJ-17), migraña lateral y rigidez de los dedos/hombro; frente a SJ-2 (más enfriador en otitis aguda con fiebre), SJ-5 (síndrome exterior Shao Yang y pareja con VB-41) y SJ-7 (Xi-Hendidura para sordera súbita aguda).'
      }
    ]
  },

  'SJ-6': {
    name: 'Zhīgōu',
    spanish: 'Zanja Ramificada',
    chinese: '支溝',
    audio: 'assets/audio/points/SJ-6.mp3',
    clinicalKey: '<b>Jing-Río</b> y <b>Fuego</b> (Punto Raíz) del San Jiao. Acción más usada: <em>mover el qi estancado del Shao Yang y el Hígado</em> — punto cardinal para el <b>estreñimiento por estancamiento de qi</b>.',
    locationSteps: [
      'Pedir al paciente que apoye el antebrazo con el <b>dorso hacia arriba</b>.',
      'Localizar el <b>pliegue dorsal de la muñeca</b> (SJ-4) y subir <b>3 cun</b> proximal (4 dedos del paciente).',
      'El punto se aloja <b>entre el radio y el cúbito</b>, en el centro del antebrazo dorsal.',
      'Entre los músculos extensores, a la misma altura que Pc-5 (en la cara opuesta).'
    ],
    indications: [
      'Estreñimiento por estancamiento de qi',
      'Dolor en hipocondrio y costados',
      'Dolor intercostal, herpes zóster',
      'Síndrome premenstrual, distensión mamaria',
      'Fiebre y escalofríos alternados',
      'Dolor de hombro y ciática (Shao Yang)'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión irradiada hacia el codo o la mano'
    },
    combinations: [
      { points: ['SJ-6', 'VB-34'], use: 'Dragar y drenar el Shao Yang — estreñimiento, dolor costal' },
      { points: ['SJ-6', 'E-25'], use: 'Estreñimiento por estancamiento de qi' },
      { points: ['SJ-6', 'VB-41'], use: 'Herpes zóster, dolor intercostal' }
    ],
    clinicalNote: 'Punto clásico para <b>estreñimiento por estancamiento de qi</b> (no por sequedad): el bloqueo del qi de Hígado/Shao Yang impide el descenso del Intestino Grueso. Con VB-34 forma la pareja maestra para «dragar» el Shao Yang.',
    meridian: 'San Jiao',
    element: 'Fuego',
    types: ['Jing-Río (经)', 'Punto Fuego', 'Punto Raíz (Ben)'],
    location:
      'En la cara dorsal del antebrazo, a 3 cun proximal al pliegue dorsal de la muñeca (SJ-4), entre el cúbito y el radio.',
    functions: [
      {
        title: 'Jing-Río · Fuego dentro del Fuego (Raíz)',
        text: 'Como Jing-Río el qi fluye amplio, profundo y fuerte: poderosa capacidad para mover el qi estancado y tratar desórdenes de tendones y huesos — acción penetrante y desobstructora. Como Fuego en canal de Fuego Ministerial, es el punto Raíz (Ben): doble naturaleza de Fuego que le otorga capacidad excepcional para aclarar Calor del canal y de los tres calentadores, y para mover vigorosamente el qi.'
      },
      {
        title: 'Mueve el qi estancado · drena Shao Yang e Hígado (acción más usada)',
        text: 'Función más importante y ampliamente utilizada. El sistema Shao Yang actúa como pivote del qi para todo el cuerpo; el Hígado depende de este pivote para su función de drenaje y dispersión. Cuando el qi de Hígado o Shao Yang se estanca (típicamente por estrés emocional o frustración), bloquea el libre flujo, especialmente en costados (hipocondrios) y Jiao Medio e Inferior. Con su naturaleza Fuego (dinámico) y Jing-Río (movilizador), SJ-6 «rompe» vigorosamente este estancamiento — actúa como un desatascador para el sistema pivote. Indicado en constipación por estancamiento de qi (indicación clave: el bloqueo del qi de Hígado/Shao Yang impide la función descendente del Intestino Grueso; excelente con VB-34 o E-25), dolor en hipocondrio y costados, dolor intercostal y herpes zóster (con VB-41; dolores clásicos del Shao Yang por estancamiento de qi y Calor), síndrome premenstrual, distensión mamaria y dismenorrea por estancamiento de qi de Hígado/Shao Yang.'
      },
      {
        title: 'Aclara Calor de los tres calentadores',
        text: 'Como Fuego del canal de Fuego, fuerte capacidad para drenar Calor y Fuego patológico del sistema Sanjiao. El canal Shao Yang es un nivel bisagra donde el Calor externo puede quedar atrapado (causando fiebre y escalofríos alternados) o donde el estancamiento interno puede generar Calor (Fuego Ministerial). SJ-6 «ventila» este Calor estancado. Indicado en fiebre y escalofríos alternados (síndrome Shao Yang), dolor de garganta, ojos rojos y dolor de oído por Calor que asciende, leucorrea por Calor-Humedad en el Jiao Inferior (combinar con B-9 que maneja la Humedad).'
      },
      {
        title: 'Activa el canal · ciática Shao Yang',
        text: 'Como Jing-Río, eficaz para la obstrucción (síndrome Bi) en el canal del Sanjiao, especialmente cuando el estancamiento de qi predomina. Indicado en dolor en brazo, codo y hombro a lo largo del Shao Yang de la mano, y dolor del nervio ciático que recorre el lateral de la pierna (canal de la Vesícula Biliar) como punto distal basándose en la fuerte conexión Shao Yang–Shao Yang (mismo nombre).'
      },
      {
        title: 'Diferencial en el canal · SJ-6 vs. SJ-5, SJ-7 y SJ-10',
        text: 'SJ-6 (Jing-Río Fuego Raíz) es el gran desbloqueador interno del Shao Yang — líder en estreñimiento por estancamiento de qi, dolor costal/hipocondrio, herpes zóster y ciática lateral (especialmente junto con VB-34); frente a SJ-5 (libera el exterior y migrañas vía Yang Wei Mai), SJ-7 (emergencias auditivas y constricción crónica) y SJ-10 (nódulos de Flema-Fuego en cuello).'
      }
    ]
  },

  'SJ-10': {
    name: 'Tiānjǐng',
    spanish: 'Pozo Celestial',
    chinese: '天井',
    audio: 'assets/audio/points/SJ-10.mp3',
    clinicalKey: '<b>He-Mar</b>, <b>Tierra</b> y <em>Punto Hijo</em> del San Jiao. Acción única: <em>transforma la Flema y disipa nódulos</em> (escrófula, bocio). Sedación principal del canal.',
    locationSteps: [
      'Pedir al paciente que <b>flexione el codo</b>.',
      'Identificar el <b>olécranon</b> (la punta del codo).',
      'Subir <b>1 cun</b> proximal desde la punta del olécranon, sobre la cara posterior del brazo.',
      'El punto se aloja en la <b>depresión</b> sobre el olécranon, en el tendón del tríceps.'
    ],
    indications: [
      'Escrófula, bocio, nódulos cervicales',
      'Tos, disnea, opresión torácica (Flema)',
      'Epilepsia, manía (Flema-Fuego)',
      'Dolor del codo (codo de tenista)',
      'Migraña, dolor de oídos',
      'Urticaria, eccema'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local en el codo'
    },
    combinations: [
      { points: ['SJ-10', 'VB-34'], use: 'Escrófula y nódulos (Flema del Shao Yang)' },
      { points: ['SJ-10', 'B-10'], use: 'Urticaria y eccema (drenar Fuego que agita Viento)' },
      { points: ['SJ-10', 'Ren-22'], use: 'Bocio, nódulos en garganta' }
    ],
    clinicalNote: 'Punto primario para <b>disolver acumulaciones de Flema-Fuego</b> en el territorio Shao Yang (cuello, axila): escrófula, bocio, lipomas. Como Punto Hijo, drena el Fuego Ministerial que condensa los fluidos en Flema.',
    meridian: 'San Jiao',
    element: 'Tierra',
    types: ['He-Mar (合)', 'Punto Tierra', 'Punto Hijo'],
    location:
      'En la depresión proximal al olécranon (la punta del codo), con el codo flexionado.',
    functions: [
      {
        title: 'He-Mar · Tierra como Hijo del Fuego',
        text: 'Como He-Mar el qi fluye profundamente, como un río que desemboca en el mar: conexión directa y poderosa con el órgano Fu (Sanjiao) y maestro para tratar contraflujo del qi. Como Tierra de un canal de Fuego Ministerial, el Fuego genera Tierra: SJ-10 es el punto Hijo del Sanjiao. Principio terapéutico fundamental: «en los casos de exceso, drena al hijo» — punto principal del canal para drenar el Fuego excesivo (Fuego Ministerial) del sistema Shao Yang.'
      },
      {
        title: 'Transforma la Flema · disipa nódulos (escrófula, bocio · acción única)',
        text: 'El canal del Sanjiao asciende por el cuello y los lados de la cabeza. Cuando el Fuego Ministerial se vuelve excesivo «quema» los fluidos que el Sanjiao debería estar moviendo; estos fluidos condensados se transforman en Flema. Densa y pegajosa, obstruye el canal y se acumula visiblemente en el cuello como nódulos, escrófula o bocio. Como Hijo (Tierra), SJ-10 drena potentemente el Fuego patológico (la causa) deteniendo la producción de más Flema; como He-Mar (acción profunda) y Tierra (estabilizadora), reactiva la función del Sanjiao de mover y transformar fluidos. Indicado en escrófula, bocio y nódulos en cuello y axila (punto primario para disolver acumulaciones de Flema-Fuego en territorio Shao Yang). Combinación clínica (Dr. Wang): con VB-34 (Yánglíngquán), He-Mar del canal acoplado, para potenciar la eliminación de Flema del Shao Yang.'
      },
      {
        title: 'Regula el qi · desciende el contraflujo · calma el Shen',
        text: 'Como He-Mar tiene fuerte acción descendente sobre los trastornos del Fu. Cuando Fuego o Flema-Calor obstruyen el Sanjiao, bloquean el mecanismo del qi: contraflujo del Pulmón o Estómago, y la Flema-Fuego puede ascender y acosar al Corazón/Pericardio (el Sanjiao conecta internamente con el Pericardio) perturbando al Shen. SJ-10 drena Fuego, transforma Flema y fuerza al qi a descender. Indicado en tos, disnea (asma) y opresión torácica por Flema-Calor en Jiao Superior, vómitos por contraflujo de qi, epilepsia/manía/tristeza/pánico por Flema-Fuego que perturba el Corazón.'
      },
      {
        title: 'Activa el canal · síndrome Bi (codo y cabeza)',
        text: 'Como He-Mar, punto local clave para la obstrucción en la articulación del codo: mueve qi y sangre en el Shao Yang desobstruyendo Viento, Frío, Humedad o Calor. Su capacidad de aclarar Calor lo hace especialmente útil en inflamación articular (Bi Caliente). Indicado en dolor del codo (codo de tenista), brazo, hombro y cuello; migraña Shao Yang en la sien, sordera y dolor de ojos (extremo opuesto del canal); urticaria y eccema (el Dr. Wang lo combina con B-10/Xuèhǎi por su capacidad de drenar el Fuego de Shao Yang que agita el Viento y la sangre).'
      },
      {
        title: 'Diferencial en el canal · SJ-10 vs. SJ-6 y SJ-5',
        text: 'SJ-10 (He-Mar Tierra Hijo) es único en el canal para disolver masas y nódulos de Flema-Fuego (escrófula, bocio con Ren-22, lipomas cervicales) y tratar el codo posterior; frente a SJ-6 (estreñimiento y dolor costal por estancamiento de qi) y SJ-5 (exterior Shao Yang y migrañas).'
      }
    ]
  },

  'SJ-5': {
    name: 'Wàiguān',
    spanish: 'Barrera Externa',
    chinese: '外關',
    audio: 'assets/audio/points/SJ-5.mp3',
    clinicalKey: '<b>Luo</b> del San Jiao y <em>Punto Maestro del Yang Wei Mài</em>. «Interruptor maestro» del Yang exterior. Libera el exterior y trata la <em>cefalea temporal</em> (migraña).',
    locationSteps: [
      'Pedir al paciente que apoye el antebrazo con el <b>dorso hacia arriba</b>.',
      'Localizar el <b>pliegue dorsal de la muñeca</b> y subir <b>2 cun</b> proximal (3 dedos del paciente).',
      'El punto se aloja <b>entre el radio y el cúbito</b>, en el centro del antebrazo dorsal.',
      'Forma pareja interna-externa con Pc-6 (en la cara palmar opuesta).'
    ],
    indications: [
      'Resfriado/gripe en fase Shao Yang',
      'Cefalea temporal (migraña)',
      'Tinnitus, sordera aguda',
      'Ojos rojos, dolor de garganta',
      'Dolor de hombro, codo, muñeca y mano',
      'Fiebre y escalofríos alternados'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión irradiada hacia los dedos o el codo'
    },
    combinations: [
      { points: ['SJ-5', 'VB-41'], use: 'Pareja Yang Wei + Dài Mài — trastornos Shao Yang laterales' },
      { points: ['SJ-5', 'VB-20'], use: 'Cefalea por Viento externo, migraña' },
      { points: ['SJ-5', 'V-62'], use: 'Activar la red Yang (parálisis, dolor)' }
    ],
    clinicalNote: '<em>Punto más importante para liberar el exterior en fase Shao Yang</em>. Como Maestro del Yang Wei Mài (gobierna todo el Exterior Yang), es la «puerta externa» por donde se expulsa el Viento-Calor. Pareja clásica con VB-41.',
    meridian: 'San Jiao',
    element: '—',
    types: ['Luo (络)', 'Punto Maestro del Yang Wei Mai'],
    location:
      'En la cara dorsal del antebrazo, a 2 cun proximal al pliegue dorsal de la muñeca, entre el radio y el cúbito.',
    functions: [
      {
        title: 'Luo + Maestro del Yang Wei Mai · «interruptor maestro» del Yang Exterior',
        text: 'Como Luo, conecta el canal del Sanjiao (Shao Yang) con su par acoplado interior-exterior, el Pericardio (Jueyin), armonizando la relación entre el Shao Yang (pivote exterior) y el Jueyin (pivote interior) — crucial para tratar cómo las emociones (Pericardio) afectan la circulación del qi (Sanjiao). Como Punto Maestro del Yang Wei Mai (Vaso Enlace Yang) que enlaza todos los canales Yang y gobierna el Exterior (capa defensiva del Wei Qi), SJ-5 actúa como interruptor maestro de este vaso. El Dr. Wang Yu-Yi se refiere a Wàiguān como la «Puerta Externa», portal a través del cual el Yang (incluido el Yuan Qi del Sanjiao) circula más allá de los colaterales principales para alcanzar toda la red defensiva Yang.'
      },
      {
        title: 'Libera el exterior · expulsa Viento · regula el Wei Qi',
        text: 'Como Maestro del Yang Wei Mai (que gobierna todo el Exterior), capacidad de «abrir la barrera externa» y expulsar vigorosamente el patógeno: activa el Wei Qi, promueve sudoración (en Viento-Frío) o ventila el Calor (en Viento-Calor) resolviendo la enfermedad en la capa Shao Yang. La palpación de nódulos o dolor en SJ-5 es signo diagnóstico de Viento-Calor atrapado. Indicado en resfriado/gripe en fase Shao Yang (fiebre y escalofríos alternados, dolor de cabeza, dolor corporal, rigidez de nuca), cefalea Shao Yang en la sien (punto distal clave para migraña temporal).'
      },
      {
        title: 'Aclara Calor del Jiao Superior · oídos, ojos y garganta',
        text: 'El canal asciende por el cuello, rodea la oreja y termina en el canto externo del ojo. Cuando Calor o Fuego del Shao Yang asciende, hay inflamación y dolor agudo en los órganos sensoriales. Como Maestro del Yang Wei Mai, SJ-5 drena potentemente este Calor ascendente desde el extremo opuesto del canal — punto de elección cuando el Calor en Shao Yang es factor principal. Indicado en tinnitus y sordera aguda por Calor que bloquea el qi del oído, ojos rojos y dolorosos, dolor de garganta por Viento-Calor en Jiao Superior.'
      },
      {
        title: 'Activa el canal · alivia dolor · síndrome Bi',
        text: 'Como Luo, crucial para desobstruir el estancamiento de qi y sangre en el canal del Sanjiao, especialmente en la extremidad superior. Mueve vigorosamente el qi y la sangre en los colaterales disipando obstrucción por Viento, Frío o Humedad. Indicado en dolor de hombro, codo, muñeca y mano (punto distal fundamental del Shao Yang), temblor de la mano (alivia al desobstruir el canal), parálisis y dolor por estrés psicoemocional (el Dr. Wang lo combina con V-62/Shēnmài para activar la red Yang).'
      },
      {
        title: 'Diferencial en el canal · SJ-5 vs. SJ-3, SJ-6 y Pc-6',
        text: 'SJ-5 (Luo + Yang Wei Mai) es el punto maestro para liberar el exterior en fase Shao Yang, migrañas temporales (con VB-20) y patología lateral del cuerpo (pareja con VB-41); frente a SJ-3 (más específico de oído y nudillos), SJ-6 (estancamiento costal y estreñimiento) y Pc-6 (su contraparte palmar interna orientada al pecho, estómago y emociones).'
      }
    ]
  },

  'SJ-7': {
    name: 'Huìzōng',
    spanish: 'Encuentro de los Ancestros',
    chinese: '會宗',
    audio: 'assets/audio/points/SJ-7.mp3',
    clinicalKey: '<b>Xi-Hendidura</b> del San Jiao. Válvula de emergencia para <em>sordera y tinnitus agudos</em> y dolor agudo del canal Shao Yang.',
    locationSteps: [
      'Localizar primero <b>SJ-6</b> (3 cun sobre el pliegue dorsal de la muñeca, entre radio y cúbito).',
      'A la <b>misma altura que SJ-6</b>, desplazarse hacia el lado cubital (hacia el meñique).',
      'El punto se aloja en el <b>borde radial del cúbito</b>, aproximadamente 1 dedo lateral a SJ-6.',
      'Sobre el músculo extensor del meñique, contra el borde del hueso.'
    ],
    indications: [
      'Sordera súbita, tinnitus agudo',
      'Dolor de oído (otitis aguda)',
      'Dolor agudo de antebrazo, codo y hombro',
      'Dolor de costillas (hipocondrio)',
      'Epilepsia',
      'Constricción crónica del qi Shao Yang'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local'
    },
    combinations: [
      { points: ['SJ-7', 'SJ-17'], use: 'Sordera súbita aguda' },
      { points: ['SJ-7', 'SJ-3'], use: 'Tinnitus agudo por exceso' },
      { points: ['SJ-7', 'VB-34'], use: 'Dolor agudo del costado (Shao Yang)' }
    ],
    clinicalNote: 'Como Xi del Shao Yang, es punto de elección para <b>emergencias auditivas</b> (sordera súbita, tinnitus intenso). La palpación del segmento SJ-6 → SJ-7 (Wang Yu-Yi) revela constricción crónica del qi del Sanjiao.',
    meridian: 'San Jiao',
    element: '—',
    types: ['Xi-Hendidura (郄)'],
    location:
      'En la cara dorsal del antebrazo, al mismo nivel que SJ-6 (3 cun proximal al pliegue dorsal de la muñeca), a un ancho de dedo hacia el lado cubital de SJ-6, sobre el borde radial del cúbito.',
    functions: [
      {
        title: 'Xi-Hendidura del Sanjiao · puerta de emergencia para el oído',
        text: 'Los Xi son lugares donde qi y sangre fluyen profundamente y tienden a acumularse o estancarse, como agua en una grieta profunda. Acción potente, rápida y penetrante para condiciones agudas, severas y dolorosas que afectan canal y órgano Fu asociado. Puntos de elección para desobstruir el estancamiento agudo de qi y sangre.'
      },
      {
        title: 'Beneficia los oídos · sordera y tinnitus agudos (acción principal)',
        text: 'El canal del Sanjiao asciende y rodea la oreja. Los trastornos agudos del oído (sordera súbita, tinnitus intenso, dolor agudo/otitis) se consideran un bloqueo agudo del qi en el Shao Yang, a menudo por Viento o Fuego. Como Xi, SJ-7 está indicado precisamente para estas condiciones agudas y dolorosas: desbloquea vigorosamente el estancamiento de qi y Fuego en el canal del oído actuando como punto de liberación de emergencia para restaurar la circulación y la audición. Indicado en sordera súbita y tinnitus agudo (emergencias auditivas por bloqueo de qi tipo exceso), dolor de oído (otitis) agudo.'
      },
      {
        title: 'Activa el canal · síndrome Bi agudo',
        text: 'Cuando hay bloqueo severo de qi y sangre en antebrazo, codo u hombro a lo largo del Shao Yang, SJ-7 rompe el estancamiento y alivia el dolor rápidamente. Indicado en dolor agudo en antebrazo, codo y hombro, dolor de costillas (hipocondrio) en el canal Shao Yang que rige los costados.'
      },
      {
        title: 'Constricción crónica del qi del Shao Yang',
        text: 'El Dr. Wang Yu-Yi señala que la zona entre SJ-6 y SJ-7 es diagnóstica para condiciones crónicas que afectan la función del Sanjiao: la palpación de dolor o nódulos superficiales aquí indica «constricción de qi» — estancamiento más severo y crónico que el simple «estancamiento de qi», significando que el pivote Shao Yang ha estado bloqueado crónicamente. Como Xi (potente para estancamiento), SJ-7 puede romper esta constricción crónica cuando se agudiza o causa dolor. Indicado en dolor generalizado, constipación, menstruación irregular, dismenorrea y leucorrea cuando se relacionan con constricción severa del qi de Shao Yang (Fuego Ministerial); epilepsia (los Xi se usan en trastornos agudos, y la epilepsia se considera un trastorno agudo de Viento-Flema que bloquea los canales).'
      },
      {
        title: 'Diferencial en el canal · SJ-7 vs. SJ-6, SJ-3 y SJ-2',
        text: 'SJ-7 (Xi-Hendidura) es la válvula de urgencia en sordera súbita aguda (con SJ-17), tinnitus intenso (con SJ-3) y brotes agudos de constricción crónica del Shao Yang; frente a SJ-6 (estreñimiento y dolor costal subagudo/crónico), SJ-3 (tinnitus crónico o por estrés y dolor articular) y SJ-2 (Calor febril e inflamación aguda de oído/garganta).'
      }
    ]
  },

  'SJ-4': {
    name: 'Yángchí',
    spanish: 'Estanque Yang',
    chinese: '陽池',
    audio: 'assets/audio/points/SJ-4.mp3',
    clinicalKey: '<b>Yuán-Fuente</b> del San Jiao. Acción distintiva: <em>tonificar el Yang Qi y calentar el cuerpo</em> movilizando el Yuan Qi a través de los tres calentadores. Punto local de la muñeca.',
    locationSteps: [
      'Pedir al paciente que apoye el antebrazo con el <b>dorso de la mano hacia arriba</b>.',
      'Localizar el <b>pliegue dorsal de la muñeca</b>.',
      'Palpar el <b>tendón del extensor común de los dedos</b> (al extender los dedos se marca).',
      'El punto se aloja en la <b>depresión del lado cubital</b> de ese tendón, sobre el pliegue.'
    ],
    indications: [
      'Deficiencia de Yang (Bazo y Riñón)',
      'Extremidades frías, parestesia por frío',
      'Deficiencia digestiva por Frío',
      'Dolor, rigidez e inflamación de la muñeca',
      'Sed y emaciación (síndrome Xiao Ke)',
      'Dolor de hombro y brazo'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular',
      moxa: '<em>Muy recomendada</em> (tonifica el Yang)',
      deqi: 'Distensión local'
    },
    combinations: [
      { points: ['SJ-4', 'Ren-4'], use: 'Tonificar el Yang Qi y el Yuan Qi' },
      { points: ['SJ-4', 'P-7'], use: 'Dolor de muñeca (lado dorsal)' },
      { points: ['SJ-4', 'E-4'], use: 'Parálisis facial' }
    ],
    clinicalNote: 'Como Yuán del Sanjiao («director de la separación del Yuan Qi»), la <b>moxa en SJ-4</b> es excelente para tonificar el Yang sistémico y calentar el cuerpo, especialmente en deficiencia de Bazo-Riñón con frío en las extremidades.',
    meridian: 'San Jiao',
    element: '—',
    types: ['Yuán-Fuente (原)'],
    location:
      'En el pliegue dorsal de la muñeca, en la depresión del lado cubital del tendón del extensor común de los dedos.',
    functions: [
      {
        title: 'Yuán-Fuente del Sanjiao · acceso directo al Yuan Qi',
        text: 'Los Yuán-Fuente son donde el Qi Original (Yuan Qi) emerge y se concentra. Tienen conexión directa con el Sanjiao, que es el «director de la separación del Yuan Qi» y el «pasaje para el Yuan Qi». SJ-4 no solo trata el canal sino que tiene capacidad profunda para movilizar el Yuan Qi (la chispa metabólica fundamental) desde su origen (Ming Men) y distribuirlo a través de los tres calentadores. Punto fundamental para tratar la deficiencia de Yang sistémica.'
      },
      {
        title: 'Tonifica el Yang Qi · calienta el cuerpo (función más distintiva)',
        text: 'El Sanjiao es el «pasaje» que transporta el calor fundamental (Yuan Qi) desde el Riñón (Ming Men) a todos los órganos, especialmente al sistema digestivo (Bazo/Estómago) para impulsar el metabolismo. Cuando hay deficiencia de Yang de Bazo y Riñón, el cuerpo se enfría y las funciones metabólicas se ralentizan. La estimulación de SJ-4 (especialmente con moxibustión) actúa como interruptor para el Yuan Qi vigorizando la función del Sanjiao de transportar este calor primordial: «enciende» el fuego metabólico central, calienta el Jiao Medio e Inferior y distribuye el Yang Qi a las extremidades. Indicado en deficiencia de Yang (especialmente Bazo y Riñón), extremidades frías y parestesia por frío, deficiencia digestiva por Frío con mala absorción, sed y emaciación (síndrome Xiao Ke) por desregulación del Sanjiao en la transformación de fluidos.'
      },
      {
        title: 'Relaja los tendones · alivia el dolor (síndrome Bi local)',
        text: 'Como punto principal en la muñeca, potente acción local para activar qi y sangre y desobstruir el estancamiento en tendones y colaterales. Indicado en dolor, rigidez e inflamación de la muñeca (punto local fundamental para artritis, esguinces o tendinitis, especialmente en el lado cubital), dolor en brazo y hombro a lo largo del Shao Yang.'
      },
      {
        title: 'Aclara Calor del Jiao Superior · oídos y garganta',
        text: 'Aunque su función principal es tonificar el Yang deficiente, como punto del canal Shao Yang también puede regular el canal y aclarar Calor por exceso cuando asciende y bloquea el Jiao Superior. Indicado en sordera y tinnitus por bloqueo del qi en el Shao Yang, dolor de garganta (drena el Calor del canal), fiebre intermitente (los Yuán-Fuente de los canales Yang pueden usarse para liberar patógenos externos) y parálisis facial (combinado con E-4).'
      },
      {
        title: 'Diferencial en el canal · SJ-4 vs. SJ-5 y SJ-6',
        text: 'SJ-4 (Yuán-Fuente) es el único punto distal del canal orientado a tonificar el Yang sistémico y distribuir el Yuan Qi con moxa (frío en extremidades, Xiao Ke, muñeca dorsal con P-7 y Ren-4); frente a SJ-5 (liberar el exterior y migrañas) y SJ-6 (dispersar estancamiento de qi costal y estreñimiento).'
      }
    ]
  },

  /* ====================== VESÍCULA BILIAR ====================== */

  'VB-44': {
    name: 'Zúqiàoyīn',
    spanish: 'Orificio Yin del Pie',
    chinese: '足竅陰',
    audio: 'assets/audio/points/VB-44.mp3',
    clinicalKey: '<b>Jing-Pozo</b> y <b>Metal</b> de la VB. Distal en el ángulo ungueal <em>lateral</em> del <b>4.º dedo</b> del pie. Indicación distintiva: <em>pesadillas</em> y Fuego de VB que asciende a la cabeza.',
    locationSteps: [
      'Pedir al paciente que apoye el <b>pie</b>.',
      'Identificar la <b>esquina lateral</b> de la uña del <b>4.º dedo</b> del pie (lado del meñique).',
      'A <b>0,1 cun</b> (≈1 mm) hacia <em>proximal</em> y hacia el lado lateral de esa esquina.',
      'El punto se aloja en la transición entre <b>matriz ungueal y piel</b>.'
    ],
    indications: [
      'Pesadillas, sueños excesivos, insomnio',
      'Cefalea temporal (migraña), ojos rojos',
      'Tinnitus y sordera súbita',
      'Dolor de garganta',
      'Dolor en hipocondrio que impide respirar',
      'Enfermedades febriles sin sudoración'
    ],
    technique: {
      depth: '0,1–0,2 cun o sangrado',
      direction: 'Oblicua hacia proximal',
      moxa: 'Permitida (también para versión fetal según algunos textos)',
      deqi: 'Dolor agudo local'
    },
    combinations: [
      { points: ['VB-44', 'H-2'], use: 'Pesadillas por Fuego de Hígado/VB' },
      { points: ['VB-44', 'VB-43'], use: 'Migraña y ojos rojos por Fuego ascendente' },
      { points: ['VB-44', 'DU-26'], use: 'Reanimación, golpe de calor' }
    ],
    clinicalNote: 'Indicación clásica y específica: <b>pesadillas y sueños excesivos</b>. El Fuego de VB agita el Hun (alojado en el Hígado acoplado); el sangrado drena el Fuego y permite un sueño tranquilo.',
    meridian: 'Vesícula Biliar',
    element: 'Metal',
    types: ['Jing-Pozo (井)', 'Punto Metal'],
    location:
      'En el ángulo ungueal lateral del cuarto dedo del pie, a 0,1 cun de la esquina de la uña.',
    functions: [
      {
        title: 'Jing-Pozo · transición Yang↔Yin · emergencia',
        text: 'Los Jing-Pozo se sitúan donde el qi del canal es más superficial y cambia de polaridad (de Yang a Yin). Capacidad más rápida y potente para tratar el extremo opuesto del canal (cabeza, ojos, oídos), aclarar el Calor y restaurar la conciencia. Puntos de emergencia y dispersión aguda.'
      },
      {
        title: 'Metal sobre Madera · freno contra la hiperactividad',
        text: 'La Vesícula Biliar pertenece a la Madera. El Metal controla o «corta» a la Madera. Como punto Metal, VB-44 tiene la capacidad inherente de restringir y someter vigorosamente la hiperactividad de la Madera (Vesícula Biliar/Hígado): actúa como freno potente contra el ascenso patológico del Yang y el Fuego de la Vesícula Biliar, «cortando» el exceso en su raíz.'
      },
      {
        title: 'Aclara Calor y Fuego de la cabeza · beneficia los sentidos (acción principal)',
        text: 'El canal de la Vesícula Biliar (Shao Yang) tiene un recorrido extenso y complejo en los laterales de la cabeza, rodeando la oreja y conectando con el ojo. Cuando el Fuego de VB (o del Hígado) asciende, se acumula en estas áreas causando dolor intenso, inflamación y disfunción sensorial. Como Jing-Pozo y Metal (controlador), VB-44 actúa como válvula de liberación distal: drena violentamente el exceso de qi y Fuego desde la cabeza hacia los pies. Indicado en cefalea temporal/migraña (unilateral, pulsátil, asociada a ira o estrés — Fuego de Hígado/VB), tinnitus y sordera de aparición súbita por Fuego que bloquea los orificios del oído, ojos rojos, dolorosos e hinchados (el canal comienza en el canto externo), dolor de garganta (rama interna desciende por la garganta).'
      },
      {
        title: 'Calma el Shen · pesadillas (indicación clásica)',
        text: 'La Vesícula Biliar está asociada con la toma de decisiones y el coraje, y tiene relación interna con el Hígado (Hun) y el Corazón (Shen). El Clásico de las Dificultades indica que los Jing-Pozo tratan «plenitud bajo el Corazón» — opresión en pecho y ansiedad. Cuando el Fuego de la Vesícula Biliar agita el Hun y el Shen, provoca trastornos del sueño. VB-44 es famoso por su capacidad específica para tratar las pesadillas: al drenar el Fuego de la Vesícula Biliar, calma la agitación del Hun y permite un sueño tranquilo. Indicado en pesadillas y sueños excesivos (indicación clásica y específica), insomnio y agitación por Fuego que perturba al Espíritu.'
      },
      {
        title: 'Mueve el qi del canal · alivia dolor del hipocondrio',
        text: 'El canal recorre el costado del cuerpo (región costal lateral y axila). El estancamiento de qi en el Shao Yang se manifiesta como dolor y distensión en hipocondrios, incapacidad para respirar profundamente o suspirar. Como punto distal final, VB-44 «tira» del qi a lo largo de todo el canal desbloqueando el estancamiento desde el extremo más alejado. Indicado en dolor en hipocondrio y costillas que impide girar el cuerpo o respirar profundamente, dolor en el recorrido del canal (cadera, cara lateral de la pierna, cuarto dedo del pie).'
      },
      {
        title: 'Extingue Viento · restaura la conciencia',
        text: 'Como Jing-Pozo, se utiliza en emergencias para abrir los orificios. El «Viento» a menudo se genera por «Calor extremo»; al eliminar el Calor (Fuego), VB-44 ayuda indirectamente a extinguir el Viento interno que causa espasmos o colapso. Indicado en enfermedades febriles agudas sin sudoración, pérdida de conciencia o síncope (combinar con DU-26 para reanimar, similar a otros Jing-Pozo).'
      },
      {
        title: 'Diferencial en el canal · VB-44 vs. VB-43 y VB-38',
        text: 'VB-44 (Jing-Pozo Metal + sangrado) es la elección aguda en pesadillas por Fuego de VB (con H-2), migraña explosiva (con VB-43), fiebre sin sudoración y reanimación; frente a VB-43 (Ying-Manantial Agua, mejor para enfriar oídos, ojos y migraña sin sangrado) y VB-38 (Jing-Río Hijo, gran drenador de Fuego/Yang crónico o recurrente en migraña unilateral).'
      }
    ]
  },

  'VB-43': {
    name: 'Xiáxī',
    spanish: 'Arroyo Sujetado',
    chinese: '俠溪',
    audio: 'assets/audio/points/VB-43.mp3',
    clinicalKey: '<b>Ying-Manantial</b>, <b>Agua</b> y <b>Punto Madre</b> de la VB. En la práctica se usa para <em>drenar</em> el Fuego de VB/Hígado que asciende a cabeza, oídos y ojos.',
    locationSteps: [
      'Pedir al paciente que apoye el <b>pie</b> con el dorso hacia arriba.',
      'Identificar la membrana entre el <b>4.º y 5.º dedo</b> del pie.',
      'El punto se aloja <b>proximal al borde</b> de esa membrana.',
      'En la <em>unión piel roja-blanca</em>, sobre el dorso del pie.'
    ],
    indications: [
      'Cefalea temporal, migraña con mareos',
      'Tinnitus, sordera por Fuego',
      'Ojos rojos y dolorosos, lagrimeo',
      'Hinchazón de mejilla y submandibular',
      'Dolor en pecho y costados',
      'Mareos por viento-fuego de Hígado'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Oblicua hacia el tobillo',
      moxa: 'Permitida (con precaución)',
      deqi: 'Distensión local'
    },
    combinations: [
      { points: ['VB-43', 'VB-44'], use: 'Migraña y ojos rojos por Fuego ascendente' },
      { points: ['VB-43', 'SJ-3'], use: 'Tinnitus y sordera por Fuego Shao Yang' },
      { points: ['VB-43', 'H-2'], use: 'Cefalea por Fuego de Hígado' }
    ],
    clinicalNote: 'Aunque es Punto Madre, clínicamente se usa sobre todo para <b>drenar</b> el Fuego: su naturaleza Agua «apaga» el Fuego de VB que asciende. Punto clave para «abrir» los oídos bloqueados por Calor.',
    meridian: 'Vesícula Biliar',
    element: 'Agua',
    types: ['Ying-Manantial (荥)', 'Punto Agua', 'Punto Madre'],
    location:
      'En el dorso del pie, entre el cuarto y quinto dedo, proximal al borde de la membrana interdigital, en la unión piel roja-blanca.',
    functions: [
      {
        title: 'Agua dentro de Madera · Punto Madre con uso clínico de drenaje',
        text: 'Como Ying-Manantial el qi fluye con rapidez: función inherente de aclarar Calor — vital en el Shao Yang, propenso al Fuego y al Calor-Humedad. Como Agua en canal de Madera, el Agua es la madre de la Madera: VB-43 es el punto Madre. Aunque teóricamente los puntos Madre pueden usarse para tonificar, en la práctica clínica VB-43 se usa predominantemente para aclarar Calor y reducir el exceso (aprovecha su naturaleza Agua para controlar el Fuego y humedecer la Madera seca), aunque también tiene efecto beneficioso sobre el yin de la Vesícula Biliar.'
      },
      {
        title: 'Aclara Calor y Fuego de cabeza, oídos y ojos (acción principal)',
        text: 'El canal recorre extensamente los laterales de la cabeza y rodea la oreja. Cuando el Fuego de VB o del Hígado asciende, se acumula en el Jiao Superior causando dolor e inflamación. Como Manantial enfriador y Agua, VB-43 es un potente punto distal para drenar este Fuego hacia abajo y reducir la presión y la congestión vascular del ascenso del Yang. Indicado en cefalea temporal y migraña por Fuego de Hígado/VB (con mareos o irritabilidad), tinnitus y sordera por Fuego o Calor que bloquea los oídos (punto clave para «abrir» los oídos), dolor y enrojecimiento ocular (Calor que llega al canto externo), mareos y vértigo por viento-fuego de hígado ascendente.'
      },
      {
        title: 'Resuelve Humedad-Calor · reduce hinchazón',
        text: 'El canal de la Vesícula Biliar influye en la circulación de fluidos y es propenso a la acumulación de Humedad-Calor. Su naturaleza Agua equilibra el Fuego, mientras su acción Ying-Manantial aclara la inflamación. Indicado en hinchazón de mejilla y región submandibular por Fuego o infección, dolor en pecho y costados (hipocondrio) por estancamiento de qi y Calor, abscesos mamarios (el canal desciende por el pecho — aclara Calor y resuelve la hinchazón mamaria).'
      },
      {
        title: 'Activa el canal · alivia dolor local y distal',
        text: 'Como punto distal en el pie, fuerte acción para mover qi y sangre a lo largo de todo el meridiano. Indicado en dolor, enrojecimiento e hinchazón entre el 4.º y 5.º dedo del pie (punto local), ciática y dolor en la cara lateral de la pierna y la cadera a lo largo del Shao Yang (punto distal).'
      },
      {
        title: 'Diferencial en el canal · VB-43 vs. VB-44, VB-41 y VB-38',
        text: 'Elige VB-43 (Ying-Manantial Agua) cuando predomina Calor agudo en oídos (con SJ-3), ojos, mejilla o migraña con mareos (con H-2 o VB-44); frente a VB-44 (urgencia/sangrado y pesadillas), VB-41 (Dài Mài, trastornos mamarios/ginecológicos y lagrimeo) y VB-38 (sedación de Fuego/Yang profundo y fiebres alternas).'
      }
    ]
  },

  'VB-41': {
    name: 'Zúlínqì',
    spanish: 'Gobernador de las Lágrimas del Pie',
    chinese: '足臨泣',
    audio: 'assets/audio/points/VB-41.mp3',
    clinicalKey: '<b>Shu-Arroyo</b>, <b>Madera</b> (Punto Raíz) y <em>Punto Maestro del Dài Mài</em>. Regula la cintura, los costados y los ojos. Pareja clásica con SJ-5.',
    locationSteps: [
      'Pedir al paciente que apoye el <b>pie</b> con el dorso hacia arriba.',
      'Localizar la <b>unión del 4.º y 5.º metatarsiano</b> hacia el tobillo.',
      'Deslizar el dedo distal: cae en una <b>depresión</b> justo distal a esa unión.',
      'El punto se aloja <em>lateral al tendón</em> del extensor largo del 5.º dedo.'
    ],
    indications: [
      'Ojos rojos, lagrimeo o sequedad ocular',
      'Cefalea temporal (migraña), mareos',
      'Dolor y distensión en pecho, costados, senos',
      'Mastitis, dolor menstrual mamario',
      'Leucorrea, menstruación irregular (Dài Mài)',
      'Dolor en cintura y cadera'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local irradiada al dorso del pie'
    },
    combinations: [
      { points: ['VB-41', 'SJ-5'], use: 'Pareja Dài Mài + Yang Wei — trastornos Shao Yang laterales' },
      { points: ['VB-41', 'SJ-3'], use: 'Calor Shao Yang en cabeza y oídos' },
      { points: ['VB-41', 'VB-34'], use: 'Dolor en costados por estancamiento de qi' }
    ],
    clinicalNote: 'Como Maestro del <b>Dài Mài</b> (Vaso Cinturón), regula la circulación pélvica y la cintura. Su nombre «Gobernador de las Lágrimas» alude a su regulación dual de los fluidos oculares (exceso de lágrimas o sequedad).',
    meridian: 'Vesícula Biliar',
    element: 'Madera',
    types: ['Shu-Arroyo (输)', 'Punto Madera', 'Punto Raíz (Ben)', 'Punto Maestro del Dài Mài'],
    location:
      'En el dorso del pie, en la depresión distal a la unión del cuarto y quinto metatarsiano, lateral al tendón del extensor largo de los dedos.',
    functions: [
      {
        title: 'Madera dentro de Madera (Raíz) + Maestro del Dài Mài',
        text: 'Como Shu-Arroyo el qi fluye con más fuerza; indicados para «pesadez corporal y dolor en las articulaciones» (síndrome Bi) y enfermedades intermitentes. Como Madera en canal de Madera, es el punto Raíz (Ben): la naturaleza más pura del canal, fortalece su capacidad para promover el libre flujo del qi del Hígado y la Vesícula Biliar. Como Maestro del Dài Mài (Vaso Cinturón) que rodea la cintura como un cinturón y une todos los canales que viajan longitudinalmente, VB-41 «abre» este vaso permitiendo regular la circulación de qi en cintura, caderas y sistema reproductivo.'
      },
      {
        title: 'Aclara Calor · beneficia cabeza y ojos («Gobernador de las Lágrimas»)',
        text: 'El canal recorre el lateral de la cabeza y conecta con el ojo. El Hígado se abre en los ojos. Cuando el Fuego de Hígado/VB o el Viento-Calor ascienden, causan dolor, inflamación y trastornos visuales. Como Madera y Shu-Arroyo, fuerte acción distal para drenar este Fuego y Viento de cabeza y ojos. Regula el flujo de qi a los ojos tratando tanto exceso de lágrimas (por Viento-Calor) como sequedad (por deficiencia de yin) — de ahí su nombre. Indicado en ojos rojos/dolorosos/hinchados, lagrimeo excesivo o sequedad ocular, cefalea temporal (migraña) y occipital, mareos y vértigo (calma el Viento interno y el ascenso de Yang).'
      },
      {
        title: 'Dispersa el qi del Hígado · beneficia pecho y costados',
        text: 'El canal recorre el pecho, los senos y los costados (hipocondrios). El estancamiento del qi de Hígado/VB en estas áreas causa dolor, distensión y opresión. Como Madera en canal Madera, es el punto por excelencia para promover el libre flujo del qi en su propio canal. Indicado en dolor y distensión en pecho, costados y senos (alivia la presión por estancamiento de qi), abscesos mamarios y dolor menstrual mamario, escrófula (nódulos en cuello/axila) — transforma la Flema por estancamiento de qi acumulado en el canal.'
      },
      {
        title: 'Regula el Dài Mài · trastornos ginecológicos',
        text: 'Como punto de apertura del Dài Mài, regula el «cinturón» energético del cuerpo. El Dài Mài controla los canales que atraviesan abdomen y útero. Cuando está «flojo» o bloqueado por Humedad-Calor, surgen problemas ginecológicos. VB-41 tensa o desbloquea el Dài Mài regulando la circulación pélvica y eliminando Humedad-Calor. Indicado en leucorrea y menstruación irregular por Humedad-Calor descendente, dolor en cintura y cadera (sensación de cinturón apretado o dolor irradiado).'
      },
      {
        title: 'Activa el canal · pie y pierna',
        text: 'Punto local importante para el dolor en el dorso del pie. Como Shu-Arroyo trata dolor articular y pesadez. Indicado en dolor e hinchazón en dorso del pie (entre 4.º y 5.º metatarsiano), dolor en la cara lateral de pierna y rodilla (punto distal para ciática o dolor de rodilla Shao Yang).'
      },
      {
        title: 'Combinación clásica con SJ-5 (Wàiguān)',
        text: 'VB-41 + SJ-5 forman una de las ocho parejas de los Vasos Extraordinarios: activa simultáneamente el Yang Wei Mai (que gobierna el Exterior) y el Dài Mài (que gobierna cintura y costados). Pareja maestra para tratar desórdenes del canal Shao Yang (Sanjiao y Vesícula Biliar): aclara Calor, mueve el qi y resuelve el estancamiento en costados, cuello, hombros y cabeza.'
      },
      {
        title: 'Diferencial en el canal · VB-41 vs. VB-34, VB-40 y VB-38',
        text: 'VB-41 (Madera Raíz + Dài Mài) lidera en trastornos laterales con componente mamario, ginecológico/leucorrea, cintura o lagrimeo ocular (especialmente junto con SJ-5); frente a VB-34 (tendones, Humedad-Calor biliar y estancamiento digestivo), VB-40 (Yuán-Fuente para órgano VB, tobillo e indecisión) y VB-38 (Fuego puro y migraña unilateral).'
      }
    ]
  },

  'VB-38': {
    name: 'Yángfǔ',
    spanish: 'Auxiliar del Yang',
    chinese: '陽輔',
    audio: 'assets/audio/points/VB-38.mp3',
    clinicalKey: '<b>Jing-Río</b>, <b>Fuego</b> y <em>Punto Hijo</em> de la VB. Sedación principal del canal: drena el Fuego y el Yang de Hígado/VB — punto cardinal para la <b>migraña unilateral</b>.',
    locationSteps: [
      'Pedir al paciente que apoye la pierna con la <b>cara lateral visible</b>.',
      'Localizar la <b>prominencia del maléolo externo</b> y subir <b>4 cun</b> proximal.',
      'Palpar el <b>borde anterior del peroné</b>.',
      'El punto se aloja contra el borde anterior del peroné, a 4 cun del maléolo externo.'
    ],
    indications: [
      'Migraña, cefalea temporal pulsátil',
      'Sensación de calor en la cabeza',
      'Dolor en el canto externo del ojo',
      'Sabor amargo en la boca, suspiros',
      'Dolor en hipocondrio, fiebres intermitentes',
      'Dolor lumbar y ciática (lateral)'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Perpendicular contra el peroné',
      moxa: 'Permitida',
      deqi: 'Distensión local irradiada a la pierna'
    },
    combinations: [
      { points: ['VB-38', 'VB-20'], use: 'Migraña por Fuego de VB' },
      { points: ['VB-38', 'VB-34'], use: 'Dolor en costados, ciática' },
      { points: ['VB-38', 'H-3'], use: 'Ascenso de Yang con sabor amargo' }
    ],
    clinicalNote: 'Como <em>Punto Hijo</em>, es la opción principal para drenar el exceso de Fuego/Yang de Hígado-VB. Particularmente eficaz para el <b>dolor de cabeza unilateral</b> (migraña) en la sien.',
    meridian: 'Vesícula Biliar',
    element: 'Fuego',
    types: ['Jing-Río (经)', 'Punto Fuego', 'Punto Hijo'],
    location:
      'En la cara lateral de la pierna, 4 cun proximal a la prominencia del maléolo externo, en el borde anterior del peroné.',
    functions: [
      {
        title: 'Fuego sobre Madera · principal sedación del canal',
        text: 'Como Jing-Río el qi fluye amplio y profundo: clásicamente para fiebres intermitentes y trastornos de tendones y huesos. Como Fuego en canal de Madera (Madera genera Fuego), VB-38 es el punto Hijo del canal. Principio terapéutico clásico: «en los casos de exceso, drena al hijo» — punto principal de sedación con la capacidad fisiológica más potente para drenar el Fuego y el Yang excesivo del Hígado y la Vesícula Biliar.'
      },
      {
        title: 'Aclara Fuego de VB y Hígado · migraña (acción principal)',
        text: 'El canal recorre extensamente los laterales de la cabeza. Cuando Hígado y Vesícula Biliar están en exceso (Fuego, Yang ascendente o estancamiento que se transforma en Calor), esta energía patológica asciende violentamente causando dolor unilateral severo y obstrucción sensorial. Como Hijo (Fuego), VB-38 actúa como válvula de escape directa: en dispersión «reduce» el exceso en órgano y canal aliviando la presión en el Jiao Superior — particularmente eficaz para dolor de cabeza unilateral (migraña). Indicado en migraña y cefalea temporal (dolor pulsátil en sienes o esquina de la frente por Fuego Shao Yang), sensación de calor en la cabeza (reduce el ascenso de Yang), dolor en el canto externo del ojo (aclara el Calor que inflama el ojo).'
      },
      {
        title: 'Armoniza el Shao Yang · alternancia de frío y calor',
        text: 'El Shao Yang es el «pivote» entre el Exterior y el Interior. Cuando un patógeno lucha en este nivel, hay alternancia de escalofríos y fiebre y sabor amargo en la boca (signo de desbordamiento de bilis por calor). Como Jing-Río (indicado para frío/calor) y Fuego (aclara el calor), VB-38 armoniza este mecanismo expulsando el calor patógeno. Indicado en sabor amargo en la boca (signo clásico de Fuego en la Vesícula Biliar), suspiros y dolor en hipocondrio (estancamiento de qi que oprime pecho y costados), fiebres intermitentes en el nivel Shao Yang.'
      },
      {
        title: 'Activa el canal · cuerpo lateral y extremidades',
        text: 'El canal domina la cara lateral del cuerpo. Crucial para tratar dolor y obstrucción (síndrome Bi) en zona lumbar, cadera y pierna. Por su conexión con el Dài Mài a través del sistema VB, también es efectivo para dolor en la cintura. Indicado en dolor lumbar y ciática (especialmente irradiación lateral hacia rodilla y tobillo externo; combinar con VB-34), dolor en axila y fosa supraclavicular (el canal interno pasa por estas zonas — alivia inflamación y escrófula), dolor en la cara lateral de la extremidad inferior (peroné y maléolo externo).'
      },
      {
        title: 'Diferencial en el canal · VB-38 vs. VB-34, VB-40 y VB-43',
        text: 'VB-38 (Punto Hijo Fuego) es la herramienta principal de sedación del canal para migraña unilateral pulsátil (con VB-20), sabor amargo (con H-3) y ascenso intenso de Fuego/Yang de VB; frente a VB-34 (tendones y Humedad-Calor biliar), VB-40 (regulación equilibrada del órgano VB y tobillo) y VB-43 (más distal y enfriador en oídos y ojos).'
      }
    ]
  },

  'VB-34': {
    name: 'Yánglíngquán',
    spanish: 'Fuente de la Colina Yang',
    chinese: '陽陵泉',
    audio: 'assets/audio/points/VB-34.mp3',
    clinicalKey: '<b>He-Mar</b>, <b>Tierra</b> y <em>Punto de Reunión de los Tendones</em> (Huì). <em>Punto rey de tendones y articulaciones</em> de todo el cuerpo. Draga el Shao Yang con SJ-6.',
    locationSteps: [
      'Pedir al paciente que <b>flexione la rodilla</b>.',
      'Identificar la <b>cabeza del peroné</b> (la prominencia ósea redondeada en la cara lateral, bajo la rodilla).',
      'El punto se aloja en la <b>depresión anteroinferior</b> a la cabeza del peroné.',
      'Aproximadamente 1 cun anterior e inferior a la prominencia ósea.'
    ],
    indications: [
      'Rigidez, contracturas y calambres (cualquier zona)',
      'Hemiplejía, secuelas de ACV',
      'Dolor de rodilla y cadera, ciática',
      'Ictericia, sabor amargo, dolor de costados',
      'Dolor en hipocondrio, suspiros, irritabilidad',
      'Estreñimiento por estancamiento de qi'
    ],
    technique: {
      depth: '1,0–1,5 cun',
      direction: 'Perpendicular o hacia B-9',
      moxa: 'Permitida',
      deqi: 'Distensión irradiada al pie o tobillo'
    },
    combinations: [
      { points: ['VB-34', 'SJ-6'], use: 'Dragar el Shao Yang — dolor costal, estreñimiento' },
      { points: ['VB-34', 'VB-39'], use: 'Tendones y debilidad de pierna' },
      { points: ['VB-34', 'H-3'], use: 'Irritabilidad y dolor de costados' }
    ],
    clinicalNote: 'Como <b>Punto de Reunión de los Tendones</b>, es el punto más importante del cuerpo para nutrir, relajar y reparar tendones, ligamentos y cartílagos — esencial en rigidez, espasmos y rehabilitación motora.',
    meridian: 'Vesícula Biliar',
    element: 'Tierra',
    types: ['He-Mar (合)', 'Punto Tierra', 'Punto de Reunión de los Tendones (Huì)'],
    location:
      'En la depresión anterior e inferior a la cabeza del peroné.',
    functions: [
      {
        title: 'He-Mar + Tierra + Punto de Reunión de los Tendones',
        text: 'Como He-Mar, el qi del canal se profundiza y entra hacia el interior comunicando con el órgano Fu (Vesícula Biliar). Como Tierra en canal de Madera, tiene relación de control intrínseca que le permite regular la función digestiva y la armonía Hígado-VB ↔ Bazo-Estómago. Como Punto de Reunión (Huì) de los Tendones: el Hígado gobierna los tendones y almacena la sangre que los nutre; VB-34 es donde el qi de todos los tendones del cuerpo se reúne. Esta triple clasificación le otorga la capacidad sistémica de nutrir, relajar y reparar los tejidos blandos (tendones, ligamentos, cartílagos) en todo el cuerpo, no solo localmente.'
      },
      {
        title: 'Beneficia tendones y articulaciones (Wei y Bi · acción más distintiva)',
        text: 'Como Punto de Reunión de los Tendones, actúa como centro de distribución de qi y sangre hacia el sistema musculoesquelético. Si la sangre del Hígado es insuficiente, los tendones se secan, vuelven rígidos y quebradizos; si hay Humedad o Frío, se bloquean. La estimulación de VB-34 activa la circulación profunda de la sangre del Hígado hacia los tejidos conectivos, lubricando articulaciones y relajando la tensión espasmódica. Trata tanto síndrome Wei (atrofia — revitaliza tendones para dar soporte a los músculos) como síndrome Bi (desbloquea el estancamiento por Viento, Frío o Humedad). Indicado en rigidez, contracturas y calambres en cualquier parte del cuerpo; hemiplejía (esencial para relajar espasticidad y fortalecer tendones débiles en la recuperación motora post-ACV); dolor de rodilla y cadera (punto local y He-Mar — hinchazón y dolor en rodilla y ciática).'
      },
      {
        title: 'Aclara Calor-Humedad de Hígado y Vesícula Biliar',
        text: 'Como He-Mar, acceso directo al órgano de la Vesícula Biliar. La Humedad-Calor es un patógeno común en este sistema (a menudo por dieta o clima) que obstruye el flujo de la bilis y afecta al Jiao Medio. VB-34 drena el exceso y el Calor del órgano, promueve la excreción suave de la bilis y «limpia» el ambiente interno. Como el canal del Hígado (pareja interna) rodea los genitales, esta acción se extiende también al Jiao Inferior. Indicado en ictericia, sabor amargo en la boca y dolor de costados (obstrucción biliar por Humedad-Calor), leucorrea amarilla e hinchazón genital (Humedad-Calor que desciende).'
      },
      {
        title: 'Draga y drena el Shao Yang · mueve el qi estancado',
        text: 'El nivel Shao Yang actúa como pivote del qi corporal. El estancamiento del qi de Hígado/VB bloquea este pivote causando presión en costados y desarmonía emocional. El Dr. Wang Yu-Yi destaca la combinación de VB-34 con SJ-6 (Zhīgōu) como la pareja maestra para «dragar y drenar» (Shū Xiè) el Shao Yang: VB-34 trabaja desde abajo (He-Mar) y SJ-6 desde arriba (Jing-Río) abriendo vigorosamente el mecanismo del qi, liberando la constricción en pecho, hipocondrio y diafragma. Indicado en dolor en hipocondrio (costados) y suspiros frecuentes, estreñimiento por estancamiento de qi (especialmente combinado con SJ-6), irritabilidad y cambios de humor (suaviza el Hígado y la Vesícula Biliar).'
      },
      {
        title: 'Armoniza el Shao Yang · alternancia de frío y calor',
        text: 'Cuando un patógeno se aloja «a medio interior, medio exterior» (nivel Shao Yang), el cuerpo lucha (fiebre) y luego se retira (escalofríos). VB-34 regula el flujo profundo del canal Shao Yang ayudando a expulsar el patógeno residual y armonizar el interior con el exterior. Indicado en fiebre y escalofríos alternados, sabor amargo y garganta seca (síndrome clásico de Shao Yang).'
      },
      {
        title: 'Diferencial en el canal · VB-34 vs. VB-40, VB-38 y VB-36',
        text: 'VB-34 (He-Mar + Hui de los Tendones) es el pilar sistémico para cualquier trastorno de tendones o espasticidad (con VB-39), Humedad-Calor hepatobiliar y estancamiento costal/estreñimiento (con SJ-6); frente a VB-40 (Yuán-Fuente para tobillo y debilidad emocional/decisión de la VB), VB-38 (migraña por Fuego) y VB-36 (Xi-Hendidura para dolor agudo súbito del canal).'
      }
    ]
  },

  'VB-37': {
    name: 'Guāngmíng',
    spanish: 'Claridad Brillante',
    chinese: '光明',
    audio: 'assets/audio/points/VB-37.mp3',
    clinicalKey: '<b>Luo</b> de la VB — conecta con el Hígado. Su nombre «Claridad Brillante» refleja su acción cardinal: <em>beneficiar los ojos y la visión</em> (nutrir o aclarar).',
    locationSteps: [
      'Pedir al paciente que apoye la pierna con la <b>cara lateral visible</b>.',
      'Localizar la <b>prominencia del maléolo externo</b> y subir <b>5 cun</b> proximal.',
      'Palpar el <b>borde anterior del peroné</b>.',
      'El punto se aloja contra el borde anterior del peroné, a 5 cun del maléolo (1 cun por encima de VB-38).'
    ],
    indications: [
      'Deficiencia visual, ceguera nocturna',
      'Dolor de ojos, conjuntivitis, lagrimeo',
      'Atrofia del nervio óptico',
      'Dolor y debilidad de la pierna (lateral)',
      'Bocio, nódulos cervicales',
      'Dolor en pecho y costados'
    ],
    technique: {
      depth: '0,7–1,0 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión irradiada hacia el pie o la rodilla'
    },
    combinations: [
      { points: ['VB-37', 'V-2'], use: 'Ceguera nocturna, deficiencia visual' },
      { points: ['VB-37', 'H-3'], use: 'Trastornos oculares por Hígado' },
      { points: ['VB-37', 'SJ-3'], use: 'Bocio, nódulos cervicales' }
    ],
    clinicalNote: 'Punto distal de elección para trastornos oculares: como Luo conecta con el Hígado (que «se abre en los ojos»). Acción dual — <b>nutre la sangre</b> en deficiencia (ceguera nocturna) o <b>drena Fuego/Viento</b> en exceso (conjuntivitis).',
    meridian: 'Vesícula Biliar',
    element: '—',
    types: ['Luo (络)'],
    location:
      'En la cara lateral de la pierna, 5 cun proximal a la prominencia del maléolo externo, en el borde anterior del peroné.',
    functions: [
      {
        title: 'Luo del Shao Yang · puente al Hígado',
        text: 'Los Luo son donde un canal principal se ramifica para conectarse con su canal acoplado — en este caso, el Hígado. Esto le da a VB-37 una acción sistémica que va más allá del canal VB, permitiéndole armonizar las funciones de ambos órganos (Hígado y Vesícula Biliar) y tratar patologías que se manifiestan tanto en el propio canal (exceso) como en el canal acoplado (deficiencia, especialmente en el ojo). Su nombre «Claridad Brillante» alude directamente a su función principal sobre la vista.'
      },
      {
        title: 'Beneficia los ojos y la visión (acción principal · nutre y aclara)',
        text: 'Función más importante y específica, íntimamente ligada a su clasificación Luo. El Hígado almacena la sangre y «se abre en los ojos». La visión depende del flujo adecuado de sangre del Hígado y qi a los ojos. Al conectar directamente con el canal del Hígado, VB-37 puede dirigir qi y sangre hacia los ojos — punto distal de elección para trastornos oculares. Acción dual: dispersar el Fuego o el Viento que obstruye la visión (exceso) o nutrir la sangre del Hígado para tratar la degeneración (deficiencia). Indicado en deficiencia visual y ceguera nocturna (nutre la sangre del Hígado — una de las acciones más potentes para condiciones visuales), dolor de ojos, ojos rojos (conjuntivitis) y lagrimeo (aclara Fuego y Viento-Calor ascendentes), atrofia del nervio óptico (acción nutritiva y de movilización de qi al ojo).'
      },
      {
        title: 'Activa el canal · alivia el dolor de la extremidad inferior',
        text: 'Como punto situado en la cara lateral de la pierna, fuerte acción local para mover qi y sangre a lo largo del canal Shao Yang. Vital para desobstruir estancamiento y síndrome Bi en esta zona. El Ling Shu añade el síndrome clásico del Luo de la VB: en exceso produce síncope y frialdad de las extremidades; en deficiencia, debilidad y flacidez de las piernas sin poder levantarse. Indicado en dolor, parestesia e hinchazón en la pierna (especialmente cara lateral y tobillo — síndrome Bi de Viento-Humedad), parálisis de las extremidades inferiores.'
      },
      {
        title: 'Dispersa la plenitud en pecho y costados',
        text: 'El canal recorre los costados del tronco. El estancamiento del qi de Hígado/VB se manifiesta con frecuencia como distensión y dolor en hipocondrio y pecho. Al activar el qi del canal en su recorrido Luo, VB-37 dispersa esta plenitud y restaura el flujo suave del qi. Indicado en dolor en pecho o región costal lateral por estancamiento de qi de Hígado/VB.'
      },
      {
        title: 'Trata bocio e inflamación (acción distal)',
        text: 'Aunque su función principal es ocular, VB-37 se usa tradicionalmente para tratar el bocio (inflamación o hipertrofia de la tiroides). El bocio se asocia a estasis de qi y sangre con acumulación de Flema por estancamiento de Hígado. Al activar el qi de Hígado/VB (Madera), VB-37 indirectamente disuelve la Flema y el estancamiento en el cuello — principio del «tratamiento de la enfermedad en el punto distante». Indicado en bocio simple y nódulos linfáticos cervicales inflamados (combinar con SJ-3).'
      },
      {
        title: 'Diferencial en el canal · VB-37 vs. VB-41, VB-38 y VB-34',
        text: 'VB-37 (Luo) es el punto distal número uno del canal para enfermedades oculares crónicas y degenerativas (ceguera nocturna con V-2, nervio óptico, vista cansada vía puente al Hígado con H-3) y bocio; frente a VB-41 (lagrimeo, Dài Mài y mamas), VB-38 (migraña por Fuego) y VB-34 (tendones e ictericia).'
      }
    ]
  },

  'VB-36': {
    name: 'Wàiqiū',
    spanish: 'Colina Externa',
    chinese: '外丘',
    audio: 'assets/audio/points/VB-36.mp3',
    clinicalKey: '<b>Xi-Hendidura</b> de la VB. Válvula de emergencia para <em>dolor agudo del canal Shao Yang</em> y atrofia/dolor de la pierna lateral. Drena Fuego y toxinas.',
    locationSteps: [
      'Pedir al paciente que apoye la pierna con la <b>cara lateral visible</b>.',
      'Localizar la <b>prominencia del maléolo externo</b> y subir <b>7 cun</b> proximal.',
      'Palpar el <b>borde anterior del peroné</b>.',
      'El punto se aloja contra el borde anterior del peroné, a 7 cun del maléolo (a la misma altura que V-58, pero en la cara lateral).'
    ],
    indications: [
      'Dolor agudo de cuello, pecho e hipocondrio',
      'Dolor y atrofia de la pierna (lateral)',
      'Dolor e hinchazón de la piel (Fuego/toxinas)',
      'Dolor de garganta por Fuego Shao Yang',
      'Manía y agitación',
      'Dolor abdominal por estancamiento'
    ],
    technique: {
      depth: '0,5–1,0 cun',
      direction: 'Perpendicular contra el peroné',
      moxa: 'Permitida',
      deqi: 'Distensión local irradiada a la pierna'
    },
    combinations: [
      { points: ['VB-36', 'VB-34'], use: 'Dolor y atrofia de la pierna lateral' },
      { points: ['VB-36', 'VB-20'], use: 'Dolor agudo de cuello (Shao Yang)' },
      { points: ['VB-36', 'H-3'], use: 'Dolor de costados agudo' }
    ],
    clinicalNote: 'Como Xi del Shao Yang, es válvula de liberación para el <b>dolor agudo</b> a lo largo del extenso recorrido del canal. Históricamente indicado para toxinas de Fuego — en la práctica moderna, complemento de la atención médica.',
    meridian: 'Vesícula Biliar',
    element: '—',
    types: ['Xi-Hendidura (郄)'],
    location:
      'En la cara lateral de la pierna, 7 cun proximal a la prominencia del maléolo externo, en el borde anterior del peroné.',
    functions: [
      {
        title: 'Xi-Hendidura del Shao Yang · válvula de presión',
        text: 'Los Xi son lugares donde qi y sangre fluyen profundamente y se acumulan o convergen, como agua que se arremolina en una grieta profunda. Capacidad única para tratar condiciones agudas, dolorosas y obstinadas. Como punto de acumulación de un canal Yang, VB-36 es particularmente eficaz para dispersar el estancamiento agudo de qi y Fuego que causa dolor intenso a lo largo del recorrido del canal.'
      },
      {
        title: 'Activa el canal · alivia dolor agudo · trata Bi y Wei (acción principal)',
        text: 'El canal recorre una vasta extensión lateral del cuerpo, desde la cabeza al pie. Cuando factores patógenos (Viento, Frío, Humedad) o trauma causan bloqueo agudo en este trayecto, el qi se acumula generando dolor severo. Como Xi, VB-36 actúa como válvula de liberación de presión: su estimulación vigorosa moviliza qi y sangre acumulados en la profundidad del canal, rompiendo el estancamiento que causa síndrome Bi o falta de nutrición que lleva a síndrome Wei. Indicado en dolor de cuello y pecho a lo largo del recorrido ascendente del Shao Yang, dolor en hipocondrio por estancamiento agudo del qi de la Vesícula Biliar, dolor y atrofia en la pierna (síndrome Wei — punto local clave para debilidad, flacidez y dolor en la cara lateral del peroné, a menudo combinado con VB-34).'
      },
      {
        title: 'Aclara Calor · drena Fuego · desintoxica',
        text: 'Históricamente indicado para toxinas de Fuego, específicamente en el contexto de mordeduras de animales rabiosos (en la práctica moderna requiere atención médica urgente, pero refleja la capacidad del punto para manejar toxinas agudas). En condiciones agudas donde el Calor-Tóxico se acumula en el nivel de la sangre o en el canal, VB-36 (como punto de acumulación) accede a niveles profundos para drenar y expulsar el calor patógeno. Indicado en dolor e hinchazón de la piel (manifestación de Fuego o toxinas superficiales — los Xi se asocian con «dolor en la piel»), hinchazón y dolor de garganta por Fuego Shao Yang ascendente.'
      },
      {
        title: 'Regula el qi de VB · calma el Shen',
        text: 'Aunque es menos prominente que en otros puntos, el estancamiento agudo del qi de la Vesícula Biliar puede agitar el Espíritu causando irritabilidad o comportamiento maníaco. Al liberar la «acumulación» aguda en el canal, se reduce la presión interna que perturba al Shen. Indicado en manía y agitación (drena el Fuego de VB que causa trastornos mentales agudos), dolor abdominal por estancamiento de qi en los órganos del Jiao Medio.'
      },
      {
        title: 'Diferencial en el canal · VB-36 vs. VB-34, VB-37 y VB-38',
        text: 'Elige VB-36 (Xi-Hendidura) para dolor agudo súbito en el trayecto lateral (cuello con VB-20, hipocondrio con H-3, peroné), atrofia lateral de la pierna (con VB-34) o Calor-Tóxico cutáneo agudo; frente a VB-34 (tendones crónicos e ictericia), VB-37 (ojos) y VB-38 (migraña unilateral por Fuego).'
      }
    ]
  },

  'VB-40': {
    name: 'Qiūxū',
    spanish: 'Montículo de las Ruinas',
    chinese: '丘墟',
    audio: 'assets/audio/points/VB-40.mp3',
    clinicalKey: '<b>Yuán-Fuente</b> de la VB con conexión directa al órgano. Punto principal para <em>dispersar el Hígado, drenar Humedad-Calor y tratar la Vesícula Biliar</em>. Punto local del tobillo.',
    locationSteps: [
      'Pedir al paciente que apoye el <b>pie</b> con el tobillo externo visible.',
      'Identificar la <b>prominencia del maléolo externo</b>.',
      'El punto se aloja en la <b>depresión anteroinferior</b> al maléolo externo.',
      'Lateral al tendón del extensor largo de los dedos.'
    ],
    indications: [
      'Dolor en hipocondrio, distensión abdominal',
      'Colecistitis, cálculos biliares',
      'Herpes zóster (costados)',
      'Esguince y dolor del tobillo',
      'Ciática, dolor de cadera lateral',
      'Suspiros, depresión, indecisión'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local en el tobillo'
    },
    combinations: [
      { points: ['VB-40', 'VB-34'], use: 'Colecistitis, dolor de costados' },
      { points: ['VB-40', 'H-3'], use: 'Estancamiento de qi de Hígado, irritabilidad' },
      { points: ['VB-40', 'B-6'], use: 'Esguince de tobillo, dolor local' }
    ],
    clinicalNote: 'Diagnóstico (Wang Yu-Yi): la <b>hinchazón alrededor de VB-40</b> indica deficiencia de qi del Shao Yang o acumulación de Frío/Humedad; la sensibilidad aguda indica exceso. Punto local clave para esguinces de la cara externa del tobillo.',
    meridian: 'Vesícula Biliar',
    element: '—',
    types: ['Yuán-Fuente (原)'],
    location:
      'En la depresión anterior e inferior al maléolo externo, lateral al tendón del extensor largo de los dedos.',
    functions: [
      {
        title: 'Yuán-Fuente · conexión directa con el órgano',
        text: 'Los Yuán-Fuente de los canales Yang son donde el Qi Original (Yuan Qi) emerge, tradicionalmente usados para expulsar patógenos y tratar el exceso del canal. Sin embargo, VB-40 es único porque tiene una fuerte conexión directa con el órgano de la Vesícula Biliar, permitiéndole regular tanto el exceso (Calor, Humedad, estancamiento) como la deficiencia (de qi de la Vesícula Biliar).'
      },
      {
        title: 'Importancia diagnóstica (Dr. Wang Yu-Yi)',
        text: 'Como Yuán-Fuente, VB-40 es indicador crítico del estado del órgano. La hinchazón o edema alrededor de VB-40 es signo diagnóstico clave de deficiencia de qi de Shao Yang o acumulación de Frío/Humedad por esta deficiencia. Por otro lado, la sensibilidad aguda o la presencia de nódulos indica condiciones de exceso (Calor o estancamiento de qi).'
      },
      {
        title: 'Dispersa el Hígado · beneficia la VB · aclara Humedad-Calor (acción principal)',
        text: 'Hígado y Vesícula Biliar (Madera) dependen del libre flujo del qi. Cuando este flujo se estanca (por estrés o dieta), genera Calor y se combina con Humedad causando colecistitis, herpes zóster o dolor en costados. Como Yuán-Fuente, VB-40 activa el mecanismo de «drenaje y dispersión» (Shū Xiè) de todo el sistema Shao Yang: estimula la secreción y excreción de la bilis, alivia la presión en el hipocondrio y drena la Humedad-Calor acumulada. Indicado en dolor en hipocondrio (costados) y distensión abdominal por estancamiento de qi de Hígado; colecistitis aguda y crónica, cálculos biliares (reduce inflamación y promueve el flujo de bilis); herpes zóster (drena la Humedad-Calor del Shao Yang que causa las vesículas dolorosas en los costados); suspiros frecuentes y depresión por opresión emocional.'
      },
      {
        title: 'Activa el canal · alivia el dolor · trata el tobillo',
        text: 'Punto principal en el tobillo, esencial para tratar trastornos locales. Como el canal recorre todo el lateral del cuerpo (cuello, hombros, cadera, pierna), la estimulación de VB-40 vigoriza el flujo de qi y sangre en todo este extenso meridiano desobstruyendo el síndrome Bi. Indicado en esguince de tobillo, dolor e hinchazón del tobillo (punto local más importante para lesiones de la cara externa), ciática y dolor de cadera (irradia por la cara lateral de la pierna), dolor de cuello y rigidez (punto distal del Shao Yang que relaja los tendones del cuello).'
      },
      {
        title: 'Regula el qi del Shao Yang · deficiencia y exceso',
        text: 'El Dr. Wang Yu-Yi destaca el uso de VB-40 para tonificar el qi de la Vesícula Biliar cuando hay signos de deficiencia (timidez, falta de coraje, dificultad para tomar decisiones, hinchazón blanda en el punto): al estimular el Yuán-Fuente en tonificación se conecta con el Yuan Qi para reforzar la función mental y decisiva. En exceso (manía, ira) se usa para drenar. Indicado en timidez, miedo e indecisión (fortalece el espíritu y la decisión), edema en la región del tobillo externo (deficiencia de qi que no mueve los fluidos) y, en el registro clásico (Deadman), opacidad visual o cataratas por vacío o calor del canal.'
      },
      {
        title: 'Diferencial en el canal · VB-40 vs. VB-34, VB-41 y VB-38',
        text: 'VB-40 (Yuán-Fuente) destaca en esguince del tobillo externo (con B-6), colecistitis o cálculos (con VB-34) y falta de coraje o indecisión por deficiencia de VB; frente a VB-34 (He-Mar de tendones y Humedad-Calor sistémica), VB-41 (Dài Mài, mamas y ginecología) y VB-38 (sedación pura de migraña).'
      }
    ]
  },

  /* ====================== HÍGADO ====================== */

  'H-1': {
    name: 'Dàdūn',
    spanish: 'Gran Acumulación',
    chinese: '大敦',
    audio: 'assets/audio/points/H-1.mp3',
    clinicalKey: '<b>Jing-Pozo</b>, <b>Madera</b> (Punto Raíz) del Hígado. Distal en el ángulo ungueal <em>lateral</em> del <b>dedo gordo</b> del pie. Indicación cardinal: <em>hernias (Shan)</em> y sangrado uterino.',
    locationSteps: [
      'Pedir al paciente que apoye el <b>pie</b>.',
      'Identificar la <b>esquina lateral</b> de la uña del <b>dedo gordo</b> (lado del 2.º dedo).',
      'A <b>0,1 cun</b> (≈1 mm) hacia <em>proximal</em> y hacia el lado lateral de esa esquina.',
      'El punto se aloja en la transición entre <b>matriz ungueal y piel</b>.'
    ],
    indications: [
      'Hernia inguinal, dolor genital (Shan)',
      'Metrorragia, sangrado uterino profuso',
      'Prolapso uterino, dolor abdominal inferior',
      'Trastornos urinarios (orina difícil, incontinencia)',
      'Manía, agitación, insomnio',
      'Pérdida de conciencia, desmayo'
    ],
    technique: {
      depth: '0,1–0,2 cun o sangrado',
      direction: 'Oblicua hacia proximal',
      moxa: '<em>Muy recomendada</em> para hernias y sangrado uterino',
      deqi: 'Dolor agudo local'
    },
    combinations: [
      { points: ['H-1', 'B-1'], use: 'Hemorragias agudas (Hígado almacena + Bazo controla sangre)' },
      { points: ['H-1', 'Ren-4'], use: 'Hernia con dolor (Shan)' },
      { points: ['H-1', 'DU-20'], use: 'Prolapso uterino (moxa, asciende el qi)' }
    ],
    clinicalNote: 'Punto cardinal para el <b>trastorno Shan</b> (hernias, dolor genital) por Frío y estancamiento en el canal del Hígado que rodea los genitales. La moxa calienta el canal y disipa el Frío. También detiene la metrorragia anclando la sangre.',
    meridian: 'Hígado',
    element: 'Madera',
    types: ['Jing-Pozo (井)', 'Punto Madera', 'Punto Raíz (Ben)'],
    location:
      'En el ángulo ungueal lateral del primer dedo del pie (dedo gordo), a 0,1 cun de la esquina de la uña.',
    functions: [
      {
        title: 'Jing-Pozo · Madera dentro de Madera (Raíz)',
        text: 'Como Jing-Pozo, el qi del canal es más dinámico y superficial: manantial desde donde brota la energía del canal con efecto potente y rápido sobre todo el trayecto. Acciones para revertir el contraflujo, despejar el extremo opuesto (cabeza) y restaurar la conciencia. Como Madera en canal de Madera, H-1 tiene la esencia más pura del elemento — el Hígado, encargado del libre y suave flujo del qi, tiene aquí su capacidad más fuerte y directa para vigorizar esta función, moviendo qi estancado y relajando tensión.'
      },
      {
        title: 'Regula el qi del Jiao Inferior · trastorno Shan/hernias (acción principal)',
        text: 'El canal del Hígado rodea los genitales externos antes de entrar en el abdomen inferior. El «trastorno Shan» (típicamente hernia) resulta de severa invasión de Frío y estancamiento de qi en el canal del Hígado en esta región: este bloqueo energético provoca una protrusión física. Como Jing-Pozo y Madera, H-1 tiene capacidad inigualable para «desatascar» enérgicamente el qi en el Jiao Inferior: con moxibustión calienta el canal, disipa el Frío y restaura el libre flujo. El Hígado gobierna los tendones; la región genital es el lugar de reunión de los «tendones ancestrales»: H-1 relaja directamente la tensión en esta área. Indicado en hernia inguinal y dolor genital, trastornos urinarios (micción difícil, incontinencia) por estancamiento del qi de Hígado que obstruye la Vejiga, prolapso uterino (moxa calienta y asciende el qi para contrarrestar el hundimiento).'
      },
      {
        title: 'Regula la menstruación · detiene sangrado uterino excesivo',
        text: 'El Hígado almacena la sangre y regula su volumen en circulación. La menstruación depende de que el Hígado libere la sangre rítmicamente. Cuando el qi del Hígado se estanca, genera «Calor por estancamiento» que agita la sangre haciéndola salir imprudentemente: sangrado abundante (menorragia) o fuera de ciclo (metrorragia). Como punto más potente para regular y mover el qi del Hígado, H-1 calma la agitación de la sangre y permite al Hígado recuperar su función de almacenamiento. La moxibustión es particularmente eficaz: no solo mueve el qi sino que «sella» los vasos y detiene el sangrado en casos de Frío-Deficiencia. Indicado en menorragia (calma el Calor en la Sangre y ayuda al Hígado a contener el flujo), metrorragia (restaura la función ordenadora del Hígado).'
      },
      {
        title: 'Calma el Shen · ancla el Hun · trastornos mentales',
        text: 'Los Jing-Pozo, al estar en extremos donde la energía cambia de polaridad, tienen conexión profunda con el estado de conciencia. El Hígado alberga el Hun (Alma Etérea), relacionado con planificación, sueños y subconsciente. Cuando el qi del Hígado se estanca severamente o se convierte en Fuego, el Hun se agita y «vuela» sin ancla: manía, irritabilidad extrema, insomnio con sueños vívidos, comportamiento errático. Al regular drásticamente el Hígado desde su origen, H-1 «ancla» el Hun de nuevo en la sangre del Hígado. Acción rápida y contundente para crisis agudas. Indicado en manía y agitación (sedación potente para calmar la mente), insomnio (especialmente con dificultad para conciliar el sueño y sueños activos o perturbadores).'
      },
      {
        title: 'Reanima · restaura la conciencia',
        text: 'Función primordial de todos los Jing-Pozo. Un desmayo o pérdida de conciencia (p. ej. golpe de calor) se considera cierre repentino de los orificios y colapso del flujo de qi. La estimulación fuerte (punción o sangrado) provoca un «shock» energético que reabre los orificios y reinicia la circulación de qi y sangre — desfibrilador para el sistema de canales en emergencia. Indicado en desmayo, síncope y golpe de calor (punción fuerte para reanimar de forma inmediata).'
      },
      {
        title: 'Diferencial en el canal · H-1 vs. H-2, H-6 y B-1',
        text: 'H-1 (Jing-Pozo Madera Raíz + moxa) es insustituible en hernias (Shan) por Frío o estancamiento (con Ren-4), prolapso uterino (con DU-20) y metrorragia aguda (en sinergia con B-1); frente a H-2 (drenaje de Fuego puro ascendente a cabeza y ojos) y H-6 (Xi-Hendidura para sangrado uterino por Calor y cólico herniario agudo).'
      }
    ]
  },

  'H-2': {
    name: 'Xíngjiān',
    spanish: 'Pasaje Intermedio',
    chinese: '行間',
    audio: 'assets/audio/points/H-2.mp3',
    clinicalKey: '<b>Ying-Manantial</b>, <b>Fuego</b> y <em>Punto Hijo</em> del Hígado. Sedación principal del canal: <em>drena el Fuego del Hígado y somete el Yang ascendente</em>.',
    locationSteps: [
      'Pedir al paciente que apoye el <b>pie</b> con el dorso hacia arriba.',
      'Identificar la membrana entre el <b>1.er y 2.º dedo</b> del pie (dedo gordo y segundo).',
      'El punto se aloja <b>proximal al borde</b> de esa membrana.',
      'En la <em>unión piel roja-blanca</em>, sobre el dorso del pie.'
    ],
    indications: [
      'Cefalea, migraña, mareos (Fuego de Hígado)',
      'Ojos rojos, dolorosos e hinchados',
      'Irritabilidad, ira, agitación, insomnio',
      'Hipertensión por ascenso de Yang',
      'Hemorragia uterina rojo vivo (Calor en sangre)',
      'Picazón y dolor genital (Humedad-Calor)'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Perpendicular u oblicua hacia proximal',
      moxa: 'Rara vez — punto de Fuego',
      deqi: 'Distensión local'
    },
    combinations: [
      { points: ['H-2', 'VB-20'], use: 'Cefalea y ojos rojos por Fuego de Hígado' },
      { points: ['H-2', 'H-3'], use: 'Drenar Fuego y someter el Yang ascendente' },
      { points: ['H-2', 'R-2'], use: 'Calor por deficiencia con ascenso de Yang' }
    ],
    clinicalNote: 'Como <em>Punto Hijo</em> (Fuego), es la opción principal para <b>drenar el Fuego del Hígado</b>: «en exceso, drena al hijo». Más indicado que H-3 cuando predomina el Calor/Fuego agudo (ojos rojos, ira explosiva, cefalea pulsátil).',
    meridian: 'Hígado',
    element: 'Fuego',
    types: ['Ying-Manantial (荥)', 'Punto Fuego', 'Punto Hijo'],
    location:
      'En el dorso del pie, en la depresión proximal entre el primer y segundo dedo, en la unión piel roja-blanca.',
    functions: [
      {
        title: 'Fuego sobre Madera · principal sedación del Hígado',
        text: 'Como Ying-Manantial, el punto es excepcionalmente dinámico con afinidad especial por aclarar Calor: los Ying-Manantial se localizan donde el flujo de qi se acelera, ideales para patologías febriles e inflamatorias rápidas y directas. Como Fuego en canal de Madera, la Madera genera al Fuego: el Fuego es el Hijo de la Madera. H-2 es el punto Hijo del canal. Principio terapéutico fundamental: «en los casos de exceso, drena al hijo» — H-2 es el punto más potente y específico del canal para drenar y someter el Fuego por exceso del Hígado.'
      },
      {
        title: 'Drena el Fuego del Hígado · somete el Yang ascendente (acción principal)',
        text: 'El «Fuego del Hígado» es un estado de hiperactividad patológica. Se origina cuando el qi del Hígado se estanca y, por fricción y compresión, se transforma en Calor: este Calor, por su naturaleza Yang, asciende violentamente hacia la parte superior del cuerpo. Como punto Hijo (Fuego), H-2 actúa como válvula de drenaje en dispersión: obliga al exceso de energía (Fuego) a descender y salir del canal, contrarrestando su ascenso patológico. Como abrir una compuerta en la base de una presa para liberar la presión acumulada arriba. Indicado en dolor de cabeza y mareos (el Fuego golpea los vasos sanguíneos de la cabeza causando dilatación, presión y cefaleas pulsátiles/migrañas), ojos rojos, dolorosos e hinchados (el Hígado se abre a los ojos, el Fuego asciende directamente — antiinflamatorio directo, útil incluso en glaucoma), irritabilidad/ira/agitación (el Fuego sobrecalienta y perturba el Corazón y al Shen).'
      },
      {
        title: 'Aclara Calor · extingue Viento interno',
        text: 'El «Viento interno» es una manifestación más grave del Fuego del Hígado: cuando el Fuego es extremadamente intenso, consume los fluidos corporales (yin y sangre) encargados de nutrir y flexibilizar tendones y músculos. Sin esta nutrición, los canales y tendones se vuelven secos y quebradizos: movimientos involuntarios e incontrolados (temblores, tics, espasmos). La acción de H-2 es doble: drena el Fuego (causa raíz que está secando el sistema) y, al reducir el Calor, permite que fluidos y sangre vuelvan a nutrir adecuadamente los tendones calmando el movimiento anómalo. Indicado en espasmos, temblores y convulsiones por falta de nutrición de los tendones.'
      },
      {
        title: 'Aclara Calor-Humedad del Jiao Inferior',
        text: 'El canal del Hígado desciende y circula directamente a través de la región genital y urinaria. El Calor-Humedad combinado se manifiesta como inflamación, infección y secreciones densas y malolientes en esta zona. Como punto distal en el mismo canal que atraviesa la zona afectada, H-2 drena el componente de Calor a lo largo de todo el canal: al eliminar el Calor (la inflamación) se reduce el terreno fértil para la Humedad (infección y secreciones). Indicado en infecciones urinarias con micción dolorosa (Calor-Humedad en la vejiga), trastornos genitales con picazón y flujo amarillo y maloliente (antiinflamatorio y «secante» a distancia).'
      },
      {
        title: 'Enfría la sangre · detiene hemorragias',
        text: 'El Hígado almacena la sangre. Cuando el Fuego del Hígado arde, este Calor puede transmitirse a la sangre que el Hígado alberga: la «sangre caliente» se vuelve agitada, circula más rápida e imprudentemente, daña los vasos y se extravasa causando hemorragias. Como punto Fuego, H-2 tiene conexión directa con el Calor: al estimularlo, enfría el Hígado y por extensión la sangre que almacena — el movimiento se vuelve más lento y ordenado, la sangre se contiene en los vasos y el sangrado se detiene. Indicado en hemorragia uterina (menorragia) con sangre de color rojo vivo (signo típico de Calor en la Sangre).'
      },
      {
        title: 'Diferencial en el canal · H-2 vs. H-3 y H-8',
        text: 'Elige H-2 (Punto Hijo Fuego) cuando predomina Fuego agudo o exceso ardiente del Hígado (ojos rojos con VB-20, ira explosiva, cefalea pulsátil, hipertensión o Calor por vacío con R-2, sangrado rojo vivo); frente a H-3 (Yuán-Fuente más equilibrado para estancamiento de qi, estrés y Hígado-Bazo; combinables H-2 + H-3) y H-8 (Punto Madre para nutrir sangre y yin del Hígado en deficiencia).'
      }
    ]
  },

  'H-3': {
    name: 'Tàichōng',
    spanish: 'Gran Oleada',
    chinese: '太衝',
    audio: 'assets/audio/points/H-3.mp3',
    clinicalKey: '<b>Shu-Arroyo</b>, <b>Tierra</b> y <b>Yuán-Fuente</b> del Hígado — <em>el gran desatascador del qi</em>. Regulador maestro del Hígado. Con IG-4 forma <em>Las Cuatro Puertas</em>.',
    locationSteps: [
      'Pedir al paciente que apoye el <b>pie</b> con el dorso hacia arriba.',
      'Deslizar el dedo entre el <b>1.er y 2.º metatarsiano</b> desde los dedos hacia el tobillo.',
      'El dedo se detiene en una <b>depresión</b> donde se unen las bases de ambos huesos.',
      'El punto se aloja en esa depresión, distal a la unión de los metatarsianos.'
    ],
    indications: [
      'Estancamiento de qi de Hígado (dolor costal, distensión)',
      'Irritabilidad, depresión, suspiros, SPM',
      'Cefalea, mareos, hipertensión (ascenso de Yang)',
      'Dismenorrea, menstruación irregular',
      'Dolor de estómago, náuseas por estrés (Hígado-Bazo)',
      'Qi de hueso de ciruela (globus hystericus)'
    ],
    technique: {
      depth: '0,5–0,8 cun',
      direction: 'Perpendicular o hacia R-1',
      moxa: 'Permitida',
      deqi: 'Distensión local irradiada al pie'
    },
    combinations: [
      { points: ['H-3', 'IG-4'], use: 'Las Cuatro Puertas — dolor sistémico, ansiedad, mover qi' },
      { points: ['H-3', 'VB-34'], use: 'Estancamiento de qi de Hígado, dolor costal' },
      { points: ['H-3', 'VB-20'], use: 'Hipertensión por ascenso de Yang' }
    ],
    clinicalNote: 'Como Yuán del Hígado, es el punto más potente para <b>mover el qi estancado</b> y restaurar el libre flujo. La pareja <b>H-3 + IG-4</b> (Las Cuatro Puertas) moviliza qi y sangre en todo el cuerpo — inigualable para el dolor y la tensión por estancamiento.',
    meridian: 'Hígado',
    element: 'Tierra',
    types: ['Shu-Arroyo (输)', 'Yuán-Fuente (原)', 'Punto Tierra'],
    location:
      'En el dorso del pie, en la depresión distal a la unión del primer y segundo metatarsiano.',
    functions: [
      {
        title: 'Yuán-Fuente del Hígado · regulador maestro',
        text: 'Designación más importante. Los Yuán-Fuente tienen conexión directa con el Qi Original (Yuan Qi) del órgano Zang correspondiente: H-3 no solo trata síntomas del canal sino que regula la función del Hígado en su raíz más profunda. Actúa como portal para rectificar el qi del Hígado, ya sea en exceso (estancamiento) o en deficiencia. Como Shu-Arroyo es eficaz para pesadez corporal y dolor articular; como Tierra en canal de Madera, es el nexo regulador clave entre el Hígado (Madera) y el sistema digestivo del Bazo/Estómago (Tierra) — base fisiológica para tratar la desarmonía Hígado-Bazo, una de las dinámicas patológicas más comunes en clínica.'
      },
      {
        title: 'Mueve el qi del Hígado · desbloquea el estancamiento (función primordial)',
        text: 'La función primordial del Hígado es asegurar que el qi fluya suave y libremente por todo el cuerpo, como un general que planifica y dirige el movimiento sin obstáculos. El estrés, la frustración y la ira reprimida hacen que este flujo se «atasque» — «estancamiento del qi de Hígado»: el qi estancado se acumula y genera presión, tensión y dolor. Como Yuán-Fuente, H-3 tiene la capacidad más potente para restaurar el movimiento y dispersar el estancamiento: envía señal directa al Hígado para reanudar su función de drenaje y dispersión liberando la presión acumulada. Indicado en dolor y distensión en pecho, costados y abdomen (válvula de liberación); irritabilidad, frustración, depresión y suspiros (libera tensión emocional, calma la mente, alivia la necesidad de suspirar — intento inconsciente de mover el qi estancado en el pecho); trastornos menstruales (SPM, dismenorrea — el ciclo depende del libre flujo de qi y sangre del Hígado: estancamiento causa dolor, coágulos e irregularidades).'
      },
      {
        title: 'Somete el Yang del Hígado · extingue el Viento interno',
        text: 'Cuando el estancamiento de qi del Hígado persiste, la fricción genera Calor que, por su naturaleza Yang, asciende violentamente a la cabeza creando el «ascenso del Yang del Hígado». H-3 (especialmente combinado con H-2) tiene potente acción descendente: al mover el qi estancado desde abajo, «ancla» el Yang ascendente devolviéndolo a su origen. Si el Calor es extremo puede generar Viento interno (temblores, espasmos); H-3, al regular el Hígado (que gobierna los tendones), ayuda a nutrirlos y calmar movimientos involuntarios. Indicado en dolor de cabeza, mareos e hipertensión (el Yang asciende y golpea la cabeza — drena el ascenso y baja la presión arterial), enfermedades oculares como conjuntivitis y glaucoma (el Hígado se abre a los ojos: drena el calor de los ojos), temblores y espasmos (calma el Hígado y relaja los tendones).'
      },
      {
        title: 'Armoniza Hígado-Bazo · regula la digestión',
        text: 'Función derivada de su clasificación como Tierra en canal de Madera. En los Cinco Movimientos, la Madera (Hígado) puede «controlar en exceso» o atacar a la Tierra (Bazo/Estómago), especialmente cuando el qi del Hígado está estancado: la tensión del Hígado interfiere con la función rítmica y ordenada de la digestión causando síntomas digestivos que empeoran con el estrés. Como punto Tierra del canal del Hígado, H-3 es el punto de comunicación perfecto para restaurar la armonía: calma la hiperactividad del Hígado mientras «le recuerda» al sistema digestivo que reanude su función normal. Indicado en dolor de estómago, náuseas, diarrea/estreñimiento por estrés (relaja la tensión del Hígado que interfiere con la digestión); qi de hueso de ciruela (globus hystericus) — síntoma clásico del estancamiento del qi de Hígado que afecta a la garganta: H-3 es el punto clave para resolverlo.'
      },
      {
        title: 'Combinación maestra · Las Cuatro Puertas (Sì Guān)',
        text: 'H-3 (Tàichōng) + IG-4 (Hégǔ) = «Las Cuatro Puertas». IG-4 es el Yuán-Fuente del canal del Intestino Grueso (Yang Ming de la mano), canal con abundante qi y sangre. H-3 abre la circulación en la parte inferior del cuerpo y en los órganos Zang; IG-4 lo hace en la parte superior y en la superficie. Juntos crean un potente torbellino que moviliza qi y sangre por todo el cuerpo de manera global. Combinación inigualable para aliviar el dolor, calmar la mente y tratar cualquier condición causada por el estancamiento generalizado.'
      },
      {
        title: 'Diferencial en el canal · H-3 vs. H-2, H-8 y H-5',
        text: 'H-3 (Yuán-Fuente) es el regulador universal del canal para estancamiento de qi de Hígado (con VB-34), desarmonía Hígado-Bazo, hipertensión (con VB-20) y dolor sistémico (Las Cuatro Puertas con IG-4); frente a H-2 (más enfriador en Fuego explosivo), H-8 (más nutritivo en deficiencia de sangre/yin) y H-5 (más focalizado en Humedad-Calor genital y túnel carpiano).'
      }
    ]
  },

  'H-4': {
    name: 'Zhōngfēng',
    spanish: 'Sello del Centro',
    chinese: '中封',
    audio: 'assets/audio/points/H-4.mp3',
    clinicalKey: '<b>Jing-Río</b> y <b>Metal</b> del Hígado. Como Metal sobre Madera, actúa como <em>freno regulador</em>: restringe el qi del Hígado rebelde en el Jiao Inferior. Punto local del tobillo.',
    locationSteps: [
      'Pedir al paciente que <b>flexione el pie</b> dorsalmente.',
      'Localizar el <b>pliegue anterior del tobillo</b> en la cara medial.',
      'Identificar el <b>tendón del tibial anterior</b> (se marca al flexionar el pie).',
      'El punto se aloja en la <b>depresión medial</b> a ese tendón, al nivel del maléolo medial.'
    ],
    indications: [
      'Dolor abdominal, hernia, distensión',
      'Retención urinaria, micción difícil',
      'Emisión seminal, dolor genital',
      'Dolor y frío en piernas y pies (estancamiento de Frío)',
      'Contracturas y calambres',
      'Dolor y rigidez del tobillo'
    ],
    technique: {
      depth: '0,3–0,5 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida (útil para Frío en el canal)',
      deqi: 'Distensión local en el tobillo'
    },
    combinations: [
      { points: ['H-4', 'Ren-3'], use: 'Retención urinaria por estancamiento de Hígado' },
      { points: ['H-4', 'H-1'], use: 'Hernia, dolor genital' },
      { points: ['H-4', 'B-5'], use: 'Dolor anterior del tobillo' }
    ],
    clinicalNote: 'Como punto <b>Metal</b> (que controla la Madera), «poda» y regula el qi del Hígado en lugar de dispersarlo violentamente — útil cuando el estancamiento afecta micción y reproducción. Como Jing-Río, nutre tendones y huesos del tobillo.',
    meridian: 'Hígado',
    element: 'Metal',
    types: ['Jing-Río (经)', 'Punto Metal'],
    location:
      'En la cara anterior del tobillo, en la depresión medial al tendón del tibial anterior, al nivel de la prominencia del maléolo medial.',
    functions: [
      {
        title: 'Metal sobre Madera · freno regulador del Hígado',
        text: 'Como Jing-Río el qi del canal fluye amplio y profundo como un río caudaloso: dinámico, excelente para enfermedades de la voz, tos y sensaciones de frío y calor; fuerte influencia sobre tendones y huesos (el qi en esta sección del canal es lo suficientemente fuerte para nutrirlos). Como Metal en canal de Madera, el Metal controla o «corta» la Madera: H-4 tiene la capacidad única de restringir y controlar el qi del Hígado cuando se vuelve excesivo o rebelde. A diferencia de otros puntos del canal que mueven o nutren el qi y la sangre, H-4 actúa como un freno regulador impidiendo que la energía del Hígado se desborde y cause problemas, especialmente en el Jiao Inferior.'
      },
      {
        title: 'Propaga el qi del Hígado · regula el Jiao Inferior (acción principal)',
        text: 'Cuando el qi del Hígado se estanca en el Jiao Inferior (región abdominal y urogenital) causa dolor, distensión y disfunción. Como punto Metal (controlador), H-4 «poda» o regula el qi del Hígado forzándolo a moverse de manera ordenada: no dispersa el qi de forma violenta, sino que lo guía y restablece su flujo suave — regulador de tráfico en el Jiao Inferior asegurando que el qi no se estanque ni se rebele. Indicado en dolor abdominal, hernia y distensión (especialmente dolor sordo y persistente en el abdomen inferior); retención urinaria y micción difícil (el Hígado estancado obstruye mecánicamente la función de la Vejiga); emisión seminal y dolor genital (el canal rodea los genitales — restablece el orden y la contención).'
      },
      {
        title: 'Elimina el estancamiento de Frío en el canal del Hígado',
        text: 'El Frío contrae y bloquea. Cuando invade el canal del Hígado, especialmente en la parte inferior de las piernas y los pies, provoca constricción de vasos y canales con estancamiento severo de qi y sangre: dolor agudo y contracturas. Como Jing-Río donde el qi del canal es fuerte y fluye con profundidad, H-4 moviliza el qi vigorosamente para expulsar el Frío estancado: estimula un flujo de qi y sangre que calienta el canal desde dentro, rompe el bloqueo y alivia el dolor. Indicado en dolor y frío en piernas y pies (dolor agudo que empeora con el frío — signo claro de estancamiento por Frío); contracturas y calambres (el Frío contrae tendones y músculos — al calentar el canal y nutrir los tendones, relaja las contracturas).'
      },
      {
        title: 'Beneficia los tendones y los huesos',
        text: 'Función característica de los Jing-Río. El Hígado gobierna los tendones, el Riñón gobierna los huesos: para estar sanos necesitan ser nutridos constantemente por el qi y la sangre de los canales. En los Jing-Río como H-4, el qi del canal ya es lo suficientemente robusto y profundo como para irrigar y nutrir estas estructuras. La punción tiene efecto trófico directo sobre tendones y huesos de la zona, especialmente alrededor del tobillo. Indicado en dolor y rigidez en el tobillo (con B-5; punto local y distal excelente para artritis, esguinces o tendinitis — mejora la nutrición de tendones y ligamentos), debilidad en las piernas y dificultad para caminar (al fortalecer tendones y huesos, mejora la fuerza y la estabilidad).'
      },
      {
        title: 'Diferencial en el canal · H-4 vs. H-3, H-1 y H-5',
        text: 'Elige H-4 (Jing-Río Metal) cuando el estancamiento de qi o Frío en el canal del Hígado obstruye la micción (con Ren-3), la esfera seminal/genital o el tobillo anterior (especialmente con moxa); frente a H-3 (regulación global del Hígado), H-1 (urgencia en hernias y metrorragia) y H-5 (Humedad-Calor genital con prurito).'
      }
    ]
  },

  'H-8': {
    name: 'Qūquán',
    spanish: 'Manantial en la Curva',
    chinese: '曲泉',
    audio: 'assets/audio/points/H-8.mp3',
    clinicalKey: '<b>He-Mar</b>, <b>Agua</b> y <b>Punto Madre</b> del Hígado. <em>Punto principal para nutrir la Sangre y el yin del Hígado</em> (y del Riñón). Punto local de la rodilla medial.',
    locationSteps: [
      'Pedir al paciente que <b>flexione la rodilla</b>.',
      'Identificar el <b>extremo medial del pliegue poplíteo</b> (cara interna, detrás de la rodilla).',
      'Palpar los <b>tendones</b> del semitendinoso y semimembranoso en ese extremo.',
      'El punto se aloja en la <b>depresión anterior</b> a esos tendones, sobre el extremo del pliegue.'
    ],
    indications: [
      'Visión borrosa, mareos (deficiencia de sangre del Hígado)',
      'Emisión seminal, neurastenia',
      'Ascenso de Yang por deficiencia de yin',
      'Prurito y edema genital (Humedad-Calor)',
      'Uretritis, micción dolorosa',
      'Dolor y rigidez de la rodilla (medial)'
    ],
    technique: {
      depth: '1,0–1,5 cun',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local irradiada a la rodilla o el muslo'
    },
    combinations: [
      { points: ['H-8', 'R-3'], use: 'Nutrir yin de Hígado y Riñón' },
      { points: ['H-8', 'B-6'], use: 'Deficiencia de sangre con trastornos menstruales' },
      { points: ['H-8', 'R-10'], use: 'Humedad-Calor genital con prurito' }
    ],
    clinicalNote: 'Como <em>Punto Madre</em> (Agua nutre Madera), es el punto principal del canal para <b>tonificar la deficiencia de Sangre y yin del Hígado</b> — «regar el árbol seco». Esencial en la doble deficiencia Hígado-Riñón.',
    meridian: 'Hígado',
    element: 'Agua',
    types: ['He-Mar (合)', 'Punto Agua', 'Punto Madre'],
    location:
      'En el extremo medial del pliegue poplíteo, en la depresión posterior al cóndilo medial de la tibia, anterior a los tendones del semitendinoso y semimembranoso.',
    functions: [
      {
        title: 'Agua sobre Madera · Punto Madre del Hígado',
        text: 'Como He-Mar, el qi del canal se profundiza y se reúne como un río que desemboca en el mar: conexión fuerte y directa con el órgano Zang correspondiente. Fundamentales para tratar contraflujo del qi y enfermedades de los órganos internos. Como Agua en canal de Madera, el Agua es la Madre de la Madera: H-8 es el punto Madre del canal del Hígado. Capacidad para tonificar y nutrir el Hígado en deficiencia, especialmente deficiencia de Sangre y Yin de Hígado — punto principal del canal para «regar» y revitalizar un Hígado seco o deficiente. Esta relación también lo hace esencial para la «doble deficiencia de Hígado y Riñón» al fortalecer tanto a la Madre (Agua/Riñón) como al Hijo (Madera/Hígado).'
      },
      {
        title: 'Nutre Sangre y yin del Hígado y del Riñón (función principal)',
        text: 'Función principal derivada de ser punto Madre. El Hígado almacena la sangre, y esta sangre es la base material para el yin del Hígado. Cuando hay deficiencia de Sangre o Yin, el Hígado no puede suavizar ni nutrir: sequedad, rigidez y ascenso del Yang. La estimulación de H-8 actúa como si se «inyectara agua en la raíz de un árbol seco»: activa la conexión Riñón (Agua, fuente de todo el yin) → Hígado (Madera) promoviendo la generación de fluidos y sangre, humedeciendo y nutriendo el Hígado desde su origen. Punto más importante para tratar cualquier síndrome de deficiencia del Hígado. Indicado en visión borrosa, mareos y declive de la visión (los ojos son la apertura del Hígado y dependen de la nutrición de la Sangre del Hígado); emisión seminal y neurastenia (deficiencia de Riñón e Hígado que lleva a falta de contención); síntomas de ascenso del Yang del Hígado (cefalea, irritabilidad y mareo por ascenso del Yang a menudo tienen su raíz en deficiencia de yin subyacente — el «agua» no puede controlar el «fuego»).'
      },
      {
        title: 'Elimina Humedad-Calor del Jiao Inferior',
        text: 'El canal del Hígado rodea la región genital. La Humedad-Calor en esta zona causa inflamación, picazón e infección. Acción dual: como He-Mar tiene fuerte acción descendente para drenar patógenos del Jiao Inferior; como Agua tiene capacidad de «lavar» y «enfriar». Su estimulación promueve la diuresis y elimina el Calor a través de la orina limpiando eficazmente todo el sistema urogenital — apaga el fuego y drena el pantano en el Jiao Inferior. Indicado en prurito genital y edema del escroto (signos cardinales de Humedad-Calor), uretritis y estranguria con micción dolorosa (acción diurética y antiinflamatoria), prolapso uterino cuando se complica con Humedad-Calor.'
      },
      {
        title: 'Relaja los tendones · invigora los colaterales',
        text: 'El Hígado gobierna los tendones, proveyéndoles la nutrición de la sangre para que sean flexibles y fuertes. Como He-Mar tiene fuerte influencia sobre todo el canal; como Agua tiene capacidad de «humedecer» los tendones. La estimulación de H-8 aumenta el flujo de sangre y yin hacia los tendones — no solo en la rodilla, sino en todo el cuerpo: los relaja, alivia rigidez y calma espasmos. Su ubicación en la articulación de la rodilla lo hace particularmente efectivo para problemas locales. Indicado en dolor y rigidez en la rodilla (punto local clave para dolor en la cara medial y artritis reumatoide — nutre y desinflama los tendones), contracturas, calambres y espasmos (al nutrir la sangre del Hígado, relaja la tensión y detiene los espasmos), dolor de pene y hernia (relaja la tensión en los tendones del canal del Hígado).'
      },
      {
        title: 'Diferencial en el canal · H-8 vs. H-3, H-5 y R-10',
        text: 'H-8 (Punto Madre Agua) es el gran punto del canal para nutrir la Sangre y el Yin del Hígado (ojos secos o borrosos con R-3, trastornos menstruales con B-6, tendones rígidos y rodilla medial) además de lavar Humedad-Calor genital; frente a H-3 (mover estancamiento de qi), H-5 (Luo enfocado en prurito/eccema genital y túnel carpiano) y R-10 (retención urinaria aguda del Riñón).'
      }
    ]
  },

  'H-5': {
    name: 'Lígōu',
    spanish: 'Drenaje Interior · Canal Carcomido',
    chinese: '蠡溝',
    audio: 'assets/audio/points/H-5.mp3',
    clinicalKey: '<b>Luo</b> del Hígado — conecta con la VB. Acción distintiva: <em>elimina Humedad-Calor del Jiao Inferior</em> (genitales). También usado para el túnel carpiano (resonancia Jueyin-Jueyin).',
    locationSteps: [
      'Pedir al paciente que apoye la pierna con la <b>cara medial visible</b>.',
      'Localizar la <b>prominencia del maléolo medial</b> y subir <b>5 cun</b> proximal.',
      'Identificar la <b>cara medial de la tibia</b> (la superficie plana del hueso).',
      'El punto se aloja sobre la cara medial de la tibia, a 5 cun del maléolo.'
    ],
    indications: [
      'Prurito genital, eccema escrotal, leucorrea',
      'Inflamación testicular, uretritis',
      'Hernia, dolor abdominal inferior',
      'Menstruación irregular, dismenorrea',
      'Qi de hueso de ciruela (globus)',
      'Síndrome del túnel carpiano (resonancia Jueyin)'
    ],
    technique: {
      depth: '0,3–0,5 cun (sobre el hueso, oblicua)',
      direction: 'Oblicua a lo largo del borde tibial',
      moxa: 'Permitida',
      deqi: 'Distensión local'
    },
    combinations: [
      { points: ['H-5', 'R-10'], use: 'Humedad-Calor genital con prurito' },
      { points: ['H-5', 'Ren-3'], use: 'Uretritis, micción dolorosa' },
      { points: ['H-5', 'Pc-7'], use: 'Túnel carpiano (resonancia Jueyin-Jueyin)' }
    ],
    clinicalNote: 'Como Luo, «drena» (como su nombre indica) la Humedad-Calor de los colaterales del canal del Hígado que rodea los genitales. Aplicación moderna: <b>túnel carpiano</b> — el canal del Pericardio (Jueyin de la mano) resuena con el Hígado (Jueyin del pie).',
    meridian: 'Hígado',
    element: '—',
    types: ['Luo (络)'],
    location:
      'En la cara medial de la tibia, a 5 cun proximal al maléolo medial, sobre la cara medial del hueso.',
    functions: [
      {
        title: 'Luo · puente Hígado ↔ Vesícula Biliar',
        text: 'Los Luo son portales que conectan un canal con su par acoplado interior-exterior. H-5 conecta el canal del Hígado (Jueyin del pie) con el canal de la Vesícula Biliar (Shaoyang del pie): no solo trata desequilibrios del Hígado sino que armoniza la relación Hígado-Vesícula Biliar y trata problemas del canal de la VB. Los Luo tienen además fuerte influencia sobre la sangre y los colaterales (microcirculación) y son clave para tratar trastornos emocionales y patologías crónicas «atascadas» en la red de canales.'
      },
      {
        title: 'Elimina Humedad-Calor del Jiao Inferior (acción principal)',
        text: 'El canal del Hígado rodea íntimamente los genitales externos. La «Humedad-Calor» se manifiesta en el Jiao Inferior como inflamación (Calor) combinada con secreciones, hinchazón y pesadez (Humedad). El estancamiento crónico del qi del Hígado puede generar Calor; si este Calor se combina con debilidad subyacente del Bazo para transformar fluidos, se crea el ambiente perfecto para Humedad-Calor. Como Luo, H-5 «drena» (como su nombre indica) los patógenos de los colaterales del canal del Hígado — actúa como un punto de drenaje linfático para la región urogenital, moviendo el estancamiento y eliminando la combinación tóxica. El Ling Shu recoge el síndrome clásico del Luo del Hígado: en exceso produce erección persistente (priapismo); en deficiencia, prurito genital súbito; en contraflujo, hinchazón testicular y hernia. Indicado en prurito genital, eccema en el escroto y leucorrea (combinar con R-10), inflamación testicular y uretritis (con Ren-3).'
      },
      {
        title: 'Regula el qi del Hígado · trata el estancamiento del Jiao Inferior',
        text: 'El Hígado debe asegurar el libre flujo del qi. Cuando se estanca, especialmente en el Jiao Inferior, causa problemas funcionales. Por su ubicación estratégica en la pierna, H-5 tiene potente efecto para movilizar el qi a lo largo de la porción inferior del canal. A diferencia de H-3 (Tàichōng) que tiene efecto más global sobre todo el sistema del Hígado, la acción de H-5 es más focalizada en desobstruir el Jiao Inferior y regular su función — particularmente útil cuando el estancamiento del qi del Hígado afecta a los órganos de la micción y la reproducción. Indicado en hernia y dolor abdominal inferior (restablece el flujo aliviando presión y dolor), menstruación irregular y dismenorrea (asegura que el qi se mueva suavemente en el Jiao Inferior), qi de hueso de ciruela (globus hystericus — como Luo tiene conexión con los aspectos emocionales del estancamiento).'
      },
      {
        title: 'Síndrome del túnel carpiano · resonancia Jueyin–Jueyin',
        text: 'Aplicación clínica moderna basada en la teoría de canales. El síndrome del túnel carpiano afecta la muñeca, por donde pasa el canal del Pericardio (Jueyin de la mano); el canal del Hígado es el Jueyin del pie. Ambos pertenecen al mismo nivel energético (Jueyin) — existe fuerte conexión y resonancia entre los canales del mismo nombre en parte superior e inferior del cuerpo. Cuando hay estancamiento de qi y sangre en el canal del Pericardio en la muñeca, este bloqueo puede reflejarse o reflejar su tratamiento a través de su canal «hermano» en la pierna. Como Luo, H-5 es excelente para desobstruir los colaterales y mover el estancamiento crónico — desbloquea el estancamiento en el canal del Pericardio a distancia (combinar con Pc-7). Indicado en dolor, adormecimiento y hormigueo en la muñeca y mano (la palpación de H-5 a menudo revela sensibilidad extrema en pacientes con esta condición, confirmando la conexión Jueyin–Jueyin).'
      },
      {
        title: 'Diferencial en el canal · H-5 vs. H-8, H-3 y H-6',
        text: 'H-5 (Luo) es primera opción en prurito genital/eccema escrotal, globus hystericus y síndrome del túnel carpiano a distancia (resonancia Jueyin con Pc-7); frente a H-8 (deficiencia de sangre/yin y rodilla medial), H-3 (estancamiento sistémico) y H-6 (metrorragia aguda y dolor herniario intenso).'
      }
    ]
  },

  'H-6': {
    name: 'Zhōngdū',
    spanish: 'Capital Central',
    chinese: '中都',
    audio: 'assets/audio/points/H-6.mp3',
    clinicalKey: '<b>Xi-Hendidura</b> del Hígado. Como Xi de canal yin, trata <em>trastornos de la sangre en condiciones agudas</em>. Acción cardinal: <em>detener el sangrado uterino (metrorragia)</em> y dolor agudo.',
    locationSteps: [
      'Pedir al paciente que apoye la pierna con la <b>cara medial visible</b>.',
      'Localizar la <b>prominencia del maléolo medial</b> y subir <b>7 cun</b> proximal.',
      'Identificar la <b>cara medial de la tibia</b> (superficie plana del hueso).',
      'El punto se aloja sobre la cara medial de la tibia, a 7 cun del maléolo (2 cun por encima de H-5).'
    ],
    indications: [
      'Metrorragia, sangrado uterino persistente',
      'Menorragia (flujo excesivo por Calor)',
      'Hernia con dolor agudo (Shan)',
      'Dolor abdominal inferior agudo, cólicos',
      'Diarrea',
      'Dolor y entumecimiento de la pierna'
    ],
    technique: {
      depth: '0,3–0,5 cun (sobre el hueso, oblicua)',
      direction: 'Oblicua a lo largo del borde tibial',
      moxa: 'Permitida (útil para metrorragia por Frío)',
      deqi: 'Distensión local'
    },
    combinations: [
      { points: ['H-6', 'B-1'], use: 'Metrorragia aguda (detener sangrado)' },
      { points: ['H-6', 'Ren-4'], use: 'Sangrado uterino con dolor abdominal' },
      { points: ['H-6', 'H-1'], use: 'Hernia con dolor agudo' }
    ],
    clinicalNote: 'Como Xi del Hígado (que almacena la sangre), es <b>hemostático energético</b> para metrorragia, especialmente con sangre rojo vivo (Calor). También válvula de emergencia para el dolor agudo de hernia (Shan).',
    meridian: 'Hígado',
    element: '—',
    types: ['Xi-Hendidura (郄)'],
    location:
      'En la cara medial de la tibia, a 7 cun proximal al maléolo medial, sobre la cara medial del hueso.',
    functions: [
      {
        title: 'Xi del Hígado · acumulación profunda de qi y sangre',
        text: 'Los Xi son lugares donde qi y sangre del canal se «acumulan» y se sumergen profundamente — como pozos o fisuras donde el agua se arremolina y concentra. Dos funciones principales: (1) tratar el dolor agudo — cuando hay obstrucción súbita y severa en un canal, la estimulación del Xi libera enérgicamente el estancamiento aliviando el dolor casi inmediatamente; (2) tratar desórdenes de la sangre — conexión especial con el nivel de la sangre del canal. En canales Yin, son famosos por su capacidad para detener hemorragias.'
      },
      {
        title: 'Regula la sangre · detiene sangrado uterino (metrorragia · acción principal)',
        text: 'Una de sus funciones más críticas. El Hígado almacena la sangre, pero cuando el qi del Hígado se estanca y genera Calor, o cuando el Calor patógeno ataca el canal, este Calor puede agitar la sangre y forzarla a salir de los vasos causando hemorragias — especialmente común en el útero, íntimamente conectado con el Hígado. Como Xi del canal del Hígado, H-6 tiene acción directa y potente sobre la sangre en este canal con doble efecto: enfría el Calor en la Sangre calmando su agitación, y mueve el qi estancado que está generando el Calor en primer lugar. Al resolver causa (estancamiento) y síntoma (Calor en la Sangre), permite al Hígado recuperar su función de contener la sangre — hemostático energético. Indicado en metrorragia y sangrado uterino persistente (especialmente con sangre de color rojo vivo — signo de Calor), menorragia con flujo excesivo por Calor en la Sangre.'
      },
      {
        title: 'Mueve el qi del Hígado · alivia dolor agudo',
        text: 'Función principal de todos los Xi. El dolor agudo y severo se entiende como bloqueo repentino y completo del flujo de qi y sangre en un canal — como una presa que se rompe y bloquea un río. Como punto donde se acumula la energía del canal del Hígado, H-6 actúa como punto de descompresión: su punción tiene efecto vigoroso y penetrante que rompe el estancamiento y restablece la circulación de forma inmediata. Al liberar el bloqueo, el dolor (no es más que el «grito» del tejido privado de qi y sangre) cesa. Indicado en hernia con dolor agudo (trastorno Shan — combinar con H-1 cuando una hernia se vuelve dolorosa y tensa por estancamiento agudo en el canal), dolor abdominal inferior agudo (cólicos o dolores punzantes por estancamiento agudo del qi del Hígado — alivio rápido), diarrea y dolor o entumecimiento de la pierna.'
      },
      {
        title: 'Diferencial en el canal · H-6 vs. H-1, H-5 y B-8',
        text: 'H-6 (Xi-Hendidura) es la válvula de urgencia en metrorragia aguda por estancamiento/Calor (con B-1 o Ren-4) y dolor agudo de hernia (Shan); frente a H-1 (Jing-Pozo distal, ideal con moxa en hernias por Frío y metrorragia), H-5 (Humedad-Calor genital) y B-8 (Xi del Bazo, líder en dismenorrea aguda por estasis con coágulos).'
      }
    ]
  },

  /* ====================== PUNTOS MU · ALARMA (募) ====================== */

  'Ren-12': {
    name: 'Zhōngwǎn',
    spanish: 'Centro del Epigastrio',
    chinese: '中脘',
    clinicalKey: '<b>Mu-Frontal del Estómago</b>, <b>Hui-Reunión de los Fu (vísceras)</b> y reunión de los canales Ren, Intestino Delgado, San Jiao y Estómago. <em>El punto más importante del cuerpo para el Estómago y el Jiao Medio</em>.',
    locationSteps: [
      'Localizar el <b>ombligo</b> y el <b>ángulo esternocostal</b> (la punta donde se juntan las costillas, bajo el esternón).',
      'La distancia entre ambos es de <b>8 cun</b>.',
      'El punto se aloja en el <b>punto medio</b> de esa línea, sobre la línea media anterior, <b>4 cun por encima del ombligo</b>.'
    ],
    indications: [
      'Dolor epigástrico, distensión, plenitud',
      'Náuseas, vómitos, reflujo ácido, hipo',
      'Indigestión, falta de apetito, eructos',
      'Diarrea o estreñimiento por debilidad digestiva',
      'Flema y Humedad (mucosidad, pesadez)',
      'Ansiedad e insomnio por desarmonía del Estómago'
    ],
    technique: {
      depth: '0,8–1,5 cun perpendicular',
      direction: 'Perpendicular (cuidado en personas delgadas)',
      moxa: '<em>Muy recomendada</em> (tonifica y calienta el Jiao Medio)',
      deqi: 'Distensión local irradiada al epigastrio'
    },
    combinations: [
      { points: ['Ren-12', 'E-36'], use: 'Tonificar Bazo-Estómago, debilidad digestiva' },
      { points: ['Ren-12', 'Pc-6'], use: 'Náuseas, vómitos, dolor epigástrico' },
      { points: ['Ren-12', 'B-6'], use: 'Transformar Humedad-Flema del Jiao Medio' }
    ],
    clinicalNote: 'Doble jerarquía: como <b>Mu del Estómago</b> regula directamente el órgano, y como <b>Hui-Reunión de los Fu</b> trata todas las vísceras (Estómago, Intestinos, Vejiga, VB). Punto de partida para casi cualquier patrón digestivo.',
    nameOrigin: {
      chars: [
        { char: '中', pinyin: 'zhōng', meaning: 'centro, medio' },
        { char: '脘', pinyin: 'wǎn', meaning: 'cavidad del estómago, epigastrio' }
      ],
      explanation: 'Wǎn (脘) designa la cavidad del estómago. El nombre «Centro del Epigastrio» localiza el punto en el corazón mismo de la región gástrica: el estómago se divide clásicamente en wǎn superior (Ren-13), medio (Ren-12) y inferior (Ren-10). Como Mu-Frontal donde el qi del Estómago se acumula y como centro del Jiao Medio, Zhōngwǎn es literalmente el centro del aparato digestivo.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Mu del Estómago (募)', 'Hui-Reunión de los Fu (会)'],
    location:
      'En la línea media anterior, 4 cun por encima del ombligo, en el punto medio entre el ángulo esternocostal y el ombligo.',
    functions: [
      {
        title: 'Mu del Estómago · cruce de canales y armonización del Jiao Medio',
        text: 'Además de ser el Mu-Frontal del Estómago, Deadman resalta que Ren-12 es punto de cruce con los canales de Intestino Delgado, San Jiao y Estómago. Su versatilidad clínica permite tanto dispersar plenitud o retención alimentaria (aguja) como calentar Frío o vacío digestivo (moxa): indicado en dolor y distensión epigástrica, plenitud, náuseas, vómitos, reflujo ácido, hipo, eructos, falta de apetito e indigestión.'
      },
      {
        title: 'Hui-Reunión de los Fu · trata todas las vísceras',
        text: 'Es el punto de reunión (Hui) de las seis vísceras (Fu). Por ello su influencia se extiende más allá del Estómago a todo el sistema digestivo, biliar y urinario (Intestinos, Vesícula Biliar y Vejiga), fortaleciendo la función de transporte y descenso de los Fu en conjunto.'
      },
      {
        title: 'Tonifica el Bazo · transforma Humedad y Flema',
        text: 'Fortalece el qi del Bazo y del Estómago, fuente del qi y la sangre postnatales. Al reactivar la transformación y el transporte, resuelve Humedad y Flema: pesadez, distensión, esputo, mucosidad, heces blandas y diarrea o estreñimiento por debilidad digestiva.'
      },
      {
        title: 'Calma el Shen por la vía del Estómago',
        text: 'Según el clásico «cuando el Estómago está en desarmonía, el sueño se altera». Al armonizar el Jiao Medio y descender el qi rebelde, Ren-12 calma indirectamente la mente en ansiedad e insomnio asociados a trastornos digestivos.'
      },
      {
        title: 'Diferencial clínico · Ren-12 vs. V-21 y E-36',
        text: 'Frente a V-21 (Shu dorsal en T12, preferente en vacío crónico, frío dorsal o lumbodorsalgia), Ren-12 es más versátil y directo en el epigastrio tanto para plenitud/retención como para deficiencia y para regular todas las vísceras Fu. Frente a E-36 (gran tónico sistémico de Qi/Sangre e inmunidad), Ren-12 actúa localmente en el centro del Jiao Medio.'
      }
    ]
  },

  'H-13': {
    name: 'Zhāngmén',
    spanish: 'Puerta del Ordenamiento',
    chinese: '章門',
    audio: 'assets/audio/points/H-13.mp3',
    clinicalKey: '<b>Mu-Frontal del Bazo</b> y <b>Hui-Reunión de los Zang (órganos)</b>. Punto principal para <em>tonificar el Bazo, armonizar Hígado y Bazo</em> y disolver masas abdominales. Reunión de los canales del Hígado y la Vesícula Biliar.',
    locationSteps: [
      'Pedir al paciente que se recueste de lado o flexione el brazo sobre el costado.',
      'Palpar el <b>extremo libre de la 11.ª costilla</b> (la costilla flotante más baja palpable en el costado).',
      'El punto se aloja <b>justo bajo el extremo</b> de esa costilla, en la cara lateral del abdomen.',
      'Referencia: con el codo pegado al costado, suele caer cerca de la punta del codo.'
    ],
    indications: [
      'Distensión y dolor abdominal, plenitud',
      'Indigestión, heces blandas, borborigmos',
      'Masas y acumulaciones abdominales (Zhēng-Jiǎ)',
      'Dolor en hipocondrio y costados',
      'Vómitos, retención de alimentos',
      'Edema, ictericia (Bazo-Hígado)'
    ],
    technique: {
      depth: '0,5–0,8 cun oblicua',
      direction: 'Oblicua (cuidado: bajo la costilla está el bazo/hígado)',
      moxa: 'Permitida',
      deqi: 'Distensión local en el costado'
    },
    combinations: [
      { points: ['H-13', 'E-36'], use: 'Tonificar el Bazo, debilidad digestiva' },
      { points: ['H-13', 'H-14'], use: 'Armonizar Hígado y Bazo, dolor en costados' },
      { points: ['H-13', 'B-6'], use: 'Masas abdominales por estancamiento' }
    ],
    clinicalNote: '<b>Precaución</b>: la punción profunda bajo la 11.ª costilla en el lado izquierdo arriesga el bazo y en el derecho el hígado — punzar oblicuo y superficial. Como <b>Hui de los Zang</b>, tonifica los cinco órganos a través del Bazo (fuente del qi postnatal).',
    nameOrigin: {
      chars: [
        { char: '章', pinyin: 'zhāng', meaning: 'orden, distinción, capítulo, ornamento' },
        { char: '門', pinyin: 'mén', meaning: 'puerta' }
      ],
      explanation: 'Zhāng (章) evoca «orden» y «distinción». Como Mu-Frontal del Bazo —órgano que ordena y distribuye el qi de los alimentos— y como punto de reunión de los cinco órganos Zang, Zhāngmén es la «Puerta del Ordenamiento»: el portal por el que el Bazo organiza y reparte la energía nutritiva a todo el cuerpo. Su acción sobre masas y acumulaciones refleja también esta capacidad de restaurar el orden donde hay estancamiento.'
    },
    meridian: 'Hígado',
    element: '—',
    types: ['Mu del Bazo (募)', 'Hui-Reunión de los Zang (会)'],
    location:
      'En la cara lateral del abdomen, justo bajo el extremo libre de la 11.ª costilla.',
    functions: [
      {
        title: 'Mu-Frontal del Bazo sobre el canal del Hígado · puente Madera-Tierra',
        text: 'La clave mecanicista que destaca Deadman está en su ubicación: H-13 es el Mu-Frontal del Bazo (punto de reunión anterior del qi del órgano) y punto de cruce de Hígado y Vesícula Biliar, alojado precisamente sobre el canal del Hígado (la Madera que controla a la Tierra en el ciclo Ke). Esa arquitectura explica por qué trata mejor que ningún otro punto la desarmonía Hígado-Bazo y las patologías de exceso o estancamiento del Bazo.'
      },
      {
        title: 'Armoniza Hígado y Bazo (acción distintiva)',
        text: 'Cuando el Hígado «invade» al Bazo aparecen dolor en hipocondrio y costados, distensión alternante, heces irregulares y tensión emocional. H-13 dispersa el qi del Hígado estancado y refuerza simultáneamente al Bazo (excelente combinado con H-14).'
      },
      {
        title: 'Tonifica y armoniza el Jiao Medio',
        text: 'Como punto de Alarma del Bazo, fortalece su función de transformación y transporte. Indicado en distensión y dolor abdominal, plenitud, indigestión, heces blandas, borborigmos, vómitos, retención de alimentos, falta de apetito y cansancio por deficiencia del Bazo (combinar con E-36).'
      },
      {
        title: 'Hui-Reunión de los Zang · nutre los cinco órganos',
        text: 'Es el punto de reunión (Hui) de los cinco órganos sólidos (Zang). A través del Bazo —raíz del qi postnatal que transforma los alimentos en qi y sangre nutritivos para todo el organismo— tonifica el conjunto de los Zang en estados de deficiencia general.'
      },
      {
        title: 'Disuelve masas y acumulaciones · precaución anatómica',
        text: 'Punto clásico para masas abdominales (Zhēng-Jiǎ, Pǐ-kuài) por estancamiento de qi, estasis de sangre o acumulación de Flema-Humedad (combinar con B-6), así como edema e ictericia (eje Bazo-Hígado), especialmente en hipocondrio y flanco. Precaución: bajo la 11.ª costilla se alojan el bazo (izquierda) y el hígado (derecha), por lo que la punción debe ser oblicua y superficial (0,5–0,8 cun).'
      },
      {
        title: 'Diferencial clínico · H-13 vs. V-20, Ren-12 y H-14',
        text: 'Elige H-13 cuando el cuadro del Bazo incluye invasión del Hígado, estancamiento en hipocondrio o masas abdominales; frente a V-20 (Shu Dorsal del Bazo, superior en deficiencia crónica pura de Qi/Yang/Sangre y prolapsos, especialmente con moxa), Ren-12 (Mu del Estómago y Hui de los Fu, centrado en el eje gástrico y los órganos huecos) y H-14 (Mu del Hígado, más enfocado en Hígado invadiendo Estómago con reflujo/vómito y congestión torácica/mamaria).'
      }
    ]
  },

  'Ren-14': {
    name: 'Jùquè',
    spanish: 'Gran Palacio',
    chinese: '巨闕',
    clinicalKey: '<b>Mu-Frontal del Corazón</b>. Punto principal para <em>calmar el Shen (la mente) y el espíritu</em>, descender el qi rebelde del pecho y transformar la Flema que nubla el Corazón.',
    locationSteps: [
      'Localizar el <b>ángulo esternocostal</b> (punta inferior del esternón) y el ombligo.',
      'El punto Ren-15 está <b>1 cun bajo</b> el ángulo esternocostal; Jùquè está <b>1 cun por debajo de Ren-15</b>.',
      'Se aloja en la línea media anterior, <b>6 cun por encima del ombligo</b>.'
    ],
    indications: [
      'Ansiedad, palpitaciones, agitación, insomnio',
      'Dolor y opresión en el pecho (angina)',
      'Trastornos mentales, manía, epilepsia (Flema)',
      'Náuseas, vómitos, reflujo, hipo',
      'Mala memoria, desánimo',
      'Dolor cardiaco con sensación de plenitud'
    ],
    technique: {
      depth: '0,5–1,0 cun perpendicular',
      direction: 'Perpendicular u oblicua hacia abajo (cuidado: hígado debajo)',
      moxa: 'Permitida',
      deqi: 'Distensión local en el epigastrio alto'
    },
    combinations: [
      { points: ['Ren-14', 'Pc-6'], use: 'Ansiedad y palpitaciones, opresión torácica' },
      { points: ['Ren-14', 'C-7'], use: 'Calmar el Shen, insomnio' },
      { points: ['Ren-14', 'Ren-12'], use: 'Trastornos mentales con Flema del Estómago' }
    ],
    clinicalNote: '<b>Precaución</b>: no punzar profundo ni hacia arriba — el lóbulo izquierdo del hígado puede extenderse bajo este punto. Como Mu del Corazón, es punto cardinal para el <b>Shen</b> y para la Flema que «obstruye los orificios del Corazón» (psicosis, epilepsia).',
    nameOrigin: {
      chars: [
        { char: '巨', pinyin: 'jù', meaning: 'grande, enorme' },
        { char: '闕', pinyin: 'què', meaning: 'torre de palacio, puerta imperial' }
      ],
      explanation: 'Què (闕) son las torres que flanquean la puerta de un palacio imperial. El Corazón es el «Emperador» de los órganos, y Jùquè —su Mu-Frontal— es la «Gran Torre del Palacio» que custodia la morada del soberano. El nombre refleja la dignidad del Corazón como residencia del Shen (la mente-espíritu) y la función del punto como puerta de acceso para regular y proteger ese palacio.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Mu del Corazón (募)'],
    location:
      'En la línea media anterior, 6 cun por encima del ombligo, 1 cun por debajo de Ren-15.',
    functions: [
      {
        title: 'Mu del Corazón · eje Corazón-Estómago-diafragma',
        text: 'La explicación de Deadman ilumina su doble acción torácica y digestiva: como punto de Alarma anterior del Corazón, Ren-14 se sitúa en el epigastrio superior — directamente bajo el corazón y sobre el estómago —, justo en la encrucijada donde el qi rebelde gástrico y la Flema formada en el Jiao Medio ascienden hacia el pecho y nublan el Shen.'
      },
      {
        title: 'Calma el Shen · ansiedad e insomnio',
        text: 'Como punto de Alarma del Corazón, es punto principal para calmar la mente y el espíritu (Shen). Indicado en ansiedad, palpitaciones, agitación, insomnio, mala memoria, tristeza y desasosiego (excelente combinado con Pc-6 o C-7).'
      },
      {
        title: 'Transforma la Flema · trastornos mentales',
        text: 'Abre los «orificios del Corazón» cuando están obstruidos por Flema: punto importante para trastornos mentales graves —manía, retraimiento, epilepsia y comportamiento incoherente— de etiología Flema-Fuego o Flema fría (combinar con Ren-12 cuando la Flema nace en el Estómago).'
      },
      {
        title: 'Regula el pecho · desciende el qi rebelde',
        text: 'Hace descender el qi rebelde que asciende al pecho y al epigastrio: opresión y dolor torácico, dolor cardiaco (angina) con sensación de plenitud, así como náuseas, vómitos, reflujo e hipo cuando el qi del Estómago contracorriente afecta la región del Corazón. Precaución: no punzar profundo ni hacia arriba por el lóbulo izquierdo del hígado.'
      },
      {
        title: 'Diferencial clínico · Ren-14 vs. V-15, Ren-17 y C-7',
        text: 'Elige Ren-14 cuando la patología del Corazón involucra exceso, Flema que nubla la mente, dolor precordial o eje Corazón-Estómago (reflujo, náuseas, opresión epigástrica alta); frente a V-15 (Shu Dorsal, superior en deficiencia crónica de sangre/yin del Corazón; combinables como pareja Shu-Mu V-15 + Ren-14), Ren-17 (Hui del Qi en medio del pecho, centrado en estancamiento de qi torácico/pulmonar y lactancia) y C-7 (punto distal base para el Shen).'
      }
    ]
  },

  'Ren-4': {
    name: 'Guānyuán',
    spanish: 'Barrera de la Fuente',
    chinese: '關元',
    clinicalKey: '<b>Mu-Frontal del Intestino Delgado</b>, pero clínicamente <em>uno de los puntos más importantes para tonificar el Yuan Qi, el Yang y la esencia (Jing)</em>. Reunión de los tres canales yin de la pierna con el Ren Mai. Punto de reanimación.',
    locationSteps: [
      'Localizar el <b>ombligo</b> y el <b>borde superior de la sínfisis púbica</b>; la distancia es de <b>5 cun</b>.',
      'Dividir esa línea: Guānyuán está a <b>3 cun por debajo del ombligo</b> (2 cun sobre el pubis).',
      'Se aloja en la línea media anterior, en el bajo vientre.'
    ],
    indications: [
      'Deficiencia de Yang y Qi original (agotamiento)',
      'Impotencia, emisión seminal, infertilidad',
      'Menstruación irregular, dismenorrea, leucorrea',
      'Incontinencia o retención urinaria, enuresis',
      'Diarrea crónica, frío abdominal',
      'Colapso del Yang (reanimación con moxa)'
    ],
    technique: {
      depth: '0,8–1,5 cun perpendicular',
      direction: 'Perpendicular (vaciar la vejiga antes de punzar)',
      moxa: '<em>Muy recomendada</em> (tonifica el Yang y el Yuan Qi)',
      deqi: 'Distensión irradiada a los genitales o el bajo vientre'
    },
    combinations: [
      { points: ['Ren-4', 'E-36'], use: 'Tonificar el Qi y la Sangre, agotamiento' },
      { points: ['Ren-4', 'B-6'], use: 'Trastornos genitourinarios y menstruales' },
      { points: ['Ren-4', 'DU-4'], use: 'Tonificar el Yang del Riñón y el Ming Men' }
    ],
    clinicalNote: '<b>Contraindicado punzar en el embarazo</b> (la moxa suave sí se usa en algunos casos). Junto con Ren-6 y Ren-8, es uno de los grandes puntos para «rescatar el Yang colapsado» mediante moxibustión abundante. Guānyuán «retiene» y consolida el Qi original.',
    nameOrigin: {
      chars: [
        { char: '關', pinyin: 'guān', meaning: 'barrera, paso, puerta que cierra' },
        { char: '元', pinyin: 'yuán', meaning: 'origen, fuente, primordial' }
      ],
      explanation: 'Yuán (元) es el Qi Original o primordial, la energía heredada que se almacena en el bajo vientre. Guān (關) es la «barrera» o paso fronterizo que retiene y custodia algo precioso. Guānyuán es así la «Barrera de la Fuente»: el portal que encierra y conserva el Qi Original y la esencia (Jing) en el Dan Tian inferior. Su nombre revela su papel central como reservorio del Yang y la vitalidad primordial.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Mu del Intestino Delgado (募)', 'Reunión de los 3 Yin del pie'],
    location:
      'En la línea media anterior, 3 cun por debajo del ombligo.',
    functions: [
      {
        title: 'Mu del Intestino Delgado · paradoja del Dan Tian inferior',
        text: 'Deadman explica la aparente paradoja de su clasificación: aunque es el Mu-Frontal del Intestino Delgado (y regula la separación de líquidos y el dolor del bajo vientre), su ubicación en el Dan Tian inferior y su cruce con los tres canales Yin de la pierna (Bazo, Hígado y Riñón) lo convierten en el gran reservorio capaz de consolidar tanto el Yang (especialmente con moxa) como el Yin y la Sangre (con aguja).'
      },
      {
        title: 'Tonifica el Yuan Qi · raíz del Yang y la esencia',
        text: 'Su función capital es nutrir el Qi Original (Yuan Qi), el Yang del Riñón y la esencia (Jing). Punto fundamental en todo estado de agotamiento, debilidad constitucional y deficiencia de Yang: cansancio profundo, frío, impotencia, emisión seminal, infertilidad y envejecimiento prematuro (combinar con E-36 o DU-4).'
      },
      {
        title: 'Rescata el Yang colapsado · reanimación',
        text: 'Junto con Ren-6 y Ren-8, con moxibustión abundante es uno de los puntos clave para «devolver el Yang y rescatar del colapso»: extremidades frías, pulso desvanecido, sudor frío, shock. Consolida la vitalidad cuando la vida se apaga.'
      },
      {
        title: 'Beneficia el útero · regula la menstruación',
        text: 'Punto principal del bajo vientre para los trastornos ginecológicos por deficiencia y frío: menstruación irregular, dismenorrea, amenorrea, leucorrea, infertilidad y sangrado uterino. Nutre el Chong y el Ren (combinar con B-6). Precaución: vaciar la vejiga antes de punzar y contraindicado punzar en el embarazo.'
      },
      {
        title: 'Regula el Jiao Inferior · micción y deposición',
        text: 'Beneficia la Vejiga y los intestinos: incontinencia o retención de orina, enuresis, micción frecuente, diarrea crónica y dolor por frío en el bajo vientre.'
      },
      {
        title: 'Diferencial clínico · Ren-4 vs. V-27, Ren-6 y Ren-3',
        text: 'Elige Ren-4 para reconstruir la raíz (Yuan Qi, Yang/Yin de Riñón, Jing, útero y colapso de Yang); frente a V-27 (Shu Dorsal del ID, más específico para drenar Humedad-Calor urinaria/intestinal y dolor sacro; combinables como pareja Shu-Mu V-27 + Ren-4), Ren-6 (más enfocado en mover y tonificar el Qi del bajo vientre y el estancamiento) y Ren-3 (Mu de la Vejiga, primera elección en exceso o Humedad-Calor aguda de la vejiga).'
      }
    ]
  },

  'Ren-3': {
    name: 'Zhōngjí',
    spanish: 'Cúspide Central',
    chinese: '中極',
    clinicalKey: '<b>Mu-Frontal de la Vejiga</b>. Punto principal para <em>regular la Vejiga y la micción</em>, beneficiar el Jiao Inferior y tratar los trastornos del útero. Reunión de los tres canales yin de la pierna con el Ren Mai.',
    locationSteps: [
      'Localizar el <b>ombligo</b> y el <b>borde superior de la sínfisis púbica</b> (5 cun de distancia).',
      'Zhōngjí está a <b>4 cun por debajo del ombligo</b> — es decir, <b>1 cun por encima del pubis</b>.',
      'Se aloja en la línea media anterior, en el bajo vientre (1 cun bajo Ren-4).'
    ],
    indications: [
      'Retención o incontinencia urinaria, disuria',
      'Micción frecuente, dolorosa o turbia (Humedad-Calor)',
      'Menstruación irregular, dismenorrea, amenorrea',
      'Leucorrea, prurito y dolor genital',
      'Impotencia, emisión seminal, infertilidad',
      'Dolor por frío en el bajo vientre'
    ],
    technique: {
      depth: '0,8–1,2 cun perpendicular',
      direction: 'Perpendicular (vaciar la vejiga antes de punzar)',
      moxa: 'Permitida',
      deqi: 'Distensión irradiada hacia los genitales'
    },
    combinations: [
      { points: ['Ren-3', 'B-6'], use: 'Retención urinaria, trastornos genitourinarios' },
      { points: ['Ren-3', 'V-28'], use: 'Pareja Mu + Shu de la Vejiga' },
      { points: ['Ren-3', 'B-9'], use: 'Disuria por Humedad-Calor del Jiao Inferior' }
    ],
    clinicalNote: '<b>Contraindicado punzar profundo en el embarazo.</b> Como Mu de la Vejiga, es el punto de elección para casi cualquier trastorno de la micción —tanto retención como incontinencia— y, junto con Ren-4, para la regulación del útero.',
    nameOrigin: {
      chars: [
        { char: '中', pinyin: 'zhōng', meaning: 'centro, medio' },
        { char: '極', pinyin: 'jí', meaning: 'extremo, cúspide, polo supremo' }
      ],
      explanation: 'Jí (極) es el «polo» o punto extremo —como en Tài Jí, el «Supremo Último». El nombre sitúa al punto en el centro del cuerpo en sentido vertical: para algunos comentaristas, Zhōngjí marca el punto medio exacto de la estatura humana. Como Mu-Frontal de la Vejiga en el corazón del bajo vientre, es el «polo central» que gobierna las aguas y la reproducción en el Jiao Inferior.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Mu de la Vejiga (募)', 'Reunión de los 3 Yin del pie'],
    location:
      'En la línea media anterior, 4 cun por debajo del ombligo, 1 cun por encima de la sínfisis púbica.',
    functions: [
      {
        title: 'Mu de la Vejiga · ubicación y contraste con Ren-4',
        text: 'Deadman subraya la clave anatómica que distingue a ambos puntos vecinos: situado 1 cun sobre el pubis, directamente sobre el fondo vesical, Ren-3 predomina en cuadros de exceso, Humedad-Calor y estancamiento del Jiao Inferior (mientras Ren-4, 1 cun más arriba en el Dan Tian inferior, predomina en deficiencia y consolidación del Yuan Qi). Además, al reunirse aquí los tres canales Yin de la pierna con el Ren Mai, proyecta su acción a la vez sobre la Vejiga y el aparato reproductor.'
      },
      {
        title: 'Regula la micción · transformación del qi vesical',
        text: 'Como punto de Alarma de la Vejiga, es el punto principal para regular su función de transformación del qi y la micción. Indicado tanto en retención urinaria como en incontinencia, enuresis, micción frecuente o difícil (excelente combinado con B-6 o en pareja Mu-Shu con V-28).'
      },
      {
        title: 'Aclara Humedad-Calor del Jiao Inferior',
        text: 'Drena la Humedad-Calor que se acumula en la vejiga y los genitales: orina escasa, oscura, turbia o dolorosa, disuria, infecciones urinarias, leucorrea espesa y prurito genital (combinar con B-9).'
      },
      {
        title: 'Regula el útero y el sistema genital',
        text: 'Punto importante para trastornos ginecológicos (menstruación irregular, dismenorrea, amenorrea, sangrado uterino, infertilidad y leucorrea, regulando Chong y Ren) y para la esfera reproductiva en ambos sexos (impotencia, emisión seminal, dolor genital y frío en el bajo vientre por deficiencia de Yang del Riñón). Precaución: vaciar la vejiga antes de punzar y evitar punción profunda en el embarazo.'
      },
      {
        title: 'Diferencial clínico · Ren-3 vs. V-28, Ren-4 y B-9',
        text: 'Elige Ren-3 como punto anterior de elección en exceso, Humedad-Calor o estancamiento de la Vejiga y el útero (cistitis aguda, retención urinaria, disuria, leucorrea); frente a V-28 (Shu Dorsal en S2, gran complemento desde el dorso y dolor sacro; pareja Mu-Shu Ren-3 + V-28), Ren-4 (1 cun más arriba, más tonificante de Yuan Qi, Yang/Yin de Riñón y deficiencia uterina) y B-9 (drenador distal de Humedad pura).'
      }
    ]
  },

  'VB-25': {
    name: 'Jīngmén',
    spanish: 'Puerta de la Capital',
    chinese: '京門',
    audio: 'assets/audio/points/VB-25.mp3',
    clinicalKey: '<b>Mu-Frontal del Riñón</b>. Punto principal para <em>tonificar el Riñón, regular las vías del agua</em> y fortalecer la región lumbar. Situado sobre el canal de la Vesícula Biliar.',
    locationSteps: [
      'Pedir al paciente que se recueste de lado.',
      'Palpar el <b>extremo libre de la 12.ª costilla</b> (la costilla flotante más baja, en el flanco posterior).',
      'El punto se aloja <b>justo bajo el extremo libre</b> de esa costilla.',
      'Referencia: queda más posterior y más bajo que H-13 (Mu del Bazo, en la 11.ª costilla).'
    ],
    indications: [
      'Lumbago, dolor y debilidad lumbar',
      'Edema, retención de líquidos, disuria',
      'Distensión abdominal, borborigmos, diarrea',
      'Dolor en el flanco y el hipocondrio',
      'Cálculos renales, dolor en el costado',
      'Deficiencia de Yang del Riñón con frío'
    ],
    technique: {
      depth: '0,5–0,8 cun oblicua',
      direction: 'Oblicua (cuidado: el riñón está debajo)',
      moxa: 'Permitida (útil en deficiencia de Yang)',
      deqi: 'Distensión local en el flanco'
    },
    combinations: [
      { points: ['VB-25', 'V-23'], use: 'Pareja Mu + Shu del Riñón, lumbago' },
      { points: ['VB-25', 'Ren-4'], use: 'Tonificar el Yang del Riñón' },
      { points: ['VB-25', 'B-9'], use: 'Edema por deficiencia de Riñón' }
    ],
    clinicalNote: '<b>Precaución</b>: la punción profunda bajo la 12.ª costilla arriesga el riñón — punzar oblicuo y superficial. Como Mu del Riñón, refleja el estado del órgano: su sensibilidad orienta el diagnóstico de deficiencia renal y de retención de líquidos.',
    nameOrigin: {
      chars: [
        { char: '京', pinyin: 'jīng', meaning: 'capital, metrópoli, gran ciudad' },
        { char: '門', pinyin: 'mén', meaning: 'puerta' }
      ],
      explanation: 'Jīng (京) significa «capital» — la ciudad principal del reino. El Riñón es la raíz del Yin y el Yang del cuerpo, almacén de la esencia y «sede» de la vitalidad. Como Mu-Frontal del Riñón, Jīngmén es la «Puerta de la Capital»: el portal de acceso a la residencia más esencial del organismo, donde se gobierna el agua y se custodia el Qi original.'
    },
    meridian: 'Vesícula Biliar',
    element: '—',
    types: ['Mu del Riñón (募)'],
    location:
      'En la cara lateral del abdomen, justo bajo el extremo libre de la 12.ª costilla.',
    functions: [
      {
        title: 'Mu del Riñón sobre la Vesícula Biliar · flanco y agua',
        text: 'Deadman ilumina su singular ubicación anatómica: el Mu-Frontal del Riñón reside sobre el canal de la Vesícula Biliar, en el extremo libre de la 12.ª costilla y directamente sobre el riñón. Eso une el metabolismo del agua del Riñón con el libre flujo lateral del Qi del costado (Shaoyang), explicando su especial eficacia en cólico renal, cálculos, edema y dolor del flanco. Precaución: punción oblicua y superficial (0,5–0,8 cun) para evitar el riñón.'
      },
      {
        title: 'Tonifica y regula el Riñón · región lumbar',
        text: 'Como punto de Alarma del Riñón, fortalece su qi y su Yang. Indicado en lumbago y debilidad lumbar (especialmente sordo, crónico, con sensación de frío; pareja Mu-Shu con V-23 o con Ren-4), frío en la región renal, agotamiento, deficiencia constitucional con frío y dolor del flanco y el hipocondrio.'
      },
      {
        title: 'Regula las vías del agua · trata el edema',
        text: 'El Riñón gobierna el agua; VB-25 estimula la transformación y eliminación de líquidos. Útil en edema (combinar con B-9), retención de líquidos, disuria, cálculos renales y distensión abdominal por acumulación de agua.'
      },
      {
        title: 'Armoniza el Jiao Medio e Inferior',
        text: 'Regula la relación entre el Riñón y los intestinos: distensión abdominal, borborigmos y diarrea, especialmente la diarrea matutina por deficiencia de Yang del Riñón.'
      },
      {
        title: 'Diferencial clínico · VB-25 vs. V-23, H-13 y Ren-4',
        text: 'Elige VB-25 (Mu lateral en 12.ª costilla) cuando la patología renal cursa con retención de líquidos o edema, dolor de flanco/cálculos renales o diarrea matutina con frío lumbar; frente a V-23 (Shu Dorsal en L2, tónico más completo del Yin, Yang, Jing y oídos; pareja Mu-Shu VB-25 + V-23), H-13 (11.ª costilla, Mu del Bazo centrado en Hígado-Bazo) y Ren-4 (gran tónico anterior del Yuan Qi y el útero).'
      }
    ]
  },

  'Ren-17': {
    name: 'Shānzhōng',
    spanish: 'Centro del Pecho',
    chinese: '膻中',
    clinicalKey: '<b>Mu-Frontal del Pericardio</b>, <b>Hui-Reunión del Qi</b> y punto del <em>Mar de Qi superior</em>. Punto cardinal para <em>regular el qi del pecho, tonificar el Qi Ancestral (Zong Qi)</em> y abrir el tórax.',
    locationSteps: [
      'Localizar la línea media del <b>esternón</b>.',
      'Identificar el <b>4.º espacio intercostal</b> — en el varón, al nivel de los pezones.',
      'El punto se aloja en la línea media esternal, <b>al nivel del 4.º espacio intercostal</b>.'
    ],
    indications: [
      'Opresión y dolor en el pecho, angina',
      'Tos, asma, disnea, sibilancias',
      'Palpitaciones, ansiedad',
      'Insuficiente producción de leche, mastitis',
      'Hipo, náuseas, reflujo (qi rebelde)',
      'Sensación de nudo en la garganta (qi estancado)'
    ],
    technique: {
      depth: '0,3–0,5 cun transversa',
      direction: 'Transversa/subcutánea sobre el esternón (no perpendicular)',
      moxa: 'Permitida',
      deqi: 'Distensión local en el pecho'
    },
    combinations: [
      { points: ['Ren-17', 'P-7'], use: 'Tos y asma, regular el qi del Pulmón' },
      { points: ['Ren-17', 'Pc-6'], use: 'Opresión torácica, ansiedad, palpitaciones' },
      { points: ['Ren-17', 'ID-1'], use: 'Insuficiencia de leche materna' }
    ],
    clinicalNote: 'Triple jerarquía: <b>Mu del Pericardio</b>, <b>Hui-Reunión del Qi</b> (trata todo trastorno del qi, en especial del pecho) y <b>Mar de Qi superior</b>. Punzar siempre transverso sobre el esternón. Punto maestro para «el qi que no circula» en el tórax.',
    nameOrigin: {
      chars: [
        { char: '膻', pinyin: 'shān', meaning: 'centro del pecho, entre los senos' },
        { char: '中', pinyin: 'zhōng', meaning: 'centro, medio' }
      ],
      explanation: 'El carácter 膻 designa específicamente la región central del pecho, entre las mamas. El nombre «Centro del Pecho» localiza el punto en el corazón del tórax, donde se reúne el qi de la respiración y la circulación. Como Hui-Reunión del Qi y Mar de Qi superior, Shānzhōng es el punto donde el Zong Qi (Qi Ancestral, formado por el aire del Pulmón y el qi de los alimentos) se concentra antes de animar el latido y la respiración.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Mu del Pericardio (募)', 'Hui-Reunión del Qi (会)', 'Mar de Qi'],
    location:
      'En la línea media del esternón, al nivel del 4.º espacio intercostal (entre los pezones en el varón).',
    functions: [
      {
        title: 'Mu del Pericardio · Hui del Qi · encrucijada del mediastino',
        text: 'Deadman explica su alcance excepcional por su ubicación en el 4.º espacio intercostal sobre el mediastino y el pericardio: aquí se reúne el Zong Qi (Qi Ancestral) que impulsa simultáneamente la respiración pulmonar y el latido cardíaco. Como Hui-Reunión del Qi y Mar de Qi superior, es el punto maestro para regular y movilizar el qi, en especial el del tórax: opresión, plenitud, angina y dolor del pecho, y cualquier patrón de estancamiento de qi torácico. Punción siempre transversa/subcutánea sobre el esternón.'
      },
      {
        title: 'Tonifica el Zong Qi · desciende el qi rebelde del Pulmón',
        text: 'Refuerza el Qi Ancestral que sostiene la respiración y el latido, y hace descender el qi del Pulmón contracorriente: tos, asma, disnea y sibilancias (excelente con P-7). Punto importante en debilidad respiratoria y voz débil.'
      },
      {
        title: 'Calma el pecho · desciende el qi rebelde gástrico',
        text: 'Como punto de Alarma del Pericardio, beneficia al Corazón y calma palpitaciones y ansiedad (combinar con Pc-6). También hace descender el qi rebelde del Estómago que asciende al pecho: hipo, náuseas, reflujo y sensación de nudo en la garganta por qi estancado.'
      },
      {
        title: 'Beneficia las mamas · favorece la lactancia',
        text: 'Punto local de elección para los trastornos del pecho: insuficiente producción de leche (combinar con ID-1), distensión y dolor mamario y mastitis, al movilizar el qi estancado en la región torácica.'
      },
      {
        title: 'Diferencial clínico · Ren-17 vs. V-14, Ren-14 y Pc-6',
        text: 'Elige Ren-17 como eje anterior del tórax cuando predomina estancamiento o vacío de Qi en el pecho (opresión torácica, asma/disnea, nudo en la garganta, lactancia); frente a V-14 (Shu Dorsal del Pericardio en T4; pareja Mu-Shu Ren-17 + V-14), Ren-14 (Mu del Corazón más abajo, centrado en Flema-Shen y epigastrio) y Pc-6 (gran regulador distal del pecho y antiemético).'
      }
    ]
  },

  'Ren-5': {
    name: 'Shímén',
    spanish: 'Puerta de Piedra',
    chinese: '石門',
    clinicalKey: '<b>Mu-Frontal del San Jiao (Triple Calentador)</b>. Punto para <em>regular el Jiao Inferior y las vías del agua</em>, tratar el edema y los trastornos urinarios. Históricamente señalado como punto de cautela en la mujer.',
    locationSteps: [
      'Localizar el <b>ombligo</b> y la sínfisis púbica.',
      'Shímén está a <b>2 cun por debajo del ombligo</b>.',
      'Se aloja en la línea media anterior (1 cun bajo Ren-6, 1 cun sobre Ren-4).'
    ],
    indications: [
      'Edema, ascitis, retención de líquidos',
      'Retención o goteo de orina, disuria',
      'Diarrea, dolor abdominal por frío',
      'Hernia, dolor en el bajo vientre',
      'Sangrado uterino, leucorrea',
      'Deficiencia de Yang del Jiao Inferior'
    ],
    technique: {
      depth: '0,8–1,2 cun perpendicular',
      direction: 'Perpendicular (vaciar la vejiga antes de punzar)',
      moxa: 'Permitida',
      deqi: 'Distensión en el bajo vientre'
    },
    combinations: [
      { points: ['Ren-5', 'B-9'], use: 'Edema y retención de líquidos' },
      { points: ['Ren-5', 'Ren-9'], use: 'Regular las aguas del Jiao Inferior' },
      { points: ['Ren-5', 'E-28'], use: 'Retención urinaria, disuria' }
    ],
    clinicalNote: 'Clásicamente se advierte que la <b>moxa o punción en la mujer</b> puede afectar la fertilidad —de ahí su fama y su nombre «Puerta de Piedra» (esterilidad). En la práctica moderna se usa con cautela; muchos prefieren Ren-4 o Ren-6 para tonificar. Como Mu del San Jiao, regula la circulación de líquidos.',
    nameOrigin: {
      chars: [
        { char: '石', pinyin: 'shí', meaning: 'piedra' },
        { char: '門', pinyin: 'mén', meaning: 'puerta' }
      ],
      explanation: 'La «Puerta de Piedra» alude a la tradición clásica según la cual la estimulación de este punto en la mujer podía «cerrar» el útero como una piedra, causando esterilidad (una mujer estéril se llamaba «mujer de piedra», shí nǚ). El nombre es a la vez una descripción de su acción histórica y una advertencia. Como Mu del San Jiao en el bajo vientre, gobierna las aguas y el qi del Jiao Inferior.'
    },
    meridian: 'Ren Mai',
    element: '—',
    types: ['Mu del San Jiao (募)'],
    location:
      'En la línea media anterior, 2 cun por debajo del ombligo.',
    functions: [
      {
        title: 'Mu del San Jiao · vías del agua en el Jiao Inferior',
        text: 'Deadman sitúa su acción a partir de su posición exacta a 2 cun bajo el ombligo (entre Ren-6 y Ren-4): como punto de Alarma anterior del San Jiao —el «funcionario de las vías del agua»—, gobierna el drenaje y la transformación de los líquidos en el Jiao Inferior. Indicado en edema, ascitis, retención de líquidos y distensión abdominal por acumulación de agua (excelente combinado con B-9 y Ren-9).'
      },
      {
        title: 'Regula el Jiao Inferior · micción y deposición',
        text: 'Beneficia la vejiga y los intestinos: retención o goteo de orina, disuria (con E-28), diarrea, hernia y dolor abdominal por frío y deficiencia de Yang en el bajo vientre.'
      },
      {
        title: 'Trastornos del útero · cautela clásica («Puerta de Piedra»)',
        text: 'Históricamente empleado en sangrado uterino, leucorrea y masas del bajo vientre. Por la advertencia clásica sobre la fertilidad femenina («mujer de piedra»), muchos terapeutas eligen puntos vecinos (Ren-4, Ren-6) cuando se busca tonificar sin riesgo.'
      },
      {
        title: 'Diferencial clínico · Ren-5 vs. V-22, Ren-9 y Ren-4',
        text: 'Elige Ren-5 para drenar estancamiento de agua y frío en el Jiao Inferior (edema, ascitis, retención urinaria, hernia) respetando la cautela clásica en mujeres en edad fértil; frente a V-22 (Shu Dorsal del San Jiao en L1, seguro en cualquier paciente y útil con lumbago; pareja Mu-Shu Ren-5 + V-22), Ren-9 (sobre el ombligo, líder anterior seguro para edema) y Ren-4 (1 cun abajo, preferido para tonificar Yuan Qi y útero).'
      }
    ]
  },

  'VB-24': {
    name: 'Rìyuè',
    spanish: 'Sol y Luna',
    chinese: '日月',
    audio: 'assets/audio/points/VB-24.mp3',
    clinicalKey: '<b>Mu-Frontal de la Vesícula Biliar</b>. Punto principal para <em>resolver la Humedad-Calor del Hígado y la Vesícula</em>, tratar la ictericia y armonizar el Jiao Medio. Situado sobre el canal de la VB.',
    locationSteps: [
      'Localizar el <b>pezón</b> (en el varón) y descender por la línea mamilar.',
      'Contar los espacios intercostales: el punto está en el <b>7.º espacio intercostal</b>.',
      'Se aloja directamente <b>bajo el pezón</b>, un espacio por debajo de H-14 (Mu del Hígado, 6.º espacio).'
    ],
    indications: [
      'Ictericia, sabor amargo en la boca',
      'Dolor en hipocondrio y costados',
      'Distensión epigástrica, regurgitación ácida',
      'Náuseas, vómitos, hipo',
      'Colecistitis, cálculos biliares',
      'Suspiros, irritabilidad (estancamiento de VB)'
    ],
    technique: {
      depth: '0,3–0,5 cun oblicua/transversa',
      direction: 'Oblicua a lo largo del intercostal (no perpendicular: pleura/hígado)',
      moxa: 'Permitida',
      deqi: 'Distensión local en el costado'
    },
    combinations: [
      { points: ['VB-24', 'V-19'], use: 'Pareja Mu + Shu de la Vesícula Biliar' },
      { points: ['VB-24', 'VB-34'], use: 'Humedad-Calor de VB, dolor en costados' },
      { points: ['VB-24', 'H-14'], use: 'Armonizar Hígado y Vesícula, ictericia' }
    ],
    clinicalNote: '<b>Precaución</b>: punto intercostal sobre el hígado/pleura — punzar oblicuo y superficial siguiendo el espacio. Como Mu de la VB, es punto clave para la <b>ictericia</b> y la Humedad-Calor hepatobiliar, junto con VB-34 y H-14.',
    nameOrigin: {
      chars: [
        { char: '日', pinyin: 'rì', meaning: 'sol' },
        { char: '月', pinyin: 'yuè', meaning: 'luna' }
      ],
      explanation: 'Sol (日, Yang) y Luna (月, Yin) juntos forman el carácter 明 míng, «claridad/brillo». La Vesícula Biliar es el «funcionario de la justicia y la decisión», y su claridad permite el discernimiento. Además, los caracteres 日 y 月 recuerdan la forma de los dos lóbulos del hígado/vesícula y evocan la alternancia de luz que rige los ciclos. Como Mu de la VB, Rìyuè es el punto donde se restaura la «claridad» del juicio y se drena la turbidez (Humedad-Calor) que la nubla.'
    },
    meridian: 'Vesícula Biliar',
    element: '—',
    types: ['Mu de la Vesícula Biliar (募)'],
    location:
      'Directamente bajo el pezón, en el 7.º espacio intercostal (un espacio por debajo de H-14).',
    functions: [
      {
        title: 'Mu de la Vesícula Biliar · «Sol y Luna» (claridad biliar)',
        text: 'Deadman explica su potencia hepatobiliar desde su ubicación exacta: en el 7.º espacio intercostal (un espacio bajo H-14), directamente sobre la vesícula y en cruce con los canales del Bazo y el Yang Wei Mai. Como punto de Alarma («Sol y Luna» = Míng, claridad), drena la Humedad-Calor acumulada en el Hígado y la Vesícula: punto principal para ictericia, sabor amargo en la boca, colecistitis y litiasis biliar (combinar con VB-34, H-14 o en pareja Mu-Shu con V-19). Precaución: punción oblicua y superficial siguiendo el espacio intercostal (pleura/hígado).'
      },
      {
        title: 'Armoniza Hígado-Vesícula y el Jiao Medio',
        text: 'Regula el qi de la VB y su relación con el Estómago/Bazo: dolor en el hipocondrio y los costados, distensión epigástrica, regurgitación ácida, náuseas, vómitos e hipo cuando la VB «invade» al Estómago.'
      },
      {
        title: 'Mueve el qi estancado de la Vesícula',
        text: 'Dispersa el estancamiento del qi de la VB que produce suspiros, irritabilidad, opresión en el costado y tensión emocional, restaurando la capacidad de «decisión» propia de la víscera.'
      },
      {
        title: 'Diferencial clínico · VB-24 vs. V-19, H-14 y VB-34',
        text: 'Elige VB-24 como punto anterior de elección en ictericia, colecistitis/cálculos biliares y regurgitación ácida por Humedad-Calor de VB; frente a V-19 (Shu Dorsal en T10; pareja Mu-Shu VB-24 + V-19), H-14 (1 espacio arriba, más centrado en estancamiento de qi hepático, mamas y estasis sanguínea costal) y VB-34 (punto distal base del canal para bilis y tendones).'
      }
    ]
  },

  'H-14': {
    name: 'Qīmén',
    spanish: 'Puerta del Ciclo',
    chinese: '期門',
    audio: 'assets/audio/points/H-14.mp3',
    clinicalKey: '<b>Mu-Frontal del Hígado</b>. Punto principal para <em>dispersar el qi estancado del Hígado, armonizar Hígado-Estómago/Bazo</em> y movilizar la sangre en el pecho e hipocondrio. Reunión con el Bazo y el Yin Wei Mai.',
    locationSteps: [
      'Localizar el <b>pezón</b> (en el varón) y descender por la línea mamilar.',
      'Contar los espacios intercostales: el punto está en el <b>6.º espacio intercostal</b>.',
      'Se aloja directamente <b>bajo el pezón</b>, un espacio por encima de VB-24 (Mu de la VB, 7.º espacio).'
    ],
    indications: [
      'Dolor y distensión en hipocondrio y costados',
      'Opresión torácica, suspiros, irritabilidad',
      'Distensión epigástrica, eructos, regurgitación',
      'Náuseas, vómitos por desarmonía Hígado-Estómago',
      'Masas en el costado, dolor mamario premenstrual',
      'Mastitis, distensión mamaria'
    ],
    technique: {
      depth: '0,3–0,5 cun oblicua/transversa',
      direction: 'Oblicua a lo largo del intercostal (no perpendicular: pleura/hígado)',
      moxa: 'Permitida',
      deqi: 'Distensión local en el costado'
    },
    combinations: [
      { points: ['H-14', 'V-18'], use: 'Pareja Mu + Shu del Hígado' },
      { points: ['H-14', 'H-3'], use: 'Dispersar el qi estancado del Hígado' },
      { points: ['H-14', 'VB-34'], use: 'Dolor en costados, estancamiento Hígado-VB' }
    ],
    clinicalNote: '<b>Precaución</b>: punto intercostal sobre el hígado/pleura — punzar oblicuo y superficial. Como Mu del Hígado, es punto clave para el <b>estancamiento de qi del Hígado</b> manifestado en el pecho, el costado y la mama, y para la desarmonía Hígado-Estómago.',
    nameOrigin: {
      chars: [
        { char: '期', pinyin: 'qī', meaning: 'ciclo, periodo, plazo fijo, cita' },
        { char: '門', pinyin: 'mén', meaning: 'puerta' }
      ],
      explanation: 'Qī (期) significa «ciclo» o «periodo señalado». H-14 es el último punto del recorrido de los doce canales: el qi que partió del Pulmón (P-1) en su ciclo diario culmina aquí, en el Hígado, antes de reiniciar el circuito. La «Puerta del Ciclo» es así el portal donde se completa y renueva la circulación del qi a través de los meridianos —y, como Mu del Hígado (órgano que regula el libre fluir), el punto donde se restablece el ritmo cuando ese flujo se estanca.'
    },
    meridian: 'Hígado',
    element: '—',
    types: ['Mu del Hígado (募)', 'Reunión con Bazo y Yin Wei Mai'],
    location:
      'Directamente bajo el pezón, en el 6.º espacio intercostal.',
    functions: [
      {
        title: 'Mu del Hígado · «Puerta del Ciclo» (cierre diario de los 12 canales)',
        text: 'Deadman resalta su ubicación en el 6.º espacio intercostal (reunión con el Bazo y el Yin Wei Mai, y último punto del ciclo diario de los 12 canales): libera el estancamiento de qi del Hígado en pecho y costado (dolor y distensión en hipocondrio, opresión torácica, suspiros, irritabilidad y tensión emocional; combinar con H-3, VB-34 o en pareja Mu-Shu con V-18). Precaución: punción oblicua y superficial siguiendo el espacio intercostal (pleura/hígado).'
      },
      {
        title: 'Armoniza Hígado y Estómago/Bazo',
        text: 'Regula la relación entre el Hígado y el Jiao Medio cuando el primero «invade» al segundo: distensión epigástrica, eructos, regurgitación ácida, náuseas, vómitos y alternancia de las deposiciones.'
      },
      {
        title: 'Moviliza la sangre · masas · «Calor en la Cámara de la Sangre»',
        text: 'El Hígado almacena la sangre; H-14 vigoriza la sangre y rompe la estasis en el pecho y el hipocondrio: masas y nódulos en el costado, dolor fijo y punzante, y secuelas de traumatismos torácicos. En el Shang Han Lun (citado por Deadman) es además el punto específico para el «Calor que entra en la Cámara de la Sangre» (Rè rù xuè shì): fiebre alternante o delirio que irrumpen durante la menstruación o el postparto.'
      },
      {
        title: 'Beneficia las mamas',
        text: 'El canal del Hígado recorre la región mamaria; punto útil para la distensión y el dolor mamario premenstrual, la mastitis y los nódulos de la mama por estancamiento de qi.'
      },
      {
        title: 'Diferencial clínico · H-14 vs. V-18, H-13 y VB-24',
        text: 'Elige H-14 cuando el estancamiento del Hígado se expresa en hipocondrio alto, reflujo o náuseas (Hígado→Estómago), congestión mamaria, masas costales o patología febril menstrual/postparto; frente a V-18 (Shu Dorsal en T9, superior para nutrir sangre del Hígado, ojos y tendones; pareja Mu-Shu H-14 + V-18), H-13 (11.ª costilla, más centrado en Hígado invadiendo Bazo con heces blandas) y VB-24 (7.º espacio, más enfocado en ictericia y cálculos biliares).'
      }
    ]
  },

  /* ====================== PUNTOS SHU DORSALES · ASENTIMIENTO (背俞) ====================== */

  'V-14': {
    name: 'Juéyīnshū',
    spanish: 'Asentimiento del Jueyin',
    chinese: '厥陰俞',
    audio: 'assets/audio/points/V-14.mp3',
    clinicalKey: '<b>Shu-Dorsal del Pericardio</b>. Punto para <em>regular el Corazón y el Pericardio, desbloquear el pecho</em> y calmar el Shen. Llamado «Shu del Jueyin» (el Pericardio es el Jueyin de la mano).',
    locationSteps: [
      'Localizar la apófisis espinosa de la <b>4.ª vértebra dorsal (T4)</b> — un nivel por debajo de V-13.',
      'Medir <b>1,5 cun lateral</b> a la línea media (mitad de la distancia al borde medial de la escápula).',
      'El punto se aloja en esa vertical, al nivel del borde inferior de la apófisis espinosa de T4.'
    ],
    indications: [
      'Dolor y opresión en el pecho (angina)',
      'Palpitaciones, ansiedad',
      'Tos, disnea',
      'Náuseas, vómitos (qi rebelde)',
      'Insomnio, agitación',
      'Dolor cardiaco'
    ],
    technique: {
      depth: '0,5–0,8 cun oblicua hacia la columna',
      direction: 'Oblicua medial (no perpendicular profunda: neumotórax)',
      moxa: 'Permitida',
      deqi: 'Distensión local irradiada al tórax'
    },
    combinations: [
      { points: ['V-14', 'Ren-17'], use: 'Pareja Shu + Mu del Pericardio, opresión torácica' },
      { points: ['V-14', 'V-15'], use: 'Regular el Corazón, palpitaciones' },
      { points: ['V-14', 'Pc-6'], use: 'Ansiedad y náuseas, qi rebelde' }
    ],
    clinicalNote: '<b>Precaución</b>: punción oblicua — la región dorsal alta arriesga neumotórax. Como Shu del Pericardio (la «envoltura» protectora del Corazón), beneficia al Corazón y al pecho desde la espalda.',
    nameOrigin: {
      chars: [
        { char: '厥陰', pinyin: 'jué yīn', meaning: 'Jueyin (el «yin terminal»), nombre del Pericardio' },
        { char: '俞', pinyin: 'shū', meaning: 'transporte, asentimiento' }
      ],
      explanation: 'El Pericardio se designa en los seis niveles como Jueyin de la mano (手厥陰). Por ello su Shu dorsal no lleva el nombre del órgano («Xin Bao») sino el del nivel energético: Juéyīnshū, «el punto Shu del Jueyin». Es la puerta posterior por la que se regula el qi del Pericardio.'
    },
    meridian: 'Vejiga',
    element: '—',
    types: ['Shu Dorsal del Pericardio (背俞)'],
    location:
      'A 1,5 cun lateral al borde inferior de la apófisis espinosa de la 4.ª vértebra dorsal (T4).',
    functions: [
      {
        title: 'Shu del Pericardio · puente dorsal Pulmón-Corazón',
        text: 'Deadman destaca su ubicación en T4, exactamente entre V-13 (Pulmón, T3) y V-15 (Corazón, T5): esa posición convierte a V-14 en puente dorsal entre la dinámica respiratoria del Pulmón y la circulación sanguínea del Corazón/Pericardio. Como punto de Asentimiento del Pericardio, regula el Corazón y su envoltura desde la espalda: dolor y opresión torácica, palpitaciones, dolor cardiaco y angina (combinar con V-15 o en pareja Shu-Mu con Ren-17). Precaución: punción oblicua medial (0,5–0,8 cun) por riesgo de neumotórax.'
      },
      {
        title: 'Desbloquea el pecho · desciende el qi rebelde',
        text: 'Abre y moviliza el qi del tórax y hace descender el qi contracorriente: tos, disnea, náuseas y vómitos asociados a constricción del pecho (excelente con Pc-6).'
      },
      {
        title: 'Calma el Shen',
        text: 'Beneficia la mente a través del Corazón: ansiedad, agitación e insomnio, especialmente cuando coexisten con molestias torácicas.'
      },
      {
        title: 'Diferencial clínico · V-14 vs. Ren-17, V-15 y Pc-4',
        text: 'Elige V-14 desde la espalda en opresión torácica, angina, palpitaciones o tos/vómito por constricción del pecho (pareja Shu-Mu con Ren-17); frente a V-15 (en T5, superior en deficiencia crónica de sangre/yin del Corazón y trastornos profundos del Shen), Ren-17 (en el esternón, mejor para movilizar Zong Qi y lactancia) y Pc-4 (válvula distal en crisis precordial aguda).'
      }
    ]
  },

  'V-15': {
    name: 'Xīnshū',
    spanish: 'Asentimiento del Corazón',
    chinese: '心俞',
    audio: 'assets/audio/points/V-15.mp3',
    clinicalKey: '<b>Shu-Dorsal del Corazón</b>. Punto cardinal para <em>tonificar y regular el Corazón, calmar el Shen y nutrir la sangre y el yin del Corazón</em>. Trata trastornos mentales y emocionales desde el dorso.',
    locationSteps: [
      'Localizar la apófisis espinosa de la <b>5.ª vértebra dorsal (T5)</b>.',
      'Referencia: el ángulo inferior de la escápula está a la altura de T7; subir dos cuerpos vertebrales.',
      'Medir <b>1,5 cun lateral</b> a la línea media, al nivel del borde inferior de la apófisis espinosa de T5.'
    ],
    indications: [
      'Palpitaciones, ansiedad, agitación',
      'Insomnio, mala memoria, sueños excesivos',
      'Manía, retraimiento, epilepsia (Shen)',
      'Dolor y opresión en el pecho',
      'Sudores nocturnos, sudoración espontánea',
      'Tos con sangre, deficiencia de sangre del Corazón'
    ],
    technique: {
      depth: '0,5–0,8 cun oblicua hacia la columna',
      direction: 'Oblicua medial (no perpendicular profunda: neumotórax)',
      moxa: 'Permitida (con prudencia en patrones de Calor)',
      deqi: 'Distensión local irradiada al tórax'
    },
    combinations: [
      { points: ['V-15', 'Ren-14'], use: 'Pareja Shu + Mu del Corazón, calmar el Shen' },
      { points: ['V-15', 'V-44'], use: 'Trastornos del Shen, ansiedad e insomnio' },
      { points: ['V-15', 'B-6'], use: 'Nutrir sangre del Corazón, insomnio' }
    ],
    clinicalNote: '<b>Precaución</b>: punción oblicua (neumotórax). Como Shu del Corazón, es uno de los puntos dorsales más importantes para el <b>Shen</b>: regula la mente tanto en exceso (manía, agitación) como en deficiencia (insomnio, mala memoria, palpitaciones).',
    nameOrigin: {
      chars: [
        { char: '心', pinyin: 'xīn', meaning: 'corazón' },
        { char: '俞', pinyin: 'shū', meaning: 'transporte, asentimiento' }
      ],
      explanation: 'Xīnshū es, literalmente, el «punto Shu del Corazón»: el lugar del dorso por donde el qi del Corazón —emperador de los órganos y residencia del Shen— se transporta a la superficie. Presionarlo o punzarlo influye directamente sobre el soberano y su mente-espíritu.'
    },
    meridian: 'Vejiga',
    element: '—',
    types: ['Shu Dorsal del Corazón (背俞)'],
    location:
      'A 1,5 cun lateral al borde inferior de la apófisis espinosa de la 5.ª vértebra dorsal (T5).',
    functions: [
      {
        title: 'Shu Dorsal del Corazón · puerta dorsal del soberano',
        text: 'Según la fisiología clásica (Deadman), en T5 el qi del Corazón —emperador de los órganos y residencia del Shen— se infunde directamente en la espalda. Por eso V-15 actúa tanto reconstruyendo en profundidad los cuatro vacíos del Corazón (qi, sangre, yin y yang) como despejando el exceso de Fuego o Flema-Fuego que agita la mente. Su acción psicoemocional se potencia en la línea externa de la Vejiga junto con V-44 (Shéntáng) y desde el frente con la pareja Shu-Mu V-15 + Ren-14.'
      },
      {
        title: 'Calma el Shen · exceso y deficiencia',
        text: 'Punto principal del dorso para regular el Corazón y calmar la mente. Indicado en palpitaciones, ansiedad, agitación, insomnio, mala memoria, sueños excesivos y, en exceso, manía, retraimiento y epilepsia.'
      },
      {
        title: 'Nutre la sangre y el yin del Corazón',
        text: 'Tonifica el Corazón en deficiencia: palpitaciones por deficiencia de sangre (combinar con B-6), sudores nocturnos por deficiencia de yin, sudoración espontánea, tos con sangre, fatiga mental y desánimo.'
      },
      {
        title: 'Regula el pecho · vigoriza la sangre · precaución',
        text: 'Beneficia el tórax y la circulación de la sangre en el Corazón: dolor y opresión torácica, dolor cardiaco y patrones con estasis de sangre del Corazón. Precaución: punción oblicua medial (0,5–0,8 cun) por riesgo de neumotórax.'
      },
      {
        title: 'Diferencial clínico · V-15 vs. Ren-14, C-7 y V-14',
        text: 'Elige V-15 como base dorsal tanto para deficiencia crónica de sangre/yin/qi del Corazón (insomnio, sudor nocturno, memoria) como para regular el Shen en profundidad (junto con V-44 o en pareja Shu-Mu con Ren-14); frente a Ren-14 (más centrado en Flema-Fuego y eje gástrico-epigástrico), C-7 (regulador distal en la muñeca) y V-14 (Shu del Pericardio en T4, más focalizado en opresión torácica y estasis/angina del pericardio).'
      }
    ]
  },

  'V-18': {
    name: 'Gānshū',
    spanish: 'Asentimiento del Hígado',
    chinese: '肝俞',
    audio: 'assets/audio/points/V-18.mp3',
    clinicalKey: '<b>Shu-Dorsal del Hígado</b>. Punto cardinal para <em>regular el Hígado, dispersar el qi estancado, nutrir la sangre del Hígado</em> y beneficiar los ojos y los tendones. Trata trastornos de la sangre y de las emociones.',
    locationSteps: [
      'Localizar la apófisis espinosa de la <b>9.ª vértebra dorsal (T9)</b>.',
      'Referencia: el ángulo inferior de la escápula está a la altura de T7; bajar dos cuerpos vertebrales.',
      'Medir <b>1,5 cun lateral</b> a la línea media, al nivel del borde inferior de la apófisis espinosa de T9.'
    ],
    indications: [
      'Dolor en hipocondrio y costados',
      'Irritabilidad, depresión, opresión torácica',
      'Ojos rojos, visión borrosa, nictalopía',
      'Mareos, cefalea (ascenso de Yang)',
      'Trastornos menstruales (deficiencia de sangre)',
      'Ictericia, contracturas y espasmos'
    ],
    technique: {
      depth: '0,5–0,8 cun oblicua hacia la columna',
      direction: 'Oblicua medial (no perpendicular profunda: hígado/pleura)',
      moxa: 'Permitida',
      deqi: 'Distensión local irradiada al costado'
    },
    combinations: [
      { points: ['V-18', 'H-14'], use: 'Pareja Shu + Mu del Hígado' },
      { points: ['V-18', 'V-23'], use: 'Nutrir sangre/yin de Hígado y Riñón, ojos' },
      { points: ['V-18', 'V-19'], use: 'Drenar Humedad-Calor de Hígado-VB, ictericia' }
    ],
    clinicalNote: '<b>Precaución</b>: punción oblicua en la región dorsal baja (hígado a la derecha). Como Shu del Hígado, trata tanto exceso (estancamiento de qi, ascenso de Yang, Humedad-Calor) como deficiencia (sangre del Hígado, ojos, tendones).',
    nameOrigin: {
      chars: [
        { char: '肝', pinyin: 'gān', meaning: 'hígado' },
        { char: '俞', pinyin: 'shū', meaning: 'transporte, asentimiento' }
      ],
      explanation: 'Gānshū es el «punto Shu del Hígado»: la puerta dorsal por la que el qi del Hígado —general de los ejércitos, encargado del libre fluir y del almacenamiento de la sangre— se transporta a la superficie de la espalda y puede ser regulado.'
    },
    meridian: 'Vejiga',
    element: '—',
    types: ['Shu Dorsal del Hígado (背俞)'],
    location:
      'A 1,5 cun lateral al borde inferior de la apófisis espinosa de la 9.ª vértebra dorsal (T9).',
    functions: [
      {
        title: 'Shu Dorsal del Hígado · equilibrio de exceso y vacío',
        text: 'Deadman sintetiza el valor único de V-18 (en T9): es el gran punto dorsal capaz de regular a la vez los patrones de exceso del Hígado (estancamiento de qi, ascenso de Yang, Humedad-Calor) y los patrones de vacío (deficiencia de sangre hepática que nutre ojos, tendones y útero). Dispersa el qi estancado en hipocondrio y costados, opresión torácica, suspiros, irritabilidad y depresión (pareja Shu-Mu con H-14). Precaución: punción oblicua medial (0,5–0,8 cun) por proximidad de hígado y pleura.'
      },
      {
        title: 'Nutre la sangre del Hígado · beneficia los ojos',
        text: 'El Hígado «se abre en los ojos» y almacena la sangre. V-18 nutre la sangre del Hígado (potenciado con V-23) y trata visión borrosa, ojos secos o rojos, ceguera nocturna (nictalopía) y lagrimeo, así como mareos, cefalea por ascenso de Yang y trastornos menstruales por deficiencia de sangre.'
      },
      {
        title: 'Beneficia los tendones · drena Humedad-Calor',
        text: 'Relaja los tendones (gobernados por el Hígado) en contracturas y espasmos, y drena la Humedad-Calor de Hígado y VB en la ictericia y los patrones hepatobiliares (combinar con V-19).'
      },
      {
        title: 'Diferencial clínico · V-18 vs. H-14, V-19 y H-3',
        text: 'V-18 es el gran punto dorsal integral del Hígado, insustituible cuando además del estancamiento hay deficiencia de sangre hepática (ojos, nictalopía, menstruación escasa) o contracturas tendinosas (potenciado con V-23); frente a H-14 (Mu anterior, mejor en congestión mamaria y Hígado→Estómago; pareja Shu-Mu V-18 + H-14), V-19 (en T10, más específico de bilis y fiebres Shaoyang) y H-3 (regulador distal en el pie).'
      }
    ]
  },

  'V-19': {
    name: 'Dǎnshū',
    spanish: 'Asentimiento de la Vesícula Biliar',
    chinese: '膽俞',
    audio: 'assets/audio/points/V-19.mp3',
    clinicalKey: '<b>Shu-Dorsal de la Vesícula Biliar</b>. Punto para <em>resolver la Humedad-Calor de Hígado y Vesícula, armonizar el Shaoyang</em> y tratar la ictericia desde el dorso.',
    locationSteps: [
      'Localizar la apófisis espinosa de la <b>10.ª vértebra dorsal (T10)</b> — un nivel bajo V-18.',
      'Medir <b>1,5 cun lateral</b> a la línea media.',
      'El punto se aloja en esa vertical, al nivel del borde inferior de la apófisis espinosa de T10.'
    ],
    indications: [
      'Ictericia, sabor amargo en la boca',
      'Dolor en hipocondrio y costados',
      'Plenitud torácica, regurgitación ácida',
      'Fiebres alternas (patrón Shaoyang)',
      'Colecistitis, cálculos biliares',
      'Garganta seca, dolor de garganta'
    ],
    technique: {
      depth: '0,5–0,8 cun oblicua hacia la columna',
      direction: 'Oblicua medial (no perpendicular profunda)',
      moxa: 'Permitida',
      deqi: 'Distensión local en el costado'
    },
    combinations: [
      { points: ['V-19', 'VB-24'], use: 'Pareja Shu + Mu de la Vesícula Biliar' },
      { points: ['V-19', 'V-18'], use: 'Humedad-Calor de Hígado-VB, ictericia' },
      { points: ['V-19', 'VB-34'], use: 'Patología biliar, dolor en costados' }
    ],
    clinicalNote: '<b>Precaución</b>: punción oblicua. Como Shu de la VB, junto con V-18, VB-24 y VB-34 forma el núcleo de puntos para la <b>Humedad-Calor hepatobiliar</b> y la ictericia.',
    nameOrigin: {
      chars: [
        { char: '膽', pinyin: 'dǎn', meaning: 'vesícula biliar' },
        { char: '俞', pinyin: 'shū', meaning: 'transporte, asentimiento' }
      ],
      explanation: 'Dǎnshū es el «punto Shu de la Vesícula Biliar»: la puerta dorsal por la que se transporta y regula el qi de la víscera encargada de la decisión y el coraje, y por la que se drena la turbidez (Humedad-Calor) que la afecta.'
    },
    meridian: 'Vejiga',
    element: '—',
    types: ['Shu Dorsal de la Vesícula Biliar (背俞)'],
    location:
      'A 1,5 cun lateral al borde inferior de la apófisis espinosa de la 10.ª vértebra dorsal (T10).',
    functions: [
      {
        title: 'Shu de la VB · enlace dorsal Hígado ↔ Jiao Medio',
        text: 'Deadman resalta su ubicación en T10, exactamente entre V-18 (Hígado, T9) y V-20 (Bazo, T11): un puente dorsal que vincula la función hepatobiliar con el Jiao Medio. Regula la Vesícula Biliar desde el dorso y drena la Humedad-Calor de Hígado y VB: ictericia, sabor amargo, plenitud y dolor en el hipocondrio, colecistitis y litiasis (combinar con V-18, VB-34 o en pareja Shu-Mu con VB-24). Precaución: punción oblicua medial (0,5–0,8 cun).'
      },
      {
        title: 'Armoniza el Shaoyang',
        text: 'Trata el patrón Shaoyang con fiebres alternas, opresión en el costado, boca amarga y garganta seca, regulando el «pivote» entre el exterior y el interior.'
      },
      {
        title: 'Beneficia el Jiao Medio',
        text: 'Cuando la VB invade al Estómago: regurgitación ácida, náuseas y distensión epigástrica.'
      },
      {
        title: 'Diferencial clínico · V-19 vs. VB-24, V-18 y VB-34',
        text: 'V-19 es el pilar dorsal para Humedad-Calor biliar (ictericia, cálculos) y síndrome Shaoyang con fiebres alternas (pareja Shu-Mu con VB-24); frente a V-18 (en T9, más enfocado en nutrir sangre del Hígado, ojos y tendones), VB-24 (en el costal anterior) y VB-34 (distal en la pierna).'
      }
    ]
  },

  'V-20': {
    name: 'Píshū',
    spanish: 'Asentimiento del Bazo',
    chinese: '脾俞',
    audio: 'assets/audio/points/V-20.mp3',
    clinicalKey: '<b>Shu-Dorsal del Bazo</b>. Punto cardinal para <em>tonificar el Bazo y el Estómago, resolver la Humedad y nutrir la sangre</em>. Uno de los puntos más importantes para el Jiao Medio y la deficiencia de qi.',
    locationSteps: [
      'Localizar la apófisis espinosa de la <b>11.ª vértebra dorsal (T11)</b>.',
      'Medir <b>1,5 cun lateral</b> a la línea media.',
      'El punto se aloja en esa vertical, al nivel del borde inferior de la apófisis espinosa de T11.'
    ],
    indications: [
      'Falta de apetito, distensión, indigestión',
      'Diarrea, heces blandas, cansancio',
      'Edema, Humedad y Flema (pesadez)',
      'Sangrado por deficiencia (el Bazo controla la sangre)',
      'Deficiencia de sangre (palidez, mareo)',
      'Prolapsos por hundimiento del qi'
    ],
    technique: {
      depth: '0,5–0,8 cun oblicua hacia la columna',
      direction: 'Oblicua medial',
      moxa: '<em>Muy recomendada</em> (tonifica y calienta el Bazo)',
      deqi: 'Distensión local'
    },
    combinations: [
      { points: ['V-20', 'V-21'], use: 'Tonificar Bazo-Estómago, debilidad digestiva' },
      { points: ['V-20', 'E-36'], use: 'Reforzar el qi y la sangre, fatiga' },
      { points: ['V-20', 'V-23'], use: 'Tonificar el Yang de Bazo y Riñón, edema/diarrea' }
    ],
    clinicalNote: 'Como Shu del Bazo, es punto fundamental para <b>tonificar la fuente del qi y la sangre postnatales</b>. La moxibustión es especialmente eficaz en deficiencia de Yang del Bazo con frío, Humedad y heces blandas.',
    nameOrigin: {
      chars: [
        { char: '脾', pinyin: 'pí', meaning: 'bazo' },
        { char: '俞', pinyin: 'shū', meaning: 'transporte, asentimiento' }
      ],
      explanation: 'Píshū es el «punto Shu del Bazo»: la puerta dorsal por la que se transporta y refuerza el qi del Bazo, ministro de los graneros y raíz del qi postnatal que transforma los alimentos en energía y sangre.'
    },
    meridian: 'Vejiga',
    element: '—',
    types: ['Shu Dorsal del Bazo (背俞)'],
    location:
      'A 1,5 cun lateral al borde inferior de la apófisis espinosa de la 11.ª vértebra dorsal (T11).',
    functions: [
      {
        title: 'Shu Dorsal del Bazo · raíz dorsal del Qi Postnatal',
        text: 'Según la fisiología clásica (Deadman), los puntos Shu Dorsales son los lugares donde el qi del órgano se infunde directamente en la espalda (T11 en el caso del Bazo). Al pertenecer a la zona Yang del cuerpo, resultan especialmente eficaces para patrones crónicos y de deficiencia de los Zang, y responden extraordinariamente bien a la moxibustión para calentar y reconstruir el Bazo.'
      },
      {
        title: 'Tonifica el Jiao Medio · transformación y transporte',
        text: 'Punto principal del dorso para fortalecer el Bazo y el Estómago y su función de transformación y transporte: falta de apetito, distensión, indigestión, diarrea, heces blandas y cansancio. Combinaciones cardinales: con V-21 (pareja dorsal Bazo-Estómago), con E-36 (reforzar el qi y la sangre en fatiga) y con V-23 (tonificar el Yang de Bazo y Riñón en diarrea crónica, frío y edema).'
      },
      {
        title: 'Resuelve Humedad y Flema desde la raíz',
        text: 'Al reactivar la capacidad del Bazo para transformar y transportar los fluidos, elimina la fuente misma que origina la Humedad y la Flema: edema, pesadez corporal, mucosidad, heces pastosas y sensación de plenitud.'
      },
      {
        title: 'Nutre la sangre · controla la sangre',
        text: 'El Bazo cumple una doble función sobre la sangre: la produce a partir del Gu Qi de los alimentos y la «contiene» dentro de los vasos. V-20 trata tanto la deficiencia de sangre (palidez, mareo, reglas escasas) como las hemorragias crónicas por deficiencia del Bazo incapaz de retenerla.'
      },
      {
        title: 'Sostiene y eleva el qi · trata prolapsos',
        text: 'El Bazo gobierna el ascenso de lo puro y sostiene los órganos en su lugar; V-20 es pilar para el hundimiento del qi: prolapsos de órganos, hemorroides y sensación de peso por debilidad.'
      },
      {
        title: 'Diferencial clínico · V-20 vs. H-13, B-3 y V-21',
        text: 'Elige V-20 en deficiencia crónica de Qi, Yang o Sangre del Bazo, hundimiento/prolapsos y Humedad por vacío (especialmente con moxa); frente a H-13 (Mu frontal, mejor en exceso, masas abdominales e invasión Hígado→Bazo; combinables como pareja Shu-Mu V-20 + H-13), B-3 (Yuán-Fuente distal del canal) y V-21 (Shu Dorsal del Estómago en T12, centrado en recepción gástrica, dolor epigástrico y descenso de náuseas/regurgitación).'
      }
    ]
  },

  'V-21': {
    name: 'Wèishū',
    spanish: 'Asentimiento del Estómago',
    chinese: '胃俞',
    audio: 'assets/audio/points/V-21.mp3',
    clinicalKey: '<b>Shu-Dorsal del Estómago</b>. Punto para <em>armonizar el Estómago, tonificar el Jiao Medio y resolver la Humedad</em>. Junto con V-20 forma la pareja dorsal para la digestión.',
    locationSteps: [
      'Localizar la apófisis espinosa de la <b>12.ª vértebra dorsal (T12)</b> — un nivel bajo V-20.',
      'Medir <b>1,5 cun lateral</b> a la línea media.',
      'El punto se aloja en esa vertical, al nivel del borde inferior de la apófisis espinosa de T12.'
    ],
    indications: [
      'Dolor y distensión epigástrica',
      'Náuseas, vómitos, regurgitación',
      'Indigestión, falta de apetito',
      'Borborigmos, diarrea',
      'Debilidad digestiva con cansancio',
      'Dolor dorsal a la altura epigástrica'
    ],
    technique: {
      depth: '0,5–0,8 cun oblicua hacia la columna',
      direction: 'Oblicua medial',
      moxa: 'Recomendada (calienta y tonifica el Estómago)',
      deqi: 'Distensión local'
    },
    combinations: [
      { points: ['V-21', 'Ren-12'], use: 'Pareja Shu + Mu del Estómago' },
      { points: ['V-21', 'V-20'], use: 'Tonificar Bazo-Estómago, debilidad digestiva' },
      { points: ['V-21', 'E-36'], use: 'Armonizar el Estómago, náuseas y dolor' }
    ],
    clinicalNote: 'Como Shu del Estómago, regula la víscera desde el dorso y, junto con V-20 (Bazo), constituye la base del tratamiento de la <b>debilidad del Jiao Medio</b>.',
    nameOrigin: {
      chars: [
        { char: '胃', pinyin: 'wèi', meaning: 'estómago' },
        { char: '俞', pinyin: 'shū', meaning: 'transporte, asentimiento' }
      ],
      explanation: 'Wèishū es el «punto Shu del Estómago»: la puerta dorsal por la que se transporta y armoniza el qi del Estómago, «mar de los alimentos y bebidas» y origen, junto con el Bazo, del qi postnatal.'
    },
    meridian: 'Vejiga',
    element: '—',
    types: ['Shu Dorsal del Estómago (背俞)'],
    location:
      'A 1,5 cun lateral al borde inferior de la apófisis espinosa de la 12.ª vértebra dorsal (T12).',
    functions: [
      {
        title: 'Shu Dorsal del Estómago · acceso directo por T12',
        text: 'Situado a 1,5 cun lateral al borde inferior de T12, V-21 lleva el qi directamente al Estómago desde la espalda: resulta especialmente eficaz en cuadros crónicos o fríos de deficiencia (excelente con moxa) y restaura el descenso del qi en dolor y distensión epigástrica, náuseas, vómitos, regurgitación y eructos, además de aliviar dolor dorsal a la altura epigástrica.'
      },
      {
        title: 'Tonifica el Jiao Medio (junto con V-20)',
        text: 'Deadman subraya su sinergia fundamental con V-20 (Shu del Bazo): juntos constituyen la base dorsal para fortalecer la digestión en estados de deficiencia crónica con falta de apetito, indigestión, cansancio y heces irregulares.'
      },
      {
        title: 'Resuelve Humedad · regula los intestinos',
        text: 'Al fortalecer la función gástrica y su pareja de Tierra, ayuda a transformar la Humedad del Jiao Medio y normalizar el tránsito intestinal: borborigmos, distensión y diarrea.'
      },
      {
        title: 'Diferencial clínico · V-21 vs. Ren-12 y V-20',
        text: 'Frente a Ren-12 (Mu anterior, más potente en plenitud aguda, retención alimentaria y armonización de los seis Fu), V-21 brilla en debilidad crónica y frío del Estómago; combinados (V-21 + Ren-12) forman la pareja clásica Shu-Mu del Estómago. Frente a V-20 (T11, enfocado en transformación de Humedad y contención de Sangre/Qi del Bazo), V-21 (T12) se centra en recepción y descenso gástrico.'
      }
    ]
  },

  'V-22': {
    name: 'Sānjiāoshū',
    spanish: 'Asentimiento del San Jiao',
    chinese: '三焦俞',
    audio: 'assets/audio/points/V-22.mp3',
    clinicalKey: '<b>Shu-Dorsal del San Jiao (Triple Calentador)</b>. Punto para <em>regular las vías del agua, beneficiar el Jiao Inferior</em> y tratar el edema, los trastornos urinarios y el lumbago.',
    locationSteps: [
      'Localizar la apófisis espinosa de la <b>1.ª vértebra lumbar (L1)</b> — un nivel bajo V-21.',
      'Medir <b>1,5 cun lateral</b> a la línea media.',
      'El punto se aloja en esa vertical, al nivel del borde inferior de la apófisis espinosa de L1.'
    ],
    indications: [
      'Edema, retención de líquidos, disuria',
      'Distensión abdominal, borborigmos',
      'Diarrea, indigestión',
      'Lumbago, rigidez lumbar',
      'Vómitos, falta de apetito',
      'Trastornos del metabolismo del agua'
    ],
    technique: {
      depth: '0,8–1,2 cun perpendicular u oblicua',
      direction: 'Perpendicular u oblicua medial',
      moxa: 'Permitida',
      deqi: 'Distensión local en la región lumbar'
    },
    combinations: [
      { points: ['V-22', 'Ren-5'], use: 'Pareja Shu + Mu del San Jiao, edema' },
      { points: ['V-22', 'V-23'], use: 'Regular el agua del Jiao Inferior, lumbago' },
      { points: ['V-22', 'B-9'], use: 'Edema y retención de líquidos' }
    ],
    clinicalNote: 'Como Shu del San Jiao, regula la circulación de líquidos a través de los tres calentadores; especialmente útil en el <b>edema y los trastornos del agua</b> con afectación lumbar.',
    nameOrigin: {
      chars: [
        { char: '三焦', pinyin: 'sān jiāo', meaning: 'triple calentador, las tres cavidades' },
        { char: '俞', pinyin: 'shū', meaning: 'transporte, asentimiento' }
      ],
      explanation: 'Sānjiāoshū es el «punto Shu del San Jiao»: la puerta dorsal por la que se regula el Triple Calentador, el «funcionario de las vías del agua» encargado de la circulación y eliminación de los líquidos por todo el cuerpo.'
    },
    meridian: 'Vejiga',
    element: '—',
    types: ['Shu Dorsal del San Jiao (背俞)'],
    location:
      'A 1,5 cun lateral al borde inferior de la apófisis espinosa de la 1.ª vértebra lumbar (L1).',
    functions: [
      {
        title: 'Shu del San Jiao · enlace dorsal Jiao Medio ↔ Jiao Inferior',
        text: 'Deadman resalta la clave topográfica de V-22: situado en L1 exactamente entre V-21 (Estómago, T12) y V-23 (Riñón, L2), enlaza la transformación digestiva del Jiao Medio con la regulación de los líquidos del Jiao Inferior. Como Shu Dorsal del Triple Calentador normaliza el metabolismo de las aguas: edema, retención de agua, disuria y distensión abdominal por acumulación de líquidos (combinar con B-9 o en pareja Shu-Mu con Ren-5).'
      },
      {
        title: 'Beneficia el Jiao Inferior · digestión e intestinos',
        text: 'Favorece la función digestiva y del bajo vientre: diarrea, borborigmos, indigestión, vómitos, falta de apetito y distensión, especialmente por deficiencia y frío.'
      },
      {
        title: 'Fortalece la región lumbar',
        text: 'Punto local y energético para el lumbago y la rigidez lumbar alta (L1), a menudo asociados a debilidad del Jiao Inferior (combinar con V-23).'
      },
      {
        title: 'Diferencial clínico · V-22 vs. Ren-5, V-23 y V-20',
        text: 'Elige V-22 desde el dorso cuando coexisten retención de líquidos o edema, trastorno digestivo (diarrea, borborigmos, vómitos) y lumbago alto (L1); frente a Ren-5 (Mu anterior, con cautela clásica en fertilidad femenina), V-23 (en L2, raíz profunda del Yin, Yang y Jing renal) y V-20 (en T11, centrado en tonificar el Bazo y la sangre).'
      }
    ]
  },

  'V-23': {
    name: 'Shènshū',
    spanish: 'Asentimiento del Riñón',
    chinese: '腎俞',
    audio: 'assets/audio/points/V-23.mp3',
    clinicalKey: '<b>Shu-Dorsal del Riñón</b>. Punto cardinal para <em>tonificar el Riñón (yin y yang), fortalecer la región lumbar y los huesos, beneficiar la esencia</em> y los oídos. Uno de los puntos de tonificación más importantes del cuerpo.',
    locationSteps: [
      'Localizar la apófisis espinosa de la <b>2.ª vértebra lumbar (L2)</b>.',
      'Referencia: la línea que une los puntos más altos de las crestas ilíacas cruza alrededor de L4; subir dos cuerpos vertebrales.',
      'Medir <b>1,5 cun lateral</b> a la línea media, al nivel del borde inferior de la apófisis espinosa de L2.'
    ],
    indications: [
      'Lumbago crónico, debilidad de rodillas',
      'Tinnitus, sordera, vértigo',
      'Impotencia, emisión seminal, infertilidad',
      'Enuresis, micción frecuente, edema',
      'Asma crónica (el Riñón no recibe el qi)',
      'Agotamiento, frío, deficiencia constitucional'
    ],
    technique: {
      depth: '0,8–1,2 cun perpendicular',
      direction: 'Perpendicular',
      moxa: '<em>Muy recomendada</em> (tonifica el Yang del Riñón)',
      deqi: 'Distensión local irradiada a la región lumbar'
    },
    combinations: [
      { points: ['V-23', 'VB-25'], use: 'Pareja Shu + Mu del Riñón, lumbago' },
      { points: ['V-23', 'Ren-4'], use: 'Tonificar el Yang del Riñón, agotamiento' },
      { points: ['V-23', 'R-3'], use: 'Tonificar el Riñón (Shu + Yuán), tinnitus' }
    ],
    clinicalNote: 'Como Shu del Riñón, es el gran punto dorsal para la <b>deficiencia del Riñón</b> —raíz del Yin y el Yang del cuerpo—. La moxibustión refuerza el Yang en el lumbago por frío, la impotencia y el asma por deficiencia.',
    nameOrigin: {
      chars: [
        { char: '腎', pinyin: 'shèn', meaning: 'riñón' },
        { char: '俞', pinyin: 'shū', meaning: 'transporte, asentimiento' }
      ],
      explanation: 'Shènshū es el «punto Shu del Riñón»: la puerta dorsal por la que se transporta y refuerza el qi del Riñón, raíz del Yin y el Yang, almacén de la esencia (Jing) y origen de la vitalidad. Situado en la región lumbar —«la morada del Riñón»—, es el acceso directo a la energía más esencial.'
    },
    meridian: 'Vejiga',
    element: '—',
    types: ['Shu Dorsal del Riñón (背俞)'],
    location:
      'A 1,5 cun lateral al borde inferior de la apófisis espinosa de la 2.ª vértebra lumbar (L2).',
    functions: [
      {
        title: 'Shu Dorsal del Riñón · morada dorsal de Yin, Yang y Jing',
        text: 'Deadman destaca que su ubicación en L2, flanqueando a DU-4 (Mìngmén, «Puerta de la Vida») en plena «morada del Riñón», convierte a V-23 en el punto dorsal más completo del organismo para sostener simultáneamente Yin, Yang, Qi y Esencia (Jing) en todas las deficiencias crónicas: agotamiento, frío, debilidad constitucional, impotencia, infertilidad, emisión seminal y trastornos de la menopausia (excelente con moxibustión y junto con Ren-4).'
      },
      {
        title: 'Fortalece la región lumbar y los huesos',
        text: 'El Riñón gobierna los huesos y «reside» en la zona lumbar. V-23 es punto cardinal para el lumbago crónico por deficiencia (pareja Shu-Mu con VB-25), la debilidad de rodillas y los problemas óseos.'
      },
      {
        title: 'Beneficia los oídos · la esencia · el qi',
        text: 'El Riñón «se abre en los oídos» y recibe el qi del Pulmón. V-23 trata tinnitus, sordera y vértigo (pareja Shu-Yuán con R-3), nutre la esencia y ayuda al Riñón a «captar» el qi en el asma crónica.'
      },
      {
        title: 'Regula el agua · micción',
        text: 'Favorece la transformación de líquidos: edema, enuresis, micción frecuente o escasa y otros trastornos urinarios por deficiencia de Yang del Riñón.'
      },
      {
        title: 'Diferencial clínico · V-23 vs. VB-25, R-3 y Ren-4',
        text: 'V-23 es el gran punto dorsal de base para toda deficiencia crónica del Riñón (lumbago, huesos, oídos, asma, fertilidad, frío); frente a VB-25 (Mu lateral en flanco, más específico en edema y dolor costal o cálculos), R-3 (Yuán distal en el tobillo; pareja Shu-Yuán V-23 + R-3) y Ren-4 (en el bajo vientre, especialmente potente con moxa para rescatar Yang y consolidar el Dan Tian inferior).'
      }
    ]
  },

  'V-25': {
    name: 'Dàchángshū',
    spanish: 'Asentimiento del Intestino Grueso',
    chinese: '大腸俞',
    audio: 'assets/audio/points/V-25.mp3',
    clinicalKey: '<b>Shu-Dorsal del Intestino Grueso</b>. Punto para <em>regular los intestinos, eliminar el estancamiento</em> y tratar el lumbago y la ciática. Importante punto local de la región lumbar baja.',
    locationSteps: [
      'Localizar la <b>línea que une los puntos más altos de ambas crestas ilíacas</b>: cruza la columna a la altura de la apófisis espinosa de <b>L4</b>.',
      'Medir <b>1,5 cun lateral</b> a la línea media, al nivel del borde inferior de L4.',
      'El punto cae en la zona lumbar baja, sobre el músculo erector de la columna.'
    ],
    indications: [
      'Estreñimiento, diarrea, disentería',
      'Distensión y dolor abdominal, borborigmos',
      'Lumbago, dolor lumbosacro (punto local)',
      'Ciática, dolor irradiado a la pierna',
      'Hemorroides',
      'Rigidez de la región lumbar baja'
    ],
    technique: {
      depth: '0,8–1,2 cun perpendicular',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local irradiada a la nalga o la pierna'
    },
    combinations: [
      { points: ['V-25', 'E-25'], use: 'Pareja Shu + Mu del Intestino Grueso' },
      { points: ['V-25', 'V-23'], use: 'Lumbago, fortalecer la zona lumbar' },
      { points: ['V-25', 'V-40'], use: 'Ciática y lumbalgia' }
    ],
    clinicalNote: 'Doble valor: como Shu del Intestino Grueso regula el tránsito (estreñimiento y diarrea), y como punto local de L4 es uno de los más usados para el <b>lumbago bajo y la ciática</b>.',
    nameOrigin: {
      chars: [
        { char: '大腸', pinyin: 'dà cháng', meaning: 'intestino grueso' },
        { char: '俞', pinyin: 'shū', meaning: 'transporte, asentimiento' }
      ],
      explanation: 'Dàchángshū es el «punto Shu del Intestino Grueso»: la puerta dorsal por la que se transporta y regula el qi de la víscera encargada de transmitir y eliminar los residuos. Su ubicación en la zona lumbar baja le da además un destacado papel local sobre el dolor de esa región.'
    },
    meridian: 'Vejiga',
    element: '—',
    types: ['Shu Dorsal del Intestino Grueso (背俞)'],
    location:
      'A 1,5 cun lateral al borde inferior de la apófisis espinosa de la 4.ª vértebra lumbar (L4), al nivel de las crestas ilíacas.',
    functions: [
      {
        title: 'Shu Dorsal del Intestino Grueso · acceso directo por la columna (L4)',
        text: 'Los Shu Dorsales transportan el qi directamente hacia su órgano o víscera correspondiente desde la espalda. Situado a 1,5 cun lateral al borde inferior de L4 (línea de las crestas ilíacas), V-25 regula el tránsito del Intestino Grueso en cuadros tanto agudos como crónicos: estreñimiento, diarrea, disentería, distensión, dolor abdominal y borborigmos.'
      },
      {
        title: 'Elimina el estancamiento intestinal y beneficia el ano',
        text: 'Desbloquea la acumulación y el estancamiento de qi, calor o humedad en el colon restaurando la transmisión y eliminación de residuos. Al aliviar la presión y el estancamiento en la porción baja del intestino grueso (y por su cercanía al segmento lumbosacro), apoya también el tratamiento de las hemorroides.'
      },
      {
        title: 'Punto local · lumbago bajo y ciática',
        text: 'Por su posición estructural exacta sobre la charnela lumbar baja (L4), Deadman lo destaca como uno de los puntos locales más importantes para el lumbago, la rigidez lumbosacra y la ciática con dolor irradiado hacia la nalga y la pierna.'
      },
      {
        title: 'Diferencial clínico · V-25 vs. E-25 y V-23',
        text: 'Frente a E-25 (Mu anterior, más potente en Humedad-Calor aguda, dolor periumbilical y ginecología), V-25 se prioriza en cuadros intestinales crónicos o acompañados de lumbalgia y hemorroides; juntos (E-25 + V-25) forman la pareja Shu-Mu del Intestino Grueso. Frente a V-23 (en L2, raíz del Yang y Yin de Riñón), V-25 (L4) actúa de forma más local sobre la zona lumbosacra baja, el trayecto ciático y la motilidad colónica.'
      }
    ]
  },

  'V-27': {
    name: 'Xiǎochángshū',
    spanish: 'Asentimiento del Intestino Delgado',
    chinese: '小腸俞',
    audio: 'assets/audio/points/V-27.mp3',
    clinicalKey: '<b>Shu-Dorsal del Intestino Delgado</b>. Punto para <em>regular el Intestino Delgado y el Jiao Inferior, separar lo claro de lo turbio</em> y drenar Humedad-Calor. Punto local del sacro.',
    locationSteps: [
      'Localizar el <b>1.er agujero sacro posterior</b> (al nivel de S1, justo bajo la cresta ilíaca posterosuperior).',
      'Medir aproximadamente <b>1,5 cun lateral</b> a la cresta media del sacro.',
      'El punto se aloja al nivel del 1.er agujero sacro, sobre la región sacra.'
    ],
    indications: [
      'Disuria, orina turbia, retención urinaria',
      'Dolor en el bajo vientre',
      'Diarrea, disentería, sangre en heces',
      'Leucorrea, prurito genital (Humedad-Calor)',
      'Dolor sacro y de la articulación sacroilíaca',
      'Hemorroides'
    ],
    technique: {
      depth: '0,8–1,2 cun perpendicular',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local en el sacro'
    },
    combinations: [
      { points: ['V-27', 'Ren-4'], use: 'Pareja Shu + Mu del Intestino Delgado' },
      { points: ['V-27', 'Ren-3'], use: 'Disuria, Humedad-Calor del Jiao Inferior' },
      { points: ['V-27', 'V-31'], use: 'Dolor sacro y trastornos urinarios' }
    ],
    clinicalNote: 'El Intestino Delgado «separa lo claro de lo turbio»; V-27 ayuda a esa separación y drena la <b>Humedad-Calor del Jiao Inferior</b> que se manifiesta en orina turbia, disuria y leucorrea. También es punto local del dolor sacro.',
    nameOrigin: {
      chars: [
        { char: '小腸', pinyin: 'xiǎo cháng', meaning: 'intestino delgado' },
        { char: '俞', pinyin: 'shū', meaning: 'transporte, asentimiento' }
      ],
      explanation: 'Xiǎochángshū es el «punto Shu del Intestino Delgado»: la puerta dorsal por la que se regula la víscera que recibe lo digerido y «separa lo puro de lo impuro», enviando los líquidos claros a aprovecharse y los turbios a la Vejiga y el Intestino Grueso.'
    },
    meridian: 'Vejiga',
    element: '—',
    types: ['Shu Dorsal del Intestino Delgado (背俞)'],
    location:
      'Al nivel del 1.er agujero sacro posterior, a aproximadamente 1,5 cun lateral a la cresta media del sacro.',
    functions: [
      {
        title: 'Shu del Intestino Delgado · eje claro/turbio entre heces y orina',
        text: 'Deadman aclara por qué este punto dorsal (a nivel de S1) actúa a la vez sobre el tránsito intestinal y la micción: el Intestino Delgado recibe lo digerido del Estómago y «separa lo claro de lo turbio», enviando los fluidos puros hacia el Bazo y repartiendo los impuros entre la Vejiga (orina) y el Intestino Grueso (heces). Cuando falla por Humedad-Calor o vacío aparecen simultáneamente diarrea, disentería o sangre en heces junto con disuria, orina turbia, emisión seminal o enuresis, además de dolor del bajo vientre.'
      },
      {
        title: 'Drena Humedad-Calor del Jiao Inferior',
        text: 'Aclara la Humedad-Calor que desciende a la vejiga y los genitales: orina escasa, turbia o dolorosa, retención urinaria, disuria, leucorrea y prurito genital (combinar con Ren-3).'
      },
      {
        title: 'Punto local · dolor sacro',
        text: 'Beneficia la región sacra: dolor sacro y de la articulación sacroilíaca (combinar con V-31), y hemorroides.'
      },
      {
        title: 'Diferencial clínico · V-27 vs. Ren-4, V-28 y V-25',
        text: 'Elige V-27 cuando hay Humedad-Calor mixta intestinal-urinaria (diarrea o disentería junto con orina turbia/disuria) o dolor sacroilíaco alto (S1); frente a Ren-4 (Mu anterior, mucho más tonificante del Yuan Qi, Riñón y útero; pareja Shu-Mu V-27 + Ren-4), V-28 (Shu de la Vejiga en S2, más focalizado en retención y micción pura de la Vejiga) y V-25 (Shu del Intestino Grueso en L4, centrado en estreñimiento, motilidad colónica y lumbalgia lumbar baja).'
      }
    ]
  },

  'V-28': {
    name: 'Pángguāngshū',
    spanish: 'Asentimiento de la Vejiga',
    chinese: '膀胱俞',
    audio: 'assets/audio/points/V-28.mp3',
    clinicalKey: '<b>Shu-Dorsal de la Vejiga</b>. Punto para <em>regular la Vejiga y la micción, beneficiar el Jiao Inferior</em> y drenar la Humedad-Calor. Punto local del sacro.',
    locationSteps: [
      'Localizar el <b>2.º agujero sacro posterior</b> (al nivel de S2, un nivel bajo V-27).',
      'Medir aproximadamente <b>1,5 cun lateral</b> a la cresta media del sacro.',
      'El punto se aloja al nivel del 2.º agujero sacro, sobre la región sacra.'
    ],
    indications: [
      'Retención o incontinencia urinaria, disuria',
      'Micción frecuente, dolorosa o turbia',
      'Enuresis',
      'Diarrea, estreñimiento, dolor del bajo vientre',
      'Dolor sacro y lumbosacro, rigidez',
      'Leucorrea, prurito genital'
    ],
    technique: {
      depth: '0,8–1,2 cun perpendicular',
      direction: 'Perpendicular',
      moxa: 'Permitida',
      deqi: 'Distensión local en el sacro'
    },
    combinations: [
      { points: ['V-28', 'Ren-3'], use: 'Pareja Shu + Mu de la Vejiga' },
      { points: ['V-28', 'B-6'], use: 'Trastornos urinarios, Humedad-Calor' },
      { points: ['V-28', 'V-23'], use: 'Fortalecer la Vejiga y el Riñón, micción' }
    ],
    clinicalNote: 'Como Shu de la Vejiga, regula la micción desde el dorso —tanto retención como incontinencia— y drena la <b>Humedad-Calor del Jiao Inferior</b>. También es punto local del dolor sacro y lumbosacro.',
    nameOrigin: {
      chars: [
        { char: '膀胱', pinyin: 'páng guāng', meaning: 'vejiga' },
        { char: '俞', pinyin: 'shū', meaning: 'transporte, asentimiento' }
      ],
      explanation: 'Pángguāngshū es el «punto Shu de la Vejiga»: la puerta dorsal por la que se transporta y regula el qi de la víscera que almacena y transforma los líquidos turbios para su eliminación. Su situación en el sacro, sobre la propia vejiga, le da acción directa sobre la micción.'
    },
    meridian: 'Vejiga',
    element: '—',
    types: ['Shu Dorsal de la Vejiga (背俞)'],
    location:
      'Al nivel del 2.º agujero sacro posterior, a aproximadamente 1,5 cun lateral a la cresta media del sacro.',
    functions: [
      {
        title: 'Shu de la Vejiga · transformación del qi vesical (Qìhuà)',
        text: 'Deadman explica su amplio alcance por su ubicación en S2, sobre el plexo sacro que gobierna la transformación del qi de la Vejiga (Qìhuà): desde el dorso regula la micción tanto en exceso (retención, Humedad-Calor aguda) como en vacío (enuresis, incontinencia o micción frecuente, especialmente reforzado con V-23). Combinado con Ren-3 forma la pareja Shu-Mu de la Vejiga.'
      },
      {
        title: 'Drena Humedad-Calor del Jiao Inferior',
        text: 'Aclara la Humedad-Calor de la vejiga y los genitales: orina turbia, oscura o dolorosa, disuria, leucorrea y prurito genital (combinar con B-6).'
      },
      {
        title: 'Beneficia el Jiao Inferior · punto local sacro',
        text: 'Regula los intestinos (diarrea, estreñimiento, dolor del bajo vientre) y alivia el dolor y la rigidez sacra y lumbosacra como punto local.'
      },
      {
        title: 'Diferencial clínico · V-28 vs. Ren-3, V-27 y V-23',
        text: 'Elige V-28 en trastornos vesicales dorsales (retención o incontinencia, cistitis, enuresis) y dolor sacro/lumbosacro en S2; frente a Ren-3 (Mu anterior, primera opción en Humedad-Calor vesical aguda; pareja Shu-Mu V-28 + Ren-3), V-27 (Shu del ID en S1, más específico cuando se mezclan diarrea/disentería y orina turbia) y V-23 (Shu del Riñón en L2, que reconstruye la raíz del Yang y Yin renal detrás de la debilidad vesical).'
      }
    ]
  }

};
