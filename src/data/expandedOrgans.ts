import type { LibraryReferenceLink, OrganSlide } from '../types/atlas';

const AORTA_IMG = '/slides/real/wzar_aorta_4x.jpg';
const ARTERIOLE_CAP_IMG = '/slides/real/wzar_arteriola_4x.jpg';
const SINUSOID_LIVER_IMG = '/slides/real/wzar_sinusoide_4x.jpg';
const VEIN_VALVE_IMG = '/slides/real/wzar_vena_4x.jpg';
const LUNG_ALVEOLI_IMG = '/slides/real/wzar_alveolo_4x.jpg';
const ADRENAL_IMG = '/slides/real/wzar_adrenal_4x.jpg';

const CARDIO_LIBRARIES: LibraryReferenceLink[] = [
  {
    institution: 'FMED Uruguay (Udelar)',
    label: 'FMED Uruguay — Aparato Cardiovascular (H&E, Orceína, TCG-O, MET)',
    url: 'https://microscopiovirtual.fmed.edu.uy/c_ap_cardiovascular.html',
  },
  {
    institution: 'Universidad de Zaragoza',
    label: 'Wzar Zaragoza — Bandeja Aparato Circulatorio',
    url: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCirc_bandeja.htm',
  },
  {
    institution: 'Histology Guide',
    label: 'Histology Guide — Cap. 09 Cardiovascular System',
    url: 'https://histologyguide.com/slidebox/09-cardiovascular-system.html',
  },
  {
    institution: 'UVigo (MMegías)',
    label: 'UVigo — Vasos Sanguíneos (Arterias, Capilares, Venas)',
    url: 'https://webs.uvigo.es/mmegias/inicio.html',
  },
  {
    institution: 'University of Michigan',
    label: 'Michigan — Cardiovascular Virtual Slides',
    url: 'https://histology.medicine.umich.edu/',
  },
];

const RESP_LIBRARIES: LibraryReferenceLink[] = [
  {
    institution: 'FMED Uruguay (Udelar)',
    label: 'FMED Uruguay — Pulmón H&E, PAS-H y TCG (#79)',
    url: 'https://microscopiovirtual.fmed.edu.uy/microscopio/79_pulmon_HE_hd.htm',
  },
  {
    institution: 'Universidad de Zaragoza',
    label: 'Wzar Zaragoza — Alvéolos y Parénquima Pulmonar',
    url: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Pulmon/Alveolo1_porta.htm',
  },
  {
    institution: 'Histology Guide',
    label: 'Histology Guide — MH 138 Lung & Alveoli',
    url: 'https://histologyguide.com/slideview/MH-138-lung/17-slide-1.html',
  },
  {
    institution: 'UVigo (MMegías)',
    label: 'UVigo — Pulmón y Alvéolos',
    url: 'https://webs.uvigo.es/mmegias/inicio.html',
  },
  {
    institution: 'University of Michigan',
    label: 'Michigan — Respiratory System Slides',
    url: 'https://histology.medicine.umich.edu/',
  },
];

const ENDOCRINE_LIBRARIES: LibraryReferenceLink[] = [
  {
    institution: 'FMED Uruguay (Udelar)',
    label: 'FMED Uruguay — Glándula Suprarrenal H&E (#86)',
    url: 'https://microscopiovirtual.fmed.edu.uy/microscopio/86_suprarrenal_he.htm',
  },
  {
    institution: 'Universidad de Zaragoza',
    label: 'Wzar Zaragoza — Corteza y Médula Suprarrenal',
    url: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Adrenal/AdrenalOrg_porta.htm',
  },
  {
    institution: 'Histology Guide',
    label: 'Histology Guide — MH 155a Adrenal Gland',
    url: 'https://histologyguide.com/slideview/MH-155a-adrenal/13-slide-1.html',
  },
  {
    institution: 'UVigo (MMegías)',
    label: 'UVigo — Glándula Suprarrenal',
    url: 'https://webs.uvigo.es/mmegias/inicio.html',
  },
  {
    institution: 'University of Michigan',
    label: 'Michigan — Endocrine System Slides',
    url: 'https://histology.medicine.umich.edu/',
  },
];

const DIGESTIVE_LIBRARIES: LibraryReferenceLink[] = [
  {
    institution: 'FMED Uruguay (Udelar)',
    label: 'FMED Uruguay — Hígado H&E, Golgi y MET (#71–73)',
    url: 'https://microscopiovirtual.fmed.edu.uy/microscopio/71_higado_he.htm',
  },
  {
    institution: 'Universidad de Zaragoza',
    label: 'Wzar Zaragoza — Lobulillo Hepático y Espacio Porta',
    url: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/Higado/HigadoLob_porta.htm',
  },
  {
    institution: 'Histology Guide',
    label: 'Histology Guide — Cap. 15 Liver & Gallbladder',
    url: 'https://histologyguide.com/slidebox/15-liver-and-gallbladder.html',
  },
  {
    institution: 'UVigo (MMegías)',
    label: 'UVigo — Hígado y Lobulillo Hepático',
    url: 'https://webs.uvigo.es/mmegias/inicio.html',
  },
  {
    institution: 'University of Michigan',
    label: 'Michigan — Digestive Glands: Liver',
    url: 'https://histology.medicine.umich.edu/',
  },
];

