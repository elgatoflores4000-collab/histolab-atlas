import type { AtlasHito, AtlasSystem, OrganSlide } from '../types/atlas';
import { EXPANDED_ORGANS } from './expandedOrgans';
import { RESPIRATORY_ENDOCRINE_ORGANS } from './respiratoryEndocrineOrgans';
import { HITO3_ORGANS } from './hito3Organs';
import { HITO3_ORAL_ANAL_ORGANS } from './hito3OralAnalOrgans';
import { URETRA_ORGAN } from './hito3UretraOrgan';
import { HITO4_ORGANS } from './hito4Organs';
import { HITO5_ORGANS } from './hito5Organs';
import { attachExtractedPlates } from './extractedLibraryPlates';

const ORAL_PREFIX_ORGANS = HITO3_ORAL_ANAL_ORGANS.filter((o) => o.id !== 'organ-h3-conducto-anal');
const ANAL_SUFFIX_ORGANS = HITO3_ORAL_ANAL_ORGANS.filter((o) => o.id === 'organ-h3-conducto-anal');
const DIGESTIVE_CORE_ORGANS = HITO3_ORGANS.filter((o) => o.systemId === 'sys-digestivo');
const NON_DIGESTIVE_HITO3_ORGANS = HITO3_ORGANS.filter((o) => o.systemId !== 'sys-digestivo');

/** Recorrido completo del Hito 3 en orden anatómico exacto de boca a ano + glándulas anexas + urinario completo */
const ALL_HITO3_ORGANS: OrganSlide[] = [
  ...ORAL_PREFIX_ORGANS,
  ...DIGESTIVE_CORE_ORGANS,
  ...ANAL_SUFFIX_ORGANS,
  ...NON_DIGESTIVE_HITO3_ORGANS,
  URETRA_ORGAN,
];

export const ATLAS_HITOS: AtlasHito[] = [
  {
    number: 2,
    title: 'Hito 2',
    subtitle: 'Cardiovascular, Respiratorio y Endocrino',
    summary:
      'Corazón, árbol vascular, vías respiratorias altas y bajas, y eje endocrino completo con microfotografías reales y láminas Ross & Gartner.',
    systemIds: ['sys-cardiovascular', 'sys-respiratorio', 'sys-endocrino'],
  },
  {
    number: 3,
    title: 'Hito 3',
    subtitle: 'Tubo Digestivo, Glándulas Anexas y Urinario',
    summary:
      'Recorrido digestivo completo de boca a ano (labio, paladar, diente, lengua, esófago, estómago, intestino delgado, colon, apéndice y conducto anal), glándulas anexas y aparato urinario.',
    systemIds: ['sys-digestivo', 'sys-anexas', 'sys-urinario'],
  },
  {
    number: 4,
    title: 'Hito 4',
    subtitle: 'Genital Femenino, Genital Masculino y Tegumentario',
    summary:
      'Aparato reproductor femenino y masculino completo más piel gruesa y piel delgada con sus anexos cutáneos.',
    systemIds: ['sys-reproductor-femenino', 'sys-reproductor-masculino', 'sys-tegumentario'],
  },
  {
    number: 5,
    title: 'Hito 5',
    subtitle: 'Sistema Nervioso y Órganos de los Sentidos',
    summary:
      'Corteza cerebral, cerebelo, médula espinal, ganglios, nervios, globo ocular, retina, oído interno y sentido del gusto.',
    systemIds: ['sys-nervioso', 'sys-ojo', 'sys-oido-sentidos'],
  },
];

export const ATLAS_SYSTEMS: AtlasSystem[] = [
  {
    id: 'sys-cardiovascular',
    hito: 2,
    name: 'Sistema Cardiovascular',
    description:
      'Corazón y árbol vascular completo: arteria elástica, arteria muscular, arteriolas, capilares y venas con válvulas.',
    organIds: [
      'organ-corazon',
      'organ-arteria-elastica',
      'organ-arteria-muscular',
      'organ-arteriola-capilares',
      'organ-capilares-sinusoides',
      'organ-vena-valvula',
    ],
  },
  {
    id: 'sys-respiratorio',
    hito: 2,
    name: 'Sistema Respiratorio',
    description:
      'Vías respiratorias altas (cavidad nasal y laringe/epiglotis) y vías respiratorias bajas (tráquea, bronquio y alvéolos).',
    organIds: [
      'organ-cavidad-nasal-olfatoria',
      'organ-laringe-epiglotis',
      'organ-traquea',
      'organ-bronquio-intrapulmonar',
      'organ-pulmon-alveolos',
    ],
  },
  {
    id: 'sys-endocrino',
    hito: 2,
    name: 'Sistema Endocrino',
    description:
      'Hipófisis, glándula pineal, tiroides, paratiroides, suprarrenal y páncreas endocrino (islotes de Langerhans).',
    organIds: [
      'organ-hipofisis',
      'organ-pineal',
      'organ-tiroides',
      'organ-paratiroides',
      'organ-suprarrenal',
      'organ-pancreas-endocrino',
    ],
  },
  {
    id: 'sys-digestivo',
    hito: 3,
    name: 'Tubo Digestivo (De Boca a Ano)',
    description:
      'Labio, paladar duro y blando, diente y periodonto, lengua (papilas filiformes, fungiformes, foliadas y caliciformes), esófago, estómago, duodeno, yeyuno-íleon, colon, apéndice cecal y conducto anal.',
    organIds: ALL_HITO3_ORGANS.filter((o) => o.systemId === 'sys-digestivo').map((o) => o.id),
  },
  {
    id: 'sys-anexas',
    hito: 3,
    name: 'Glándulas Anexas',
    description:
      'Glándulas salivales mayores (parótida, submandibular y sublingual), hígado, vesícula biliar y páncreas.',
    organIds: ALL_HITO3_ORGANS.filter((o) => o.systemId === 'sys-anexas').map((o) => o.id),
  },
  {
    id: 'sys-urinario',
    hito: 3,
    name: 'Sistema Urinario',
    description:
      'Riñón (corteza, corpúsculo renal y túbulos), uréter y vejiga urinaria con urotelio de transición.',
    organIds: ALL_HITO3_ORGANS.filter((o) => o.systemId === 'sys-urinario').map((o) => o.id),
  },
  {
    id: 'sys-reproductor-femenino',
    hito: 4,
    name: 'Sistema Genital Femenino',
    description:
      'Ovario, trompa uterina, útero (endometrio y miometrio), cérvix y vagina, placenta y glándula mamaria.',
    organIds: HITO4_ORGANS.filter((o) => o.systemId === 'sys-reproductor-femenino').map((o) => o.id),
  },
  {
    id: 'sys-reproductor-masculino',
    hito: 4,
    name: 'Sistema Genital Masculino',
    description:
      'Testículo, epidídimo, conducto deferente, vesícula seminal, próstata y pene (tejido eréctil y uretra).',
    organIds: HITO4_ORGANS.filter((o) => o.systemId === 'sys-reproductor-masculino').map((o) => o.id),
  },
  {
    id: 'sys-tegumentario',
    hito: 4,
    name: 'Sistema Tegumentario',
    description:
      'Piel gruesa (5 estratos epidérmicos con estrato lúcido) y piel delgada con folículos pilosos y glándulas.',
    organIds: HITO4_ORGANS.filter((o) => o.systemId === 'sys-tegumentario').map((o) => o.id),
  },
  {
    id: 'sys-nervioso',
    hito: 5,
    name: 'Sistema Nervioso',
    description:
      'Corteza cerebral, cerebelo, médula espinal, plexo coroideo e hipocampo, ganglio espinal y nervio periférico/óptico.',
    organIds: HITO5_ORGANS.filter((o) => o.systemId === 'sys-nervioso').map((o) => o.id),
  },
  {
    id: 'sys-ojo',
    hito: 5,
    name: 'Ojo y Sentido de la Vista',
    description:
      'Globo ocular y córnea, iris/cuerpo ciliar/cristalino, retina (10 capas) y párpado con glándula lagrimal.',
    organIds: HITO5_ORGANS.filter((o) => o.systemId === 'sys-ojo').map((o) => o.id),
  },
  {
    id: 'sys-oido-sentidos',
    hito: 5,
    name: 'Oído Interno y Sentido del Gusto',
    description:
      'Cóclea con órgano de Corti y papilas gustativas con corpúsculos gustativos.',
    organIds: HITO5_ORGANS.filter((o) => o.systemId === 'sys-oido-sentidos').map((o) => o.id),
  },
];

const HEART_4X_IMG = '/slides/real/wzar_corazon_4x.jpg';
const HEART_40X_IMG = '/slides/real/wzar_corazon_40x.jpg';
const ARTERY_IMG = '/slides/real/wzar_artmusc_4x.jpg';
const TRACHEA_IMG = '/slides/real/wzar_traquea_4x.jpg';
const THYROID_IMG = '/slides/real/wzar_tiroides_4x.jpg';
const INTESTINE_IMG = '/slides/real/h3_yeyuno_ileon_4x.webp';
const KIDNEY_IMG = '/slides/real/h3_rinon_4x.webp';
const CARTILAGE_IMG = '/slides/real/wzar_traquea_10x.jpg';

const BASE_SEED_ORGANS: OrganSlide[] = [
  {
    id: 'organ-corazon',
    hito: 2,
    systemId: 'sys-cardiovascular',
    name: 'Corazón',
    subtitle: 'Pared ventricular y miocardio estriado',
    stain: 'H&E',
    thumbnailUrl: HEART_4X_IMG,
    sourceCitation: 'Ross Cap. 13 (Corazón y Capas de la Pared Cardíaca) · Gartner & Hiatt Cap. 11',
    summary:
      'Corte completo de pared ventricular que permite recorrer las tres túnicas cardíacas en 4x y 10x, y descender en 40x a la citología del cardiomiocito y sus discos intercalares.',
    libraryProtocolNote:
      'FMED Uruguay: comparar H&E (#38al/#38at) con Hematoxilina Fosfotúngstica de Mallory (HFT #38b, resalta discos intercalares y bandas A/I en azul oscuro) y Tricrómico de Cajal-Gallego (#39b). Zaragoza: bandeja Corazón (Endocardio/Miocardio L y T/Epicardio). Histology Guide: MH-070 Heart Ventricles & Fig. 020 Purkinje.',
    libraryLinks: [
      {
        institution: 'FMED Uruguay (Udelar)',
        label: 'FMED Uruguay — Corazón H&E y HFT Mallory (#38)',
        url: 'https://microscopiovirtual.fmed.edu.uy/microscopio/38al_corazon_he.htm',
      },
      {
        institution: 'Universidad de Zaragoza',
        label: 'Wzar Zaragoza — Endocardio y Miocardio',
        url: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Corazon/CorazonEndo_porta.htm',
      },
      {
        institution: 'Histology Guide',
        label: 'Histology Guide — MH 070 Heart Ventricles',
        url: 'https://histologyguide.com/slideview/MH-070-heart/09-slide-1.html',
      },
      {
        institution: 'UVigo (MMegías)',
        label: 'UVigo — Sistema Cardiovascular: Corazón',
        url: 'https://webs.uvigo.es/mmegias/inicio.html',
      },
      {
        institution: 'University of Michigan',
        label: 'Michigan — Cardiovascular Virtual Slides',
        url: 'https://histology.medicine.umich.edu/',
      },
    ],
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: HEART_4X_IMG,
        scaleBarMicrons: 500,
        defaultZoom: 1,
        objectiveOverview:
          'Vista panorámica de la pared ventricular completa: delimita la luz ventricular superior, el endocardio, la capa subendocárdica, el grueso miocardio y el epicardio externo.',
        structures: [
          {
            id: 'heart-4x-luz',
            name: 'Luz ventricular',
            category: 'Cavidad cardíaca',
            shortRole: 'Cavidad interna por donde circula la sangre bombeada durante la sístole y diástole.',
            color: '#F59E0B',
            anchor: [46, 11],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 0, w: 100, h: 30 },
              positiveSeeds: [[46, 9], [16, 6], [84, 6]],
              stainFilter: 'lumen-white',
              lumenMinLum: 0.87,
              stainTolerance: 0.25,
              edgeBarrier: 0.45,
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Espacio luminal ópticamente claro tras el procesamiento histológico',
                'Ocasionales eritrocitos o trazas de plasma coagulado junto al borde endocárdico',
                'Superficie libre en contacto directo con el endotelio del endocardio',
              ],
              functionDetail:
                'Aloja el volumen sanguíneo telediastólico del ventrículo y soporta los cambios cíclicos de presión hemodinámica durante la eyección sistólica.',
              recognitionClues:
                'Espacio blanco homogéneo en el margen superior de la preparación, bordeado por una línea nítida de núcleos aplanados.',
              differentialNote:
                'No confundir con el espacio pericárdico externo (abajo), el cual limita con tejido adiposo subepicárdico y mesotelio.',
            },
          },
          {
            id: 'heart-4x-endocardio',
            name: 'Endocardio',
            category: 'Túnica interna',
            shortRole: 'Revestimiento interno liso y antitrombogénico que tapiza las cavidades y válvulas cardíacas.',
            color: '#06B6D4',
            anchor: [45, 25],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 10, w: 100, h: 28 },
              lumenSeeds: [[46, 8], [15, 6], [86, 6]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.86,
              minDistPx: 1,
              maxDistPx: 6,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 25,
            },
            deepDive: {
              insideComponents: [
                'Endotelio (epitelio plano simple continuo)',
                'Lámina basal delgada y tejido conectivo subendotelial rico en fibras colágenas y elásticas',
                'Escasas fibras musculares lisas en la capa mioelástica profunda',
              ],
              functionDetail:
                'Proporciona una superficie hemodinámicamente lisa que evita la coagulación intravascular y regula el intercambio metabólico y paracrino con el miocardio adyacente.',
              recognitionClues:
                'Banda fina y continua que sigue cada ondulación del borde luminal superior, con pequeños núcleos oscuros aplanados.',
              differentialNote:
                'A diferencia del epicardio, el endocardio carece de tejido adiposo abundante y reposa directamente sobre el subendocardio.',
            },
          },
          {
            id: 'heart-4x-subendocardio',
            name: 'Capa subendocárdica',
            category: 'Tejido conectivo de transición y conducción',
            shortRole: 'Une el endocardio con el miocardio y aloja las ramas del sistema de conducción (fibras de Purkinje).',
            color: '#A855F7',
            anchor: [50, 34],
            maskRecipe: {
              mode: 'bounded-layer',
              roi: { x: 0, y: 12, w: 100, h: 42 },
              lumenSeeds: [[46, 8], [15, 6], [86, 6]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.86,
              minDistPx: 6,
              maxDistPx: 46,
              barrierMinE: 0.185,
              barrierMaxL: 0.67,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 30,
            },
            deepDive: {
              insideComponents: [
                'Tejido conectivo laxo más pálido con fibras colágenas y elásticas',
                'Fibras de Purkinje (cardiomiocitos modificados grandes y pálidos ricos en glucógeno)',
                'Vasos sanguíneos pequeños y terminaciones nerviosas autonómicas',
              ],
              functionDetail:
                'Conduce con máxima velocidad el impulso eléctrico desde las ramas del haz de His hacia el miocardio ventricular para garantizar una contracción sincronizada.',
              recognitionClues:
                'Franja pálida completa inmediatamente debajo del endocardio donde destacan células voluminosas con halo perinuclear claro antes del miocardio compacto.',
              differentialNote:
                'Se distingue del miocardio subyacente por su menor eosinofilia y células conductoras de mayor diámetro con miofibrillas periféricas.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
          {
            id: 'heart-4x-miocardio',
            name: 'Miocardio',
            category: 'Túnica media contráctil',
            shortRole: 'Capa muscular más gruesa del corazón; genera la fuerza contráctil que impulsa la sangre.',
            color: '#EC4899',
            anchor: [46, 59],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 31, w: 100, h: 55 },
              positiveSeeds: [[24, 56], [48, 58], [76, 55], [34, 72], [65, 70]],
              negativeSeeds: [[75, 86], [46, 8]],
              stainFilter: 'eosin-pink',
              excludeLumen: true,
              lumenMinLum: 0.86,
              stainTolerance: 0.34,
              edgeBarrier: 0.55,
              smoothPasses: 1,
              minComponentPx: 80,
            },
            deepDive: {
              insideComponents: [
                'Haces entrelazados de cardiomiocitos estriados en cortes longitudinales, oblicuos y transversales',
                'Endomisio delgado con red capilar sanguínea muy densa',
                'Discos intercalares (visibles a 40x) que acoplan mecánica y eléctricamente las fibras',
              ],
              functionDetail:
                'Actúa como un sincitio funcional cuya contracción rítmica involuntaria bombea la sangre hacia la circulación sistémica y pulmonar.',
              recognitionClues:
                'Masa central densa e intensamente eosinófila (rosado intenso) que ocupa la mayor parte del espesor de la pared ventricular.',
              differentialNote:
                'A diferencia del músculo esquelético, sus haces se orientan en espirales multidimensionales y sus núcleos son centrales.',
            },
          },
          {
            id: 'heart-4x-epicardio',
            name: 'Epicardio y mesotelio',
            category: 'Túnica externa (pericardio visceral)',
            shortRole: 'Recubre la superficie externa cardíaca, reduce la fricción pericárdica y aloja vasos coronarios y grasa.',
            color: '#10B981',
            anchor: [62, 87],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 72, w: 100, h: 28 },
              lumenSeeds: [[50, 97], [15, 97], [88, 97]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 1,
              maxDistPx: 15,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 30,
            },
            deepDive: {
              insideComponents: [
                'Mesotelio (epitelio plano simple seroso en la superficie más externa)',
                'Capa subepicárdica de tejido conectivo laxo y tejido adiposo unilocular',
                'Ramas principales de arterias y venas coronarias y nervios cardíacos',
              ],
              functionDetail:
                'Secreta una película lubricante serosa hacia la cavidad pericárdica y brinda amortiguación mecánica y reserva energética para el corazón.',
              recognitionClues:
                'Margen inferior curvo delimitado por una delgada hilera mesotelial y cúmulos de adipocitos ópticamente vacíos.',
              differentialNote:
                'No confundir los adipocitos del subepicardio con artefactos de retracción: los adipocitos muestran contornos redondeados regulares en panal.',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: HEART_4X_IMG,
        scaleBarMicrons: 200,
        defaultZoom: 1.75,
        objectiveOverview:
          'Aumento intermedio: identifica la transición fina del endotelio endocárdico, los grupos pálidos de fibras de Purkinje, la orientación de haces miocárdicos y el mesotelio externo.',
        structures: [
          {
            id: 'heart-10x-endotelio',
            name: 'Endotelio endocárdico',
            category: 'Epitelio plano simple',
            shortRole: 'Monocapa celular en contacto directo con la sangre ventricular.',
            color: '#06B6D4',
            anchor: [45, 25],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 12, w: 100, h: 24 },
              lumenSeeds: [[46, 8], [15, 6], [85, 6]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 1,
              maxDistPx: 4,
              stainFilter: 'any-tissue',
              smoothPasses: 0,
              minComponentPx: 18,
            },
            deepDive: {
              insideComponents: [
                'Células endoteliales escamosas muy aplanadas con uniones estrechas',
                'Lámina basal continua adherida al subendotelio colágeno',
              ],
              functionDetail:
                'Libera óxido nítrico y prostaciclina para evitar trombos murales y modula la contractilidad de los cardiomiocitos vecinos.',
              recognitionClues:
                'Hilera unicelular de núcleos oscuros planos bordeando sin interrupción la curva de la luz blanca.',
              differentialNote:
                'Su espesor es mínimo (una sola célula); no confundirlo con el grosor completo de la capa subendocárdica.',
            },
          },
          {
            id: 'heart-10x-purkinje',
            name: 'Fibras de Purkinje (banda subendocárdica)',
            category: 'Sistema de conducción',
            shortRole: 'Cardiomiocitos especializados de conducción rápida ubicados en todo el espesor del subendocardio.',
            color: '#A855F7',
            anchor: [46, 35],
            maskRecipe: {
              mode: 'bounded-layer',
              roi: { x: 4, y: 14, w: 92, h: 38 },
              lumenSeeds: [[46, 8], [16, 6], [84, 6]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.86,
              minDistPx: 7,
              maxDistPx: 45,
              barrierMinE: 0.185,
              barrierMaxL: 0.67,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 24,
            },
            deepDive: {
              insideComponents: [
                'Citoplasma central claro muy rico en glucógeno disuelto en el procesamiento',
                'Miofibrillas desplazadas exclusivamente hacia la periferia celular',
                'Núcleos redondeados centrales (a veces binucleadas) y abundantes uniones comunicantes (gap)',
              ],
              functionDetail:
                'Propaga el potencial de acción hasta 4 veces más rápido que el miocardio ordinario para activar ambos ventrículos desde el ápex hacia la base.',
              recognitionClues:
                'Grupos de células más grandes y claras que los cardiomiocitos contráctiles ocupando la banda subendocárdica bajo el endotelio.',
              differentialNote:
                'A diferencia de los adipocitos, conservan un reborde periférico eosinófilo con miofibrillas y un núcleo central redondeado.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
          {
            id: 'heart-10x-haces',
            name: 'Haces musculares miocárdicos',
            category: 'Arquitectura miocárdica',
            shortRole: 'Fascículos de cardiomiocitos orientados en distintos planos para la torsión sistólica.',
            color: '#EC4899',
            anchor: [45, 58],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 4, y: 36, w: 92, h: 48 },
              positiveSeeds: [[28, 56], [52, 60], [74, 54]],
              stainFilter: 'eosin-pink',
              excludeLumen: true,
              lumenMinLum: 0.85,
              stainTolerance: 0.30,
              edgeBarrier: 0.48,
              smoothPasses: 1,
              minComponentPx: 60,
            },
            deepDive: {
              insideComponents: [
                'Fibras musculares cardíacas en haces longitudinales y transversales',
                'Tabiques finos de tejido conectivo vascularizado (perimisio y endomisio)',
                'Red capilar continua en proporción casi 1:1 con cada cardiomiocito',
              ],
              functionDetail:
                'Su disposición helicoidal produce un movimiento de exprimido ventricular eficiente durante cada latido.',
              recognitionClues:
                'Paquetes rosados compactos separados por estrechas hendiduras claras portadoras de capilares.',
              differentialNote:
                'En cortes transversales los núcleos quedan exactamente en el centro de cada perfil poligonal, nunca desplazados al borde.',
            },
          },
          {
            id: 'heart-10x-adiposo',
            name: 'Tejido adiposo subepicárdico',
            category: 'Capa subepicárdica',
            shortRole: 'Amortigua mecánicamente las arterias coronarias y aporta energía local al miocardio.',
            color: '#F59E0B',
            anchor: [76, 83],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 52, y: 72, w: 46, h: 22 },
              stainFilter: 'adipose-clear',
              minL: 0.83,
              maxC: 0.14,
              smoothPasses: 1,
              minComponentPx: 14,
            },
            deepDive: {
              insideComponents: [
                'Adipocitos uniloculares con gran gota lipídica extraída por solventes orgánicos',
                'Núcleos aplanados desplazados a la periferia (aspecto en anillo de sello)',
                'Capilares y fibras nerviosas inmersos entre los lobulillos grasos',
              ],
              functionDetail:
                'Protege los vasos coronarios epicárdicos frente a la compresión sistólica y actúa como reservorio de ácidos grasos.',
              recognitionClues:
                'Espacios redondeados blancos agrupados en la zona inferior derecha entre el miocardio y el mesotelio.',
              differentialNote:
                'Se distingue de los vasos sanguíneos porque carece de pared muscular y endotelio continuo alrededor de cada célula.',
            },
          },
          {
            id: 'heart-10x-mesotelio',
            name: 'Mesotelio epicárdico',
            category: 'Epitelio seroso plano simple',
            shortRole: 'Monocapa externa que delimita el epicardio frente a la cavidad pericárdica.',
            color: '#10B981',
            anchor: [52, 91],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 78, w: 100, h: 22 },
              lumenSeeds: [[50, 97], [15, 97], [85, 97]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 1,
              maxDistPx: 5,
              stainFilter: 'any-tissue',
              smoothPasses: 0,
              minComponentPx: 20,
            },
            deepDive: {
              insideComponents: [
                'Células mesoteliales planas con microvellosidades apicales microscópicas',
                'Lámina basal delgada descansando sobre tejido fibroelástico subepicárdico',
              ],
              functionDetail:
                'Produce líquido seroso pericárdico que permite el deslizamiento sin fricción del corazón dentro del saco pericárdico.',
              recognitionClues:
                'Línea celular finísima y continua que contornea el borde más inferior del órgano frente al espacio blanco.',
              differentialNote:
                'Es el equivalente externo del endotelio endocárdico, pero reviste una cavidad serosa y no el torrente sanguíneo.',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: HEART_40X_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 1.05,
        objectiveOverview:
          'Gran aumento citológico (400x total) en corte longitudinal de miocardio: observa núcleos ovalados centrales, discos intercalares escaleriformes, miofibrillas estriadas, endomisio y bifurcaciones.',
        structures: [
          {
            id: 'heart-40x-nucleos',
            name: 'Núcleos centrales ovalados',
            category: 'Citología del cardiomiocito',
            shortRole: 'Dirigen la síntesis continua de proteínas contráctiles y enzimas mitocondriales.',
            color: '#6366F1',
            anchor: [47, 40],
            maskRecipe: {
              mode: 'cytology-stain',
              stainFilter: 'hematoxylin',
              minH: 0.28,
              maxL: 0.62,
              smoothPasses: 1,
              minComponentPx: 18,
              maxComponentPx: 1200,
            },
            deepDive: {
              insideComponents: [
                'Eucromatina pálida con uno o dos nucléolos evidentes',
                'Halo perinuclear claro rico en mitocondrias, aparato de Golgi y glucógeno',
                'En algunos cardiomiocitos se observan dos núcleos centrales adyacentes',
              ],
              functionDetail:
                'Controlan la expresión génica constante necesaria para mantener la alta tasa metabólica y renovación sarcomérica del corazón.',
              recognitionClues:
                'Estructuras ovaladas o rectangulares basófilas (púrpura intenso) ubicadas en el eje central de cada fibra muscular.',
              differentialNote:
                'Es el criterio clave frente al músculo esquelético, donde los núcleos son múltiples, aplanados y estrictamente periféricos.',
              microCharacters: [
                'Halo claro perinuclear en los polos del núcleo (depósito de glucógeno, Golgi y gránulos de lipofuscina)',
                '1 a 2 nucléolos centrales prominentes dentro de cromatina laxa',
                'Diámetro transversal del cardiomiocito ~15 µm con separación miofibrilar a ambos lados del núcleo',
              ],
              specialStainsNote:
                'En FMED Uruguay (Corazón HFT Mallory #38b) el halo perinuclear contrasta contra las miofibrillas azul-púrpura; en Histology Guide MH-070 (slide 2) se distinguen cardiomiocitos binucleados.',
            },
          },
          {
            id: 'heart-40x-discos',
            name: 'Discos intercalares',
            category: 'Complejos de unión celular',
            shortRole: 'Unen extremo con extremo a los cardiomiocitos para transmitir fuerza mecánica e impulso eléctrico.',
            color: '#F59E0B',
            anchor: [59, 22],
            maskRecipe: {
              mode: 'cytology-stain',
              positiveSeeds: [
                [37.4, 27.0],
                [59.2, 21.5],
                [40.3, 40.2],
                [55.0, 38.2],
                [73.6, 26.5],
                [43.2, 58.0],
                [64.6, 52.0],
                [66.2, 64.0],
                [51.2, 81.0],
                [91.1, 57.0],
              ],
              searchRadiusPct: 3.4,
              stainFilter: 'magenta-dark',
              minE: 0.30,
              maxH: 0.28,
              maxL: 0.52,
              smoothPasses: 0,
              minComponentPx: 5,
              maxComponentPx: 140,
            },
            deepDive: {
              insideComponents: [
                'Porción transversal (fascia adherens y desmosomas) que ancla los filamentos de actina',
                'Porción lateral (uniones comunicantes o gap junctions) para el paso rápido de iones',
              ],
              functionDetail:
                'Aseguran que las células cardíacas no se separen al contraerse y propagan la despolarización de una célula a la siguiente como un sincitio eléctrico.',
              recognitionClues:
                'Líneas transversales oscuras, densas y escaleriformes (en peldaños) que cruzan perpendicularmente las fibras rosadas.',
              differentialNote:
                'No confundirlos con las estriaciones transversales finas (bandas A/I), que son mucho más delgadas y repetitivas cada ~2 µm.',
              microCharacters: [
                'Peldaños transversales gruesos (~0.5–1 µm) que cruzan exactamente a nivel de una línea Z',
                'Segmentos longitudinales paralelos al eje de la fibra donde se concentran las conexinas (gap junctions)',
                'Localización frecuente justo antes o después de una bifurcación en "Y" del cardiomiocito',
              ],
              specialStainsNote:
                'FMED Uruguay (#38b_corazon_hft1) demuestra los discos intercalares con máxima nitidez mediante Hematoxilina Fosfotúngstica de Mallory; Zaragoza los muestra en CorazonMio_L_porta.htm.',
            },
          },
          {
            id: 'heart-40x-miofibrillas',
            name: 'Miofibrillas y estriaciones',
            category: 'Aparato contráctil',
            shortRole: 'Sarcómeros ordenados de actina y miosina responsables del acortamiento sistólico.',
            color: '#EC4899',
            anchor: [32, 42],
            maskRecipe: {
              mode: 'cytology-stain',
              stainFilter: 'eosin-pink',
              minE: 0.11,
              maxH: 0.20,
              minL: 0.45,
              maxL: 0.78,
              smoothPasses: 1,
              minComponentPx: 45,
            },
            deepDive: {
              insideComponents: [
                'Filamentos gruesos de miosina (bandas A) y delgados de actina (bandas I y discos Z)',
                'Hileras longitudinales de mitocondrias voluminosas intercaladas entre miofibrillas',
                'Díadas de túbulo T y retículo sarcoplásmico a nivel de la línea Z',
              ],
              functionDetail:
                'Transforman la energía del ATP en fuerza mecánica mediante el deslizamiento de miofilamentos activado por calcio.',
              recognitionClues:
                'Sarcoplasma intensamente rosado con fino patrón bandeado transversal que se separa suavemente alrededor de cada núcleo.',
              differentialNote:
                'Las estriaciones son menos marcadas que en el músculo esquelético debido a las abundantes mitocondrias intercaladas.',
            },
          },
          {
            id: 'heart-40x-endomisio',
            name: 'Endomisio y colágeno',
            category: 'Tejido conectivo intramiocárdico',
            shortRole: 'Rodea cada cardiomiocito portando la densa red de capilares sanguíneos y fibras reticulares.',
            color: '#06B6D4',
            anchor: [63, 73],
            maskRecipe: {
              mode: 'cytology-stain',
              stainFilter: 'pale-connective',
              minL: 0.77,
              maxE: 0.12,
              maxH: 0.15,
              smoothPasses: 1,
              minComponentPx: 22,
            },
            deepDive: {
              insideComponents: [
                'Fibras reticulares (colágeno tipo III) y finas fibras colágenas',
                'Capilares sanguíneos continuos que nutren cada fibra muscular',
                'Fibroblastos con núcleos muy delgados, oscuros y aplanados fuera del cardiomiocito',
              ],
              functionDetail:
                'Mantiene la arquitectura de los cardiomiocitos, transmite fuerzas al esqueleto fibroso y suministra oxígeno de forma ininterrumpida.',
              recognitionClues:
                'Corredores pálidos sinuosos entre las fibras musculares rosadas, a menudo con pequeños núcleos fusiformes oscuros.',
              differentialNote:
                'Los núcleos de fibroblastos y células endoteliales capilares se ven estrechos y fuera de la fibra muscular, no ovalados en el centro.',
            },
          },
          {
            id: 'heart-40x-bifurcaciones',
            name: 'Bifurcaciones de cardiomiocitos',
            category: 'Morfología en red ramificada',
            shortRole: 'Ramificaciones en forma de "Y" que integran el miocardio en una malla tridimensional continua.',
            color: '#10B981',
            anchor: [68, 25],
            maskRecipe: {
              mode: 'cytology-stain',
              positiveSeeds: [[68, 24], [22, 52], [78, 67]],
              searchRadiusPct: 11,
              stainFilter: 'eosin-pink',
              minE: 0.11,
              maxH: 0.21,
              maxL: 0.78,
              smoothPasses: 1,
              minComponentPx: 30,
            },
            deepDive: {
              insideComponents: [
                'Ramas laterales sarcoplásmicas que se dividen y anastomosan con fibras vecinas',
                'Discos intercalares situados frecuentemente cerca de los puntos de unión',
              ],
              functionDetail:
                'Permite que la onda de contracción y la tensión mecánica se distribuyan de manera uniforme por toda la pared ventricular.',
              recognitionClues:
                'Uniones en forma de "Y" o "H" donde una fibra cardíaca se abre en dos brazos que se enlazan con las contiguas.',
              differentialNote:
                'Las fibras musculares esqueléticas son cilindros largos paralelos sin ramificaciones, por lo que las bifurcaciones confirman músculo cardíaco.',
            },
          },
        ],
      },
    },
  },
  {
    id: 'organ-arteria-muscular',
    hito: 2,
    systemId: 'sys-cardiovascular',
    name: 'Arteria Muscular',
    subtitle: 'Pared vascular: endotelio, lámina elástica y túnicas',
    stain: 'H&E',
    thumbnailUrl: ARTERY_IMG,
    sourceCitation: 'Ross Cap. 13 (Arterias Musculares) · Gartner & Hiatt Cap. 11',
    summary:
      'Corte transversal de arteria de distribución. Ideal para estudiar el sombreado exacto de monocapas delgadas como el endotelio y la lámina elástica interna ondulada.',
    libraryProtocolNote:
      'FMED Uruguay: Arteria muscular H&E (#50a), Orceína (#50, tiñe en pardo-rojizo la lámina elástica interna y externa) y TCG-O (#49a). Zaragoza: ArtMusc_HE y ArtMusc_O (Orceína). Histology Guide: MH-061-062 Popliteal Artery & MHS-279 Femoral Artery.',
    libraryLinks: [
      {
        institution: 'FMED Uruguay (Udelar)',
        label: 'FMED Uruguay — Arteria Muscular H&E y Orceína (#50a)',
        url: 'https://microscopiovirtual.fmed.edu.uy/microscopio/50a_arteria_muscular_he.htm',
      },
      {
        institution: 'Universidad de Zaragoza',
        label: 'Wzar Zaragoza — Arteria Muscular H&E / Orceína',
        url: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Arterias/ArtMusc_HE_porta.htm',
      },
      {
        institution: 'Histology Guide',
        label: 'Histology Guide — MH 061-062 Popliteal Artery',
        url: 'https://histologyguide.com/slideview/MH-061-062-popliteal-artery-and-vein/09-slide-1.html',
      },
      {
        institution: 'UVigo (MMegías)',
        label: 'UVigo — Vasos Sanguíneos: Arteria Muscular',
        url: 'https://webs.uvigo.es/mmegias/inicio.html',
      },
      {
        institution: 'University of Michigan',
        label: 'Michigan — Arteries and Veins',
        url: 'https://histology.medicine.umich.edu/',
      },
    ],
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: ARTERY_IMG,
        scaleBarMicrons: 500,
        defaultZoom: 1,
        objectiveOverview:
          'Reconocimiento panorámico de las tres túnicas concéntricas de la pared arterial desde la luz vascular hacia la adventicia periférica.',
        structures: [
          {
            id: 'art-4x-luz',
            name: 'Luz vascular arterial',
            category: 'Espacio luminal',
            shortRole: 'Conducto central de pared resistente por donde fluye sangre oxigenada a alta presión.',
            color: '#F59E0B',
            anchor: [24, 18],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 0, w: 78, h: 48 },
              positiveSeeds: [[20, 14], [48, 10]],
              stainFilter: 'lumen-white',
              lumenMinLum: 0.88,
              stainTolerance: 0.24,
              edgeBarrier: 0.45,
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Espacio luminal redondeado y bien conservado gracias al grosor de la túnica media',
                'Borde interno suavemente festoneado por la contracción post mortem de la lámina elástica',
              ],
              functionDetail:
                'Mantiene un calibre regulado mediante vasoconstricción y vasodilatación para distribuir flujo sanguíneo a órganos específicos.',
              recognitionClues:
                'Cavidad blanca amplia en la esquina superior izquierda, con contorno arqueado muy definido.',
              differentialNote:
                'A diferencia de las venas vecinas de pared colapsable y luz irregular, la arteria conserva una luz firme y circular.',
            },
          },
          {
            id: 'art-4x-intima',
            name: 'Túnica íntima',
            category: 'Capa vascular interna',
            shortRole: 'Aísla la sangre de la matriz subendotelial y marca el límite con la lámina elástica interna.',
            color: '#06B6D4',
            anchor: [48, 35],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 0, w: 85, h: 55 },
              lumenSeeds: [[20, 12], [50, 8]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 1,
              maxDistPx: 14,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 25,
            },
            deepDive: {
              insideComponents: [
                'Endotelio (epitelio plano simple)',
                'Delgada capa subendotelial de tejido conectivo laxo',
                'Lámina elástica interna prominente y ondulada',
              ],
              functionDetail:
                'Regula la permeabilidad vascular, la hemostasia y el tono del músculo liso subyacente mediante señales vasodilatadoras.',
              recognitionClues:
                'Cinta fina y curva que abraza con exactitud la frontera entre la luz blanca y el músculo liso rosado.',
              differentialNote:
                'En las arterias musculares es relativamente delgada pero culmina en una lámina elástica interna muy refringente.',
            },
          },
          {
            id: 'art-4x-media',
            name: 'Túnica media',
            category: 'Capa muscular concéntrica',
            shortRole: 'Capa predominante en arterias musculares; controla activamente el diámetro vascular y la presión arterial.',
            color: '#EC4899',
            anchor: [52, 56],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 8, w: 94, h: 86 },
              lumenSeeds: [[20, 12], [50, 8]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 15,
              maxDistPx: 86,
              stainFilter: 'eosin-pink',
              smoothPasses: 1,
              minComponentPx: 80,
            },
            deepDive: {
              insideComponents: [
                'Hasta 20–40 capas concéntricas de células musculares lisas',
                'Fibras elásticas finas, colágeno tipo III y proteoglucanos sintetizados por los propios miocitos lisos',
                'Lámina elástica externa en su límite con la adventicia',
              ],
              functionDetail:
                'Contrae o relaja la pared arterial en respuesta a estímulos simpáticos y locales, regulando la resistencia vascular periférica.',
              recognitionClues:
                'Banda gruesa concéntrica rosada con numerosos núcleos alargados orientados paralelamente a la curvatura del vaso.',
              differentialNote:
                'En venas de calibre equivalente la túnica media es mucho más delgada que la túnica adventicia.',
            },
          },
          {
            id: 'art-4x-adventicia',
            name: 'Túnica adventicia',
            category: 'Capa conectiva externa',
            shortRole: 'Ancla la arteria a los tejidos vecinos y transporta vasa vasorum y nervios vasomotores.',
            color: '#10B981',
            anchor: [76, 84],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 10, y: 50, w: 90, h: 50 },
              lumenSeeds: [[94, 92], [88, 95]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 1,
              maxDistPx: 42,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Tejido conectivo denso irregular con haces longitudinales de colágeno tipo I y fibras elásticas',
                'Fibroblastos y pequeños vasos nutricios (vasa vasorum)',
                'Fibras nerviosas simpáticas (nervi vasorum)',
              ],
              functionDetail:
                'Brinda resistencia a la sobredistensión, fija el vaso a su lecho anatómico y nutre la porción externa de la pared arterial.',
              recognitionClues:
                'Banda periférica de textura más laxa y fibrosa dispuesta por fuera de la masa muscular compacta.',
              differentialNote:
                'Carece de la organización concéntrica densa de miocitos lisos propia de la túnica media.',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: ARTERY_IMG,
        scaleBarMicrons: 200,
        defaultZoom: 1.75,
        objectiveOverview:
          'Separación precisa entre el endotelio luminal, la lámina elástica interna ondulada y las láminas concéntricas de músculo liso.',
        structures: [
          {
            id: 'art-10x-endotelio',
            name: 'Endotelio vascular',
            category: 'Epitelio plano simple',
            shortRole: 'Barrera selectiva monocelular en contacto directo con el torrente sanguíneo.',
            color: '#06B6D4',
            anchor: [48, 34],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 0, w: 80, h: 52 },
              lumenSeeds: [[20, 12], [50, 8]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 1,
              maxDistPx: 6,
              stainFilter: 'any-tissue',
              smoothPasses: 0,
              minComponentPx: 18,
            },
            deepDive: {
              insideComponents: [
                'Células endoteliales aplanadas con núcleos que protruyen levemente hacia la luz',
                'Cuerpos de Weibel-Palade (factor de von Willebrand) y uniones estrechas',
              ],
              functionDetail:
                'Mantiene la fluidez sanguínea, regula el tráfico leucocitario y responde al esfuerzo cortante (shear stress) liberando óxido nítrico.',
              recognitionClues:
                'Cinta celular mínima pegada exactamente al borde interno de la luz blanca, siguiendo cada pliegue.',
              differentialNote:
                'A diferencia del epitelio cúbico o cilíndrico, su citoplasma es casi imperceptible salvo por el relieve de sus núcleos planos.',
            },
          },
          {
            id: 'art-10x-elastica',
            name: 'Lámina elástica interna',
            category: 'Membrana elástica fenestrada',
            shortRole: 'Banda elástica ondulada que separa la túnica íntima de la túnica media y absorbe la onda de pulso.',
            color: '#F59E0B',
            anchor: [51, 38],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 2, w: 82, h: 56 },
              lumenSeeds: [[20, 12], [50, 8]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 6,
              maxDistPx: 15,
              stainFilter: 'any-tissue',
              minE: 0.14,
              smoothPasses: 0,
              minComponentPx: 18,
            },
            deepDive: {
              insideComponents: [
                'Hoja continua y fenestrada de elastina densa',
                'Fenestraciones microscópicas que permiten el paso de nutrientes hacia el músculo liso interno',
              ],
              functionDetail:
                'Recupera el calibre arterial tras cada sístole y delimita con nitidez el límite histológico entre íntima y media.',
              recognitionClues:
                'Banda intensamente eosinófila-magenta de trayecto festoneado/ondulado inmediatamente debajo del endotelio.',
              differentialNote:
                'Es el rasgo diagnóstico por excelencia de una arteria muscular; en las venas suele estar ausente o muy fragmentada.',
            },
          },
          {
            id: 'art-10x-musculo-liso',
            name: 'Miocitos lisos (túnica media)',
            category: 'Músculo liso vascular',
            shortRole: 'Fibras musculares lisas concéntricas que generan el tono vasomotor.',
            color: '#EC4899',
            anchor: [52, 56],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 2, y: 10, w: 92, h: 82 },
              lumenSeeds: [[20, 12], [50, 8]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 17,
              maxDistPx: 76,
              stainFilter: 'eosin-pink',
              smoothPasses: 1,
              minComponentPx: 50,
            },
            deepDive: {
              insideComponents: [
                'Células musculares lisas fusiformes dispuestas en espiral cerrada',
                'Núcleos centrales alargados en forma de cigarro o tirabuzón al contraerse',
              ],
              functionDetail:
                'Responden a noradrenalina, angiotensina II y endotelina para modular la distribución de flujo sanguíneo.',
              recognitionClues:
                'Capas paralelas rosadas de gran espesor con núcleos basófilos elongados sin estriaciones transversales.',
              differentialNote:
                'No presenta fibroblastos entre sus capas: las propias células musculares lisas fabrican toda la matriz de la túnica media.',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: ARTERY_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.7,
        objectiveOverview:
          'Gran aumento sobre la frontera íntima-media: delimitación a nivel celular de células endoteliales, pliegues de la lámina elástica interna y núcleos de músculo liso.',
        structures: [
          {
            id: 'art-40x-cel-endotelial',
            name: 'Células endoteliales (monocapa)',
            category: 'Detalle citológico',
            shortRole: 'Células escamosas activas metabólicamente que tapizan la luz arterial.',
            color: '#06B6D4',
            anchor: [48, 34],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 0, w: 80, h: 50 },
              lumenSeeds: [[20, 12], [50, 8]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 1,
              maxDistPx: 5,
              stainFilter: 'any-tissue',
              smoothPasses: 0,
              minComponentPx: 12,
            },
            deepDive: {
              insideComponents: [
                'Núcleos aplanados basófilos sobresaliendo hacia la luz por contracción vascular',
                'Citoplasma extremadamente fino con vesículas de pinocitosis',
              ],
              functionDetail:
                'Constituyen un órgano endocrino-paracrino clave en la regulación del tono vascular y la inflamación.',
              recognitionClues:
                'Única fila de núcleos oscuros directamente adherida a la frontera blanca de la luz.',
              differentialNote:
                'Nunca se apilan en múltiples capas; si ves núcleos más profundos, ya pertenecen a la túnica media.',
            },
          },
          {
            id: 'art-40x-elastica-ondulada',
            name: 'Pliegues de la lámina elástica interna',
            category: 'Matriz elástica',
            shortRole: 'Banda festoneada refringente de elastina pura debajo del endotelio.',
            color: '#F59E0B',
            anchor: [51, 38],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 2, w: 82, h: 54 },
              lumenSeeds: [[20, 12], [50, 8]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 5,
              maxDistPx: 14,
              stainFilter: 'magenta-dark',
              minE: 0.17,
              smoothPasses: 0,
              minComponentPx: 12,
            },
            deepDive: {
              insideComponents: [
                'Elastina altamente eosinófila formando crestas y valles regulares',
                'Fenestras invisibles a H&E rutinario pero funcionales para difusión',
              ],
              functionDetail:
                'Confiere elasticidad inmediata a la íntima y actúa como barrera física frente a la migración celular.',
              recognitionClues:
                'Cinta brillante de color magenta-rosado oscuro que ondula como un acordeón justo debajo del endotelio.',
              differentialNote:
                'Su tono es más vivo y homogéneo (sin núcleos) que el citoplasma de las células musculares lisas.',
              microCharacters: [
                'Crestas y valles periódicos causados por la contracción agónica del músculo liso subyacente',
                'Banda altamente refringente de 2–4 µm sin núcleos propios',
                'Separación directa entre el tejido subendotelial escaso y la primera capa de miocitos lisos',
              ],
              specialStainsNote:
                'En Wzar Zaragoza (ArtMusc_O_porta.htm) y FMED Uruguay (#50_arteria_muscular_vena_orceina.htm) la orceína la delimita como una cinta pardo-oscura inconfundible frente a la vena acompañante.',
            },
          },
          {
            id: 'art-40x-nucleos-lisos',
            name: 'Núcleos de miocitos lisos',
            category: 'Citología muscular lisa',
            shortRole: 'Núcleos fusiformes centrales característicos del músculo liso vascular.',
            color: '#6366F1',
            anchor: [52, 54],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 10, y: 28, w: 78, h: 52 },
              stainFilter: 'hematoxylin',
              minH: 0.25,
              maxL: 0.65,
              smoothPasses: 0,
              minComponentPx: 6,
              maxComponentPx: 450,
            },
            deepDive: {
              insideComponents: [
                'Núcleos largos de extremos romos (forma de puro o sacacorchos en contracción)',
                'Cromatina finamente granular distribuida de modo uniforme',
              ],
              functionDetail:
                'Regulan tanto la maquinaria contráctil como la síntesis de colágeno y elastina de la pared arterial.',
              recognitionClues:
                'Bastoncillos púrpura alineados concéntricamente siguiendo el arco de la túnica media.',
              differentialNote:
                'Son más gruesos y con extremos romos comparados con los núcleos aguzados de los fibroblastos de la adventicia.',
            },
          },
        ],
      },
    },
  },
  {
    id: 'organ-traquea',
    hito: 2,
    systemId: 'sys-respiratorio',
    anatomicalGroup: 'Vías respiratorias bajas',
    name: 'Tráquea',
    subtitle: 'Epitelio respiratorio ciliado, membrana basal y anillo en C de cartílago hialino',
    stain: 'H&E',
    thumbnailUrl: TRACHEA_IMG,
    sourceCitation: 'Ross Cap. 19 (Tráquea) · Gartner & Hiatt Cap. 15',
    summary:
      'Pared traqueal completa que integra el epitelio cilíndrico pseudoestratificado ciliado con células caliciformes, membrana basal gruesa, lámina propia y anillo de cartílago hialino.',
    libraryProtocolNote:
      'FMED Uruguay: Tráquea H&E (#76a) y PAS-Hematoxilina (#76_traquea_PASH_hd, tiñe intensamente en magenta la membrana basal gruesa y la mucina de las células caliciformes). Zaragoza: Traquea1_porta.htm. Histology Guide: MH-136 Trachea.',
    libraryLinks: [
      {
        institution: 'FMED Uruguay (Udelar)',
        label: 'FMED Uruguay — Tráquea H&E y PAS-H (#76)',
        url: 'https://microscopiovirtual.fmed.edu.uy/microscopio/76a_traquea_he.htm',
      },
      {
        institution: 'Universidad de Zaragoza',
        label: 'Wzar Zaragoza — Tráquea (Mucosa y Cartílago)',
        url: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Traquea/Traquea1_porta.htm',
      },
      {
        institution: 'Histology Guide',
        label: 'Histology Guide — MH 136 Trachea',
        url: 'https://histologyguide.com/slideview/MH-136-trachea/17-slide-1.html',
      },
      {
        institution: 'UVigo (MMegías)',
        label: 'UVigo — Tráquea y Epitelio Respiratorio',
        url: 'https://webs.uvigo.es/mmegias/inicio.html',
      },
      {
        institution: 'University of Michigan',
        label: 'Michigan — Respiratory System',
        url: 'https://histology.medicine.umich.edu/',
      },
    ],
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: TRACHEA_IMG,
        scaleBarMicrons: 500,
        defaultZoom: 1,
        objectiveOverview:
          'Arquitectura estratificada de la pared traqueal: mucosa respiratoria luminal, submucosa vascularizada y placa de cartílago hialino.',
        structures: [
          {
            id: 'trach-4x-mucosa',
            name: 'Mucosa y epitelio respiratorio',
            category: 'Capa mucosa interna',
            shortRole: 'Acondiciona, humedece y limpia el aire inspirado mediante el aparato mucociliar.',
            color: '#06B6D4',
            anchor: [50, 21],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 0, w: 100, h: 42 },
              lumenSeeds: [[50, 3], [15, 3], [85, 3]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 1,
              maxDistPx: 48,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 50,
            },
            deepDive: {
              insideComponents: [
                'Epitelio cilíndrico pseudoestratificado ciliado',
                'Células caliciformes secretoras de mucina',
                'Membrana basal eosinófila gruesa',
              ],
              functionDetail:
                'Atrapa partículas inhaladas en la capa de moco y las barre hacia la faringe gracias al batido ciliar coordinado.',
              recognitionClues:
                'Franja superior muy celular con núcleos dispuestos a varias alturas y borde apical ciliado.',
              differentialNote:
                'A diferencia del epitelio estratificado plano, todas sus células tocan la membrana basal y exhiben cilios.',
            },
          },
          {
            id: 'trach-4x-submucosa',
            name: 'Lámina propia y submucosa',
            category: 'Tejido conectivo vascular',
            shortRole: 'Irriga la mucosa, aporta inmunidad local y contiene glándulas seromucosas.',
            color: '#10B981',
            anchor: [34, 50],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 34, w: 100, h: 38 },
              positiveSeeds: [[30, 50], [68, 50]],
              stainFilter: 'eosin-pink',
              excludeLumen: true,
              stainTolerance: 0.34,
              edgeBarrier: 0.50,
              smoothPasses: 1,
              minComponentPx: 60,
            },
            deepDive: {
              insideComponents: [
                'Tejido conectivo laxo rico en fibras elásticas y capilares sanguíneos',
                'Acinos glandulares seromucosos traqueales',
                'Infiltrado difuso de linfocitos y células plasmáticas (BALT)',
              ],
              functionDetail:
                'Suministra secreción seromucosa fluida a la superficie traqueal y defiende la vía aérea mediante IgA secretora.',
              recognitionClues:
                'Zona intermedia fibrosa rosada situada entre la membrana basal y el anillo cartilaginoso violáceo.',
              differentialNote:
                'Es más vascularizada y heterogénea que la matriz vítrea homogénea del cartílago subyacente.',
            },
          },
          {
            id: 'trach-4x-cartilago',
            name: 'Anillo de cartílago hialino',
            category: 'Soporte estructural',
            shortRole: 'Mantiene la luz traqueal permanentemente abierta impidiendo el colapso durante la inspiración.',
            color: '#6366F1',
            anchor: [50, 79],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 58, w: 100, h: 42 },
              positiveSeeds: [[50, 78], [26, 82], [74, 82]],
              stainFilter: 'any-tissue',
              excludeLumen: true,
              stainTolerance: 0.36,
              edgeBarrier: 0.45,
              smoothPasses: 1,
              minComponentPx: 80,
            },
            deepDive: {
              insideComponents: [
                'Matriz extracelular basófila rica en colágeno tipo II y agrecano',
                'Condrocitos alojados en lagunas formando grupos isógenos',
                'Pericondrio fibroso y condrogénico envolvente',
              ],
              functionDetail:
                'Aporta rigidez elástica en forma de herradura (anillos en C) para garantizar la permeabilidad continua de la tráquea.',
              recognitionClues:
                'Placa inferior homogénea de tono lavanda-violáceo repleta de cavidades ovaladas con condrocitos.',
              differentialNote:
                'No contiene vasos sanguíneos en su interior; se nutre exclusivamente por difusión desde el pericondrio.',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: TRACHEA_IMG,
        scaleBarMicrons: 200,
        defaultZoom: 1.8,
        objectiveOverview:
          'Diferenciación clara entre la franja epitelial ciliada, la membrana basal gruesa traqueal y los acinos submucosos.',
        structures: [
          {
            id: 'trach-10x-epitelio',
            name: 'Epitelio pseudoestratificado ciliado',
            category: 'Epitelio respiratorio',
            shortRole: 'Epitelio de conducción con células ciliadas, caliciformes y células basales de reserva.',
            color: '#06B6D4',
            anchor: [50, 21],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 0, w: 100, h: 40 },
              lumenSeeds: [[50, 3], [20, 3], [80, 3]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 1,
              maxDistPx: 44,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Células cilíndricas ciliadas altas con cuerpos basales apicales',
                'Células basales pequeñas (células madre epiteliales)',
                'Células caliciformes intercaladas',
              ],
              functionDetail:
                'Renueva constantemente la mucosa respiratoria y mantiene la escalera mucociliar activa.',
              recognitionClues:
                'Banda densa de núcleos escalonados coronada por una hilera de finos cilios hacia la luz.',
              differentialNote:
                'A pesar de los múltiples niveles nucleares, se clasifica como epitelio simple porque todas las células apoyan en la lámina basal.',
            },
          },
          {
            id: 'trach-10x-mb',
            name: 'Membrana basal gruesa',
            category: 'Lámina reticular prominente',
            shortRole: 'Ancla firmemente el epitelio respiratorio y resiste las fuerzas de cizallamiento del flujo aéreo.',
            color: '#EC4899',
            anchor: [50, 34],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 20, w: 100, h: 30 },
              lumenSeeds: [[50, 3], [20, 3], [80, 3]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 45,
              maxDistPx: 58,
              stainFilter: 'eosin-pink',
              smoothPasses: 1,
              minComponentPx: 25,
            },
            deepDive: {
              insideComponents: [
                'Lámina basal clásica (colágeno tipo IV y laminina)',
                'Lámina reticular extraordinariamente engrosada rica en colágeno tipo III',
              ],
              functionDetail:
                'Brinda anclaje mecánico y sirve de filtro selectivo entre el epitelio y la lámina propia.',
              recognitionClues:
                'Banda rosada acelular, lisa y bien delimitada justo por debajo de los núcleos basales.',
              differentialNote:
                'Es una de las pocas membranas basales claramente visibles con H&E rutinaria sin necesidad de tinción PAS.',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: TRACHEA_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.8,
        objectiveOverview:
          'Enfoque celular sobre el borde ciliar, las células caliciformes mucosecretoras claras y los núcleos escalonados del epitelio respiratorio.',
        structures: [
          {
            id: 'trach-40x-cilios',
            name: 'Borde apical ciliado',
            category: 'Especialización apical',
            shortRole: 'Prolongaciones móviles con axonema 9+2 que propulsan el moco hacia la laringe.',
            color: '#06B6D4',
            anchor: [50, 12],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 0, w: 100, h: 25 },
              lumenSeeds: [[50, 3], [20, 3], [80, 3]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 1,
              maxDistPx: 10,
              stainFilter: 'any-tissue',
              smoothPasses: 0,
              minComponentPx: 15,
            },
            deepDive: {
              insideComponents: [
                'Axonemas de microtúbulos (9 pares periféricos + 1 par central) impulsados por dineína',
                'Línea oscura continua de cuerpos basales en el polo apical celular',
              ],
              functionDetail:
                'Genera un batido rítmico sincronizado (~10–15 Hz) que evacua polvo, bacterias y detritos atrapados.',
              recognitionClues:
                'Ribete piloso fino sobre el margen superior del epitelio, separado por una línea basal oscura.',
              differentialNote:
                'Los cilios son más largos e individualizables que las microvellosidades (chapa estriada) del intestino.',
              microCharacters: [
                'Línea oscura continua de cuerpos basales justo debajo de la membrana apical',
                'Prolongaciones ciliares individuales de ~5–7 µm proyectadas hacia la luz',
                'Interrupción abrupta del ribete ciliar en cada abertura de célula caliciforme',
              ],
              specialStainsNote:
                'En FMED Uruguay (#76_traquea_PASH_hd) la técnica PAS-H contrasta el borde ciliar claro frente a la mucina fucsia brillante de las células caliciformes y la membrana basal gruesa.',
            },
          },
          {
            id: 'trach-40x-caliciformes',
            name: 'Células caliciformes',
            category: 'Glándula unicelular mucosa',
            shortRole: 'Sintetizan y liberan mucinógeno que hidrata y protege la superficie traqueal.',
            color: '#F59E0B',
            anchor: [47, 19],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 10, y: 10, w: 80, h: 22 },
              stainFilter: 'pale-connective',
              minL: 0.78,
              maxE: 0.13,
              maxH: 0.14,
              smoothPasses: 1,
              minComponentPx: 12,
              maxComponentPx: 320,
            },
            deepDive: {
              insideComponents: [
                'Teca apical dilatada repleta de gránulos de mucinógeno claros con H&E',
                'Núcleo basófilo comprimido y desplazado hacia el pedículo basal',
              ],
              functionDetail:
                'Produce la capa viscosa superficial del moco respiratorio donde quedan adheridas las partículas inhaladas.',
              recognitionClues:
                'Espacios ovalados pálidos en forma de cáliz intercalados entre las células cilíndricas rosadas.',
              differentialNote:
                'Carecen de cilios en su polo apical; aumentan notablemente ante irritación crónica (ej. tabaquismo).',
            },
          },
          {
            id: 'trach-40x-nucleos',
            name: 'Núcleos pseudoestratificados',
            category: 'Organización nuclear',
            shortRole: 'Núcleos basales y cilíndricos dispuestos a múltiples alturas dentro de una misma monocapa.',
            color: '#6366F1',
            anchor: [52, 26],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 2, y: 12, w: 96, h: 24 },
              stainFilter: 'hematoxylin',
              minH: 0.24,
              maxL: 0.65,
              smoothPasses: 0,
              minComponentPx: 6,
            },
            deepDive: {
              insideComponents: [
                'Núcleos redondeados inferiores pertenecientes a células basales progenitoras',
                'Núcleos ovalados medios y altos de células cilíndricas ciliadas',
              ],
              functionDetail:
                'Permite empaquetar un gran número de células ciliadas y de reserva sobre una misma lámina basal.',
              recognitionClues:
                'Banda densa de puntos púrpura escalonados que ocupa los dos tercios inferiores del epitelio.',
              differentialNote:
                'A diferencia de un epitelio estratificado verdadero, no existe una capa apical de células aplanadas.',
            },
          },
        ],
      },
    },
  },
  {
    id: 'organ-tiroides',
    hito: 2,
    systemId: 'sys-endocrino',
    name: 'Glándula Tiroides',
    subtitle: 'Folículos tiroideos, coloide y epitelio cúbico simple',
    stain: 'H&E',
    thumbnailUrl: THYROID_IMG,
    sourceCitation: 'Ross Cap. 21 (Glándula Tiroides) · Gartner & Hiatt Cap. 13',
    summary:
      'Parénquima endocrino organizado en unidades esféricas llenas de coloide eosinófilo y tapizadas por un anillo nítido de células foliculares cúbicas simples.',
    libraryProtocolNote:
      'FMED Uruguay: Tiroides H&E (#84) y Microscopía Electrónica de Transmisión de célula folicular (MET #84e_tiroides_cel_folicular_met_1, muestra RER dilatado y microvellosidades hacia el coloide). Zaragoza: Tiroides_porta.htm. Histology Guide: MH-151 Thyroid.',
    libraryLinks: [
      {
        institution: 'FMED Uruguay (Udelar)',
        label: 'FMED Uruguay — Tiroides H&E y MET (#84)',
        url: 'https://microscopiovirtual.fmed.edu.uy/microscopio/84_tiroides_he.htm',
      },
      {
        institution: 'Universidad de Zaragoza',
        label: 'Wzar Zaragoza — Glándula Tiroides',
        url: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Tiroides/Tiroides_porta.htm',
      },
      {
        institution: 'Histology Guide',
        label: 'Histology Guide — MH 151 Thyroid Gland',
        url: 'https://histologyguide.com/slideview/MH-151-thyroid/13-slide-1.html',
      },
      {
        institution: 'UVigo (MMegías)',
        label: 'UVigo — Sistema Endocrino: Tiroides',
        url: 'https://webs.uvigo.es/mmegias/inicio.html',
      },
      {
        institution: 'University of Michigan',
        label: 'Michigan — Endocrine System',
        url: 'https://histology.medicine.umich.edu/',
      },
    ],
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: THYROID_IMG,
        scaleBarMicrons: 500,
        defaultZoom: 1,
        objectiveOverview:
          'Organización folicular panorámica: múltiples cavidades redondeadas colmadas de coloide rosado separadas por delicado estroma capilar.',
        structures: [
          {
            id: 'thy-4x-coloide',
            name: 'Coloide tiroideo',
            category: 'Reserva hormonal extracelular',
            shortRole: 'Almacena tiroglobulina yodada, precursor directo de las hormonas tiroideas T3 y T4.',
            color: '#EC4899',
            anchor: [47, 26],
            maskRecipe: {
              mode: 'stain-watershed',
              positiveSeeds: [
                [47, 25],
                [48, 65],
                [70, 28],
                [71, 63],
                [14, 28],
                [12, 65],
              ],
              stainFilter: 'eosin-pink',
              excludeLumen: true,
              stainTolerance: 0.20,
              edgeBarrier: 0.28,
              smoothPasses: 1,
              minComponentPx: 80,
            },
            deepDive: {
              insideComponents: [
                'Tiroglobulina (glucoproteína yodada) en fase gelatinosa homogénea',
                'Ocasionales vacuolas de resorción periféricas en folículos hiperactivos',
              ],
              functionDetail:
                'Constituye la única reserva hormonal extracelular masiva del cuerpo humano, capaz de sostener niveles de T3/T4 durante semanas.',
              recognitionClues:
                'Masas redondeadas o poligonales de color rosado intenso completamente homogéneo y sin núcleos.',
              differentialNote:
                'A diferencia del lumen vacío de un túbulo renal o un vaso, la cavidad folicular tiroidea está rellena de proteína eosinófila.',
            },
          },
          {
            id: 'thy-4x-epitelio',
            name: 'Epitelio folicular cúbico simple',
            category: 'Epitelio glandular endocrino',
            shortRole: 'Sintetiza tiroglobulina, capta yodo y endocita coloide para secretar T3 y T4 a los capilares.',
            color: '#06B6D4',
            anchor: [47, 46],
            maskRecipe: {
              mode: 'boundary-ribbon',
              lumenSeeds: [
                [47, 25],
                [48, 65],
                [70, 28],
                [71, 63],
                [14, 28],
                [12, 65],
              ],
              seedTarget: 'color-match',
              stainTolerance: 0.19,
              edgeBarrier: 0.28,
              minDistPx: 1,
              maxDistPx: 10,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 20,
            },
            deepDive: {
              insideComponents: [
                'Células foliculares (tirocitos) cúbicas en estado eutiroideo',
                'Núcleos redondeados centrales alineados como collar alrededor del coloide',
                'Lámina basal continua que separa el folículo del estroma capilar',
              ],
              functionDetail:
                'Ejecuta tanto la secreción exocrina de tiroglobulina hacia el coloide como la liberación endocrina basal de T3 y T4.',
              recognitionClues:
                'Anillo continuo de una sola fila de células con núcleos oscuros redondos rodeando exactamente cada gota de coloide.',
              differentialNote:
                'Su altura varía con la actividad: plano en reposo, cúbico en actividad normal y cilíndrico bajo estimulación intensa por TSH.',
            },
          },
          {
            id: 'thy-4x-estroma',
            name: 'Estroma interfolicular y capilares',
            category: 'Tejido conectivo fenestrado',
            shortRole: 'Red capilar fenestrada que recoge rápidamente las hormonas liberadas y aloja células C.',
            color: '#10B981',
            anchor: [56, 41],
            maskRecipe: {
              mode: 'cytology-stain',
              stainFilter: 'pale-connective',
              minL: 0.78,
              maxE: 0.12,
              maxH: 0.14,
              smoothPasses: 1,
              minComponentPx: 18,
            },
            deepDive: {
              insideComponents: [
                'Tejido conectivo reticular escaso entre folículos vecinos',
                'Abundantes capilares fenestrados íntimamente adosados a la membrana basal',
                'Pequeños nidos de células parafoliculares (C)',
              ],
              functionDetail:
                'Garantiza el paso inmediato de las hormonas tiroideas y la calcitonina hacia la circulación sistémica.',
              recognitionClues:
                'Espacios angulares claros y estrechos en las intersecciones donde confluyen tres o más folículos.',
              differentialNote:
                'No confundir estos espacios interfoliculares vascularizados con artefactos de separación del coloide.',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: THYROID_IMG,
        scaleBarMicrons: 200,
        defaultZoom: 1.75,
        objectiveOverview:
          'Evaluación de la altura del epitelio cúbico simple y la nitidez de la interfase coloide-tirocito.',
        structures: [
          {
            id: 'thy-10x-anillo',
            name: 'Anillo de tirocitos cúbicos',
            category: 'Epitelio cúbico simple',
            shortRole: 'Monocapa secretora que envuelve cada folículo tiroideo.',
            color: '#06B6D4',
            anchor: [47, 45],
            maskRecipe: {
              mode: 'boundary-ribbon',
              lumenSeeds: [
                [47, 25],
                [48, 65],
                [70, 28],
                [71, 63],
              ],
              seedTarget: 'color-match',
              stainTolerance: 0.19,
              edgeBarrier: 0.28,
              minDistPx: 1,
              maxDistPx: 9,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 20,
            },
            deepDive: {
              insideComponents: [
                'Tirocitos poligonales de igual altura y anchura',
                'Aparato de Golgi supranuclear y microvellosidades cortas hacia el coloide',
              ],
              functionDetail:
                'Organifica el yodo en la interfase apical mediante la enzima peroxidasa tiroidea (TPO).',
              recognitionClues:
                'Collar uniforme de núcleos esféricos bordeando el contorno exacto del coloide rosado.',
              differentialNote:
                'Cada folículo posee su propio anillo completo; cuando dos folículos se tocan, sus epitelios quedan espalda con espalda.',
            },
          },
          {
            id: 'thy-10x-coloide',
            name: 'Coloide homogéneo (tiroglobulina)',
            category: 'Contenido folicular',
            shortRole: 'Depósito proteico yodado en el lumen folicular.',
            color: '#EC4899',
            anchor: [48, 65],
            maskRecipe: {
              mode: 'stain-watershed',
              positiveSeeds: [[47, 25], [48, 65], [70, 28], [71, 63]],
              stainFilter: 'eosin-pink',
              excludeLumen: true,
              stainTolerance: 0.20,
              edgeBarrier: 0.28,
              smoothPasses: 1,
              minComponentPx: 80,
            },
            deepDive: {
              insideComponents: [
                'Tiroglobulina rica en residuos tirosilo monoyodados y diyodados (MIT/DIT)',
              ],
              functionDetail:
                'Provee sustrato inmediato para la endocitosis lisosomal regulada por TSH hipofisaria.',
              recognitionClues:
                'Superficie eosinófila lisa y uniforme limitada netamente por los ápices de los tirocitos.',
              differentialNote:
                'Pequeñas hendiduras blancas periféricas suelen deberse a retracción del coloide durante la fijación.',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: THYROID_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.6,
        objectiveOverview:
          'Detalle citológico de los núcleos esféricos de tirocitos y las células parafoliculares (C) en los intersticios foliculares.',
        structures: [
          {
            id: 'thy-40x-nucleos',
            name: 'Núcleos esféricos de tirocitos',
            category: 'Citología folicular',
            shortRole: 'Núcleos redondos centrales característicos del epitelio cúbico simple.',
            color: '#6366F1',
            anchor: [57, 26],
            maskRecipe: {
              mode: 'cytology-stain',
              stainFilter: 'hematoxylin',
              minH: 0.26,
              maxL: 0.62,
              smoothPasses: 0,
              minComponentPx: 8,
              maxComponentPx: 450,
            },
            deepDive: {
              insideComponents: [
                'Núcleos redondeados de cromatina condensada homogénea',
                'Espaciado regular a lo largo del perímetro folicular',
              ],
              functionDetail:
                'Coordinan la transcripción de tiroglobulina, simportador Na+/I- y peroxidasa tiroidea.',
              recognitionClues:
                'Cuentas púrpura esféricas alineadas con regularidad alrededor de cada círculo rosado de coloide.',
              differentialNote:
                'Son más pequeños y oscuros que los núcleos ovalados pálidos de las células parafoliculares C.',
            },
          },
          {
            id: 'thy-40x-celulas-c',
            name: 'Células parafoliculares (C) y estroma',
            category: 'Secreción de calcitonina',
            shortRole: 'Secretan calcitonina para reducir la calcemia inhibiendo la resorción ósea osteoclástica.',
            color: '#F59E0B',
            anchor: [56, 41],
            maskRecipe: {
              mode: 'cytology-stain',
              positiveSeeds: [[56, 41], [35, 45], [86, 25]],
              searchRadiusPct: 9,
              stainFilter: 'pale-connective',
              minL: 0.72,
              maxE: 0.16,
              smoothPasses: 1,
              minComponentPx: 12,
            },
            deepDive: {
              insideComponents: [
                'Células neuroendocrinas derivadas de la cresta neural (cuerpo ultimobranquial)',
                'Citoplasma más amplio y pálido que el de los tirocitos vecinos',
                'Nunca contactan la luz del coloide folicular',
              ],
              functionDetail:
                'Monitorizan el calcio sérico y liberan calcitonina hacia los capilares interfoliculares ante hipercalcemia.',
              recognitionClues:
                'Pequeños grupos de células pálidas situadas en la periferia de los folículos, encajadas en los ángulos interfoliculares.',
              differentialNote:
                'A diferencia de los tirocitos, su citoplasma es más claro y no participan en la síntesis de T3/T4.',
            },
          },
        ],
      },
    },
  },
  {
    id: 'organ-intestino-delgado',
    hito: 3,
    systemId: 'sys-digestivo',
    name: 'Intestino Delgado (Yeyuno)',
    subtitle: 'Vellosidades, chapa estriada y criptas de Lieberkühn',
    stain: 'H&E',
    thumbnailUrl: INTESTINE_IMG,
    summary:
      'Mucosa absortiva con vellosidades digitiformes recubiertas por epitelio cilíndrico simple con chapa estriada, células caliciformes y criptas intestinales.',
    libraryProtocolNote:
      'FMED Uruguay: Yeyuno H&E (#9), Íleon PAS-H (#9_intestino_delgado_ileon_pash, destaca glucocálix de chapa estriada y caliciformes) y MET de célula de Paneth (#9e). Zaragoza: ID_YeyunoMuc_porta.htm. Histology Guide: Cap. 14 GI Tract.',
    libraryLinks: [
      {
        institution: 'FMED Uruguay (Udelar)',
        label: 'FMED Uruguay — Yeyuno H&E, PAS-H y MET (#9)',
        url: 'https://microscopiovirtual.fmed.edu.uy/microscopio/9_intestino_delgado_yeyuno_he.htm',
      },
      {
        institution: 'Universidad de Zaragoza',
        label: 'Wzar Zaragoza — Mucosa de Yeyuno',
        url: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/IntDelgado/ID_YeyunoMuc_porta.htm',
      },
      {
        institution: 'Histology Guide',
        label: 'Histology Guide — Gastrointestinal Tract',
        url: 'https://histologyguide.com/slidebox/14-gastrointestinal-tract.html',
      },
      {
        institution: 'UVigo (MMegías)',
        label: 'UVigo — Intestino Delgado',
        url: 'https://webs.uvigo.es/mmegias/inicio.html',
      },
    ],
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: INTESTINE_IMG,
        scaleBarMicrons: 500,
        defaultZoom: 1,
        objectiveOverview:
          'Vista panorámica de la mucosa intestinal: proyecciones vellosas hacia la luz, glándulas tubulares basales y muscular de la mucosa.',
        structures: [
          {
            id: 'int-4x-epitelio',
            name: 'Epitelio de las vellosidades',
            category: 'Epitelio cilíndrico simple',
            shortRole: 'Maximiza la superficie de absorción de nutrientes digeridos en la luz intestinal.',
            color: '#06B6D4',
            anchor: [39, 25],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 0, w: 100, h: 60 },
              lumenSeeds: [[12, 4], [50, 4], [88, 4]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 1,
              maxDistPx: 14,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 25,
            },
            deepDive: {
              insideComponents: [
                'Enterocitos cilíndricos con chapa estriada (microvellosidades)',
                'Células caliciformes mucosecretoras intercaladas',
              ],
              functionDetail:
                'Completa la digestión terminal con enzimas de membrana y transporta monosacáridos, aminoácidos y lípidos hacia la lámina propia.',
              recognitionClues:
                'Cinta celular continua que contornea exactamente el perfil digitiforme de cada vellosidad.',
              differentialNote:
                'El intestino grueso carece de vellosidades proyectadas hacia la luz; solo presenta criptas.',
            },
          },
          {
            id: 'int-4x-criptas',
            name: 'Criptas de Lieberkühn',
            category: 'Glándulas intestinales',
            shortRole: 'Alojan las células madre epiteliales que renuevan toda la mucosa cada 3 a 5 días.',
            color: '#EC4899',
            anchor: [42, 69],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 4, y: 55, w: 88, h: 28 },
              positiveSeeds: [[24, 68], [45, 68], [68, 68]],
              stainFilter: 'any-tissue',
              excludeLumen: true,
              stainTolerance: 0.34,
              edgeBarrier: 0.50,
              smoothPasses: 1,
              minComponentPx: 50,
            },
            deepDive: {
              insideComponents: [
                'Células madre indiferenciadas en activa mitosis',
                'Células de Paneth basales con gránulos eosinófilos antimicrobianos',
                'Células enteroendocrinas',
              ],
              functionDetail:
                'Regeneran continuamente enterocitos y células caliciformes y protegen la microbiota luminal mediante defensinas y lisozima.',
              recognitionClues:
                'Banda de glándulas tubulares basófilas alineadas en la base de las vellosidades.',
              differentialNote:
                'Se ubican estrictamente por encima de la muscular de la mucosa; las glándulas de Brunner duodenales se sitúan por debajo.',
            },
          },
          {
            id: 'int-4x-muscular',
            name: 'Muscular de la mucosa',
            category: 'Músculo liso mucoso',
            shortRole: 'Separa mucosa de submucosa y genera micromovimientos locales de las vellosidades.',
            color: '#6366F1',
            anchor: [38, 86],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 80, w: 88, h: 18 },
              positiveSeeds: [[20, 86], [42, 85], [66, 89]],
              stainFilter: 'eosin-pink',
              excludeLumen: true,
              stainTolerance: 0.32,
              edgeBarrier: 0.48,
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Delgada doble capa de músculo liso (circular interna y longitudinal externa)',
                'Fibrillas musculares ascendentes (músculo de Brücke) hacia el eje de las vellosidades',
              ],
              functionDetail:
                'Exprime los vasos quilíferos centrales y agita la capa de fluido adyacente para optimizar la absorción.',
              recognitionClues:
                'Franja rosada compacta horizontal debajo del fondo de las criptas de Lieberkühn.',
              differentialNote:
                'Es mucho más fina que la túnica muscular externa profunda del tubo digestivo.',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: INTESTINE_IMG,
        scaleBarMicrons: 200,
        defaultZoom: 1.85,
        objectiveOverview:
          'Identificación de enterocitos con borde en cepillo y del eje conectivo vascularizado dentro de cada vellosidad.',
        structures: [
          {
            id: 'int-10x-enterocitos',
            name: 'Epitelio cilíndrico con chapa estriada',
            category: 'Epitelio absortivo',
            shortRole: 'Borde luminal denso de microvellosidades con núcleos ovalados alineados en la base.',
            color: '#06B6D4',
            anchor: [39, 24],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 0, w: 100, h: 58 },
              lumenSeeds: [[12, 4], [50, 4], [88, 4]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 1,
              maxDistPx: 12,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 20,
            },
            deepDive: {
              insideComponents: [
                'Borde apical refringente de miles de microvellosidades por célula',
                'Glucocálix enzimático y núcleos ovalados en posición basal uniforme',
              ],
              functionDetail:
                'Multiplica por más de 20 veces el área absortiva celular para captar nutrientes.',
              recognitionClues:
                'Ribete rosado continuo en el contorno de cada vellosidad seguido de una fila ordenada de núcleos ovales.',
              differentialNote:
                'A diferencia del epitelio respiratorio, todos los núcleos están a una misma altura y el borde apical es compacto, no piloso.',
            },
          },
          {
            id: 'int-10x-lamina',
            name: 'Lámina propia de la vellosidad',
            category: 'Eje conectivo vascular',
            shortRole: 'Transporta los nutrientes absorbidos hacia capilares sanguíneos y vasos quilíferos.',
            color: '#10B981',
            anchor: [50, 32],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 4, y: 8, w: 92, h: 50 },
              lumenSeeds: [[12, 4], [50, 4], [88, 4]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 13,
              maxDistPx: 28,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 25,
            },
            deepDive: {
              insideComponents: [
                'Capilares sanguíneos fenestrados subepiteliales',
                'Vaso linfático quilífero central para quilomicrones lipídicos',
                'Linfocitos, macrófagos y células plasmáticas inmunocompetentes',
              ],
              functionDetail:
                'Sirve de estación de tránsito hacia la vena porta (azúcares/aminoácidos) y la linfa (lípidos).',
              recognitionClues:
                'Núcleo central muy celular y heterogéneo encerrado por el epitelio de cada vellosidad.',
              differentialNote:
                'Su densidad de núcleos pequeños oscuros refleja la intensa vigilancia inmunológica de la mucosa.',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: INTESTINE_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.9,
        objectiveOverview:
          'Gran aumento sobre la superficie vellosa: borde apical en chapa estriada y células caliciformes claras.',
        structures: [
          {
            id: 'int-40x-chapa',
            name: 'Chapa estriada (borde en cepillo)',
            category: 'Especialización apical',
            shortRole: 'Capa apical compacta de microvellosidades con disacaridasas y peptidasas.',
            color: '#06B6D4',
            anchor: [39, 15],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 0, w: 100, h: 55 },
              lumenSeeds: [[12, 4], [50, 4], [88, 4]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 1,
              maxDistPx: 4,
              stainFilter: 'any-tissue',
              smoothPasses: 0,
              minComponentPx: 15,
            },
            deepDive: {
              insideComponents: [
                'Microvellosidades uniformes sostenidas por filamentos de actina y villina',
                'Glucocálix rico en enzimas digestivas de membrana',
              ],
              functionDetail:
                'Realiza la hidrólisis final de péptidos y disacáridos en el instante mismo de la absorción.',
              recognitionClues:
                'Línea eosinófila nítida y continua que bordea el límite exacto con la luz blanca.',
              differentialNote:
                'Se interrumpe brevemente sobre la desembocadura apical de cada célula caliciforme.',
            },
          },
          {
            id: 'int-40x-caliciformes',
            name: 'Células caliciformes intestinales',
            category: 'Secreción mucosa',
            shortRole: 'Lubrican y protegen el epitelio frente a enzimas digestivas y bacterias luminales.',
            color: '#F59E0B',
            anchor: [41, 34],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 8, y: 8, w: 80, h: 48 },
              stainFilter: 'pale-connective',
              minL: 0.78,
              maxE: 0.13,
              maxH: 0.14,
              smoothPasses: 1,
              minComponentPx: 10,
              maxComponentPx: 260,
            },
            deepDive: {
              insideComponents: [
                'Gotas claras ovaladas de mucinógeno apical',
                'Núcleo triangular oscuro rechazado hacia la base celular',
              ],
              functionDetail:
                'Forma una barrera mucosa protectora continua sobre los enterocitos.',
              recognitionClues:
                'Ovoides pálidos espumosos intercalados a intervalos regulares en el epitelio de la vellosidad.',
              differentialNote:
                'Su proporción aumenta progresivamente desde el duodeno hacia el íleon y el colon.',
            },
          },
        ],
      },
    },
  },
  {
    id: 'organ-rinon',
    hito: 4,
    systemId: 'sys-urinario',
    name: 'Riñón (Túbulos Colectores)',
    subtitle: 'Epitelio cúbico simple clásico, luz tubular y membrana basal',
    stain: 'H&E',
    thumbnailUrl: KIDNEY_IMG,
    summary:
      'Corte transversal de túbulos colectores renales: referencia clásica para reconocer el epitelio cúbico simple con sombreado exacto que abraza cada luz tubular.',
    libraryProtocolNote:
      'FMED Uruguay: Riñón H&E (#90), PAS-H (#90b_rinon_pash, destaca membranas basales tubulares y borde en cepillo proximal) y Doble Impregnación Argéntica (#90i). Zaragoza: RinonCort_porta.htm. Histology Guide: Cap. 16 Urinary System.',
    libraryLinks: [
      {
        institution: 'FMED Uruguay (Udelar)',
        label: 'FMED Uruguay — Riñón H&E y PAS-H (#90)',
        url: 'https://microscopiovirtual.fmed.edu.uy/microscopio/90_rinon_he.htm',
      },
      {
        institution: 'Universidad de Zaragoza',
        label: 'Wzar Zaragoza — Corteza y Túbulos Renales',
        url: 'http://wzar.unizar.es/acad/histologia/paginas_he/06_ApUrin/Rinon/RinonCort_porta.htm',
      },
      {
        institution: 'Histology Guide',
        label: 'Histology Guide — Urinary System',
        url: 'https://histologyguide.com/slidebox/16-urinary-system.html',
      },
      {
        institution: 'University of Michigan',
        label: 'Michigan — Kidney Tubules',
        url: 'https://histology.medicine.umich.edu/',
      },
      {
        institution: 'UVigo (MMegías)',
        label: 'UVigo — Epitelio Cúbico Simple',
        url: 'https://webs.uvigo.es/mmegias/inicio.html',
      },
    ],
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: KIDNEY_IMG,
        scaleBarMicrons: 500,
        defaultZoom: 1,
        objectiveOverview:
          'Disposición panorámica de túbulos colectores en corte transversal inmersos en un escaso intersticio renal.',
        structures: [
          {
            id: 'kid-4x-luces',
            name: 'Luces tubulares',
            category: 'Espacio urinario',
            shortRole: 'Conducen el filtrado urinario mientras se ajusta la concentración final de agua y electrolitos.',
            color: '#F59E0B',
            anchor: [50, 48],
            maskRecipe: {
              mode: 'stain-watershed',
              positiveSeeds: [[50, 48], [84, 48], [13, 48]],
              stainFilter: 'lumen-white',
              lumenMinLum: 0.85,
              stainTolerance: 0.25,
              edgeBarrier: 0.45,
              smoothPasses: 1,
              minComponentPx: 30,
            },
            deepDive: {
              insideComponents: [
                'Espacio claro central bien redondeado libre de ribete en cepillo',
              ],
              functionDetail:
                'Conduce la orina en formación hacia los conductos papilares y la pelvis renal.',
              recognitionClues:
                'Óvalos o círculos blancos nítidos rodeados simétricamente por un anillo celular.',
              differentialNote:
                'A diferencia del túbulo contorneado proximal, la luz del túbulo colector es amplia, limpia y bien delimitada.',
            },
          },
          {
            id: 'kid-4x-epitelio',
            name: 'Epitelio cúbico simple',
            category: 'Epitelio de revestimiento',
            shortRole: 'Monocapa de células de igual altura y anchura especializada en transporte de agua (acuaporinas).',
            color: '#06B6D4',
            anchor: [50, 31],
            maskRecipe: {
              mode: 'boundary-ribbon',
              lumenSeeds: [[50, 48], [84, 48], [13, 48]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.85,
              minDistPx: 1,
              maxDistPx: 34,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Células principales claras con límites intercelulares muy nítidos',
                'Núcleos esféricos ubicados en el centro geométrico celular',
              ],
              functionDetail:
                'Regula la reabsorción facultativa de agua mediada por hormona antidiurética (ADH) y secreta H+/K+.',
              recognitionClues:
                'Anillo uniforme de células cuadradas con núcleos redondos centrales rodeando cada luz tubular.',
              differentialNote:
                'Sus bordes laterales nítidos lo distinguen claramente de los túbulos contorneados proximales.',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: KIDNEY_IMG,
        scaleBarMicrons: 200,
        defaultZoom: 1.55,
        objectiveOverview:
          'Observación detallada del espesor homogéneo del anillo epitelial cúbico y su membrana basal periférica.',
        structures: [
          {
            id: 'kid-10x-epitelio',
            name: 'Epitelio cúbico simple (anillo tubular)',
            category: 'Epitelio simple',
            shortRole: 'Pared epitelial de transporte selectivo en túbulos colectores.',
            color: '#06B6D4',
            anchor: [50, 31],
            maskRecipe: {
              mode: 'boundary-ribbon',
              lumenSeeds: [[50, 48], [84, 48]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.85,
              minDistPx: 1,
              maxDistPx: 32,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                '10 a 14 células cúbicas alineadas en corte transversal',
                'Citoplasma eosinófilo claro y regular',
              ],
              functionDetail:
                'Mantiene la homeostasis hidroelectrolítica y el equilibrio ácido-base.',
              recognitionClues:
                'Contorno interno y externo paralelos conformando una corona celular simétrica.',
              differentialNote:
                'No presenta microvellosidades densas en su polo luminal.',
            },
          },
          {
            id: 'kid-10x-mb',
            name: 'Membrana basal tubular',
            category: 'Lámina basal',
            shortRole: 'Sostiene la base del epitelio cúbico y lo separa del intersticio peritubular.',
            color: '#EC4899',
            anchor: [67, 48],
            maskRecipe: {
              mode: 'boundary-ribbon',
              lumenSeeds: [[50, 48], [84, 48]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.85,
              minDistPx: 33,
              maxDistPx: 40,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 20,
            },
            deepDive: {
              insideComponents: [
                'Colágeno tipo IV, laminina y proteoglucanos sulfatados',
              ],
              functionDetail:
                'Ancla las células epiteliales y orienta la regeneración tubular tras lesión isquémica.',
              recognitionClues:
                'Banda delgada continua que envuelve la circunferencia exterior de cada túbulo.',
              differentialNote:
                'Se tiñe intensamente de magenta con PAS.',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: KIDNEY_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.35,
        objectiveOverview:
          'Gran aumento citológico: núcleos esféricos centrales del epitelio cúbico simple y su relación con la luz y membrana basal.',
        structures: [
          {
            id: 'kid-40x-nucleos',
            name: 'Núcleos esféricos centrales',
            category: 'Citología cúbica',
            shortRole: 'Rasgo identificador principal del epitelio cúbico simple.',
            color: '#6366F1',
            anchor: [50, 29],
            maskRecipe: {
              mode: 'cytology-stain',
              stainFilter: 'hematoxylin',
              minH: 0.25,
              maxL: 0.65,
              smoothPasses: 1,
              minComponentPx: 14,
            },
            deepDive: {
              insideComponents: [
                'Núcleos redondos basófilos equidistantes de la luz y la lámina basal',
              ],
              functionDetail:
                'Expresan canales de acuaporina-2 y bombas Na+/K+-ATPasa basolaterales.',
              recognitionClues:
                'Anillo de esferas púrpura equidistantes rodeando cada cavidad blanca.',
              differentialNote:
                'Los núcleos planos indican epitelio escamoso; los ovalados basales indican epitelio cilíndrico.',
            },
          },
          {
            id: 'kid-40x-epitelio',
            name: 'Citoplasma del epitelio cúbico',
            category: 'Epitelio cúbico simple',
            shortRole: 'Monocapa absortiva continua delimitada con exactitud alrededor de la luz.',
            color: '#06B6D4',
            anchor: [58, 36],
            maskRecipe: {
              mode: 'boundary-ribbon',
              lumenSeeds: [[50, 48], [84, 48]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.85,
              minDistPx: 1,
              maxDistPx: 32,
              stainFilter: 'eosin-pink',
              smoothPasses: 1,
              minComponentPx: 30,
            },
            deepDive: {
              insideComponents: [
                'Citoplasma eosinófilo pálido con límites intercelulares rectos',
                'Abundantes mitocondrias basales para transporte activo',
              ],
              functionDetail:
                'Ajusta el volumen y osmolaridad final de la orina.',
              recognitionClues:
                'Corona rosada homogénea rodeando la luz blanca.',
              differentialNote:
                'Es menos intensamente rosado que el túbulo proximal.',
            },
          },
        ],
      },
    },
  },
  {
    id: 'organ-cartilago-hialino',
    hito: 4,
    systemId: 'sys-sosten',
    name: 'Cartílago Hialino',
    subtitle: 'Pericondrio, grupos isógenos y matriz territorial basófila',
    stain: 'H&E',
    thumbnailUrl: CARTILAGE_IMG,
    summary:
      'Tejido cartilaginoso clásico con transición desde el pericondrio eosinófilo hacia la matriz basófila rica en condrocitos en lagunas.',
    libraryProtocolNote:
      'FMED Uruguay: Colección Tejido Cartilaginoso (hialino en tráquea H&E/PAS-H, elástico en laringe con Orceína y fibrocartílago con TCG). Zaragoza: Bandeja Tejido Cartilaginoso. Histology Guide: Cap. 05 Cartilage & Bone.',
    libraryLinks: [
      {
        institution: 'FMED Uruguay (Udelar)',
        label: 'FMED Uruguay — Tejido Cartilaginoso (H&E, PAS, Orceína)',
        url: 'https://microscopiovirtual.fmed.edu.uy/c_t_cartilaginoso.html',
      },
      {
        institution: 'Universidad de Zaragoza',
        label: 'Wzar Zaragoza — Tejido Cartilaginoso',
        url: 'http://wzar.unizar.es/acad/histologia/paginas_hg/02_TejConectivos_bandeja.htm#TejCart',
      },
      {
        institution: 'Histology Guide',
        label: 'Histology Guide — Cartilage and Bone',
        url: 'https://histologyguide.com/slidebox/05-cartilage-and-bone.html',
      },
      {
        institution: 'University of Michigan',
        label: 'Michigan — Hyaline Cartilage',
        url: 'https://histology.medicine.umich.edu/',
      },
    ],
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: CARTILAGE_IMG,
        scaleBarMicrons: 500,
        defaultZoom: 1,
        objectiveOverview:
          'Separación entre el pericondrio fibroso superior rosado y la matriz cartilaginosa basófila avascular.',
        structures: [
          {
            id: 'cart-4x-pericondrio',
            name: 'Pericondrio',
            category: 'Revestimiento conectivo',
            shortRole: 'Nutre el cartílago avascular y aporta condroblastos para el crecimiento aposicional.',
            color: '#EC4899',
            anchor: [50, 17],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 0, w: 100, h: 35 },
              positiveSeeds: [[25, 16], [50, 16], [75, 16]],
              stainFilter: 'eosin-pink',
              excludeLumen: true,
              stainTolerance: 0.30,
              edgeBarrier: 0.45,
              smoothPasses: 1,
              minComponentPx: 50,
            },
            deepDive: {
              insideComponents: [
                'Capa fibrosa externa rica en colágeno tipo I y vasos sanguíneos',
                'Capa condrogénica interna con células progenitoras aplanadas',
              ],
              functionDetail:
                'Permite la difusión de oxígeno y nutrientes hacia la matriz y genera nuevo cartílago en la periferia.',
              recognitionClues:
                'Banda superior rosada fibrosa con núcleos alargados paralelos a la superficie.',
              differentialNote:
                'El cartílago articular carece de pericondrio en su superficie de deslizamiento.',
            },
          },
          {
            id: 'cart-4x-matriz',
            name: 'Matriz cartilaginosa basófila',
            category: 'Matriz extracelular',
            shortRole: 'Resiste fuerzas de compresión gracias a su hidratación por proteoglucanos.',
            color: '#6366F1',
            anchor: [54, 70],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 32, w: 100, h: 68 },
              positiveSeeds: [[52, 68], [30, 52], [75, 58]],
              stainFilter: 'any-tissue',
              excludeLumen: true,
              stainTolerance: 0.30,
              edgeBarrier: 0.45,
              smoothPasses: 1,
              minComponentPx: 80,
            },
            deepDive: {
              insideComponents: [
                'Fibrillas de colágeno tipo II con índice de refracción igual al de la sustancia fundamental',
                'Agregados de agrecano y ácido hialurónico fuertemente basófilos',
              ],
              functionDetail:
                'Actúa como un gel firme elástico que soporta cargas repetitivas sin deformarse permanentemente.',
              recognitionClues:
                'Campo amplio de color lavanda-violáceo de aspecto vítreo salpicado de lagunas claras.',
              differentialNote:
                'A diferencia del fibrocartílago, no se distinguen haces gruesos de colágeno en H&E.',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: CARTILAGE_IMG,
        scaleBarMicrons: 200,
        defaultZoom: 1.65,
        objectiveOverview:
          'Diferenciación entre matriz territorial más oscura alrededor de las lagunas y matriz interterritorial más pálida.',
        structures: [
          {
            id: 'cart-10x-lagunas',
            name: 'Lagunas y condrocitos',
            category: 'Crecimiento intersticial',
            shortRole: 'Cavidades que alojan condrocitos recién divididos formando grupos isógenos.',
            color: '#06B6D4',
            anchor: [42, 65],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 4, y: 36, w: 92, h: 60 },
              stainFilter: 'pale-connective',
              minL: 0.78,
              maxE: 0.14,
              maxH: 0.16,
              smoothPasses: 1,
              minComponentPx: 14,
            },
            deepDive: {
              insideComponents: [
                'Condrocitos maduros con abundante glucógeno y gotas lipídicas',
                'Espacio lacunar claro que los protege dentro de la matriz rígida',
              ],
              functionDetail:
                'Mantienen el recambio lento de colágeno tipo II y proteoglucanos de la matriz.',
              recognitionClues:
                'Espacios ovalados claros dispuestos en parejas o tríos en el interior de la matriz violácea.',
              differentialNote:
                'Cada grupo isógeno deriva de la división mitótica de un solo condrocito progenitor.',
            },
          },
          {
            id: 'cart-10x-territorial',
            name: 'Matriz territorial (basófila)',
            category: 'Matriz pericelular',
            shortRole: 'Halo rico en glucosaminoglucanos sulfatados que rodea cada grupo isógeno.',
            color: '#F59E0B',
            anchor: [41, 46],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 4, y: 35, w: 92, h: 62 },
              stainFilter: 'hematoxylin',
              minH: 0.24,
              maxL: 0.62,
              smoothPasses: 1,
              minComponentPx: 18,
            },
            deepDive: {
              insideComponents: [
                'Alta concentración de condroitín sulfato y queratán sulfato',
              ],
              functionDetail:
                'Amortigua directamente la presión hidrostática alrededor del condrocito.',
              recognitionClues:
                'Anillo morado más intenso inmediatamente circundante a las lagunas.',
              differentialNote:
                'Se diferencia de la matriz interterritorial por su basofilia mucho más oscura.',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: CARTILAGE_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.5,
        objectiveOverview:
          'Gran aumento sobre los grupos isógenos de condrocitos, sus núcleos basófilos y el halo territorial.',
        structures: [
          {
            id: 'cart-40x-isogenos',
            name: 'Grupos isógenos de condrocitos',
            category: 'Población celular',
            shortRole: 'Pares o cuartetos celulares originados por crecimiento intersticial del cartílago.',
            color: '#06B6D4',
            anchor: [42, 65],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 6, y: 38, w: 88, h: 58 },
              stainFilter: 'hematoxylin',
              minH: 0.26,
              maxL: 0.60,
              smoothPasses: 1,
              minComponentPx: 14,
            },
            deepDive: {
              insideComponents: [
                '2 a 4 condrocitos con caras adyacentes aplanadas',
                'Núcleos redondeados con nucléolo visible y citoplasma vacuolado',
              ],
              functionDetail:
                'Expandir el cartílago desde su interior durante el desarrollo y mantener la matriz adulta.',
              recognitionClues:
                'Nidos celulares redondeados rodeados por un anillo violáceo intenso.',
              differentialNote:
                'A diferencia de los osteocitos óseos, no emiten prolongaciones por canalículos.',
            },
          },
        ],
      },
    },
  },
];