export const EXPANDED_ORGANS: OrganSlide[] = [
  /* =========================================================================
   * 1. ARTERIA ELÁSTICA (AORTA) — Hito 2 · Sistema Cardiovascular
   * ========================================================================= */
  {
    id: 'organ-arteria-elastica',
    hito: 2,
    systemId: 'sys-cardiovascular',
    name: 'Arteria Elástica (Aorta)',
    subtitle: 'Arteria de conducción con láminas elásticas fenestradas concéntricas',
    stain: 'H&E',
    thumbnailUrl: AORTA_IMG,
    sourceCitation: 'Ross Cap. 13 (Sistema Cardiovascular) · Gartner & Hiatt Cap. 11',
    libraryProtocolNote:
      'FMED Uruguay: comparar Aorta H&E (#49a) con Orceína (#49b_arteria_elastica_orceina) y TCG-O (#49a_arterias_tcgo_1) donde las 40–70 láminas elásticas fenestradas destacan en pardo oscuro. Zaragoza: Aorta_porta.htm. Histology Guide: MHS-244 Elastic Artery & MH-065-066 Aorta.',
    summary:
      'Pared aórtica completa: destaca la túnica media masiva cargada de 40–70 láminas elásticas fenestradas onduladas y una adventicia delgada portadora de vasa vasorum.',
    libraryLinks: CARDIO_LIBRARIES,
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: AORTA_IMG,
        scaleBarMicrons: 500,
        defaultZoom: 1,
        objectiveOverview:
          'Vista panorámica de las tres túnicas de una arteria de conducción: luz superior, túnica íntima delgada, túnica media elástica dominante y túnica adventicia con vasa vasorum.',
        structures: [
          {
            id: 'aorta-4x-luz',
            name: 'Luz aórtica',
            category: 'Espacio luminal',
            shortRole: 'Conducto de gran calibre que recibe el volumen sistólico directamente del ventrículo izquierdo.',
            color: '#F59E0B',
            anchor: [50, 12],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 0, w: 100, h: 35 },
              positiveSeeds: [[50, 10], [20, 8], [82, 8]],
              stainFilter: 'lumen-white',
              lumenMinLum: 0.88,
              stainTolerance: 0.24,
              edgeBarrier: 0.45,
              smoothPasses: 1,
              minComponentPx: 50,
            },
            deepDive: {
              insideComponents: [
                'Superficie luminal lisa en contacto con el flujo pulsátil de alta presión',
                'Borde interno suavemente arqueado sostenido por la pared elástica',
              ],
              functionDetail:
                'Canaliza el gasto cardíaco completo manteniendo presión arterial diastólica mediante el efecto Windkessel (retroceso elástico).',
              recognitionClues:
                'Amplia cavidad blanca en el tercio superior con curvatura regular.',
              differentialNote:
                'A diferencia de las venas grandes, su pared nunca se colapsa en el corte histológico.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
          {
            id: 'aorta-4x-intima',
            name: 'Túnica íntima',
            category: 'Capa interna vascular',
            shortRole: 'Comprende el endotelio y el tejido conectivo subendotelial rico en fibras elásticas finas.',
            color: '#06B6D4',
            anchor: [50, 31],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 0, w: 100, h: 42 },
              lumenSeeds: [[50, 10], [18, 6], [84, 6]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 1,
              maxDistPx: 9,
              stainFilter: 'any-tissue',
              smoothPasses: 0,
              minComponentPx: 20,
            },
            deepDive: {
              insideComponents: [
                'Endotelio plano simple con cuerpos de Weibel-Palade (factor de von Willebrand)',
                'Capa subendotelial más gruesa que en arterias musculares con colágeno, fibras elásticas y miocitos lisos aislados',
                'Lámina elástica interna poco diferenciable porque se continúa con las láminas de la túnica media',
              ],
              functionDetail:
                'Preserva una interfaz antitrombogénica frente al alto esfuerzo cortante aórtico y regula el tono vascular paracrino.',
              recognitionClues:
                'Banda delgada pegada exactamente al contorno inferior de la luz blanca superior.',
              differentialNote:
                'En la arteria elástica la lámina elástica interna NO resalta aislada como en la arteria muscular, pues toda la media contiene láminas idénticas.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
          {
            id: 'aorta-4x-media',
            name: 'Túnica media elástica',
            category: 'Capa elástica predominante',
            shortRole: 'Capa más gruesa; almacena energía en sístole y la devuelve en diástole gracias a sus láminas elásticas fenestradas.',
            color: '#EC4899',
            anchor: [50, 56],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 12, w: 100, h: 78 },
              lumenSeeds: [[50, 10], [18, 6], [84, 6]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 10,
              maxDistPx: 132,
              stainFilter: 'eosin-pink',
              minE: 0.10,
              smoothPasses: 1,
              minComponentPx: 80,
            },
            deepDive: {
              insideComponents: [
                '40 a 70 membranas o láminas elásticas fenestradas concéntricas onduladas (intensamente eosinófilas)',
                'Células musculares lisas intercaladas entre láminas que sintetizan elastina y colágeno (sin fibroblastos)',
                'Sustancia fundamental rica en proteoglucanos',
              ],
              functionDetail:
                'Se distiende pasivamente con la sístole ventricular y retorna elásticamente en diástole para mantener un flujo sanguíneo continuo.',
              recognitionClues:
                'Franja central masiva de color rosado-magenta vibrante repleta de ondas paralelas horizontales.',
              differentialNote:
                'En la arteria muscular predominan núcleos y citoplasma de músculo liso sin estas decenas de bandas elásticas onduladas.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
          {
            id: 'aorta-4x-adventicia',
            name: 'Túnica adventicia y vasa vasorum',
            category: 'Capa conectiva externa',
            shortRole: 'Fija la aorta al mediastino y contiene los vasos nutricios (vasa vasorum) para la mitad externa de la pared.',
            color: '#10B981',
            anchor: [50, 86],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 72, w: 100, h: 28 },
              positiveSeeds: [[28, 86], [50, 88], [72, 85]],
              stainFilter: 'pale-connective',
              minL: 0.62,
              maxL: 0.96,
              stainTolerance: 0.34,
              edgeBarrier: 0.55,
              smoothPasses: 1,
              minComponentPx: 50,
            },
            deepDive: {
              insideComponents: [
                'Tejido conectivo fibroelástico relativamente delgado (<10% del grosor de la pared) con colágeno tipo I',
                'Vasa vasorum (arteriolas, capilares y vénulas con eritrocitos que nutren el tercio externo de la media)',
                'Fibroblastos, macrófagos y nervios simpáticos (nervi vasorum)',
              ],
              functionDetail:
                'Evita la sobreexpansión aneurismática de la aorta y aporta irrigación vital donde la difusión desde la luz no alcanza.',
              recognitionClues:
                'Banda inferior más pálida y fibrosa salpicada de pequeños vasos transversales rellenos de eritrocitos rosados.',
              differentialNote:
                'En arterias elásticas la adventicia es mucho más delgada que la túnica media, a diferencia de las venas grandes.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: AORTA_IMG,
        scaleBarMicrons: 200,
        defaultZoom: 1.75,
        objectiveOverview:
          'Aumento intermedio para distinguir el endotelio aórtico, las láminas elásticas fenestradas paralelas y los vasa vasorum en la adventicia.',
        structures: [
          {
            id: 'aorta-10x-endotelio',
            name: 'Endotelio aórtico',
            category: 'Epitelio plano simple',
            shortRole: 'Monocapa escamosa continua directamente expuesta al flujo sistólico.',
            color: '#06B6D4',
            anchor: [50, 31],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 0, w: 100, h: 40 },
              lumenSeeds: [[50, 10], [20, 6], [80, 6]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 1,
              maxDistPx: 5,
              stainFilter: 'any-tissue',
              smoothPasses: 0,
              minComponentPx: 18,
            },
            deepDive: {
              insideComponents: [
                'Células endoteliales poligonales planas con uniones estrechas (zonula occludens)',
                'Lámina basal delgada sobre el subendotelio',
              ],
              functionDetail:
                'Sintetiza óxido nítrico, prostaciclina y enzima convertidora de angiotensina (ECA).',
              recognitionClues:
                'Delgada línea de núcleos oscuros aplanados siguiendo toda la frontera inferior de la luz.',
              differentialNote:
                'Su espesor es unicelular; inmediatamente por debajo se inicia el subendotelio.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
          {
            id: 'aorta-10x-laminas',
            name: 'Láminas elásticas fenestradas',
            category: 'Matriz elástica concéntrica',
            shortRole: 'Bandas onduladas de elastina pura dispuestas en capas concéntricas por toda la túnica media.',
            color: '#EC4899',
            anchor: [48, 55],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 2, y: 26, w: 96, h: 52 },
              stainFilter: 'magenta-dark',
              minE: 0.19,
              maxH: 0.24,
              maxL: 0.72,
              smoothPasses: 0,
              minComponentPx: 16,
            },
            deepDive: {
              insideComponents: [
                'Fibras y hojas concéntricas de elastina altamente eosinófila',
                'Fenestras microscópicas que permiten el intercambio de metabolitos a través de la pared',
              ],
              functionDetail:
                'Absorben el pico de presión sistólica (120 mmHg) y sostienen la presión diastólica (80 mmHg).',
              recognitionClues:
                'Cintas magenta intenso fuertemente onduladas y paralelas entre sí; con orceína o Weigert se tiñen de marrón oscuro o negro.',
              differentialNote:
                'Se diferencian del colágeno adventicial por su disposición concéntrica rítmica y marcada refringencia.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
          {
            id: 'aorta-10x-vasa',
            name: 'Vasa vasorum (adventicia)',
            category: 'Microvasculatura nutricia',
            shortRole: 'Pequeñas arteriolas y vénulas que irrigan la pared externa de las arterias de gran calibre.',
            color: '#F59E0B',
            anchor: [63, 88],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 0, y: 70, w: 100, h: 30 },
              positiveSeeds: [[8, 77], [19, 88], [63, 88], [77, 86], [87, 74]],
              searchRadiusPct: 6.5,
              stainFilter: 'any-tissue',
              minE: 0.14,
              maxL: 0.80,
              smoothPasses: 1,
              minComponentPx: 14,
            },
            deepDive: {
              insideComponents: [
                'Arteriolas, capilares y vénulas propias de la túnica adventicia',
                'Eritrocitos intensamente eosinófilos en la luz microvascular',
              ],
              functionDetail:
                'Suministran oxígeno y nutrientes al tercio externo de la túnica media porque la pared aórtica es demasiado gruesa para difusión simple.',
              recognitionClues:
                'Pequeños perfiles ovalados rojizos distribuidos a lo largo del tejido conectivo pálido inferior.',
              differentialNote:
                'Las arterias pequeñas y arteriolas carecen de vasa vasorum ya que se nutren directamente desde su propia luz.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: AORTA_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.7,
        objectiveOverview:
          'Gran aumento citológico en la túnica media aórtica: núcleos fusiformes de células musculares lisas alojados exactamente entre láminas elásticas fenestradas.',
        structures: [
          {
            id: 'aorta-40x-nucleos-lisos',
            name: 'Núcleos de miocitos lisos (media)',
            category: 'Citología vascular',
            shortRole: 'Único tipo celular de la túnica media; producen elastina, colágeno y mantienen el tono basal.',
            color: '#6366F1',
            anchor: [52, 54],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 4, y: 28, w: 92, h: 48 },
              stainFilter: 'hematoxylin',
              minH: 0.25,
              maxL: 0.65,
              smoothPasses: 0,
              minComponentPx: 8,
              maxComponentPx: 450,
            },
            deepDive: {
              insideComponents: [
                'Núcleos basófilos elongados dispuestos en espiral entre dos láminas elásticas vecinas',
                'Retículo endoplasmático rugoso desarrollado para la síntesis de tropoelastina y colágeno',
              ],
              functionDetail:
                'Renuevan continuamente la matriz elástica de la aorta y regulan levemente su rigidez parietal.',
              recognitionClues:
                'Núcleos morados alargados y delgados alineados paralelamente en los corredores rosado pálido entre las cintas elásticas.',
              differentialNote:
                'No son fibroblastos: la túnica media de los mamíferos carece de fibroblastos.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
          {
            id: 'aorta-40x-elastina',
            name: 'Fibras y crestas elásticas',
            category: 'Matriz extracelular',
            shortRole: 'Cintas onduladas ricas en elastina y fibrilina-1 que confieren elasticidad reversible.',
            color: '#EC4899',
            anchor: [45, 58],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 4, y: 30, w: 92, h: 46 },
              stainFilter: 'magenta-dark',
              minE: 0.21,
              maxH: 0.22,
              maxL: 0.68,
              smoothPasses: 0,
              minComponentPx: 14,
            },
            deepDive: {
              insideComponents: [
                'Núcleo amorfo de elastina entrecruzada por desmosina e isodesmosina',
                'Microfibrillas periféricas de fibrilina-1 (afectadas en el síndrome de Marfan)',
              ],
              functionDetail:
                'Resisten ciclos de estiramiento repetidos durante toda la vida sin fatiga mecánica.',
              recognitionClues:
                'Cintas sinuosas eosinófilas brillantes sin núcleos en su interior.',
              differentialNote:
                'A diferencia del músculo liso adyacente, son acelulares y más refringentes.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
        ],
      },
    },
  },

  /* =========================================================================
   * 2. ARTERIOLA Y CAPILARES (CONTINUO Y FENESTRADO) — Hito 2 · Cardiovascular
   * ========================================================================= */
  {
    id: 'organ-arteriola-capilares',
    hito: 2,
    systemId: 'sys-cardiovascular',
    name: 'Arteriola y Capilares',
    subtitle: 'Microcirculación: arteriola de resistencia, capilares continuos, fenestrados y vénula',
    stain: 'H&E',
    thumbnailUrl: ARTERIOLE_CAP_IMG,
    sourceCitation: 'Ross Cap. 13 (Microvasculatura y Capilares) · Gartner & Hiatt Cap. 11',
    summary:
      'Campo microvascular comparativo que reúne una arteriola con 2–3 capas de músculo liso, capilares continuos con eritrocitos en fila, un capilar fenestrado y una vénula postcapilar.',
    libraryLinks: CARDIO_LIBRARIES,
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: ARTERIOLE_CAP_IMG,
        scaleBarMicrons: 250,
        defaultZoom: 1,
        objectiveOverview:
          'Comparación panorámica del lecho microvascular: arteriola redondeada a la izquierda, capilares continuos arriba a la derecha y capilar fenestrado / vénula abajo a la derecha.',
        structures: [
          {
            id: 'artcap-4x-arteriola',
            name: 'Arteriola (pared muscular)',
            category: 'Vaso de resistencia',
            shortRole: 'Regula la resistencia vascular periférica y el flujo hacia los lechos capilares.',
            color: '#EC4899',
            anchor: [34, 51],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 10, y: 12, w: 48, h: 78 },
              lumenSeeds: [[34, 51]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 1,
              maxDistPx: 36,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Luz estrecha y circular rodeada por endotelio prominente',
                'Túnica media de 1 a 3 capas concéntricas de músculo liso',
                'Adventicia escasa fusionada con el tejido conectivo circundante',
              ],
              functionDetail:
                'Constituye el principal sitio de caída de presión arterial sistémica y dirige la perfusión tisular según la demanda metabólica.',
              recognitionClues:
                'Perfil circular izquierdo cuya pared muscular es relativamente gruesa en proporción a su luz redonda.',
              differentialNote:
                'Una vénula del mismo tamaño tiene pared mucho más fina y luz colapsable irregular.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
          {
            id: 'artcap-4x-cap-continuo',
            name: 'Capilares continuos',
            category: 'Microvasculatura (Tipo I)',
            shortRole: 'Vasos de intercambio con endotelio ininterrumpido y lámina basal continua (músculo, SNC, pulmón).',
            color: '#06B6D4',
            anchor: [72, 22],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 55, y: 0, w: 38, h: 46 },
              positiveSeeds: [[67, 15], [77, 28]],
              searchRadiusPct: 14,
              stainFilter: 'any-tissue',
              minE: 0.14,
              maxL: 0.78,
              smoothPasses: 1,
              minComponentPx: 25,
            },
            deepDive: {
              insideComponents: [
                'Una sola célula endotelial enrollada formando un tubo de 7–9 µm (calibre de un eritrocito)',
                'Uniones ocluyentes (zonula occludens) sin fenestraciones y lámina basal continua',
                'Pericitos ocasionales abrazando la cara externa',
              ],
              functionDetail:
                'Permiten el intercambio selectivo de gases, agua y solutos pequeños mediante difusión y transcitosis vesicular controlada.',
              recognitionClues:
                'Tubos finísimos en la esquina superior derecha con pared de una sola capa endotelial y eritrocitos alineados en fila india.',
              differentialNote:
                'Carecen completamente de túnica media muscular; si observas capas concéntricas de músculo liso es una arteriola.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
          {
            id: 'artcap-4x-cap-fenestrado',
            name: 'Capilar fenestrado y vénula',
            category: 'Microvasculatura (Tipo II) y drenaje',
            shortRole: 'Capilares de alta permeabilidad (glándulas endocrinas, riñón, intestino) que drenan hacia vénulas postcapilares.',
            color: '#10B981',
            anchor: [76, 75],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 58, y: 52, w: 42, h: 48 },
              lumenSeeds: [[72, 73]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 1,
              maxDistPx: 16,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 20,
            },
            deepDive: {
              insideComponents: [
                'Endotelio atenuado con poros o fenestraciones (60–80 nm) cerrados por diafragma (visibles a MET)',
                'Lámina basal continua intacta',
                'Vénula postcapilar vecina con pared delgada rellena de eritrocitos (sitio principal de diapédesis leucocitaria)',
              ],
              functionDetail:
                'Facilitan el intercambio rápido de líquidos, hormonas y metabolitos entre sangre y parénquima.',
              recognitionClues:
                'Vasos de pared extremadamente fina y luz más amplia en el cuadrante inferior derecho, sin capa muscular media.',
              differentialNote:
                'Al microscopio óptico H&E las fenestras (80 nm) no se resuelven directamente; se reconocen por su contexto tisular y pared sumamente delgada.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: ARTERIOLE_CAP_IMG,
        scaleBarMicrons: 100,
        defaultZoom: 1.75,
        objectiveOverview:
          'Separación nítida de las capas de la arteriola (luz, endotelio prominente y 2–3 anillos de músculo liso) frente a la pared unicelular de los capilares.',
        structures: [
          {
            id: 'artcap-10x-endotelio-art',
            name: 'Endotelio arteriolar',
            category: 'Túnica íntima',
            shortRole: 'Núcleos endoteliales que protruyen hacia la luz arteriolar.',
            color: '#06B6D4',
            anchor: [34, 34],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 16, y: 20, w: 36, h: 62 },
              lumenSeeds: [[34, 51]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 1,
              maxDistPx: 8,
              stainFilter: 'any-tissue',
              smoothPasses: 0,
              minComponentPx: 18,
            },
            deepDive: {
              insideComponents: [
                'Anillo monocelular de células endoteliales con núcleos ovalados basófilos sobresaliendo hacia la luz',
                'Lámina elástica interna muy fina (ausente en las arteriolas terminales más pequeñas)',
              ],
              functionDetail:
                'Detecta variaciones de flujo y libera factores relajantes que actúan directamente sobre el músculo liso contiguo.',
              recognitionClues:
                'Corona delgada de núcleos morados abrazando exactamente la luz circular blanca.',
              differentialNote:
                'A diferencia del epitelio cúbico de un conducto glandular, su citoplasma es muy delgado y plano.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
          {
            id: 'artcap-10x-media-art',
            name: 'Anillos de músculo liso arteriolar',
            category: 'Túnica media (2–3 capas)',
            shortRole: 'Generan vasoconstricción rápida regulada por el sistema nervioso simpático.',
            color: '#EC4899',
            anchor: [21, 52],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 10, y: 12, w: 48, h: 78 },
              lumenSeeds: [[34, 51]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 9,
              maxDistPx: 34,
              stainFilter: 'eosin-pink',
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                '2 a 3 capas concéntricas de miocitos lisos dispuestos circularmente',
                'Núcleos alargados curvados siguiendo el perímetro del vaso',
              ],
              functionDetail:
                'Actúan como esfínteres de distribución que controlan el flujo y la presión hidrostática capilar.',
              recognitionClues:
                'Anillo compacto rosado-eosinófilo inmediatamente por fuera del endotelio arteriolar.',
              differentialNote:
                'Una arteria muscular verdadera posee más de 8–10 capas musculares; la arteriola presenta entre 1 y 3 capas.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
          {
            id: 'artcap-10x-estroma',
            name: 'Tejido conectivo laxo perivascular',
            category: 'Estroma de soporte',
            shortRole: 'Matriz laxa de colágeno fino y fibroblastos donde discurre toda la red microvascular.',
            color: '#A855F7',
            anchor: [52, 85],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 0, w: 100, h: 100 },
              positiveSeeds: [[10, 15], [52, 85], [56, 48]],
              negativeSeeds: [[34, 51], [67, 15], [77, 28], [72, 73], [90, 77]],
              stainFilter: 'pale-connective',
              minL: 0.72,
              maxL: 0.96,
              stainTolerance: 0.30,
              edgeBarrier: 0.42,
              smoothPasses: 1,
              minComponentPx: 60,
            },
            deepDive: {
              insideComponents: [
                'Fibras colágenas finas rosado pálido y sustancia fundamental',
                'Fibroblastos con núcleos fusiformes dispersos y ocasionales mastocitos',
              ],
              functionDetail:
                'Sostiene los vasos microscópicos y sirve de medio intersticial para el intercambio metabólico.',
              recognitionClues:
                'Fondo fibroso rosado muy claro que separa la arteriola de los capilares y vénulas.',
              differentialNote:
                'Se distingue de la luz vascular por contener finas hebras eosinófilas y núcleos de fibroblastos.',
              sourceCitation: 'Ross Cap. 6 y Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: ARTERIOLE_CAP_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.65,
        objectiveOverview:
          'Gran aumento citológico (cuadrícula 64×40 activa al hacer zoom): núcleos endoteliales abombados, eritrocitos intraluminales y núcleos de músculo liso arteriolar.',
        structures: [
          {
            id: 'artcap-40x-nucleos',
            name: 'Núcleos endoteliales y de pericitos',
            category: 'Citología microvascular',
            shortRole: 'Núcleos basófilos aplanados que delimitan la pared mínima de los capilares y el borde de la arteriola.',
            color: '#6366F1',
            anchor: [34, 34],
            maskRecipe: {
              mode: 'cytology-stain',
              stainFilter: 'hematoxylin',
              minH: 0.28,
              maxL: 0.60,
              smoothPasses: 0,
              minComponentPx: 8,
              maxComponentPx: 420,
            },
            deepDive: {
              insideComponents: [
                'Cromatina densa en núcleos endoteliales curvados junto a la luz',
                'Pericitos contráctiles compartiendo la lámina basal de capilares y vénulas postcapilares',
              ],
              functionDetail:
                'Los pericitos estabilizan el capilar, regulan su diámetro y actúan como células madre mesenquimales tras lesión vascular.',
              recognitionClues:
                'Núcleos púrpura oscuro muy nítidos alineados a lo largo de la luz arteriolar y de las paredes capilares.',
              differentialNote:
                'Los núcleos de pericitos se apoyan por fuera del endotelio pero siguen íntimamente adosados a la curva capilar.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
          {
            id: 'artcap-40x-eritrocitos',
            name: 'Eritrocitos intraluminales',
            category: 'Elementos formes (referencia de escala ~7,5 µm)',
            shortRole: 'Discos bicóncavos anucleados que permiten estimar el calibre capilar real al microscopio.',
            color: '#EC4899',
            anchor: [67, 15],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 56, y: 0, w: 44, h: 98 },
              positiveSeeds: [[67, 15], [77, 28], [90, 77]],
              searchRadiusPct: 11,
              stainFilter: 'magenta-dark',
              minE: 0.22,
              maxH: 0.16,
              maxL: 0.70,
              smoothPasses: 0,
              minComponentPx: 8,
              maxComponentPx: 450,
            },
            deepDive: {
              insideComponents: [
                'Citoplasma repleto de hemoglobina intensamente acidófila (rosado-rojizo brillante)',
                'Ausencia completa de núcleo y orgánulos',
              ],
              functionDetail:
                'Transportan oxígeno y CO2; su diámetro constante (~7,5 µm) sirve como regla micrométrica natural en cualquier placa H&E.',
              recognitionClues:
                'Cuerpos redondeados u ovalados de color rojo-rosado intenso dispuestos en fila dentro de los capilares y agrupados en la vénula.',
              differentialNote:
                'Su ausencia de núcleo los diferencia de inmediato de cualquier célula endotelial o leucocito.',
              sourceCitation: 'Ross Cap. 10 y Cap. 13 · Gartner & Hiatt Cap. 10',
            },
          },
        ],
      },
    },
  },

  /* =========================================================================
   * 3. CAPILARES SINUSOIDES — Hito 2 · Sistema Cardiovascular
   * ========================================================================= */
  {
    id: 'organ-capilares-sinusoides',
    hito: 2,
    systemId: 'sys-cardiovascular',
    name: 'Capilares Sinusoides',
    subtitle: 'Capilares discontinuos (tipo III) de gran calibre y pared fenestrada (parénquima hepático)',
    stain: 'H&E',
    thumbnailUrl: SINUSOID_LIVER_IMG,
    sourceCitation: 'Ross Cap. 13 (Capilares Discontinuos/Sinusoides) y Cap. 18 · Gartner & Hiatt Cap. 11',
    summary:
      'Modelo clásico de capilares sinusoides discontinuos: canales vasculares amplios e irregulares con endotelio fenestrado sin diafragma y lámina basal discontinua que convergen en la vena central.',
    libraryLinks: CARDIO_LIBRARIES,
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: SINUSOID_LIVER_IMG,
        scaleBarMicrons: 250,
        defaultZoom: 1,
        objectiveOverview:
          'Arquitectura radial de los capilares sinusoides convergiendo desde las ramas portales periféricas hacia la vena central colectora.',
        structures: [
          {
            id: 'sin-4x-sinusoides',
            name: 'Red de capilares sinusoides',
            category: 'Capilares discontinuos (Tipo III)',
            shortRole: 'Canales vasculares amplios (30–40 µm) e irregulares que permiten libre paso de macromoléculas plasmáticas.',
            color: '#06B6D4',
            anchor: [56, 36],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 34, y: 2, w: 64, h: 94 },
              stainFilter: 'lumen-white',
              lumenMinLum: 0.85,
              maxC: 0.14,
              smoothPasses: 0,
              minComponentPx: 14,
              maxComponentPx: 900,
            },
            deepDive: {
              insideComponents: [
                'Células endoteliales con grandes hendiduras intercelulares y fenestraciones amplias sin diafragma',
                'Lámina basal discontinua o ausente (característica exclusiva del capilar sinusoide)',
                'Macrófagos residentes (células de Kupffer) adosados a la cara luminal',
              ],
              functionDetail:
                'Permiten el intercambio bidireccional directo de proteínas plasmáticas, lipoproteínas y metabolitos entre la sangre mixta y el parénquima.',
              recognitionClues:
                'Espacios claros estrechos y sinuosos que irradian como rayos de rueda entre las columnas rosadas de células.',
              differentialNote:
                'Se distinguen de los capilares continuos y fenestrados por su trayecto tortuoso, mayor diámetro irregular y ausencia de lámina basal continua (presentes en hígado, bazo y médula ósea).',
              sourceCitation: 'Ross Cap. 13 y Cap. 18 · Gartner & Hiatt Cap. 11',
            },
          },
          {
            id: 'sin-4x-vena-central',
            name: 'Vena central (vénula colectora)',
            category: 'Drenaje venoso sinusoidal',
            shortRole: 'Recoge toda la sangre de los capilares sinusoides radiales y la conduce hacia las venas hepáticas.',
            color: '#F59E0B',
            anchor: [71, 21],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 58, y: 4, w: 28, h: 34 },
              positiveSeeds: [[71, 21]],
              stainFilter: 'lumen-white',
              lumenMinLum: 0.86,
              stainTolerance: 0.25,
              edgeBarrier: 0.45,
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Luz redondeada amplia donde desembocan directamente múltiples sinusoides',
                'Pared sumamente delgada formada por endotelio y escasas fibras reticulares (sin túnica media muscular)',
              ],
              functionDetail:
                'Drena la sangre desoxigenada y rica en productos sintetizados hacia las venas sublobulillares y cava inferior.',
              recognitionClues:
                'Gran cavidad circular blanca en el cuadrante superior derecho rodeada por placas celulares radiales.',
              differentialNote:
                'A diferencia de la vénula portal (inferior izquierda), carece de conducto biliar y arteriola acompañantes.',
              sourceCitation: 'Ross Cap. 18 · Gartner & Hiatt Cap. 18',
            },
          },
          {
            id: 'sin-4x-cordones',
            name: 'Cordones parenquimatosos',
            category: 'Tejido de intercambio perisinusoidal',
            shortRole: 'Hileras de hepatocitos poligonales bañadas en ambas caras por los capilares sinusoides.',
            color: '#EC4899',
            anchor: [58, 62],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 38, y: 8, w: 60, h: 90 },
              positiveSeeds: [[58, 62], [82, 55], [48, 30]],
              stainFilter: 'eosin-pink',
              excludeLumen: true,
              lumenMinLum: 0.85,
              stainTolerance: 0.34,
              edgeBarrier: 0.52,
              smoothPasses: 1,
              minComponentPx: 60,
            },
            deepDive: {
              insideComponents: [
                'Placas anastomosadas de una célula de espesor (hepatocitos eosinófilos)',
                'Espacio perisinusoidal de Disse entre el endotelio fenestrado y las microvellosidades parenquimatosas',
              ],
              functionDetail:
                'Reciben directamente el plasma filtrado a través de las fenestraciones sinusoidales para metabolismo, detoxificación y síntesis proteica.',
              recognitionClues:
                'Trabéculas rosadas dispuestas en abanico alrededor de la vena central.',
              differentialNote:
                'Los sinusoides corren siempre en los canales pálidos situados entre estos cordones.',
              sourceCitation: 'Ross Cap. 18 · Gartner & Hiatt Cap. 18',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: SINUSOID_LIVER_IMG,
        scaleBarMicrons: 100,
        defaultZoom: 1.75,
        objectiveOverview:
          'Aumento intermedio sobre la pared endotelial mínima de la vena central y el trayecto tortuoso de los sinusoides discontinuos.',
        structures: [
          {
            id: 'sin-10x-pared-vena',
            name: 'Endotelio de la vena central',
            category: 'Pared venosa mínima',
            shortRole: 'Monocapa endotelial fenestrada donde desembocan los capilares sinusoides.',
            color: '#06B6D4',
            anchor: [71, 31],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 56, y: 4, w: 30, h: 36 },
              lumenSeeds: [[71, 21]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.86,
              minDistPx: 1,
              maxDistPx: 6,
              stainFilter: 'any-tissue',
              smoothPasses: 0,
              minComponentPx: 16,
            },
            deepDive: {
              insideComponents: [
                'Células endoteliales muy aplanadas apoyadas sobre una delgada red reticular',
                'Orificios de desembocadura de los sinusoides adyacentes',
              ],
              functionDetail:
                'Mantiene baja resistencia hemodinámica en el sistema porta-hepático.',
              recognitionClues:
                'Anillo fino y delicado que reviste directamente el borde de la luz circular superior derecha.',
              differentialNote:
                'Carece de las capas musculares características de una arteriola.',
              sourceCitation: 'Ross Cap. 18 · Gartner & Hiatt Cap. 18',
            },
          },
          {
            id: 'sin-10x-sinusoides-canales',
            name: 'Luces sinusoidales radiales',
            category: 'Capilares tipo III',
            shortRole: 'Corredores vasculares de baja presión con sangre mixta venosa portal y arterial.',
            color: '#F59E0B',
            anchor: [62, 46],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 38, y: 12, w: 58, h: 82 },
              stainFilter: 'lumen-white',
              lumenMinLum: 0.85,
              maxC: 0.14,
              smoothPasses: 0,
              minComponentPx: 12,
              maxComponentPx: 650,
            },
            deepDive: {
              insideComponents: [
                'Endotelio discontinuo con poros de 100–200 nm agrupados en placas cribosas',
                'Células de Kupffer (fagocitos mononucleares) y linfocitos intraluminales',
              ],
              functionDetail:
                'Permiten contacto casi directo del plasma con el parénquima y depuración inmunológica de bacterias procedentes del intestino.',
              recognitionClues:
                'Hendiduras claras anastomosadas entre hileras de células rosadas.',
              differentialNote:
                'Más anchos e irregulares que cualquier capilar continuo.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: SINUSOID_LIVER_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.7,
        objectiveOverview:
          'Detalle citológico de la pared sinusoidal: núcleos alargados de células endoteliales/Kupffer bordeando los canales frente a los núcleos esféricos centrales de los hepatocitos.',
        structures: [
          {
            id: 'sin-40x-nucleos',
            name: 'Núcleos endoteliales, Kupffer y parénquima',
            category: 'Citología perisinusoidal',
            shortRole: 'Permite contrastar núcleos aplanados oscuros del revestimiento sinusoidal con los núcleos redondos del parénquima.',
            color: '#6366F1',
            anchor: [66, 52],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 40, y: 15, w: 56, h: 78 },
              stainFilter: 'hematoxylin',
              minH: 0.27,
              maxL: 0.60,
              smoothPasses: 0,
              minComponentPx: 8,
              maxComponentPx: 380,
            },
            deepDive: {
              insideComponents: [
                'Núcleos aplanados y heterocromáticos de células endoteliales sinusoidales',
                'Núcleos ovoides protuberantes hacia la luz correspondientes a células de Kupffer',
                'Núcleos grandes esféricos eucromáticos de hepatocitos vecinos',
              ],
              functionDetail:
                'Las células de Kupffer fagocitan eritrocitos senescentes y antígenos intestinales directamente dentro del sinusoide.',
              recognitionClues:
                'Contraste inmediato entre núcleos redondos centrales dentro del rosado y núcleos muy planos pegados al margen blanco sinusoidal.',
              differentialNote:
                'Los núcleos de las células estrelladas (de Ito) se ubican en el espacio de Disse almacenando vitamina A.',
              sourceCitation: 'Ross Cap. 18 · Gartner & Hiatt Cap. 18',
            },
          },
        ],
      },
    },
  },

  /* =========================================================================
   * 4. VENA MEDIANA CON VÁLVULA VENOSA — Hito 2 · Sistema Cardiovascular
   * ========================================================================= */
  {
    id: 'organ-vena-valvula',
    hito: 2,
    systemId: 'sys-cardiovascular',
    name: 'Vena Mediana con Válvula',
    subtitle: 'Válvula venosa semilunar, túnica media delgada y adventicia predominante',
    stain: 'H&E',
    thumbnailUrl: VEIN_VALVE_IMG,
    sourceCitation: 'Ross Cap. 13 (Venas y Válvulas Venosas) · Gartner & Hiatt Cap. 11',
    summary:
      'Corte longitudinal de vena mediana que exhibe un par de valvas semilunares proyectándose hacia la luz y la proporción típica venosa: túnica adventicia más gruesa que la túnica media.',
    libraryLinks: CARDIO_LIBRARIES,
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: VEIN_VALVE_IMG,
        scaleBarMicrons: 500,
        defaultZoom: 1,
        objectiveOverview:
          'Identificación panorámica de la luz venosa amplia, las valvas semilunares de la válvula venosa, la delgada túnica media muscular y la gruesa túnica adventicia dominante.',
        structures: [
          {
            id: 'vein-4x-luz',
            name: 'Luz venosa amplia',
            category: 'Espacio luminal de baja presión',
            shortRole: 'Conduce sangre de retorno hacia el corazón bajo baja presión hidrostática.',
            color: '#F59E0B',
            anchor: [50, 14],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 0, w: 100, h: 60 },
              positiveSeeds: [[50, 12], [18, 16], [82, 16], [50, 46]],
              stainFilter: 'lumen-white',
              lumenMinLum: 0.88,
              stainTolerance: 0.24,
              edgeBarrier: 0.45,
              smoothPasses: 1,
              minComponentPx: 50,
            },
            deepDive: {
              insideComponents: [
                'Cavidad luminal ancha e irregular en comparación con una arteria acompañante',
                'Senos valvulares situados inmediatamente detrás de cada valva semilunar',
              ],
              functionDetail:
                'Actúa como vaso de capacitancia albergando cerca del 65–70% del volumen sanguíneo corporal total.',
              recognitionClues:
                'Amplio espacio blanco en toda la mitad superior interrumpido únicamente por las dos delgadas cúspides valvulares.',
              differentialNote:
                'Su diámetro luminal es mayor y su pared total mucho más delgada que la de una arteria del mismo calibre.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
          {
            id: 'vein-4x-valvula',
            name: 'Válvula venosa (valvas semilunares)',
            category: 'Pliegue especializado de túnica íntima',
            shortRole: 'Impide el reflujo sanguíneo retrógrado asegurando el retorno venoso unidireccional contra la gravedad.',
            color: '#06B6D4',
            anchor: [40, 34],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 24, y: 18, w: 52, h: 35 },
              lumenSeeds: [[50, 12], [50, 46], [20, 22], [80, 22]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 1,
              maxDistPx: 10,
              stainFilter: 'any-tissue',
              smoothPasses: 0,
              minComponentPx: 18,
            },
            deepDive: {
              insideComponents: [
                'Repliegue delgado de la túnica íntima tapizado por endotelio en ambas caras',
                'Núcleo central avascular de tejido conectivo fibroelástico (colágeno y fibras elásticas)',
              ],
              functionDetail:
                'Se abre pasivamente con el flujo centrípeto impulsado por la bomba muscular esquelética y se cierra al invertirse el gradiente de presión.',
              recognitionClues:
                'Dos delicadas lengüetas rosadas que nacen de la pared venosa y apuntan hacia el centro de la luz blanca.',
              differentialNote:
                'Son propias de venas medianas y pequeñas (especialmente de miembros inferiores); las arterias sistémicas carecen de válvulas.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
          {
            id: 'vein-4x-media',
            name: 'Túnica media venosa (delgada)',
            category: 'Capa muscular moderada',
            shortRole: 'Aporta tono venoso discreto con apenas 3–5 capas de músculo liso entremezcladas con colágeno.',
            color: '#EC4899',
            anchor: [50, 59],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 36, w: 100, h: 36 },
              lumenSeeds: [[50, 12], [50, 46], [16, 18], [84, 18]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 6,
              maxDistPx: 27,
              stainFilter: 'eosin-pink',
              smoothPasses: 1,
              minComponentPx: 45,
            },
            deepDive: {
              insideComponents: [
                'Escasas capas circulares de células musculares lisas separadas por fibras colágenas y elásticas',
                'Ausencia de una lámina elástica interna continua y ondulada prominente',
              ],
              functionDetail:
                'Permite venoconstricción simpática moderada para movilizar sangre de reserva hacia el retorno venoso.',
              recognitionClues:
                'Franja rosada más compacta y delgada situada justo debajo del endotelio, mucho más estrecha que la adventicia inferior.',
              differentialNote:
                'Criterio clásico de examen: en arteria muscular domina la túnica media; en vena mediana domina la túnica adventicia.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
          {
            id: 'vein-4x-adventicia',
            name: 'Túnica adventicia predominante',
            category: 'Capa conectiva externa dominante',
            shortRole: 'Capa más gruesa de la pared venosa; brinda soporte estructural longitudinal y contiene vasa vasorum.',
            color: '#10B981',
            anchor: [50, 82],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 63, w: 100, h: 37 },
              positiveSeeds: [[25, 82], [50, 84], [78, 82]],
              stainFilter: 'pale-connective',
              minL: 0.62,
              maxL: 0.96,
              stainTolerance: 0.34,
              edgeBarrier: 0.55,
              smoothPasses: 1,
              minComponentPx: 60,
            },
            deepDive: {
              insideComponents: [
                'Haces gruesos de fibras colágenas longitudinales y redes elásticas',
                'Fibroblastos, vasa vasorum profundos y eventuales haces musculares lisos longitudinales',
              ],
              functionDetail:
                'Impide el colapso completo de la vena y soporta la tensión longitudinal del trayecto vascular.',
              recognitionClues:
                'Amplia banda inferior de tejido conectivo rosado pálido ondulado que ocupa más de la mitad del espesor total de la pared.',
              differentialNote:
                'Su predominio relativo sobre la túnica media confirma inequívocamente que se trata de una vena.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: VEIN_VALVE_IMG,
        scaleBarMicrons: 200,
        defaultZoom: 1.75,
        objectiveOverview:
          'Inspección detallada del endotelio que reviste ambas caras de las valvas semilunares y la transición directa entre túnica media y adventicia.',
        structures: [
          {
            id: 'vein-10x-endotelio',
            name: 'Endotelio venoso y valvular',
            category: 'Epitelio plano simple',
            shortRole: 'Monocapa continua que tapiza la pared venosa y recubre ambas superficies de cada valva.',
            color: '#06B6D4',
            anchor: [50, 52],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 18, w: 100, h: 48 },
              lumenSeeds: [[50, 12], [50, 46], [16, 18], [84, 18]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 1,
              maxDistPx: 5,
              stainFilter: 'any-tissue',
              smoothPasses: 0,
              minComponentPx: 18,
            },
            deepDive: {
              insideComponents: [
                'Células endoteliales muy planas en contacto directo con la sangre venosa de flujo lento',
                'Subendotelio delgado sin lámina elástica interna ondulada',
              ],
              functionDetail:
                'Previene la trombosis venosa profunda (estasis en los senos valvulares) gracias a su glucocálix antitrombogénico.',
              recognitionClues:
                'Borde finísimo continuo abrazando la pared y ambos perfiles de las valvas.',
              differentialNote:
                'En venas no presenta el festoneado brusco típico de la lámina elástica arterial.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
          {
            id: 'vein-10x-nucleo-valva',
            name: 'Eje fibroelástico de la valva',
            category: 'Tejido conectivo valvular',
            shortRole: 'Proporciona flexibilidad y resistencia mecánica a las cúspides semilunares.',
            color: '#F59E0B',
            anchor: [61, 35],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 25, y: 19, w: 50, h: 33 },
              lumenSeeds: [[50, 12], [50, 46]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 2,
              maxDistPx: 9,
              stainFilter: 'eosin-pink',
              smoothPasses: 0,
              minComponentPx: 12,
            },
            deepDive: {
              insideComponents: [
                'Haces finos de colágeno y fibras elásticas reforzadas en la cara orientada hacia la luz',
                'Fibroblastos aplanados sin vasos propios (avascular)',
              ],
              functionDetail:
                'Soporta el peso de la columna sanguínea cuando las valvas coaptan cerrando la luz venosa.',
              recognitionClues:
                'Banda rosada central estrecha en el interior de cada cúspide proyectada hacia la luz.',
              differentialNote:
                'Carece de músculo liso en la punta libre de la valva.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: VEIN_VALVE_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.7,
        objectiveOverview:
          'Gran aumento citológico sobre las valvas y pared venosa: núcleos endoteliales escamosos y núcleos fusiformes de miocitos lisos y fibroblastos.',
        structures: [
          {
            id: 'vein-40x-nucleos',
            name: 'Núcleos endoteliales y musculares lisos',
            category: 'Citología parietal venosa',
            shortRole: 'Permite diferenciar el revestimiento endotelial superficial de las capas musculares y fibroblastos adventiciales.',
            color: '#6366F1',
            anchor: [46, 56],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 4, y: 20, w: 92, h: 75 },
              stainFilter: 'hematoxylin',
              minH: 0.25,
              maxL: 0.62,
              smoothPasses: 0,
              minComponentPx: 8,
              maxComponentPx: 380,
            },
            deepDive: {
              insideComponents: [
                'Núcleos aplanados endoteliales alineados sobre la superficie valvular y parietal',
                'Núcleos en forma de cigarro de miocitos lisos en la delgada túnica media',
                'Núcleos muy finos de fibroblastos dispersos en la gruesa adventicia colágena',
              ],
              functionDetail:
                'Mantienen la integridad del revestimiento vascular y renuevan la matriz colágena de la pared.',
              recognitionClues:
                'Núcleos morados alargados dispuestos en una banda compacta intermedia y dispersos en la base.',
              differentialNote:
                'En la adventicia los núcleos son mucho más escasos y separados por abundantes fibras de colágeno.',
              sourceCitation: 'Ross Cap. 13 · Gartner & Hiatt Cap. 11',
            },
          },
        ],
      },
    },
  },

  /* =========================================================================
   * 5. PULMÓN (BRONQUIOLO Y ALVÉOLOS) — Hito 2 · Sistema Respiratorio
   * ========================================================================= */
  {
    id: 'organ-pulmon-alveolos',
    hito: 2,
    systemId: 'sys-respiratorio',
    anatomicalGroup: 'Vías respiratorias bajas',
    name: 'Pulmón (Bronquiolo y Alvéolos)',
    subtitle: 'Vía aérea intrapulmonar sin cartílago y parénquima alveolar de intercambio gaseoso',
    stain: 'H&E',
    thumbnailUrl: LUNG_ALVEOLI_IMG,
    sourceCitation: 'Ross Cap. 19 (Sistema Respiratorio) · Gartner & Hiatt Cap. 15',
    summary:
      'Parénquima pulmonar clásico: un bronquiolo de mucosa plegada con anillo completo de músculo liso (sin cartílago ni glándulas) rodeado por una malla esponjosa de alvéolos pulmonares.',
    libraryLinks: RESP_LIBRARIES,
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: LUNG_ALVEOLI_IMG,
        scaleBarMicrons: 500,
        defaultZoom: 1,
        objectiveOverview:
          'Vista panorámica pulmonar: distingue la luz estrellada del bronquiolo, su anillo muscular liso (ausencia diagnóstica de cartílago hialino) y el encaje aéreo de los alvéolos.',
        structures: [
          {
            id: 'lung-4x-luz-bronquiolo',
            name: 'Luz bronquiolar plegada',
            category: 'Vía aérea conductora intrapulmonar',
            shortRole: 'Conduce el aire inspirado hacia los bronquiolos terminales y respiratorios.',
            color: '#F59E0B',
            anchor: [34, 48],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 16, y: 18, w: 36, h: 62 },
              positiveSeeds: [[34, 48]],
              stainFilter: 'lumen-white',
              lumenMinLum: 0.87,
              stainTolerance: 0.25,
              edgeBarrier: 0.45,
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Espacio aéreo central de contorno festoneado o estrellado por contracción del músculo liso',
                'Película superficial de secreción bronquiolar (células club/Clara)',
              ],
              functionDetail:
                'Regula la resistencia al flujo aéreo pulmonar mediante broncoconstricción y broncodilatación.',
              recognitionClues:
                'Cavidad blanca irregular con bordes ondulados ubicada en el tercio izquierdo.',
              differentialNote:
                'A diferencia del bronquio intrapulmonar, carece totalmente de placas de cartílago hialino y de glándulas submucosas.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'lung-4x-epitelio-bronq',
            name: 'Epitelio bronquiolar plegado',
            category: 'Mucosa respiratoria distal',
            shortRole: 'Epitelio cilíndrico simple ciliado con células club (Clara) protectoras y desintoxicantes.',
            color: '#06B6D4',
            anchor: [24, 38],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 14, y: 14, w: 40, h: 70 },
              lumenSeeds: [[34, 48]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 1,
              maxDistPx: 18,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 30,
            },
            deepDive: {
              insideComponents: [
                'Células cilíndricas/cúbicas ciliadas que barren partículas hacia la tráquea',
                'Células club (Clara) con ápice en cúpula que secretan proteína CC16 y factor tensioactivo bronquiolar',
                'Escasas o ausentes células caliciformes en bronquiolos terminales',
              ],
              functionDetail:
                'Protege la vía aérea pequeña contra agentes oxidantes, mantiene permeable el lumen y regenera el epitelio lesionado.',
              recognitionClues:
                'Banda ondulada fuertemente basófila que dibuja pliegues longitudinales hacia la luz bronquiolar.',
              differentialNote:
                'Más bajo que el epitelio pseudoestratificado traqueal y sin glándulas seromucosas subyacentes.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'lung-4x-musculo-liso',
            name: 'Músculo liso bronquiolar (de Reisseisen)',
            category: 'Capa muscular continua',
            shortRole: 'Anillo muscular proporcionalmente grueso que controla el calibre bronquiolar.',
            color: '#EC4899',
            anchor: [19, 55],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 10, y: 10, w: 46, h: 78 },
              lumenSeeds: [[34, 48]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 19,
              maxDistPx: 32,
              stainFilter: 'eosin-pink',
              smoothPasses: 1,
              minComponentPx: 35,
            },
            deepDive: {
              insideComponents: [
                'Haces helicoidales continuos de fibras musculares lisas rodeando completamente el bronquiolo',
                'Fibras elásticas longitudinales acopladas al parénquima alveolar vecino',
              ],
              functionDetail:
                'Regula la ventilación regional (su espasmo exagerado produce la obstrucción característica del asma bronquial).',
              recognitionClues:
                'Anillo rosado eosinófilo envolviendo la mucosa plegada sin ninguna placa cartilaginosa azulada a su alrededor.',
              differentialNote:
                'Su grosor relativo respecto a la pared total es mucho mayor que en un bronquio cartilaginoso.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'lung-4x-alveolos',
            name: 'Tabiques interalveolares y alvéolos',
            category: 'Porción respiratoria (hematosis)',
            shortRole: 'Millones de sacos aéreos separados por tabiques capilares donde ocurre el intercambio O2/CO2.',
            color: '#10B981',
            anchor: [74, 48],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 52, y: 0, w: 48, h: 100 },
              stainFilter: 'any-tissue',
              lumenMinLum: 0.87,
              smoothPasses: 0,
              minComponentPx: 12,
            },
            deepDive: {
              insideComponents: [
                'Neumocitos tipo I (epitelio plano extremadamente fino, 95% de la superficie alveolar)',
                'Neumocitos tipo II (células cúbicas secretoras de surfactante pulmonar)',
                'Red capilar continua en el espesor del tabique formando la barrera hematogaseosa (~0,5 µm)',
              ],
              functionDetail:
                'Maximiza la superficie de difusión pasiva de oxígeno hacia la sangre capilar y eliminación de dióxido de carbono.',
              recognitionClues:
                'Encaje delicado en panal de abejas de paredes rosadas muy finas rodeando decenas de cavidades aéreas poligonales blancas.',
              differentialNote:
                'A diferencia del tejido adiposo, las paredes alveolares contienen numerosos núcleos capilares y eritrocitos y se comunican entre sí por poros de Kohn.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: LUNG_ALVEOLI_IMG,
        scaleBarMicrons: 200,
        defaultZoom: 1.75,
        objectiveOverview:
          'Aumento intermedio para contrastar la mucosa ciliada plegada del bronquiolo con la extrema delgadez de los tabiques interalveolares.',
        structures: [
          {
            id: 'lung-10x-pliegues',
            name: 'Pliegues mucosos bronquiolares',
            category: 'Epitelio y lámina propia',
            shortRole: 'Crestas epiteliales revestidas de cilios y células club sobre lámina propia elástica.',
            color: '#06B6D4',
            anchor: [27, 46],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 14, y: 14, w: 40, h: 70 },
              lumenSeeds: [[34, 48]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.87,
              minDistPx: 1,
              maxDistPx: 16,
              stainFilter: 'any-tissue',
              smoothPasses: 0,
              minComponentPx: 20,
            },
            deepDive: {
              insideComponents: [
                'Células ciliadas cilíndricas bajas y células club (Clara) no ciliadas',
                'Lámina propia delgada rica en fibras elásticas longitudinales',
              ],
              functionDetail:
                'Acondicionan y limpian el aire antes de su entrada a los sacos alveolares.',
              recognitionClues:
                'Festón púrpura-rosado continuo dibujando crestas hacia el interior del bronquiolo.',
              differentialNote:
                'Sin placas cartilaginosas externas ni glándulas acinares.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'lung-10x-espacios-aereos',
            name: 'Espacios aéreos alveolares',
            category: 'Luces alveolares',
            shortRole: 'Cavidades poligonales llenas de aire tapizadas por surfactante que impide su colapso.',
            color: '#F59E0B',
            anchor: [72, 36],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 54, y: 2, w: 44, h: 96 },
              stainFilter: 'lumen-white',
              lumenMinLum: 0.88,
              maxC: 0.13,
              smoothPasses: 1,
              minComponentPx: 25,
            },
            deepDive: {
              insideComponents: [
                'Aire alveolar en equilibrio con la sangre capilar',
                'Macrófagos alveolares libres ("células del polvo") vigilando la superficie',
              ],
              functionDetail:
                'Mantienen el volumen residual funcional y el intercambio gaseoso continuo durante todo el ciclo respiratorio.',
              recognitionClues:
                'Polígonos blancos homogéneos delimitados por tabiques finísimos.',
              differentialNote:
                'Un alvéolo normal tiene tamaño uniforme; su dilatación destructiva define el enfisema.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: LUNG_ALVEOLI_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.75,
        objectiveOverview:
          'Gran aumento citológico en los tabiques interalveolares: núcleos de neumocitos tipo I/II y células endoteliales de los capilares septales.',
        structures: [
          {
            id: 'lung-40x-neumocitos',
            name: 'Núcleos septales (neumocitos I/II y endotelio)',
            category: 'Citología de la barrera hematogaseosa',
            shortRole: 'Integra el epitelio alveolar con los capilares sanguíneos y produce surfactante pulmonar.',
            color: '#6366F1',
            anchor: [70, 52],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 50, y: 4, w: 48, h: 92 },
              stainFilter: 'hematoxylin',
              minH: 0.25,
              maxL: 0.64,
              smoothPasses: 0,
              minComponentPx: 6,
              maxComponentPx: 300,
            },
            deepDive: {
              insideComponents: [
                'Neumocitos tipo I: núcleos muy aplanados y escasos revistiendo el 95% de la superficie',
                'Neumocitos tipo II: núcleos redondeados sobresaliendo en ángulos septales con cuerpos laminares (surfactante)',
                'Núcleos endoteliales de capilares continuos septales',
              ],
              functionDetail:
                'Los neumocitos tipo II reducen la tensión superficial (evitando atelectasia) y actúan como células progenitoras de los neumocitos tipo I.',
              recognitionClues:
                'Pequeños núcleos púrpura oscuro engarzados a lo largo de los delgados tabiques interalveolares.',
              differentialNote:
                'Los macrófagos alveolares se observan sueltos dentro de la luz blanca, más grandes y con citoplasma vacuolado.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
        ],
      },
    },
  },

  /* =========================================================================
   * 6. GLÁNDULA SUPRARRENAL — Hito 2 · Sistema Endocrino
   * ========================================================================= */
  {
    id: 'organ-suprarrenal',
    hito: 2,
    systemId: 'sys-endocrino',
    name: 'Glándula Suprarrenal',
    subtitle: 'Cápsula, corteza en 3 zonas concéntricas (G-F-R) y médula cromafín',
    stain: 'H&E',
    thumbnailUrl: ADRENAL_IMG,
    sourceCitation: 'Ross Cap. 21 (Sistema Endocrino: Glándulas Suprarrenales) · Gartner & Hiatt Cap. 13',
    summary:
      'Corte completo de corteza y médula suprarrenal: permite distinguir de arriba abajo la cápsula fibrosa, zona glomerular (aldosterona), zona fasciculada espongiocítica (cortisol), zona reticular (andrógenos) y médula cromafín (catecolaminas).',
    libraryLinks: ENDOCRINE_LIBRARIES,
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: ADRENAL_IMG,
        scaleBarMicrons: 500,
        defaultZoom: 1,
        objectiveOverview:
          'Zonación clásica de la glándula suprarrenal de superficie a profundidad: cápsula, zona glomerular, ancha zona fasciculada pálida, zona reticular y médula basófila.',
        structures: [
          {
            id: 'adr-4x-capsula',
            name: 'Cápsula fibrosa',
            category: 'Envoltura conectiva externa',
            shortRole: 'Protege la glándula y emite trabéculas portadoras de vasos y nervios hacia el parénquima.',
            color: '#06B6D4',
            anchor: [50, 12],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 0, w: 100, h: 24 },
              lumenSeeds: [[10, 2], [50, 2], [90, 2]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 1,
              maxDistPx: 23,
              stainFilter: 'eosin-pink',
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Tejido conectivo denso colagenoso con fibroblastos aplanados',
                'Arteriolas capsulares que forman el plexo subcapsular y las arterias medulares',
              ],
              functionDetail:
                'Envuelve la glándula y distribuye el riego arterial cortical de fuera hacia adentro (flujo centrípeto).',
              recognitionClues:
                'Banda fibrosa rosada continua en el borde superior justo debajo del margen blanco.',
              differentialNote:
                'Carece de células epiteliales redondeadas en arcos o cordones.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'adr-4x-glomerular',
            name: 'Zona glomerular',
            category: 'Corteza externa (~15%) · Aldosterona',
            shortRole: 'Sintetiza mineralocorticoides (aldosterona) para el control de sodio, potasio y presión arterial.',
            color: '#F59E0B',
            anchor: [50, 23],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 14, w: 100, h: 20 },
              lumenSeeds: [[10, 2], [50, 2], [90, 2]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 24,
              maxDistPx: 48,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Células cilíndricas bajas o piramidales agrupadas en arcos u ovillos redondeados (glomérulos)',
                'Núcleos esféricos compactos y escasas gotitas lipídicas',
                'Capilares sinusoidales fenestrados rodeando cada ovillo',
              ],
              functionDetail:
                'Regulada por el sistema renina-angiotensina-aldosterona (SRAA), controla la reabsorción renal de Na+ y agua.',
              recognitionClues:
                'Franja estrecha inmediatamente subcapsular con cúmulos celulares redondeados y núcleos más apretados.',
              differentialNote:
                'Sus células se organizan en ovillos curvos, no en columnas rectas paralelas como la fasciculada.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'adr-4x-fasciculada',
            name: 'Zona fasciculada (espongiocitos)',
            category: 'Corteza media (~75%) · Cortisol',
            shortRole: 'Zona más ancha de la corteza; produce glucocorticoides (cortisol) regulados por ACTH.',
            color: '#10B981',
            anchor: [50, 44],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 0, y: 29, w: 100, h: 32 },
              stainFilter: 'pale-connective',
              minL: 0.62,
              maxL: 0.96,
              maxH: 0.24,
              smoothPasses: 1,
              minComponentPx: 50,
            },
            deepDive: {
              insideComponents: [
                'Cordones rectos y paralelos de 1–2 células de espesor (espongiocitos)',
                'Abundantes gotas lipídicas intracelulares (colesterol esterificado) que dan aspecto espumoso claro en H&E',
                'Capilares fenestrados rectilíneos dispuestos entre cada columna',
              ],
              functionDetail:
                'Sintetiza cortisol y corticosterona, regulando la gluconeogénesis, respuesta al estrés y modulación inmunitaria.',
              recognitionClues:
                'Ancha banda central mucho más pálida y espumosa con columnas celulares verticales paralelas.',
              differentialNote:
                'Su aspecto vacuolado claro (espongiocitos) la separa al instante de las zonas glomerular y reticular.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'adr-4x-reticular',
            name: 'Zona reticular',
            category: 'Corteza interna (~10%) · Andrógenos',
            shortRole: 'Secreta andrógenos débiles suprarrenales (DHEA y androstenediona) y algo de cortisol.',
            color: '#EC4899',
            anchor: [50, 66],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 0, y: 56, w: 100, h: 21 },
              stainFilter: 'eosin-pink',
              minE: 0.13,
              maxL: 0.74,
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Cordones celulares anastomosados formando una red irregular',
                'Células más pequeñas, más intensamente eosinófilas y con gránulos de lipofuscina',
              ],
              functionDetail:
                'Produce precursores androgénicos que complementan la esteroidogénesis gonadal.',
              recognitionClues:
                'Franja más delgada y de tinción rosada más intensa justo por encima de la médula violácea.',
              differentialNote:
                'Más pequeña y eosinófila que la zona fasciculada espumosa; carece de la basofilia azulada de la médula.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'adr-4x-medula',
            name: 'Médula suprarrenal (células cromafines)',
            category: 'Parénquima neuroendocrino · Catecolaminas',
            shortRole: 'Libera adrenalina y noradrenalina directamente al torrente venoso ante descarga simpática.',
            color: '#A855F7',
            anchor: [50, 86],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 0, y: 73, w: 100, h: 27 },
              stainFilter: 'hematoxylin',
              minH: 0.16,
              maxL: 0.78,
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Células cromafines (neuronas simpáticas posganglionares modificadas) en nidos basófilos',
                'Células ganglionares simpáticas dispersas y fibras preganglionares colinérgicas',
                'Venas medulares de pared muscular prominente (visibles en las esquinas inferiores)',
              ],
              functionDetail:
                'Media la respuesta inmediata de lucha o huida mediante exocitosis de adrenalina (80%) y noradrenalina (20%).',
              recognitionClues:
                'Región basal de tonalidad más basófila (morado-azulado) con grandes venas medulares claras.',
              differentialNote:
                'Derivada de la cresta neural, a diferencia de toda la corteza que tiene origen mesodérmico.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: ADRENAL_IMG,
        scaleBarMicrons: 200,
        defaultZoom: 1.75,
        objectiveOverview:
          'Transición cortico-medular y morfología columnar de los espongiocitos frente a los cúmulos cromafines basófilos.',
        structures: [
          {
            id: 'adr-10x-espongiocitos',
            name: 'Columnas de espongiocitos (fasciculada)',
            category: 'Esteroideogénesis cortical',
            shortRole: 'Cordones verticales ricos en lípidos con REL muy desarrollado y mitocondrias de crestas tubulares.',
            color: '#10B981',
            anchor: [48, 44],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 2, y: 30, w: 96, h: 30 },
              stainFilter: 'pale-connective',
              minL: 0.64,
              maxL: 0.96,
              maxH: 0.22,
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Citoplasma finamente vacuolado por extracción de colesterol en alcohol/xilol',
                'Núcleos centrales redondos (frecuentemente binucleadas)',
              ],
              functionDetail:
                'Almacenan el sustrato lipídico necesario para sintetizar cortisol a demanda sin almacenarlo en gránulos.',
              recognitionClues:
                'Aspecto de espuma pálida ordenada en filas paralelas verticales.',
              differentialNote:
                'No confundir con tejido adiposo: cada célula presenta múltiples microgotas y núcleo central redondo.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'adr-10x-cromafines',
            name: 'Nidos de células cromafines',
            category: 'Médula neuroendocrina',
            shortRole: 'Células epitelioides cargadas de gránulos secretores de adrenalina y noradrenalina.',
            color: '#A855F7',
            anchor: [50, 85],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 2, y: 74, w: 96, h: 25 },
              stainFilter: 'hematoxylin',
              minH: 0.17,
              maxL: 0.76,
              smoothPasses: 1,
              minComponentPx: 30,
            },
            deepDive: {
              insideComponents: [
                'Citoplasma granular basófilo (reacción cromafín positiva con sales de cromo)',
                'Capilares venosos amplios que recogen la secreción hormonal',
              ],
              functionDetail:
                'Reciben cortisol desde la corteza por vía venosa cortical, el cual induce la enzima PNMT que convierte noradrenalina en adrenalina.',
              recognitionClues:
                'Cúmulos celulares violáceos más oscuros situados por debajo de la banda rosada reticular.',
              differentialNote:
                'A diferencia de las células esteroidogénicas de la corteza, almacenan sus hormonas en gránulos citoplasmáticos.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: ADRENAL_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.7,
        objectiveOverview:
          'Gran aumento citológico sobre núcleos de espongiocitos y células cromafines medulares.',
        structures: [
          {
            id: 'adr-40x-nucleos',
            name: 'Núcleos corticales y medulares',
            category: 'Citología endocrina',
            shortRole: 'Permite comparar la densidad nuclear entre glomerular, fasciculada, reticular y médula.',
            color: '#6366F1',
            anchor: [50, 44],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 4, y: 16, w: 92, h: 80 },
              stainFilter: 'hematoxylin',
              minH: 0.28,
              maxL: 0.58,
              smoothPasses: 0,
              minComponentPx: 8,
              maxComponentPx: 360,
            },
            deepDive: {
              insideComponents: [
                'Núcleos esféricos eucromáticos en los espongiocitos de la zona fasciculada',
                'Núcleos grandes y pálidos en las células cromafines medulares',
              ],
              functionDetail:
                'Mantienen la transcripción de enzimas esteroidogénicas (P450) en corteza y tirosina hidroxilasa en médula.',
              recognitionClues:
                'Punteado nuclear ordenado en arcos arriba, columnas en el centro y cúmulos basales abajo.',
              differentialNote:
                'Las células cromafines medulares carecen de gotas lipídicas claras en su citoplasma.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
        ],
      },
    },
  },

  /* =========================================================================
   * 7. HÍGADO (LOBULILLO CLÁSICO Y TRÍADA PORTAL) — Hito 3 · Sistema Digestivo
   * ========================================================================= */
  {
    id: 'organ-higado-lobulillo',
    hito: 3,
    systemId: 'sys-digestivo',
    name: 'Hígado (Lobulillo y Tríada Portal)',
    subtitle: 'Lobulillo hepático clásico, vena central, cordones de hepatocitos y tríada portal',
    stain: 'H&E',
    thumbnailUrl: SINUSOID_LIVER_IMG,
    sourceCitation: 'Ross Cap. 18 (Glándulas Digestivas: Hígado) · Gartner & Hiatt Cap. 18',
    summary:
      'Microarquitectura hepática completa: combina la vena central superior derecha, los cordones radiales de hepatocitos separados por sinusoides y una tríada portal clásica en el espacio de Kiernan (inferior izquierda).',
    libraryLinks: DIGESTIVE_LIBRARIES,
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: SINUSOID_LIVER_IMG,
        scaleBarMicrons: 250,
        defaultZoom: 1,
        objectiveOverview:
          'Arquitectura del lobulillo hepático clásico: sangre entra por la tríada portal (abajo a la izquierda) y fluye centrípetamente hacia la vena central (arriba a la derecha).',
        structures: [
          {
            id: 'liv-4x-triada',
            name: 'Espacio porta (Tríada de Glisson)',
            category: 'Tejido conectivo interlobulillar',
            shortRole: 'Aloja una rama de la vena porta, una arteriola hepática y un conducto biliar envueltos en colágeno.',
            color: '#10B981',
            anchor: [24, 72],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 8, y: 45, w: 36, h: 54 },
              positiveSeeds: [[24, 72], [18, 82], [28, 58]],
              stainFilter: 'any-tissue',
              excludeLumen: true,
              lumenMinLum: 0.87,
              stainTolerance: 0.34,
              edgeBarrier: 0.55,
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Rama de la vena porta (luz más grande y pared muy delgada)',
                'Rama de la arteria hepática (luz pequeña con 1–2 capas de músculo liso)',
                'Conducto biliar interlobulillar (epitelio cúbico simple de núcleos redondos alineados)',
              ],
              functionDetail:
                'Aporta la doble irrigación hepática (75% venosa porta rica en nutrientes, 25% arterial rica en O2) y recoge la bilis en sentido opuesto.',
              recognitionClues:
                'Isla de tejido conectivo más pálido en el cuadrante inferior izquierdo que agrupa tres conductos de morfología diferente.',
              differentialNote:
                'Siempre que veas un anillo de epitelio cúbico simple (conducto biliar) junto a vasos sanguíneos en el hígado, estás ante una tríada portal.',
              sourceCitation: 'Ross Cap. 18 · Gartner & Hiatt Cap. 18',
            },
          },
          {
            id: 'liv-4x-vena-central',
            name: 'Vena central del lobulillo',
            category: 'Eje venoso lobulillar',
            shortRole: 'Vaso colector central rodeado radialmente por los cordones de hepatocitos.',
            color: '#F59E0B',
            anchor: [71, 21],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 58, y: 4, w: 28, h: 34 },
              positiveSeeds: [[71, 21]],
              stainFilter: 'lumen-white',
              lumenMinLum: 0.86,
              stainTolerance: 0.25,
              edgeBarrier: 0.45,
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Luz redondeada vacía o con escasos eritrocitos',
                'Revestimiento endotelial fino sin músculo liso ni conductos acompañantes',
              ],
              functionDetail:
                'Recoge la sangre sinusoidal de toda la periferia del lobulillo clásico.',
              recognitionClues:
                'Cavidad circular blanca solitaria en la esquina superior derecha donde convergen los sinusoides.',
              differentialNote:
                'A diferencia de la vénula portal, no está envuelta por tejido conectivo grueso ni acompañada de conducto biliar.',
              sourceCitation: 'Ross Cap. 18 · Gartner & Hiatt Cap. 18',
            },
          },
          {
            id: 'liv-4x-hepatocitos',
            name: 'Placas de hepatocitos (parénquima)',
            category: 'Parénquima glandular hepático',
            shortRole: 'Células poligonales metabólicamente versátiles que producen bilis, albúmina y metabolizan fármacos.',
            color: '#EC4899',
            anchor: [58, 56],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 36, y: 4, w: 62, h: 94 },
              positiveSeeds: [[58, 56], [84, 52], [48, 28]],
              stainFilter: 'eosin-pink',
              excludeLumen: true,
              lumenMinLum: 0.85,
              stainTolerance: 0.34,
              edgeBarrier: 0.52,
              smoothPasses: 1,
              minComponentPx: 60,
            },
            deepDive: {
              insideComponents: [
                'Células poliédricas eosinófilas (80% del volumen hepático), hasta 25% binucleadas',
                'Canalículos biliares microscópicos entre las caras laterales de hepatocitos contiguos',
                'Abundantes mitocondrias, REL, RER y depósitos de glucógeno',
              ],
              functionDetail:
                'Desempeñan funciones exocrinas (secreción biliar) y endocrinas (proteínas plasmáticas, factores de coagulación y homeostasis glucémica).',
              recognitionClues:
                'Cordones radiales rosado intenso con núcleos centrales esféricos bien espaciados.',
              differentialNote:
                'Sus cordones irradian hacia la vena central separados por los estrechos sinusoides blancos.',
              sourceCitation: 'Ross Cap. 18 · Gartner & Hiatt Cap. 18',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: SINUSOID_LIVER_IMG,
        scaleBarMicrons: 100,
        defaultZoom: 1.85,
        objectiveOverview:
          'Disección de precisión de los tres componentes de la tríada portal (conducto biliar, arteriola hepática y vénula portal).',
        structures: [
          {
            id: 'liv-10x-conducto-biliar',
            name: 'Conducto biliar interlobulillar',
            category: 'Vía biliar (epitelio cúbico simple)',
            shortRole: 'Conduce la bilis recolectada de los conductos de Hering hacia los conductos hepáticos.',
            color: '#06B6D4',
            anchor: [22, 86],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 14, y: 76, w: 18, h: 20 },
              lumenSeeds: [[21.8, 86]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.85,
              minDistPx: 1,
              maxDistPx: 13,
              stainFilter: 'any-tissue',
              smoothPasses: 0,
              minComponentPx: 16,
            },
            deepDive: {
              insideComponents: [
                'Colangiocitos cúbicos simples con núcleos redondos centrales dispuestos en collar perfecto',
                'Lámina basal definida rodeada de colágeno del espacio porta',
              ],
              functionDetail:
                'Modifica la composición de la bilis secretando agua y bicarbonato en respuesta a la secretina.',
              recognitionClues:
                'Anillo compacto en forma de "collar de perlas" moradas en la parte inferior de la tríada portal.',
              differentialNote:
                'Su epitelio cúbico de núcleos esféricos lo diferencia instantáneamente de la arteriola y vénula adyacentes (endotelio plano).',
              sourceCitation: 'Ross Cap. 18 · Gartner & Hiatt Cap. 18',
            },
          },
          {
            id: 'liv-10x-arteriola',
            name: 'Rama de la arteria hepática',
            category: 'Irrigación arterial portal',
            shortRole: 'Aporta sangre oxigenada a los conductos biliares y a los sinusoides hepáticos.',
            color: '#EC4899',
            anchor: [19, 60],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 12, y: 50, w: 16, h: 20 },
              lumenSeeds: [[19, 60]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.85,
              minDistPx: 1,
              maxDistPx: 12,
              stainFilter: 'any-tissue',
              smoothPasses: 0,
              minComponentPx: 14,
            },
            deepDive: {
              insideComponents: [
                'Luz estrecha revestida por endotelio plano',
                '1 a 2 capas concéntricas de músculo liso bien definidas',
              ],
              functionDetail:
                'Suministra el 25% del flujo sanguíneo hepático con alta saturación de oxígeno.',
              recognitionClues:
                'Pequeño vaso circular de pared rosada gruesa situado en la parte superior izquierda de la tríada.',
              differentialNote:
                'Pared más gruesa y luz más estrecha que la vénula portal contigua.',
              sourceCitation: 'Ross Cap. 18 · Gartner & Hiatt Cap. 18',
            },
          },
          {
            id: 'liv-10x-venula-portal',
            name: 'Rama de la vena porta',
            category: 'Irrigación venosa porta',
            shortRole: 'Trae sangre venosa rica en nutrientes absorbidos en el tubo digestivo.',
            color: '#F59E0B',
            anchor: [31, 70],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 22, y: 56, w: 20, h: 28 },
              positiveSeeds: [[30.8, 70]],
              stainFilter: 'lumen-white',
              lumenMinLum: 0.82,
              stainTolerance: 0.28,
              edgeBarrier: 0.45,
              smoothPasses: 1,
              minComponentPx: 20,
            },
            deepDive: {
              insideComponents: [
                'Luz más amplia e irregular de la tríada portal, frecuentemente con eritrocitos',
                'Pared muy delgada formada por endotelio y escaso músculo liso',
              ],
              functionDetail:
                'Conduce el 75% de la sangre que ingresa al hígado llevando monosacáridos, aminoácidos y hormonas pancreáticas.',
              recognitionClues:
                'El perfil vascular más grande del espacio porta, con pared fina en el borde derecho de la tríada.',
              differentialNote:
                'Nunca confundirla con el conducto biliar, que es mucho más pequeño y posee epitelio cúbico.',
              sourceCitation: 'Ross Cap. 18 · Gartner & Hiatt Cap. 18',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: SINUSOID_LIVER_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.75,
        objectiveOverview:
          'Gran aumento citológico: núcleos redondos eucromáticos de hepatocitos (algunos binucleados) y collar nuclear del conducto biliar.',
        structures: [
          {
            id: 'liv-40x-nucleos-hep',
            name: 'Núcleos de hepatocitos y colangiocitos',
            category: 'Citología hepática',
            shortRole: 'Alta actividad transcripcional; hasta un cuarto de los hepatocitos adultos son binucleados.',
            color: '#6366F1',
            anchor: [56, 52],
            maskRecipe: {
              mode: 'cytology-stain',
              stainFilter: 'hematoxylin',
              minH: 0.27,
              maxL: 0.60,
              smoothPasses: 0,
              minComponentPx: 8,
              maxComponentPx: 380,
            },
            deepDive: {
              insideComponents: [
                'Núcleos grandes esféricos centrales con cromatina laxa y 1–2 nucléolos evidentes',
                'Frecuente poliploidía y células binucleadas normales',
              ],
              functionDetail:
                'Sustentan la enorme capacidad de síntesis proteica y regeneración compensadora del parénquima hepático.',
              recognitionClues:
                'Núcleos redondos morados uniformemente centrados en cada hepatocito poligonal rosado.',
              differentialNote:
                'Los núcleos de células endoteliales sinusoidales son mucho más oscuros y alargados.',
              sourceCitation: 'Ross Cap. 18 · Gartner & Hiatt Cap. 18',
            },
          },
        ],
      },
    },
  },
];