/**
 * Orden pedagógico completo de las 31 placas interactivas calibradas cubriendo TODOS los Hitos (2, 3, 4 y 5),
 * enriquecidas automáticamente con las 101 microfotografías reales extraídas de Zaragoza, FMED Uruguay y Histology Guide.
 */
export const SEED_ORGANS: OrganSlide[] = attachExtractedPlates([
  // Hito 2 · Sistema Cardiovascular (6 placas)
  ...BASE_SEED_ORGANS.slice(0, 1), // Corazón
  ...EXPANDED_ORGANS.filter((o) => o.id === 'organ-arteria-elastica'),
  ...BASE_SEED_ORGANS.slice(1, 2), // Arteria Muscular
  ...EXPANDED_ORGANS.filter(
    (o) =>
      o.id === 'organ-arteriola-capilares' ||
      o.id === 'organ-capilares-sinusoides' ||
      o.id === 'organ-vena-valvula'
  ),
  // Hito 2 · Sistema Respiratorio — Vías Altas y Bajas (5 placas)
  ...RESPIRATORY_ENDOCRINE_ORGANS.filter(
    (o) => o.id === 'organ-cavidad-nasal-olfatoria' || o.id === 'organ-laringe-epiglotis'
  ),
  ...BASE_SEED_ORGANS.slice(2, 3), // Tráquea
  ...RESPIRATORY_ENDOCRINE_ORGANS.filter((o) => o.id === 'organ-bronquio-intrapulmonar'),
  ...EXPANDED_ORGANS.filter((o) => o.id === 'organ-pulmon-alveolos'),
  // Hito 2 · Sistema Endocrino Completo (6 placas incluyendo Páncreas Endocrino)
  ...RESPIRATORY_ENDOCRINE_ORGANS.filter(
    (o) => o.id === 'organ-hipofisis' || o.id === 'organ-pineal'
  ),
  ...BASE_SEED_ORGANS.slice(3, 4), // Tiroides
  ...RESPIRATORY_ENDOCRINE_ORGANS.filter((o) => o.id === 'organ-paratiroides'),
  ...EXPANDED_ORGANS.filter((o) => o.id === 'organ-suprarrenal'),
  ...RESPIRATORY_ENDOCRINE_ORGANS.filter((o) => o.id === 'organ-pancreas-endocrino'),
  // Hito 3 · Tubo Digestivo (boca a ano), Glándulas Anexas y Urinario (20 placas reales + láminas Ross/Gartner)
  ...ALL_HITO3_ORGANS,
  // Hito 4 · Genital Femenino, Genital Masculino y Tegumentario (14 placas reales + 15 láminas Ross/Gartner)
  ...HITO4_ORGANS,
  // Hito 5 · Sistema Nervioso y Órganos de los Sentidos (12 placas reales + 18 láminas Ross/Gartner)
  ...HITO5_ORGANS,
]);

export const OPEN_LIBRARY_DIRECTORY = [
  {
    institution: 'FMED Uruguay (Udelar)' as const,
    url: 'https://microscopiovirtual.fmed.edu.uy/coleccion.html',
    description:
      'Microscopio virtual de la Facultad de Medicina (Udelar) con H&E, Orceína, PAS-H, Tricrómico de Cajal-Gallego, HFT Mallory y MET.',
  },
  {
    institution: 'Universidad de Zaragoza' as const,
    url: 'http://wzar.unizar.es/acad/histologia/paginas/Atlas_principal.htm',
    description:
      'Atlas de Histología Humana (Wzar) con bandejas interactivas y láminas comentadas de todos los aparatos (Hitos 2–5).',
  },
  {
    institution: 'Histology Guide' as const,
    url: 'https://histologyguide.com/slidebox/slidebox.html',
    description:
      'Slide Box virtual abierto con preparados MH/MHS en 4x, 10x y 40x de cardiovascular, respiratorio, endocrino, digestivo y urinario.',
  },
  {
    institution: 'UVigo (MMegías)' as const,
    url: 'https://webs.uvigo.es/mmegias/inicio.html',
    description:
      'Atlas de Histología Vegetal y Animal de la Universidad de Vigo con esquemas y microfotografías limpias.',
  },
  {
    institution: 'University of Michigan' as const,
    url: 'https://histology.medicine.umich.edu/',
    description:
      'Colección abierta de microscopía virtual de alta resolución de la Facultad de Medicina de Michigan.',
  },
];
