import type { LibraryReferenceLink, OrganSlide } from '../types/atlas';
import { HITO2_REAL_PLATE_STRUCTURES } from './hito2RealPlateStructures';

const OLFACTORY_IMG = '/slides/real/wzar_olfatorio_4x.jpg';
const LARYNX_EPIGLOTTIS_IMG = '/slides/real/wzar_epiglotis_4x.jpg';
const BRONCHUS_IMG = '/slides/real/wzar_bronquio_4x.jpg';
const PITUITARY_IMG = '/slides/real/wzar_hipofisis_4x.jpg';
const PARATHYROID_IMG = '/slides/real/wzar_paratiroides_4x.jpg';
const PINEAL_IMG = '/slides/real/wzar_pineal_4x.jpg';

const UPPER_RESP_LIBRARIES: LibraryReferenceLink[] = [
  {
    institution: 'FMED Uruguay (Udelar)',
    label: 'FMED Uruguay — Fosas Nasales / Epitelio Olfatorio H&E',
    url: 'https://microscopiovirtual.fmed.edu.uy/microscopio/fosasnasales-hye.htm',
  },
  {
    institution: 'Universidad de Zaragoza',
    label: 'Wzar Zaragoza — Epiglotis y Laringe',
    url: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Laringe/Epiglotis_porta.htm',
  },
  {
    institution: 'Histology Guide',
    label: 'Histology Guide — MH 134 Nasal Conchae & MH 038 Epiglottis',
    url: 'https://histologyguide.com/slidebox/17-respiratory-system.html',
  },
  {
    institution: 'UVigo (MMegías)',
    label: 'UVigo — Aparato Respiratorio (Vías Altas)',
    url: 'https://webs.uvigo.es/mmegias/inicio.html',
  },
  {
    institution: 'University of Michigan',
    label: 'Michigan — Upper Respiratory Tract Slides',
    url: 'https://histology.medicine.umich.edu/',
  },
];

const LOWER_RESP_LIBRARIES: LibraryReferenceLink[] = [
  {
    institution: 'FMED Uruguay (Udelar)',
    label: 'FMED Uruguay — Pulmón y Bronquio H&E, PAS-H y TCG (#79)',
    url: 'https://microscopiovirtual.fmed.edu.uy/microscopio/79_pulmon_HE_hd.htm',
  },
  {
    institution: 'Universidad de Zaragoza',
    label: 'Wzar Zaragoza — Bronquio Intrapulmonar',
    url: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Pulmon/Bronquio_porta.htm',
  },
  {
    institution: 'Histology Guide',
    label: 'Histology Guide — MH 138 Lung & Bronchus',
    url: 'https://histologyguide.com/slideview/MH-138-lung/17-slide-1.html',
  },
  {
    institution: 'UVigo (MMegías)',
    label: 'UVigo — Tráquea, Bronquios y Alvéolos',
    url: 'https://webs.uvigo.es/mmegias/inicio.html',
  },
  {
    institution: 'University of Michigan',
    label: 'Michigan — Lower Respiratory Tract Slides',
    url: 'https://histology.medicine.umich.edu/',
  },
];

const ENDOCRINE_FULL_LIBRARIES: LibraryReferenceLink[] = [
  {
    institution: 'FMED Uruguay (Udelar)',
    label: 'FMED Uruguay — Sistema Endócrino (Hipófisis PAS-OG, Paratiroides #85)',
    url: 'https://microscopiovirtual.fmed.edu.uy/c_s_endocrino.html',
  },
  {
    institution: 'Universidad de Zaragoza',
    label: 'Wzar Zaragoza — Bandeja Sistema Endocrino',
    url: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo_bandeja.htm',
  },
  {
    institution: 'Histology Guide',
    label: 'Histology Guide — Cap. 13 Endocrine Glands (MH 149 / MH 154)',
    url: 'https://histologyguide.com/slidebox/13-endocrine-glands.html',
  },
  {
    institution: 'UVigo (MMegías)',
    label: 'UVigo — Sistema Endocrino',
    url: 'https://webs.uvigo.es/mmegias/inicio.html',
  },
  {
    institution: 'University of Michigan',
    label: 'Michigan — Endocrine System Virtual Slides',
    url: 'https://histology.medicine.umich.edu/',
  },
];

/**
 * 6 nuevas placas histológicas H&E calibradas píxel a píxel que completan
 * el Sistema Respiratorio (Vías Altas y Vías Bajas) y el Sistema Endocrino
 * (Hipófisis, Paratiroides y Glándula Pineal) según Ross y Gartner & Hiatt.
 */
export const RESPIRATORY_ENDOCRINE_ORGANS: OrganSlide[] = [
  /* =========================================================================
   * 1. CAVIDAD NASAL Y MUCOSA OLFATORIA — Hito 2 · Respiratorio (Vías Altas)
   * ========================================================================= */
  {
    id: 'organ-cavidad-nasal-olfatoria',
    hito: 2,
    systemId: 'sys-respiratorio',
    anatomicalGroup: 'Vías respiratorias altas',
    name: 'Cavidad Nasal y Mucosa Olfatoria',
    subtitle: 'Epitelio olfatorio pseudoestratificado alto, glándulas serosas de Bowman y fila olfactoria',
    stain: 'H&E',
    thumbnailUrl: OLFACTORY_IMG,
    sourceCitation: 'Ross Cap. 19 (Cavidades Nasales y Segmento Olfatorio) · Gartner & Hiatt Cap. 15',
    libraryProtocolNote:
      'FMED Uruguay: Fosas nasales H&E (sector epitelio olfatorio con neuronas bipolares, glándulas de Bowman y fila olfactoria). Histology Guide: MH-134 Nasal Conchae & Palate.',
    summary:
      'Mucosa del techo nasal: epitelio olfatorio notablemente más alto que el respiratorio común y desprovisto de células caliciformes, apoyado sobre glándulas de Bowman y haces del nervio olfatorio.',
    libraryLinks: UPPER_RESP_LIBRARIES,
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: OLFACTORY_IMG,
        scaleBarMicrons: 500,
        defaultZoom: 1,
        objectiveOverview:
          'Arquitectura laminar de la mucosa olfatoria: cavidad aérea nasal superior, grueso epitelio neurosensorial sin caliciformes y lámina propia con glándulas de Bowman y fascículos del nervio olfatorio.',
        structures: [
          {
            id: 'olf-4x-luz',
            name: 'Luz de la cavidad nasal',
            category: 'Vía aérea superior',
            shortRole: 'Espacio aéreo por donde las moléculas odoríferas alcanzan el moco superficial.',
            color: '#F59E0B',
            anchor: [50, 11],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 0, w: 100, h: 30 },
              positiveSeeds: [[50, 10], [18, 10], [82, 10]],
              stainFilter: 'lumen-white',
              lumenMinLum: 0.88,
              stainTolerance: 0.24,
              edgeBarrier: 0.45,
              smoothPasses: 1,
              minComponentPx: 50,
            },
            deepDive: {
              insideComponents: [
                'Aire inspirado en el techo de la cavidad nasal (región del cornete superior y tabique)',
                'Película delgada de secreción serosa de las glándulas de Bowman sobre los cilios olfatorios',
              ],
              functionDetail:
                'Conduce el flujo turbulento hacia la hendidura olfatoria para disolver los compuestos químicos volátiles en la película mucosa.',
              recognitionClues:
                'Espacio ópticamente blanco homogéneo que ocupa el cuarto superior de la placa.',
              differentialNote:
                'Su borde epitelial es continuo y uniforme, sin depresiones caliciformes claras.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'olf-4x-epitelio',
            name: 'Epitelio olfatorio pseudoestratificado',
            category: 'Neuroepitelio sensorial',
            shortRole: 'Epitelio muy alto sin células caliciformes que aloja las neuronas receptoras olfatorias bipolares.',
            color: '#06B6D4',
            anchor: [50, 35],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [0, 23],
                [100, 23],
                [100, 48],
                [0, 48],
              ],
              stainFilter: 'any-tissue',
              lumenMinLum: 0.90,
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Células receptoras olfatorias (neuronas bipolares con vesícula olfatoria y cilios inmóviles)',
                'Células de sostén (sustentaculares) altas con núcleos apicales y gránulos de lipofuscina',
                'Células basales globosas (madre regenerativas) y células en cepillo',
              ],
              functionDetail:
                'Transduce estímulos químicos odoríferos en potenciales de acción que viajan directamente hacia el bulbo olfatorio del SNC.',
              recognitionClues:
                'Franja horizontal muy gruesa y rica en hileras superpuestas de núcleos violáceos, completamente libre de células caliciformes blancas.',
              differentialNote:
                'Se distingue del epitelio respiratorio de la tráquea o cornetes inferiores por ser mucho más grueso y carecer por completo de células caliciformes.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'olf-4x-bowman',
            name: 'Glándulas serosas de Bowman',
            category: 'Glándulas olfatorias (lámina propia)',
            shortRole: 'Secretan un líquido seroso acuoso que disuelve odorantes y limpia continuamente los receptores.',
            color: '#A855F7',
            anchor: [27, 56],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 0, y: 46, w: 100, h: 32 },
              positiveSeeds: [[7, 60], [27, 56], [46, 53], [55, 57], [54, 69], [71, 65], [94, 62]],
              searchRadiusPct: 7.5,
              stainFilter: 'any-tissue',
              maxL: 0.80,
              smoothPasses: 1,
              minComponentPx: 16,
            },
            deepDive: {
              insideComponents: [
                'Acinos tubuloalveolares ramificados de células piramidales serosas con gránulos de lipofuscina',
                'Conductos excretores estrechos que atraviesan la lámina basal hacia la superficie epitelial',
              ],
              functionDetail:
                'Lavan permanentemente los cilios olfatorios con secreción serosa rica en proteínas fijadoras de odorantes para permitir detectar nuevos olores.',
              recognitionClues:
                'Cúmulos acinares redondeados rosado-violáceos con pequeña luz central distribuidos en la mitad superior de la lámina propia.',
              differentialNote:
                'Rasgo patognomónico de la mucosa olfatoria: nunca aparecen en la mucosa respiratoria común.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'olf-4x-nervio',
            name: 'Haces del nervio olfatorio (fila olfactoria)',
            category: 'Fibras nerviosas amielínicas (Par craneal I)',
            shortRole: 'Agrupan los axones amielínicos de las neuronas olfatorias rumbo a la lámina cribosa del etmoides.',
            color: '#EC4899',
            anchor: [40, 73],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 0, y: 51, w: 94, h: 43 },
              positiveSeeds: [[5, 83], [29, 77], [39, 71], [81, 63]],
              searchRadiusPct: 6.5,
              stainFilter: 'eosin-pink',
              maxH: 0.20,
              minL: 0.62,
              maxL: 0.90,
              smoothPasses: 1,
              minComponentPx: 30,
            },
            deepDive: {
              insideComponents: [
                'Cientos de axones amielínicos originados en la base de las neuronas receptoras olfatorias',
                'Células envolventes olfatorias y fina vaina perineural fibrosa periférica',
              ],
              functionDetail:
                'Conducen la información olfatoria aferente directamente desde la mucosa nasal hasta los glomérulos del bulbo olfatorio.',
              recognitionClues:
                'Grandes perfiles circulares pálidos de aspecto finamente punteado, bien encapsulados por un anillo violáceo delgado en la lámina propia.',
              differentialNote:
                'No confundirlos con vasos sanguíneos: su interior es macizo eosinófilo pálido y carece de luz vacía o eritrocitos.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: OLFACTORY_IMG,
        scaleBarMicrons: 200,
        defaultZoom: 1.75,
        objectiveOverview:
          'Zonificación detallada del epitelio olfatorio (polo apical vesiculoso vs triple estrato nuclear) y plexo venoso de la lámina propia profunda.',
        structures: [
          {
            id: 'olf-10x-apical',
            name: 'Polo apical y cilios olfatorios',
            category: 'Superficie receptora',
            shortRole: 'Aloja las vesículas olfatorias dendríticas desde donde irradian los cilios con receptores odoríferos.',
            color: '#06B6D4',
            anchor: [50, 27],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 18, w: 100, h: 16 },
              lumenSeeds: [[50, 10], [18, 10], [82, 10]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 1,
              maxDistPx: 12,
              stainFilter: 'any-tissue',
              smoothPasses: 0,
              minComponentPx: 20,
            },
            deepDive: {
              insideComponents: [
                'Citoplasma apical eosinófilo de células de sostén con microvellosidades',
                'Vesículas olfatorias con cilios largos e inmóviles paralelos a la superficie mucosa',
              ],
              functionDetail:
                'Incrementa enormemente la superficie de membrana portadora de receptores acoplados a proteína G (Golf) para detectar olores.',
              recognitionClues:
                'Banda rosada pálida libre de núcleos inmediatamente por debajo de la luz nasal.',
              differentialNote:
                'A diferencia de la tráquea, los cilios olfatorios son inmóviles y no barren moco por movimiento metacrónico.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'olf-10x-estrato-nuclear',
            name: 'Estratos nucleares (sustentaculares, olfatorias y basales)',
            category: 'Estratificación funcional',
            shortRole: 'Organiza en tres niveles los núcleos de soporte, neuronas bipolares y células madre basales.',
            color: '#6366F1',
            anchor: [48, 37],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 24, w: 100, h: 25 },
              lumenSeeds: [[50, 10], [18, 10], [82, 10]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 13,
              maxDistPx: 54,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 30,
            },
            deepDive: {
              insideComponents: [
                'Nivel superior: núcleos ovalados de células sustentaculares',
                'Nivel medio (más ancho): núcleos redondeados de neuronas olfatorias bipolares',
                'Nivel basal: hilera compacta de núcleos pequeños oscuros de células madre basales',
              ],
              functionDetail:
                'Permite la renovación neurogénica continua de las neuronas olfatorias cada 30–60 días a partir de las células basales.',
              recognitionClues:
                'Banda densamente basófila con múltiples pisos nucleares ordenados sobre la lámina basal.',
              differentialNote:
                'Es uno de los pocos sitios del organismo adulto donde existe neurogénesis fisiológica constante.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'olf-10x-plexo-venoso',
            name: 'Plexo vascular venoso nasal',
            category: 'Irrigación y termorregulación aérea',
            shortRole: 'Calienta y humidifica el aire inspirado mediante abundantes vénulas de pared delgada.',
            color: '#EC4899',
            anchor: [60, 91],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 25, y: 70, w: 72, h: 30 },
              positiveSeeds: [[38, 96], [60, 91], [73, 91], [87, 76]],
              searchRadiusPct: 6.5,
              stainFilter: 'magenta-dark',
              minE: 0.24,
              maxH: 0.18,
              maxL: 0.68,
              smoothPasses: 0,
              minComponentPx: 8,
            },
            deepDive: {
              insideComponents: [
                'Vénulas dilatadas y capilares repletos de eritrocitos intensamente eosinófilos',
                'Tejido conectivo fibroelástico laxo en íntima relación con el periostio nasal',
              ],
              functionDetail:
                'Transfiere calor corporal al aire frío entrante para proteger las vías respiratorias inferiores.',
              recognitionClues:
                'Luces vasculares ovaladas en el tercio inferior con racimos de eritrocitos rojo brillante.',
              differentialNote:
                'A diferencia de los haces nerviosos vecinos, muestran luz clara y hematíes anucleados.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: OLFACTORY_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.6,
        objectiveOverview:
          'Gran aumento citológico: distinción de núcleos basófilos de células receptoras olfatorias frente a células basales y acinos serosos de Bowman.',
        structures: [
          {
            id: 'olf-40x-nucleos-epitelio',
            name: 'Núcleos de neuronas olfatorias y células basales',
            category: 'Citología neuroepitelial',
            shortRole: 'Diferencia las poblaciones celulares del epitelio olfatorio según forma y altura nuclear.',
            color: '#6366F1',
            anchor: [45, 38],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 2, y: 27, w: 96, h: 20 },
              stainFilter: 'hematoxylin',
              minH: 0.25,
              maxL: 0.64,
              smoothPasses: 0,
              minComponentPx: 8,
              maxComponentPx: 380,
            },
            deepDive: {
              insideComponents: [
                'Núcleos eucromáticos ovalados en el tercio superior (sustentaculares)',
                'Núcleos redondos centrales (neuronas receptoras olfatorias)',
                'Núcleos basales pequeños e hipercromáticos apoyados en la membrana basal',
              ],
              functionDetail:
                'Coordina la transducción olfatoria continua y el reemplazo celular epitelial.',
              recognitionClues:
                'Cromatina púrpura nítidamente delimitada en columnas verticales sin espacios mucosos vacíos.',
              differentialNote:
                'La ausencia de gotas claras de mucina descarta de inmediato un epitelio respiratorio traqueal.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'olf-40x-axones',
            name: 'Fascículos de axones amielínicos (Par I)',
            category: 'Detalle neural subepitelial',
            shortRole: 'Fibras nerviosas sensitivas rodeadas por perineuro delgado bajo el epitelio.',
            color: '#EC4899',
            anchor: [40, 73],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 20, y: 52, w: 72, h: 40 },
              positiveSeeds: [[29, 78], [40, 73], [81, 64]],
              negativeSeeds: [[27, 56], [55, 57], [60, 91]],
              stainFilter: 'eosin-pink',
              excludeLumen: true,
              lumenMinLum: 0.88,
              stainTolerance: 0.24,
              edgeBarrier: 0.38,
              smoothPasses: 1,
              minComponentPx: 30,
            },
            deepDive: {
              insideComponents: [
                'Axones amielínicos finamente punteados en corte transversal',
                'Escasos núcleos de células de glía envolvente olfatoria en su interior',
              ],
              functionDetail:
                'Forman las raicillas del primer par craneal que perforan el hueso etmoides.',
              recognitionClues:
                'Círculos homogéneos rosado-ocre pálido envueltos por un halo fibroso violáceo.',
              differentialNote:
                'A 40x no presentan vainas de mielina en anillo (son fibras estrictamente amielínicas).',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
        ],
      },
    },
  },

  /* =========================================================================
   * 2. LARINGE Y EPIGLOTIS — Hito 2 · Respiratorio (Vías Altas)
   * ========================================================================= */
  {
    id: 'organ-laringe-epiglotis',
    hito: 2,
    systemId: 'sys-respiratorio',
    anatomicalGroup: 'Vías respiratorias altas',
    name: 'Laringe y Epiglotis',
    subtitle: 'Cartílago elástico central y doble revestimiento: epitelio plano estratificado vs respiratorio',
    stain: 'H&E',
    thumbnailUrl: LARYNX_EPIGLOTTIS_IMG,
    sourceCitation: 'Ross Cap. 19 (Laringe y Epiglotis) · Gartner & Hiatt Cap. 15',
    libraryProtocolNote:
      'FMED Uruguay: Cartílago hialino y elástico en laringe con Orceína (#26-27, revela la red densa de fibras elásticas en la matriz epiglotica). Zaragoza: Epiglotis_porta.htm y LaringeCuerda_porta.htm. Histology Guide: MH-038-039 Epiglottis & MH-135 Larynx.',
    summary:
      'Corte clásico de epiglotis laríngea que ilustra en una sola lámina la transición epitelial de las vías altas: epitelio plano estratificado no queratinizado en la cara lingual, placa de cartílago elástico en el eje y epitelio respiratorio ciliado con caliciformes en la cara laríngea.',
    libraryLinks: UPPER_RESP_LIBRARIES,
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: LARYNX_EPIGLOTTIS_IMG,
        scaleBarMicrons: 500,
        defaultZoom: 1,
        objectiveOverview:
          'Sección completa de epiglotis: cara lingual (arriba) resistente a la abrasión deglutitoria, eje central flexible de cartílago elástico y cara laríngea (abajo) con mucosa respiratoria típica.',
        structures: [
          {
            id: 'epig-4x-lingual',
            name: 'Epitelio plano estratificado no queratinizado (cara lingual)',
            category: 'Mucosa lingual (protección mecánica)',
            shortRole: 'Protege la superficie superior de la epiglotis frente al roce constante del bolo alimenticio.',
            color: '#06B6D4',
            anchor: [50, 18],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 0, w: 100, h: 31 },
              lumenSeeds: [[20, 4], [50, 4], [80, 4]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 1,
              maxDistPx: 35,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Estrato basal germinativo de células cúbicas',
                'Estrato espinoso poligonal de múltiples capas celulares',
                'Células escamosas superficiales aplanadas que conservan su núcleo (no queratinizado)',
              ],
              functionDetail:
                'Resiste la fricción mecánica y térmica durante la deglución sin sufrir erosión epitelial.',
              recognitionClues:
                'Cinta epitelial superior gruesa, lisa y rosado-violácea con múltiples capas de núcleos que se aplanan hacia la luz.',
              differentialNote:
                'Es el mismo epitelio protector que reviste las cuerdas vocales verdaderas de la laringe para resistir la vibración fonatoria.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'epig-4x-cartilago',
            name: 'Placa central de cartílago elástico',
            category: 'Esqueleto flexible laríngeo',
            shortRole: 'Aporta elasticidad reversible para que la epiglotis cierre la glotis al deglutir y recupere su posición.',
            color: '#A855F7',
            anchor: [50, 50],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 34, w: 100, h: 33 },
              positiveSeeds: [[18, 50], [42, 50], [65, 50], [88, 50]],
              negativeSeeds: [[50, 20], [50, 30], [50, 73], [50, 86]],
              stainFilter: 'any-tissue',
              lumenMinLum: 0.86,
              stainTolerance: 0.36,
              edgeBarrier: 0.55,
              smoothPasses: 1,
              minComponentPx: 60,
            },
            deepDive: {
              insideComponents: [
                'Red densa e intrincada de fibras elásticas ramificadas en la matriz territorial e interterritorial',
                'Condrocitos grandes alojados en lagunas claras (a menudo en pares isógenos)',
                'Pericondrio fibroso-condrogénico bien definido en ambas caras',
              ],
              functionDetail:
                'Permite flexionar repetidamente la epiglotis sobre la entrada laríngea sin fracturarse ni calcificarse con la edad.',
              recognitionClues:
                'Gruesa placa central de color púrpura oscuro atravesada por finas fibras entrecruzadas y salpicada de lagunas blancas con condrocitos.',
              differentialNote:
                'A diferencia del cartílago hialino traqueal (matriz vítrea homogénea), el cartílago elástico muestra una densa trama fibrosa oscura en su matriz.',
              sourceCitation: 'Ross Cap. 7 y Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'epig-4x-glandulas',
            name: 'Glándulas seromucosas laríngeas',
            category: 'Lámina propia (cara laríngea)',
            shortRole: 'Secretan moco y fluido seroso que lubrican la superficie laríngea y las cuerdas vocales.',
            color: '#EC4899',
            anchor: [40, 73],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 22, y: 65, w: 42, h: 16 },
              positiveSeeds: [[35, 73], [49, 73]],
              searchRadiusPct: 12,
              stainFilter: 'hematoxylin',
              minH: 0.16,
              maxL: 0.78,
              smoothPasses: 1,
              minComponentPx: 14,
            },
            deepDive: {
              insideComponents: [
                'Acinos mixtos seromucosos con conductos excretores hacia la luz laríngea',
                'Tejido conectivo laxo vascularizado adyacente al pericondrio inferior',
              ],
              functionDetail:
                'Mantienen húmeda la mucosa laríngea y atrapan micropartículas inhaladas.',
              recognitionClues:
                'Lobulillos glandulares violáceos agrupados entre el cartílago elástico y el epitelio inferior.',
              differentialNote:
                'Los pliegues vocales verdaderos carecen de glándulas en su lámina propia, mientras que la epiglotis y bandas ventriculares son ricas en ellas.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'epig-4x-respiratorio',
            name: 'Epitelio respiratorio ciliado (cara laríngea)',
            category: 'Mucosa respiratoria inferior',
            shortRole: 'Acondiciona el aire y desplaza el moco hacia la faringe mediante batido ciliar coordinado.',
            color: '#10B981',
            anchor: [50, 84],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 74, w: 100, h: 26 },
              lumenSeeds: [[20, 97], [50, 97], [80, 97]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 1,
              maxDistPx: 33,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 40,
            },
            deepDive: {
              insideComponents: [
                'Células cilíndricas ciliadas con cuerpos basales alineados en el polo apical',
                'Células caliciformes claras productoras de mucinógeno',
                'Células basales de recambio epitelial',
              ],
              functionDetail:
                'Integra la escalera mucociliar que expulsa partículas y patógenos de la laringe.',
              recognitionClues:
                'Banda inferior más delgada que la cara lingual, coronada por flecos ciliares nítidos y copas ovaladas blancas de células caliciformes.',
              differentialNote:
                'Contrasta directamente con el epitelio plano estratificado del borde opuesto en la misma lámina.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: LARYNX_EPIGLOTTIS_IMG,
        scaleBarMicrons: 200,
        defaultZoom: 1.75,
        objectiveOverview:
          'Aumento intermedio: pericondrio fibroso envolviendo la placa elástica, red de fibras elásticas y células caliciformes de la cara laríngea.',
        structures: [
          {
            id: 'epig-10x-pericondrio',
            name: 'Pericondrio (caras lingual y laríngea)',
            category: 'Vaina nutricia cartilaginosa',
            shortRole: 'Nutre por difusión al cartílago avascular y provee condroblastos para crecimiento por aposición.',
            color: '#EC4899',
            anchor: [50, 36],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 0, y: 33, w: 100, h: 35 },
              stainFilter: 'eosin-pink',
              minE: 0.16,
              maxH: 0.26,
              minL: 0.42,
              maxL: 0.74,
              smoothPasses: 1,
              minComponentPx: 20,
            },
            deepDive: {
              insideComponents: [
                'Capa fibrosa externa de tejido conectivo denso con fibroblastos y capilares',
                'Capa condrogénica interna con células progenitoras fusiformes',
              ],
              functionDetail:
                'Sostiene metabólicamente los condrocitos profundos y delimita limpiamente la placa cartilaginosa de la lámina propia.',
              recognitionClues:
                'Dos cintas paralelas de color rosado-magenta intenso abrazando la cara superior e inferior del cartílago elástico.',
              differentialNote:
                'Carece de lagunas redondeadas de condrocitos maduros.',
              sourceCitation: 'Ross Cap. 7 y Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'epig-10x-fibras-elasticas',
            name: 'Red de fibras elásticas cartilaginosas',
            category: 'Matriz extracelular elástica',
            shortRole: 'Confieren memoria de forma y gran flexibilidad a la lámina epiglótica.',
            color: '#A855F7',
            anchor: [56, 51],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 0, y: 37, w: 100, h: 26 },
              stainFilter: 'hematoxylin',
              minH: 0.24,
              maxL: 0.52,
              smoothPasses: 0,
              minComponentPx: 20,
            },
            deepDive: {
              insideComponents: [
                'Fibras elásticas ramificadas y anastomosadas inmersas junto al colágeno tipo II',
                'Proteoglucanos sulfatados que retienen agua y amortiguan compresión',
              ],
              functionDetail:
                'Permiten que la epiglotis se doble sobre el vestíbulo laríngeo miles de veces al día sin deformación permanente.',
              recognitionClues:
                'Trama fibrilar púrpura intensa entrecruzada entre las lagunas blancas de los condrocitos.',
              differentialNote:
                'Este patrón fibroso jamás aparece en el cartílago hialino liso de la tráquea.',
              sourceCitation: 'Ross Cap. 7 y Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'epig-10x-caliciformes',
            name: 'Células caliciformes (cara laríngea)',
            category: 'Glándulas unicelulares mucosas',
            shortRole: 'Liberan mucina que atrapa polvo y microorganismos en la entrada de la vía aérea.',
            color: '#06B6D4',
            anchor: [31, 85],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 0, y: 77, w: 100, h: 15 },
              stainFilter: 'adipose-clear',
              minL: 0.82,
              maxC: 0.16,
              smoothPasses: 0,
              minComponentPx: 8,
              maxComponentPx: 260,
            },
            deepDive: {
              insideComponents: [
                'Teca apical dilatada repleta de gránulos de mucinógeno claros en H&E',
                'Núcleo basal aplanado y retículo rugoso en el tallo celular',
              ],
              functionDetail:
                'Forman la capa viscosa superficial de la barrera mucociliar respiratoria.',
              recognitionClues:
                'Óvalos pálidos con forma de copa intercalados a intervalos regulares entre las células ciliadas inferiores.',
              differentialNote:
                'No están presentes en la cara lingual superior (epitelio plano estratificado).',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: LARYNX_EPIGLOTTIS_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.6,
        objectiveOverview:
          'Gran aumento citológico: condrocitos en sus lagunas elásticas y borde apical ciliado de la mucosa laríngea.',
        structures: [
          {
            id: 'epig-40x-condrocitos',
            name: 'Condrocitos en lagunas (cartílago elástico)',
            category: 'Citología cartilaginosa',
            shortRole: 'Sintetizan y mantienen tanto las fibras elásticas como la matriz cartilaginosa circundante.',
            color: '#F59E0B',
            anchor: [49, 44],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 0, y: 37, w: 100, h: 26 },
              stainFilter: 'adipose-clear',
              minL: 0.76,
              maxC: 0.20,
              smoothPasses: 0,
              minComponentPx: 8,
              maxComponentPx: 320,
            },
            deepDive: {
              insideComponents: [
                'Cavidad lagunar ovalada con halo claro',
                'Condrocito redondeado con núcleo excéntrico y gotitas lipídicas/glucógeno',
              ],
              functionDetail:
                'Preservan la integridad biomecánica del esqueleto epiglótico durante toda la vida.',
              recognitionClues:
                'Espacios circulares blancos muy definidos con un núcleo redondeado central incrustados en la matriz elástica púrpura.',
              differentialNote:
                'Suelen ser más abundantes y más grandes que en el cartílago hialino traqueal.',
              sourceCitation: 'Ross Cap. 7 y Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'epig-40x-cilios',
            name: 'Borde ciliado apical (cara laríngea)',
            category: 'Especialización apical móvil',
            shortRole: 'Axonemas 9+2 con dineína que barren el moco en sentido cefálico hacia la orofaringe.',
            color: '#10B981',
            anchor: [54, 89],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 84, w: 100, h: 16 },
              lumenSeeds: [[20, 97], [50, 97], [80, 97]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 1,
              maxDistPx: 9,
              stainFilter: 'any-tissue',
              smoothPasses: 0,
              minComponentPx: 18,
            },
            deepDive: {
              insideComponents: [
                'Cientos de cilios móviles (axonema 9+2) emergiendo de cuerpos basales oscuros',
                'Línea terminal eosinófila apical continua',
              ],
              functionDetail:
                'Impulsan la película de moco con partículas atrapadas hacia la faringe para ser deglutida o expectorada.',
              recognitionClues:
                'Ribete fino en cepillo proyectándose hacia el espacio aéreo inferior.',
              differentialNote:
                'Ausente por completo en el borde epitelial superior (epitelio plano estratificado lingual).',
              sourceCitation: 'Ross Cap. 5 y Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
        ],
      },
    },
  },

  /* =========================================================================
   * 3. BRONQUIO INTRAPULMONAR — Hito 2 · Respiratorio (Vías Bajas)
   * ========================================================================= */
  {
    id: 'organ-bronquio-intrapulmonar',
    hito: 2,
    systemId: 'sys-respiratorio',
    anatomicalGroup: 'Vías respiratorias bajas',
    name: 'Bronquio Intrapulmonar',
    subtitle: 'Mucosa plegada, anillo continuo de músculo liso (Reisseisen) y placas discontinuas de cartílago hialino',
    stain: 'H&E',
    thumbnailUrl: BRONCHUS_IMG,
    sourceCitation: 'Ross Cap. 19 (Bronquios Intrapulmonares) · Gartner & Hiatt Cap. 15',
    libraryProtocolNote:
      'FMED Uruguay: Pulmón H&E (#79_pulmon_HE_hd), PAS-H (#79_pulmon_pas-h_sd, resalta caliciformes y glándulas) y Tricrómico de Cajal-Gallego (#79_pulmon_tcg_2, diferencia colágeno azul, músculo liso de Reisseisen y placas hialinas). Zaragoza: Bronquio_porta.htm. Histology Guide: MH-138 Lung.',
    summary:
      'Clave diferencial de las vías respiratorias bajas: a diferencia de la tráquea (anillo en C), posee placas ovales discontinuas de cartílago hialino y un anillo completo de músculo liso; a diferencia del bronquiolo, conserva tanto el cartílago como las glándulas submucosas.',
    libraryLinks: LOWER_RESP_LIBRARIES,
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: BRONCHUS_IMG,
        scaleBarMicrons: 500,
        defaultZoom: 1,
        objectiveOverview:
          'Vista completa de la pared bronquial intrapulmonar en sus 5 capas oficiales (Ross): mucosa, muscular continua, submucosa glandular, placas de cartílago hialino y adventicia frente a los alvéolos.',
        structures: [
          {
            id: 'bron-4x-luz',
            name: 'Luz bronquial plegada',
            category: 'Conducto aéreo intrapulmonar',
            shortRole: 'Transporta aire hacia los lóbulos y segmentos pulmonares; su contorno plegado refleja el tono muscular.',
            color: '#F59E0B',
            anchor: [30, 22],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 0, w: 94, h: 68 },
              positiveSeeds: [[30, 20], [18, 42], [52, 12]],
              stainFilter: 'lumen-white',
              lumenMinLum: 0.88,
              stainTolerance: 0.24,
              edgeBarrier: 0.45,
              smoothPasses: 1,
              minComponentPx: 50,
            },
            deepDive: {
              insideComponents: [
                'Espacio aéreo bronquial de contorno festoneado por la contracción del músculo liso',
                'Película delgada de moco superficial sobre el epitelio ciliado',
              ],
              functionDetail:
                'Distribuye el volumen de aire inspirado a los bronquiolos manteniendo la permeabilidad bronquial.',
              recognitionClues:
                'Gran cavidad blanca irregular en el cuadrante superior izquierdo bordeada por pliegues mucosos.',
              differentialNote:
                'Es mucho más amplia que los pequeños sacos alveolares que rodean la pared en la esquina inferior derecha.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'bron-4x-epitelio',
            name: 'Epitelio respiratorio pseudoestratificado ciliado',
            category: 'Mucosa bronquial',
            shortRole: 'Filtra, humedece y limpia el aire mediante células ciliadas y caliciformes mucosecretoras.',
            color: '#06B6D4',
            anchor: [46, 44],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 0, w: 96, h: 74 },
              lumenSeeds: [[30, 20], [18, 42], [52, 12]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 1,
              maxDistPx: 28,
              stainFilter: 'any-tissue',
              smoothPasses: 1,
              minComponentPx: 30,
            },
            deepDive: {
              insideComponents: [
                'Células cilíndricas ciliadas (las más abundantes)',
                'Células caliciformes con mucina clara',
                'Células basales de regeneración, células en cepillo y células neuroendocrinas de Kulchitsky',
              ],
              functionDetail:
                'Mantiene la depuración mucociliar de partículas inhaladas desde el árbol bronquial hacia la tráquea.',
              recognitionClues:
                'Banda epitelial violácea ondulada que tapiza cada curva de la luz bronquial con cilios apicales y copas blancas.',
              differentialNote:
                'Disminuye gradualmente su altura conforme el bronquio se ramifica hacia bronquiolos.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'bron-4x-musculo',
            name: 'Capa muscular lisa (músculo de Reisseisen)',
            category: 'Capa muscular continua',
            shortRole: 'Anillo completo de músculo liso en espiral que regula el diámetro bronquial (broncoconstricción/broncodilatación).',
            color: '#EC4899',
            anchor: [44, 59],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 0, w: 100, h: 86 },
              positiveSeeds: [[15, 78], [38, 63], [60, 48], [82, 26], [95, 10]],
              negativeSeeds: [[42, 87], [82, 52], [30, 20], [53, 61]],
              stainFilter: 'magenta-dark',
              minE: 0.19,
              maxH: 0.25,
              stainTolerance: 0.28,
              edgeBarrier: 0.42,
              smoothPasses: 1,
              minComponentPx: 30,
            },
            deepDive: {
              insideComponents: [
                'Haces entrecruzados helicoidales de células musculares lisas intensamente eosinófilas',
                'Inervación parasimpática colinérgica (broncoconstrictora) y receptores beta-2 adrenérgicos (broncodilatadores)',
              ],
              functionDetail:
                'Regula la resistencia al flujo aéreo y la relación ventilación/perfusión pulmonar; su hiperreactividad origina el broncoespasmo asmático.',
              recognitionClues:
                'Cinta continua de color rosado-rojizo vivo que corre paralela debajo de la mucosa a lo largo de toda la pared bronquial.',
              differentialNote:
                'A diferencia de la tráquea (donde el músculo liso solo ocupa la pared posterior), en el bronquio rodea completamente la vía aérea.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'bron-4x-cartilago',
            name: 'Placas discontinuas de cartílago hialino',
            category: 'Capa cartilaginosa diagnóstica',
            shortRole: 'Evitan el colapso del bronquio durante la espiración sin restringir la expansión pulmonar.',
            color: '#A855F7',
            anchor: [82, 52],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 24, y: 30, w: 74, h: 70 },
              positiveSeeds: [[42, 87], [82, 52]],
              negativeSeeds: [[38, 63], [60, 48], [88, 86], [53, 61]],
              stainFilter: 'any-tissue',
              lumenMinLum: 0.90,
              stainTolerance: 0.28,
              edgeBarrier: 0.40,
              smoothPasses: 1,
              minComponentPx: 50,
            },
            deepDive: {
              insideComponents: [
                'Islas o placas ovales aisladas de cartílago hialino con matriz basófila homogénea',
                'Condrocitos alojados en lagunas y grupos isógenos rodeados por pericondrio fibroso',
              ],
              functionDetail:
                'Mantienen abierta la vía aérea intrapulmonar; desaparecen por completo al entrar en el bronquiolo (<1 mm).',
              recognitionClues:
                'Dos placas ovaladas grandes de color lavanda-violáceo muy homogéneo salpicadas de lagunas blancas en el espesor de la pared.',
              differentialNote:
                'Criterio definitivo de examen: cartílago en placas aisladas = bronquio intrapulmonar; sin cartílago = bronquiolo; anillo continuo en C = tráquea.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'bron-4x-alveolos',
            name: 'Alvéolos pulmonares circundantes',
            category: 'Parénquima respiratorio adyacente',
            shortRole: 'Sacos aéreos de pared ultradelgada que rodean la adventicia del bronquio dentro del pulmón.',
            color: '#10B981',
            anchor: [84, 84],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 56, y: 54, w: 44, h: 46 },
              positiveSeeds: [[66, 92], [80, 86], [93, 76], [96, 62]],
              stainFilter: 'lumen-white',
              lumenMinLum: 0.87,
              stainTolerance: 0.24,
              edgeBarrier: 0.42,
              smoothPasses: 0,
              minComponentPx: 20,
            },
            deepDive: {
              insideComponents: [
                'Cavidades alveolares poligonales revestidas por neumocitos tipo I y II',
                'Tabiques interalveolares ricos en capilares continuos de hematosis',
              ],
              functionDetail:
                'Confirman que el corte corresponde a un bronquio intrapulmonar inmerso en parénquima pulmonar y no a la tráquea extrapulmonar.',
              recognitionClues:
                'Malla en encaje de espacios blancos delicados a lo largo de la esquina inferior derecha.',
              differentialNote:
                'La presencia de parénquima alveolar pegado a la adventicia distingue inmediatamente un bronquio intrapulmonar de un bronquio principal extrapulmonar.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: BRONCHUS_IMG,
        scaleBarMicrons: 200,
        defaultZoom: 1.75,
        objectiveOverview:
          'Aumento intermedio sobre la submucosa bronquial: glándulas seromucosas entre el músculo liso y las placas de cartílago hialino.',
        structures: [
          {
            id: 'bron-10x-glandulas',
            name: 'Glándulas seromucosas bronquiales (submucosa)',
            category: 'Submucosa secretora',
            shortRole: 'Aportan secreción serosa fluida y mucinas hacia la luz bronquial para hidratar la película mucociliar.',
            color: '#A855F7',
            anchor: [58, 63],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 20, y: 12, w: 80, h: 76 },
              positiveSeeds: [[47, 65], [53, 61], [58, 65], [61, 56], [95, 20], [26, 82]],
              searchRadiusPct: 6.5,
              stainFilter: 'hematoxylin',
              minH: 0.14,
              maxL: 0.82,
              smoothPasses: 1,
              minComponentPx: 14,
            },
            deepDive: {
              insideComponents: [
                'Acinos mucosos pálidos espumosos y semilunas serosas basófilas (de Giannuzzi)',
                'Conductos excretores cortos revestidos por epitelio cúbico',
              ],
              functionDetail:
                'Mantienen la viscosidad óptima del moco bronquial y liberan lisozima, lactoferrina e IgA secretora.',
              recognitionClues:
                'Racimos de acinos claros-violáceos alojados precisamente en los espacios conectivos entre la banda muscular roja y las placas cartilaginosas.',
              differentialNote:
                'Las glándulas submucosas desaparecen junto con el cartílago al pasar a los bronquiolos.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'bron-10x-musculo',
            name: 'Haces de músculo liso bronquial',
            category: 'Regulación del calibre',
            shortRole: 'Separan la lámina propia de la submucosa glandular y regulan la resistencia aérea.',
            color: '#EC4899',
            anchor: [58, 49],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 0, w: 100, h: 86 },
              positiveSeeds: [[15, 78], [38, 63], [60, 48], [82, 26], [95, 10]],
              negativeSeeds: [[42, 87], [82, 52], [30, 20], [53, 61]],
              stainFilter: 'magenta-dark',
              minE: 0.19,
              maxH: 0.25,
              stainTolerance: 0.28,
              edgeBarrier: 0.42,
              smoothPasses: 1,
              minComponentPx: 30,
            },
            deepDive: {
              insideComponents: [
                'Miocitos lisos fusiformes con núcleos alargados en tirabuzón al contraerse',
                'Fibras elásticas longitudinales entremezcladas',
              ],
              functionDetail:
                'Generan el tono broncomotor fisiológico; se hipertrofian en enfermedades obstructivas crónicas.',
              recognitionClues:
                'Banda eosinófila continua y ondulada de fibras paralelas intensamente rosadas.',
              differentialNote:
                'Más prominente en proporción al grosor parietal conforme disminuye el diámetro del árbol bronquial.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'bron-10x-cartilago',
            name: 'Placas hialinas con pericondrio',
            category: 'Soporte estructural',
            shortRole: 'Islotes cartilaginosos rodeados por vaina fibrosa pericondrial eosinófila.',
            color: '#6366F1',
            anchor: [42, 87],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 24, y: 30, w: 74, h: 70 },
              positiveSeeds: [[42, 87], [82, 52]],
              negativeSeeds: [[38, 63], [60, 48], [88, 86], [53, 61]],
              stainFilter: 'any-tissue',
              lumenMinLum: 0.90,
              stainTolerance: 0.28,
              edgeBarrier: 0.40,
              smoothPasses: 1,
              minComponentPx: 50,
            },
            deepDive: {
              insideComponents: [
                'Matriz hialina rica en colágeno tipo II y agrecano (basófila homogénea)',
                'Grupos isógenos de condrocitos en el centro y condroblastos aplanados bajo el pericondrio',
              ],
              functionDetail:
                'Impiden el cierre dinámico de los bronquios intrapulmonares durante la espiración forzada.',
              recognitionClues:
                'Nódulos lavanda lisos rodeados de una cápsula rosada fibrosa.',
              differentialNote:
                'Sin red de fibras elásticas oscuras, lo que confirma cartílago hialino y no elástico.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: BRONCHUS_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.6,
        objectiveOverview:
          'Gran aumento citológico: ribete ciliar apical, células caliciformes cargadas de mucina clara y condrocitos hialinos en lagunas.',
        structures: [
          {
            id: 'bron-40x-cilios',
            name: 'Ribete ciliar apical',
            category: 'Aparato mucociliar',
            shortRole: 'Cilios móviles que impulsan el moco bronquial en dirección ascendente hacia la tráquea.',
            color: '#06B6D4',
            anchor: [46, 38],
            maskRecipe: {
              mode: 'boundary-ribbon',
              roi: { x: 0, y: 0, w: 94, h: 68 },
              lumenSeeds: [[30, 20], [18, 42], [52, 12]],
              seedTarget: 'white-lumen',
              lumenMinLum: 0.88,
              minDistPx: 1,
              maxDistPx: 8,
              stainFilter: 'any-tissue',
              smoothPasses: 0,
              minComponentPx: 16,
            },
            deepDive: {
              insideComponents: [
                'Cerca de 250 cilios móviles por cada célula cilíndrica',
                'Línea eosinófila oscura de cuerpos basales subapicales',
              ],
              functionDetail:
                'Aseguran el barrido continuo de polvo, bacterias y restos celulares fuera de los pulmones.',
              recognitionClues:
                'Borde peludo finísimo mirando directamente hacia la cavidad blanca bronquial.',
              differentialNote:
                'A diferencia del ribete en cepillo intestinal (microvellosidades), los cilios son más largos, diferenciables uno a uno y presentan cuerpos basales.',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'bron-40x-caliciformes',
            name: 'Células caliciformes (mucina clara)',
            category: 'Células secretoras intraepiteliales',
            shortRole: 'Producen mucina protectora dentro del epitelio bronquial.',
            color: '#F59E0B',
            anchor: [22, 54],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 0, y: 12, w: 86, h: 60 },
              positiveSeeds: [[10, 26], [22, 54], [40, 44], [61, 29], [73, 19]],
              searchRadiusPct: 5,
              stainFilter: 'adipose-clear',
              minL: 0.84,
              maxC: 0.14,
              smoothPasses: 0,
              minComponentPx: 6,
              maxComponentPx: 220,
            },
            deepDive: {
              insideComponents: [
                'Gránulos de mucinógeno hidrosolubles que dejan un cáliz claro en H&E',
                'Núcleo basal comprimido hacia la membrana basal',
              ],
              functionDetail:
                'Atrapan partículas suspendidas en el aire inhalado antes de llegar a los alvéolos.',
              recognitionClues:
                'Vacuolas ovoides claras bien delimitadas en el tercio apical del epitelio bronquial.',
              differentialNote:
                'Su número se incrementa notablemente en la bronquitis crónica (hiperplasia caliciforme).',
              sourceCitation: 'Ross Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
          {
            id: 'bron-40x-condrocitos',
            name: 'Condrocitos en lagunas (placa hialina)',
            category: 'Citología cartilaginosa',
            shortRole: 'Mantienen el colágeno tipo II y los proteoglucanos de las placas bronquiales.',
            color: '#A855F7',
            anchor: [82, 52],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 28, y: 34, w: 68, h: 64 },
              stainFilter: 'adipose-clear',
              minL: 0.80,
              maxC: 0.16,
              smoothPasses: 0,
              minComponentPx: 5,
              maxComponentPx: 140,
            },
            deepDive: {
              insideComponents: [
                'Lagunas ovaladas claras rodeadas por matriz territorial más basófila',
                'Condrocitos con núcleo esférico pequeño y aparato de Golgi activo',
              ],
              functionDetail:
                'Preservan la turgencia y elasticidad de las placas bronquiales.',
              recognitionClues:
                'Pequeños ojos claros distribuidos uniformemente dentro de los dos islotes cartilaginosos lavanda.',
              differentialNote:
                'Carecen de prolongaciones citoplasmáticas, a diferencia de los osteocitos.',
              sourceCitation: 'Ross Cap. 7 y Cap. 19 · Gartner & Hiatt Cap. 15',
            },
          },
        ],
      },
    },
  },

  /* =========================================================================
   * 4. HIPÓFISIS (PITUITARIA) — Hito 2 · Sistema Endocrino
   * ========================================================================= */
  {
    id: 'organ-hipofisis',
    hito: 2,
    systemId: 'sys-endocrino',
    name: 'Hipófisis (Pituitaria)',
    subtitle: 'Adenohipófisis (acidófilas, basófilas, cromófobas), Pars intermedia (Rathke) y Neurohipófisis (Herring)',
    stain: 'H&E',
    thumbnailUrl: PITUITARY_IMG,
    sourceCitation: 'Ross Cap. 21 (Hipófisis / Glándula Pituitaria) · Gartner & Hiatt Cap. 13',
    libraryProtocolNote:
      'FMED Uruguay: Hipófisis H&E (#89), PAS-H (#89b) y PAS-Orange G (#89c_hipofisis_pas_og: basófilas glucoproteicas en fucsia PAS+ frente a acidófilas naranjas por Orange G). Zaragoza: HipofisisAdeno_porta.htm y HipofisisNeuro_M_porta.htm. Histology Guide: MH-149 & MH-150a Pituitary.',
    summary:
      'Glándula maestra del eje neuroendocrino en corte tripartito clásico: pars distalis intensamente celular a la izquierda, pars intermedia con quistes coloides de Rathke al centro y pars nervosa fibrilar con cuerpos de Herring a la derecha.',
    libraryLinks: ENDOCRINE_FULL_LIBRARIES,
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: PITUITARY_IMG,
        scaleBarMicrons: 500,
        defaultZoom: 1,
        objectiveOverview:
          'División topográfica fundamental de la hipófisis: lóbulo anterior epitelial (pars distalis), frontera quística (pars intermedia) y lóbulo posterior nervioso (pars nervosa).',
        structures: [
          {
            id: 'hip-4x-distalis',
            name: 'Adenohipófisis (Pars distalis)',
            category: 'Lóbulo anterior (origen ectodérmico oral)',
            shortRole:
              'Lóbulo anterior epitelial formado por cordones de células acidófilas (rosadas), basófilas (púrpura) y cromófobas (pálidas) rodeadas por sinusoides fenestrados.',
            color: '#EC4899',
            anchor: [24, 50],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 0, w: 48, h: 100 },
              positiveSeeds: [[18, 25], [22, 65], [38, 45], [32, 85]],
              stainFilter: 'any-tissue',
              lumenMinLum: 0.89,
              stainTolerance: 0.45,
              edgeBarrier: 0.70,
              smoothPasses: 1,
              minComponentPx: 60,
            },
            deepDive: {
              insideComponents: [
                'Células acidófilas (~40%, citoplasma rosado-coral): somatotropas (GH) y lactotropas (prolactina)',
                'Células basófilas (~10%, citoplasma púrpura oscuro): corticotropas (ACTH), tirotropas (TSH) y gonadotropas (FSH/LH)',
                'Células cromófobas (~50%, citoplasma pálido): cromófilas degranuladas y células foliculoestrelladas',
                'Densa red de capilares sinusoidales fenestrados del sistema porta hipofisario y fibras reticulares',
              ],
              functionDetail:
                'Regula el crecimiento somático, lactancia, tiroides, corteza suprarrenal y gónadas bajo control de factores liberadores hipotalámicos.',
              recognitionClues:
                'Mitad izquierda extremadamente celular y multicolor (mosaico intenso de células rojo-rosadas y púrpura oscuro).',
              differentialNote:
                'Contrasta de golpe con la neurohipófisis derecha, que es mucho más pálida, fibrosa y pobre en núcleos.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'hip-4x-intermedia',
            name: 'Pars intermedia y quistes de Rathke',
            category: 'Zona de transición hipofisaria',
            shortRole: 'Vestigio de la bolsa embrionaria de Rathke caracterizado por folículos llenos de coloide eosinófilo.',
            color: '#F59E0B',
            anchor: [53, 62],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 40, y: 0, w: 24, h: 100 },
              positiveSeeds: [[55, 4], [55, 29], [53, 62], [49, 86], [51, 16], [52, 46]],
              negativeSeeds: [[35, 50], [72, 50]],
              stainFilter: 'eosin-pink',
              minE: 0.14,
              stainTolerance: 0.25,
              edgeBarrier: 0.40,
              smoothPasses: 1,
              minComponentPx: 25,
            },
            deepDive: {
              insideComponents: [
                'Quistes foliculares de la bolsa de Rathke revestidos por epitelio cúbico simple y llenos de coloide rosado homogéneo',
                'Cordones de células basófilas (corticotropas / productoras de POMC)',
              ],
              functionDetail:
                'Marca la frontera embriológica exacta entre el ectodermo oral (bolsa de Rathke) y el neuroectodermo diencefálico.',
              recognitionClues:
                'Columna vertical central de grandes vesículas rosadas lisas que recuerdan folículos tiroideos en miniatura situados entre ambos lóbulos.',
              differentialNote:
                'No confundir con la glándula tiroides: aquí los folículos forman solo una franja estrecha entre parénquima adenohipofisario y tejido nervioso.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'hip-4x-nervosa',
            name: 'Neurohipófisis (Pars nervosa)',
            category: 'Lóbulo posterior (neuroectodermo)',
            shortRole: 'Almacena y libera oxitocina y vasopresina (ADH) sintetizadas en los núcleos supraóptico y paraventricular del hipotálamo.',
            color: '#06B6D4',
            anchor: [76, 52],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 61, y: 0, w: 39, h: 100 },
              positiveSeeds: [[75, 25], [78, 55], [88, 85], [70, 75]],
              stainFilter: 'pale-connective',
              minL: 0.62,
              maxL: 0.96,
              stainTolerance: 0.36,
              edgeBarrier: 0.60,
              smoothPasses: 1,
              minComponentPx: 50,
            },
            deepDive: {
              insideComponents: [
                'Aproximadamente 100.000 axones amielínicos del haz hipotálamo-hipofisario (no contiene somas neuronales)',
                'Pituicitos (células gliales de sostén similares a astrocitos)',
                'Cuerpos de Herring (dilataciones axonales rellenas de neurosecreción) y capilares fenestrados',
              ],
              functionDetail:
                'No fabrica hormonas localmente: actúa como terminal neurosecretora donde los axones hipotalámicos liberan ADH (antidiurética) y oxitocina a la sangre.',
              recognitionClues:
                'Tercio derecho pálido de textura fibrilar laxa que se asemeja a un nervio periférico o tejido conectivo laxo, salpicado de glóbulos magenta.',
              differentialNote:
                'La presencia de cuerpos de Herring magenta y su contigüidad con los quistes de Rathke la distinguen de un nervio periférico.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: PITUITARY_IMG,
        scaleBarMicrons: 200,
        defaultZoom: 1.75,
        objectiveOverview:
          'Diferenciación tintorial de la adenohipófisis (acidófilas rosadas vs basófilas púrpuras) y reconocimiento de los cuerpos de Herring en la neurohipófisis.',
        structures: [
          {
            id: 'hip-10x-acidofilas',
            name: 'Células acidófilas (GH y Prolactina)',
            category: 'Cromófilas adenohipofisarias (~40%)',
            shortRole: 'Agrupan a las somatotropas (hormona del crecimiento GH) y lactotropas/mamotropas (prolactina).',
            color: '#EC4899',
            anchor: [24, 34],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 0, y: 0, w: 47, h: 100 },
              stainFilter: 'magenta-dark',
              minE: 0.24,
              maxH: 0.24,
              maxL: 0.66,
              smoothPasses: 0,
              minComponentPx: 10,
            },
            deepDive: {
              insideComponents: [
                'Células poligonales medianas con abundantes gránulos secretores polipeptídicos intensamente eosinófilos',
                'Somatotropas (~50% de las células parenquimatosas) y lactotropas (~15–20%, aumentan en embarazo)',
              ],
              functionDetail:
                'Estimulan el crecimiento longitudinal óseo y síntesis proteica (GH) y el desarrollo mamario y secreción láctea (PRL).',
              recognitionClues:
                'Nidos celulares de color rojo-rosado intenso dominando gran parte de la pars distalis.',
              differentialNote:
                'A diferencia de las basófilas, sus hormonas son proteínas simples (no glucoproteínas), por lo que son PAS negativas y fuertemente eosinófilas.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'hip-10x-basofilas',
            name: 'Células basófilas (TSH, ACTH, FSH/LH)',
            category: 'Cromófilas adenohipofisarias (~10%)',
            shortRole: 'Comprenden tirotropas (TSH), corticotropas (ACTH) y gonadotropas (FSH y LH).',
            color: '#6366F1',
            anchor: [38, 62],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 0, y: 0, w: 47, h: 100 },
              stainFilter: 'hematoxylin',
              minH: 0.30,
              maxL: 0.56,
              smoothPasses: 0,
              minComponentPx: 10,
            },
            deepDive: {
              insideComponents: [
                'Células ligeramente más grandes que las acidófilas con gránulos basófilos PAS positivos (glucoproteínas)',
                'Corticotropas (ACTH), tirotropas (TSH) y gonadotropas (FSH/LH)',
              ],
              functionDetail:
                'Controlan el eje hipotálamo-hipófisis-tiroides, suprarrenal y gonadal.',
              recognitionClues:
                'Agrupaciones de color púrpura-violeta oscuro contrastando nítidamente junto a los racimos rosados.',
              differentialNote:
                'Para distinguir cada subtipo hormonal con certeza absoluta en histopatología se emplea inmunohistoquímica.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'hip-10x-herring',
            name: 'Cuerpos de Herring (oxitocina y ADH)',
            category: 'Dilataciones neurosecretoras (Pars nervosa)',
            shortRole: 'Reservorios axonales terminales cargados de vesículas con hormona antidiurética u oxitocina y neurofisinas.',
            color: '#A855F7',
            anchor: [86, 33],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 64, y: 0, w: 36, h: 100 },
              stainFilter: 'magenta-dark',
              minE: 0.24,
              maxL: 0.64,
              smoothPasses: 0,
              minComponentPx: 10,
              maxComponentPx: 850,
            },
            deepDive: {
              insideComponents: [
                'Ensanchamientos terminales de axones amielínicos del haz hipotálamo-hipofisario',
                'Vesículas neurosecretoras de oxitocina o ADH (vasopresina) unidas a proteínas transportadoras neurofisinas I y II',
              ],
              functionDetail:
                'Liberan ADH (reabsorción renal de agua en túbulos colectores) y oxitocina (contracción uterina y eyección láctea) por exocitosis hacia capilares fenestrados.',
              recognitionClues:
                'Glóbulos redondeados u ovalados homogéneos de color magenta-fucsia vivo dispersos en el fondo pálido de la neurohipófisis, desprovistos de núcleo.',
              differentialNote:
                'Nunca contienen núcleo en su interior: son porciones dilatadas de axones, no células independientes.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: PITUITARY_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.55,
        objectiveOverview:
          'Gran aumento citológico: células cromófobas y sinusoides fenestrados en pars distalis, frente a núcleos de pituicitos y cuerpos de Herring en pars nervosa.',
        structures: [
          {
            id: 'hip-40x-cromofobas-sinusoides',
            name: 'Células cromófobas y sinusoides fenestrados',
            category: 'Citología y microvasculatura adenohipofisaria',
            shortRole: 'Cromófobas (cromófilas desgranuladas o indiferenciadas) junto a capilares fenestrados de drenaje hormonal.',
            color: '#06B6D4',
            anchor: [20, 62],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 0, y: 0, w: 46, h: 100 },
              stainFilter: 'lumen-white',
              lumenMinLum: 0.87,
              maxC: 0.14,
              smoothPasses: 0,
              minComponentPx: 10,
              maxComponentPx: 1200,
            },
            deepDive: {
              insideComponents: [
                'Células cromófobas (~50% de pars distalis) con citoplasma pálido casi sin gránulos',
                'Capilares sinusoidales fenestrados que recogen las hormonas secretadas',
              ],
              functionDetail:
                'Las cromófobas representan en gran medida cromófilas recién desgranuladas y células foliculoestrelladas de soporte; los sinusoides conducen las hormonas a la circulación sistémica.',
              recognitionClues:
                'Espacios claros lineales y células pálidas con núcleos redondos agrupados entre los cordones cromófilos.',
              differentialNote:
                'A diferencia de las células adiposas, las cromófobas tienen núcleo central redondeado y pequeño citoplasma claro.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'hip-40x-pituicitos',
            name: 'Núcleos de pituicitos (glía neurohipofisaria)',
            category: 'Citología de la neurohipófisis',
            shortRole: 'Únicas células propias del lóbulo posterior; sostienen metabólica y estructuralmente a los axones hipotalámicos.',
            color: '#6366F1',
            anchor: [76, 62],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 64, y: 0, w: 36, h: 100 },
              stainFilter: 'hematoxylin',
              minH: 0.24,
              maxE: 0.22,
              maxL: 0.62,
              smoothPasses: 0,
              minComponentPx: 5,
              maxComponentPx: 160,
            },
            deepDive: {
              insideComponents: [
                'Núcleos ovalados o fusiformes basófilos con prolongaciones gliales ricas en GFAP',
                'Envuelven axones y terminales axonales regulando su acceso a la lámina basal capilar',
              ],
              functionDetail:
                'Actúan como astrocitos especializados que modulan la liberación de ADH y oxitocina retirando sus prolongaciones ante estímulos osmóticos.',
              recognitionClues:
                'Núcleos morados pequeños y dispersos sobre la trama fibrilar pálida del tercio derecho.',
              differentialNote:
                'No son neuronas: los cuerpos neuronales residen arriba en el hipotálamo.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'hip-40x-herring',
            name: 'Cuerpos de Herring (acúmulos axonales)',
            category: 'Neurosecreción terminal',
            shortRole: 'Glóbulos acidófilos-magenta de vesículas neurosecretoras listos para exocitosis.',
            color: '#EC4899',
            anchor: [82, 48],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 64, y: 0, w: 36, h: 100 },
              stainFilter: 'magenta-dark',
              minE: 0.24,
              maxL: 0.64,
              smoothPasses: 0,
              minComponentPx: 10,
              maxComponentPx: 850,
            },
            deepDive: {
              insideComponents: [
                'Cúmulos de gránulos secretores rodeados de membrana con neurofisina + oxitocina/ADH',
                'Estrecha cercanía con capilares fenestrados de la pars nervosa',
              ],
              functionDetail:
                'Proveen una reserva inmediata de hormona ante deshidratación, hemorragia o trabajo de parto.',
              recognitionClues:
                'Masas redondeadas fucsia intenso completamente acelulares entre las fibras pálidas.',
              differentialNote:
                'Mucho más pequeños y densos que los quistes coloides de Rathke (los cuales están revestidos por epitelio cúbico).',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
        ],
      },
    },
  },

  /* =========================================================================
   * 5. GLÁNDULA PARATIROIDES — Hito 2 · Sistema Endocrino
   * ========================================================================= */
  {
    id: 'organ-paratiroides',
    hito: 2,
    systemId: 'sys-endocrino',
    name: 'Glándula Paratiroides',
    subtitle: 'Células principales (PTH), nódulos de células oxífilas acidófilas y adipocitos estromales',
    stain: 'H&E',
    thumbnailUrl: PARATHYROID_IMG,
    sourceCitation: 'Ross Cap. 21 (Glándulas Paratiroides) · Gartner & Hiatt Cap. 13',
    libraryProtocolNote:
      'FMED Uruguay: Paratiroides H&E (#85_paratiroides_he) contrastada con Tiroides (#84). Zaragoza: ParatirOrg_porta.htm, Paratir1 y Paratir2. Histology Guide: MH-154 Parathyroid & MHS-209 Thyroid-Parathyroid-Thymus.',
    summary:
      'Adosada a la cápsula posterior tiroidea (visible en el borde izquierdo); combina cordones densos de células principales reguladoras del calcio (PTH), cúmulos rosados llamativos de células oxífilas ricas en mitocondrias y abundantes adipocitos blancos en el adulto.',
    libraryLinks: ENDOCRINE_FULL_LIBRARIES,
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: PARATHYROID_IMG,
        scaleBarMicrons: 500,
        defaultZoom: 1,
        objectiveOverview:
          'Relación anatómica clásica entre folículos tiroideos (borde izquierdo), cápsula divisoria y parénquima paratiroideo con células principales, tres nódulos oxífilos rosados y adipocitos claros.',
        structures: [
          {
            id: 'para-4x-principales',
            name: 'Parénquima de células principales (PTH)',
            category: 'Población secretora predominante',
            shortRole: 'Sensan el calcio sérico y secretan hormona paratiroidea (PTH) para elevar la calcemia.',
            color: '#6366F1',
            anchor: [38, 48],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 20, y: 0, w: 80, h: 100 },
              stainFilter: 'hematoxylin',
              minH: 0.22,
              maxL: 0.72,
              smoothPasses: 0,
              minComponentPx: 8,
            },
            deepDive: {
              insideComponents: [
                'Cordones y sábanas muy compactas de células poliédricas pequeñas (7–10 µm)',
                'Núcleos redondeados centrales basófilos y citoplasma pálido con gránulos de PTH y glucógeno',
              ],
              functionDetail:
                'Elevan el calcio plasmático estimulando la resorción ósea indirecta (vía osteoblastos-RANKL), la reabsorción tubular renal de Ca²⁺ y la activación de vitamina D.',
              recognitionClues:
                'Mar denso de pequeños núcleos púrpura redondos ocupando la mayor parte del parénquima a la derecha de la cápsula.',
              differentialNote:
                'No forman folículos con coloide como la tiroides vecina ni zonas concéntricas como la suprarrenal.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'para-4x-oxifilas',
            name: 'Nódulos de células oxífilas',
            category: 'Población acidófila mitocondrial',
            shortRole: 'Células grandes intensamente eosinófilas repletas de mitocondrias que aumentan a partir de la pubertad.',
            color: '#EC4899',
            anchor: [82, 22],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 40, y: 4, w: 54, h: 90 },
              positiveSeeds: [[50, 25], [82, 22], [73, 76]],
              searchRadiusPct: 12.5,
              stainFilter: 'magenta-dark',
              minE: 0.19,
              maxH: 0.30,
              maxL: 0.72,
              smoothPasses: 1,
              minComponentPx: 14,
            },
            deepDive: {
              insideComponents: [
                'Células grandes y bien delimitadas con citoplasma intensamente rosado-rojo (acidófilo)',
                'Citoplasma abarrotado de mitocondrias (responsables de la eosinofilia) y núcleo central más oscuro',
              ],
              functionDetail:
                'No tienen un papel secretor basal principal definido, pero derivan de células principales y pueden producir PTH en situaciones de hiperparatiroidismo.',
              recognitionClues:
                'Tres islotes redondeados de color rosado-carmín brillante que destacan inmediatamente sobre el fondo violeta de células principales.',
              differentialNote:
                'Su gran tamaño celular y fuerte acidofilia impiden confundirlas con las pequeñas células principales vecinas.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'para-4x-adipocitos',
            name: 'Adipocitos estromales (tejido adiposo adulto)',
            category: 'Estroma característico',
            shortRole: 'Infiltración grasa fisiológica que llega a ocupar hasta el 50–70% de la glándula en adultos mayores.',
            color: '#F59E0B',
            anchor: [50, 55],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 20, y: 0, w: 80, h: 100 },
              stainFilter: 'adipose-clear',
              minL: 0.90,
              maxC: 0.10,
              smoothPasses: 1,
              minComponentPx: 18,
              maxComponentPx: 1800,
            },
            deepDive: {
              insideComponents: [
                'Adipocitos uniloculares maduros con gran gota lipídica extraída en el procesamiento',
                'Núcleo periférico aplanado contra la membrana celular',
              ],
              functionDetail:
                'Constituyen un marcador histológico clave de la paratiroides adulta normal (su desaparición total sugiere hiperplasia o adenoma paratiroideo).',
              recognitionClues:
                'Círculos completamente blancos y nítidos salpicando todo el parénquima endocrino.',
              differentialNote:
                'A diferencia de los folículos tiroideos, son ópticamente vacíos (sin coloide rosado ni epitelio cúbico).',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'para-4x-tiroides-ref',
            name: 'Folículos tiroideos vecinos (referencia anatómica)',
            category: 'Relación topográfica',
            shortRole: 'Muestran la íntima vecindad de las cuatro paratiroides en la cara posterior de la glándula tiroides.',
            color: '#06B6D4',
            anchor: [8, 49],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 0, y: 0, w: 20, h: 100 },
              positiveSeeds: [[9, 17], [7, 49], [5, 83]],
              stainFilter: 'eosin-pink',
              minE: 0.16,
              stainTolerance: 0.24,
              edgeBarrier: 0.42,
              smoothPasses: 1,
              minComponentPx: 30,
            },
            deepDive: {
              insideComponents: [
                'Grandes folículos esféricos llenos de coloide eosinófilo (tiroglobulina)',
                'Epitelio folicular cúbico simple rodeando cada cavidad',
              ],
              functionDetail:
                'Sirven como contraste inmediato en microscopía para distinguir el patrón folicular tiroideo del patrón en cordones macizos de la paratiroides.',
              recognitionClues:
                'Tres grandes discos lisos de color rosa chicle alineados en el borde izquierdo, separados por una cápsula fibrosa.',
              differentialNote:
                'En la práctica quirúrgica tiroidea esta cercanía explica el riesgo de hipoparatiroidismo postoperatorio.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: PARATHYROID_IMG,
        scaleBarMicrons: 200,
        defaultZoom: 1.75,
        objectiveOverview:
          'Separación de la cápsula conectiva interglandular, los cordones de células principales y los tres cúmulos nodulares de células oxífilas.',
        structures: [
          {
            id: 'para-10x-capsula',
            name: 'Cápsula fibrosa divisoria',
            category: 'Estroma conectivo',
            shortRole: 'Delimita la paratiroides respecto de la tiroides y emite tabiques portadores de vasos y nervios.',
            color: '#10B981',
            anchor: [18, 52],
            maskRecipe: {
              mode: 'stain-watershed',
              roi: { x: 11, y: 0, w: 18, h: 100 },
              positiveSeeds: [[21, 20], [18, 52], [15, 84]],
              negativeSeeds: [[7, 49], [32, 50]],
              stainFilter: 'eosin-pink',
              stainTolerance: 0.28,
              edgeBarrier: 0.42,
              smoothPasses: 1,
              minComponentPx: 30,
            },
            deepDive: {
              insideComponents: [
                'Haces verticales de colágeno tipo I eosinófilo y fibroblastos fusiformes',
                'Vasos sanguíneos que penetran en el parénquima formando una rica red capilar',
              ],
              functionDetail:
                'Separa estructuralmente ambas glándulas endocrinas aunque compartan irrigación de las arterias tiroideas inferiores.',
              recognitionClues:
                'Franja vertical fibrosa rosada que recorre toda la altura de la placa entre los folículos tiroideos y las células principales.',
              differentialNote:
                'No contiene folículos ni células parenquimatosas endocrinas.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'para-10x-oxifilas',
            name: 'Cúmulos de células oxífilas (mitocondriales)',
            category: 'Islotes eosinófilos',
            shortRole: 'Nódulos distintivos de células voluminosas repletas de mitocondrias.',
            color: '#EC4899',
            anchor: [73, 76],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 40, y: 4, w: 54, h: 90 },
              positiveSeeds: [[50, 25], [82, 22], [73, 76]],
              searchRadiusPct: 12.5,
              stainFilter: 'magenta-dark',
              minE: 0.19,
              maxH: 0.30,
              maxL: 0.72,
              smoothPasses: 1,
              minComponentPx: 14,
            },
            deepDive: {
              insideComponents: [
                'Células poligonales grandes (12–20 µm) con bordes celulares bien marcados',
                'Citoplasma finamente granular y sumamente acidófilo por densidad extrema de mitocondrias',
              ],
              functionDetail:
                'Aparecen alrededor de los 6–7 años de edad y forman nódulos crecientes en la adultez.',
              recognitionClues:
                'Rosetas o nódulos compactos rojo-rosados inconfundibles a mediano aumento.',
              differentialNote:
                'A diferencia del coloide tiroideo (acelular), cada nódulo oxífilo está compuesto por células nucleadas con límites precisos.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'para-10x-principales',
            name: 'Cordones de células principales (PTH)',
            category: 'Parénquima endocrino activo',
            shortRole: 'Regulan minuto a minuto la homeostasis del calcio y fosfato extracelular.',
            color: '#6366F1',
            anchor: [38, 65],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 22, y: 0, w: 78, h: 100 },
              stainFilter: 'hematoxylin',
              minH: 0.24,
              maxL: 0.68,
              smoothPasses: 0,
              minComponentPx: 8,
            },
            deepDive: {
              insideComponents: [
                'Receptor sensible al calcio (CaSR) en la membrana plasmática',
                'Vesículas secretoras de PTH próximas a capilares fenestrados',
              ],
              functionDetail:
                'Cuando baja el calcio iónico en sangre, aumentan de inmediato la exocitosis de PTH.',
              recognitionClues:
                'Hileras apretadas de núcleos redondos púrpura rodeados por un halo citoplasmático pálido.',
              differentialNote:
                'Pueden confundirse a 4x con tejido linfoide, pero carecen de centros germinativos y muestran adipocitos y nódulos oxífilos.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: PARATHYROID_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.55,
        objectiveOverview:
          'Gran aumento citológico: contraste directo entre los núcleos pequeños de células principales, el citoplasma mitocondrial de células oxífilas y los capilares fenestrados con eritrocitos.',
        structures: [
          {
            id: 'para-40x-nucleos-principales',
            name: 'Núcleos de células principales',
            category: 'Citología endocrina',
            shortRole: 'Núcleos redondos centrales de cromatina condensada que caracterizan las células secretoras de PTH.',
            color: '#6366F1',
            anchor: [36, 48],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 24, y: 5, w: 74, h: 90 },
              stainFilter: 'hematoxylin',
              minH: 0.30,
              maxL: 0.56,
              smoothPasses: 0,
              minComponentPx: 6,
              maxComponentPx: 220,
            },
            deepDive: {
              insideComponents: [
                'Núcleo esférico central que ocupa gran parte del pequeño diámetro celular',
                'Escaso citoplasma anfófilo-claro con inclusiones de glucógeno y lípidos',
              ],
              functionDetail:
                'Regulan la transcripción del gen de prepro-PTH según la calcemia y los niveles de calcitriol.',
              recognitionClues:
                'Puntos esféricos púrpura oscuro muy uniformes dispuestos en cordones compactos.',
              differentialNote:
                'Son mucho más abundantes que los núcleos oxífilos en toda paratiroides sana.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'para-40x-citoplasma-oxifilo',
            name: 'Citoplasma eosinófilo de células oxífilas',
            category: 'Detalle citológico oxífilo',
            shortRole: 'Citoplasma amplio cargado de mitocondrias acidófilas que define a las células oxífilas.',
            color: '#EC4899',
            anchor: [50, 25],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 40, y: 4, w: 54, h: 90 },
              positiveSeeds: [[50, 25], [82, 22], [73, 76]],
              searchRadiusPct: 12.5,
              stainFilter: 'magenta-dark',
              minE: 0.19,
              maxH: 0.30,
              maxL: 0.72,
              smoothPasses: 1,
              minComponentPx: 14,
            },
            deepDive: {
              insideComponents: [
                'Cientos de mitocondrias empacadas estrechamente en el citoplasma',
                'Núcleo central pequeño e hipercromático en relación con el gran volumen citoplasmático',
              ],
              functionDetail:
                'Demuestran alta actividad oxidativa mitocondrial; su proporción crece progresivamente con la edad.',
              recognitionClues:
                'Amplio halo citoplasmático rojo-rosado intenso alrededor de cada núcleo dentro de los tres nódulos.',
              differentialNote:
                'Relación núcleo/citoplasma muy baja en comparación con las células principales.',
              microCharacters: [
                'Diámetro celular 12–20 µm (casi el doble que las células principales adyacentes)',
                'Límites plasmáticos poligonales muy nítidos con granulación acidófila fina (mitocondrias densas)',
                'Núcleo central pequeño e hipercromático rodeado por abundante citoplasma rosado-carmín',
              ],
              specialStainsNote:
                'Verificable en FMED Uruguay (#85_paratiroides_he), Wzar Zaragoza (Paratir2_porta.htm) y Histology Guide (MH-154 Parathyroid).',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'para-40x-capilares',
            name: 'Capilares fenestrados con eritrocitos',
            category: 'Microvasculatura endocrina',
            shortRole: 'Recogen de inmediato la PTH liberada por los cordones celulares para distribuirla a hueso y riñón.',
            color: '#F59E0B',
            anchor: [61, 50],
            maskRecipe: {
              mode: 'cytology-stain',
              roi: { x: 38, y: 36, w: 48, h: 54 },
              positiveSeeds: [[46, 41], [61, 50], [58, 65], [78, 49], [46, 85]],
              searchRadiusPct: 6,
              stainFilter: 'magenta-dark',
              minE: 0.26,
              maxH: 0.18,
              maxL: 0.66,
              smoothPasses: 0,
              minComponentPx: 6,
              maxComponentPx: 240,
            },
            deepDive: {
              insideComponents: [
                'Endotelio fenestrado delgado en contacto íntimo con cada cordón parenquimatoso',
                'Hileras de eritrocitos anucleados rojo brillante en la luz capilar',
              ],
              functionDetail:
                'Aseguran una respuesta endocrina rápida ante caídas leves del calcio ionizado.',
              recognitionClues:
                'Estrechos canales sinuosos rellenos de discos rojos diminutos serpenteando entre los cordones de células principales.',
              differentialNote:
                'Toda glándula endocrina carece de conductos excretores y depende de esta densidad extrema de capilares fenestrados.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
        ],
      },
    },
  },

  /* =========================================================================
   * 6. GLÁNDULA PINEAL (EPÍFISIS CEREBRAL) — Hito 2 · Sistema Endocrino
   * ========================================================================= */
  {
    id: 'organ-pineal',
    hito: 2,
    systemId: 'sys-endocrino',
    name: 'Glándula Pineal (Epífisis)',
    subtitle: 'Lobulillos de pinealocitos (melatonina), células intersticiales gliales y arenilla cerebral (acérvulos)',
    stain: 'H&E',
    thumbnailUrl: PINEAL_IMG,
    sourceCitation: 'Ross Cap. 21 (Glándula Pineal / Epífisis) · Gartner & Hiatt Cap. 13',
    libraryProtocolNote:
      'Contrastar con Histology Guide (Cap. 13 Endocrine Glands), FMED Uruguay (c_s_endocrino.html) y Wzar Zaragoza (09_SistEndo_bandeja.htm) enfocando los acérvulos calcificados lamelares y la doble población de núcleos (pinealocitos pálidos vs. glía intersticial oscura).',
    summary:
      'Glándula neuroendocrina reguladora del ritmo circadiano (melatonina): organizada en lobulillos celulares separados por tabiques piales y fácilmente reconocible por las concreciones calcificadas concéntricas de arenilla cerebral (acérvulos).',
    libraryLinks: ENDOCRINE_FULL_LIBRARIES,
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: PINEAL_IMG,
        scaleBarMicrons: 500,
        defaultZoom: 1,
        objectiveOverview:
          'Vista panorámica de la arquitectura lobulillar pineal con los inconfundibles acérvulos calcificados (arenilla cerebral) teñidos intensamente de violeta oscuro.',
        structures: [
          {
            id: 'pin-4x-acervulos',
            name: 'Arenilla cerebral (acérvulos / cuerpos arenáceos)',
            category: 'Marcador histológico patognomónico',
            shortRole: 'Concreciones calcificadas concéntricas de fosfatos y carbonatos de calcio que aumentan con la edad.',
            color: '#6366F1',
            anchor: [50, 56],
            maskRecipe: {
              mode: 'cytology-stain',
              positiveSeeds: [[50, 56], [70, 12], [90, 35]],
              searchRadiusPct: 12,
              stainFilter: 'hematoxylin',
              minH: 0.36,
              maxL: 0.45,
              smoothPasses: 1,
              minComponentPx: 120,
            },
            deepDive: {
              insideComponents: [
                'Láminas concéntricas de cristales de hidroxiapatita y fosfato cálcico sobre proteínas portadoras exocitadas',
                'Contorno lobulado en forma de mora (mórula calcificada) intensamente basófilo',
              ],
              functionDetail:
                'No alteran la producción de melatonina; son radiopacos y sirven como referencia anatómica de la línea media cerebral en radiografías y tomografías.',
              recognitionClues:
                'Tres grandes cuerpos en forma de mora de color índigo-púrpura oscurísimo con anillos concéntricos visibles en el centro y esquina superior derecha.',
              differentialNote:
                'Son el signo diagnóstico más rápido e inconfundible de la glándula pineal en toda la histología humana.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'pin-4x-pinealocitos',
            name: 'Lobulillos de pinealocitos (melatonina)',
            category: 'Parénquima neuroendocrino (~95%)',
            shortRole: 'Sintetizan y secretan melatonina durante la oscuridad para sincronizar los ciclos sueño-vigilia.',
            color: '#EC4899',
            anchor: [36, 42],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [20, 56],
                [36, 15],
                [64, 15],
                [76, 56],
                [60, 96],
                [34, 96],
              ],
              excludePolygons: [
                [
                  [41, 42],
                  [59, 42],
                  [59, 70],
                  [41, 70],
                ],
              ],
              stainFilter: 'any-tissue',
              lumenMinLum: 0.90,
              smoothPasses: 1,
              minComponentPx: 60,
            },
            deepDive: {
              insideComponents: [
                'Pinealocitos dispuestos en cordones y rosetas dentro de lobulillos incompletos',
                'Núcleos grandes, redondeados y eucromáticos con nucléolo prominente y prolongaciones terminales hacia los capilares',
                'Células intersticiales gliales (~5%) semejantes a astrocitos entre los pinealocitos',
              ],
              functionDetail:
                'Reciben señal simpática del ganglio cervical superior (vía núcleo supraquiasmático) para transformar serotonina en melatonina por la noche.',
              recognitionClues:
                'Grandes lobulillos poligonales de tono rosado-lavanda poblados por núcleos redondos pálidos con nucléolo bien visible.',
              differentialNote:
                'A diferencia de la paratiroides, carecen de nódulos oxífilos y adipocitos abundantes, y presentan acérvulos concéntricos.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'pin-4x-tabiques',
            name: 'Tabiques fibrovasculares piales',
            category: 'Estroma de la piamadre',
            shortRole: 'Subdividen la glándula en lobulillos y conducen capilares y fibras simpáticas posganglionares.',
            color: '#10B981',
            anchor: [24, 34],
            maskRecipe: {
              mode: 'cytology-stain',
              stainFilter: 'lumen-white',
              lumenMinLum: 0.89,
              maxC: 0.12,
              smoothPasses: 0,
              minComponentPx: 12,
              maxComponentPx: 3000,
            },
            deepDive: {
              insideComponents: [
                'Prolongaciones de tejido conectivo laxo originadas en la cápsula pial',
                'Capilares sanguíneos y axones amielínicos simpáticos (noradrenérgicos)',
              ],
              functionDetail:
                'Nutren los lobulillos pineales y entregan la señal nerviosa circadiana que dispara la síntesis nocturna de melatonina.',
              recognitionClues:
                'Bandas delgadas claras que trazan fronteras geométricas entre los lobulillos de pinealocitos, con pequeños eritrocitos capilares.',
              differentialNote:
                'Forman lobulillos incompletos y delicados, sin la cápsula fibrosa gruesa del timo o páncreas.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: PINEAL_IMG,
        scaleBarMicrons: 200,
        defaultZoom: 1.75,
        objectiveOverview:
          'Aumento intermedio: contraste entre los núcleos grandes claros de pinealocitos, las laminillas concéntricas de la arenilla cerebral y los capilares de los tabiques piales.',
        structures: [
          {
            id: 'pin-10x-nucleos',
            name: 'Núcleos eucromáticos de pinealocitos',
            category: 'Citología secretora',
            shortRole: 'Alta transcripción de enzimas de síntesis de melatonina a partir de triptófano y serotonina.',
            color: '#A855F7',
            anchor: [36, 48],
            maskRecipe: {
              mode: 'cytology-stain',
              stainFilter: 'hematoxylin',
              minH: 0.22,
              maxH: 0.45,
              minL: 0.42,
              maxL: 0.72,
              smoothPasses: 0,
              minComponentPx: 12,
              maxComponentPx: 450,
            },
            deepDive: {
              insideComponents: [
                'Núcleos esféricos grandes con cromatina laxa (eucromatina) y 1–2 nucléolos bien marcados',
                'Ocasionales núcleos pequeños, oscuros y alargados correspondientes a células intersticiales gliales',
              ],
              functionDetail:
                'Expresan serotonina N-acetiltransferasa (AANAT) regulada por la alternancia luz/oscuridad.',
              recognitionClues:
                'Núcleos redondeados pálidos con punteado cromatínico fino distribuidos radialmente alrededor del centro lobulillar.',
              differentialNote:
                'Sus núcleos son más grandes y claros que los de las células intersticiales gliales vecinas.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'pin-10x-acervulos',
            name: 'Laminación concéntrica de acérvulos',
            category: 'Concreciones calcificadas',
            shortRole: 'Anillos basófilos de mineralización progresiva depositados en el intersticio pineal.',
            color: '#6366F1',
            anchor: [69, 11],
            maskRecipe: {
              mode: 'cytology-stain',
              stainFilter: 'hematoxylin',
              minH: 0.48,
              maxL: 0.40,
              smoothPasses: 1,
              minComponentPx: 140,
            },
            deepDive: {
              insideComponents: [
                'Capas sucesivas de fosfato de calcio calcificado en patrón concéntrico',
                'Matriz orgánica glucoproteica precipitada durante la exocitosis de pinealocitos',
              ],
              functionDetail:
                'Sirven como hito radiológico normal para detectar desplazamientos de la línea media intracraneal.',
              recognitionClues:
                'Estructuras moruliformes púrpura intensísimo con anillos concéntricos nítidos.',
              differentialNote:
                'No confundir con cuerpos de psammoma patológicos de meningiomas: en la pineal son completamente fisiológicos.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: PINEAL_IMG,
        scaleBarMicrons: 50,
        defaultZoom: 2.5,
        objectiveOverview:
          'Gran aumento citológico sobre la interfaz lobulillar: pinealocitos eucromáticos, anillos concéntricos del acérvulo central y capilares piales con eritrocitos.',
        structures: [
          {
            id: 'pin-40x-acervulo-detalle',
            name: 'Acérvulo cerebral (anillos calcificados)',
            category: 'Ultraestructura óptica de arenilla cerebral',
            shortRole: 'Concreción extracelular multilaminar basófila en el corazón del lobulillo pineal.',
            color: '#6366F1',
            anchor: [50, 53],
            maskRecipe: {
              mode: 'cytology-stain',
              stainFilter: 'hematoxylin',
              minH: 0.48,
              maxL: 0.40,
              smoothPasses: 1,
              minComponentPx: 140,
            },
            deepDive: {
              insideComponents: [
                'Núcleo central hiperbasófilo rodeado de láminas concéntricas onduladas',
                'Borde festoneado en contacto con prolongaciones de pinealocitos',
              ],
              functionDetail:
                'Demuestra el proceso fisiológico de calcificación pineal desde la infancia tardía hasta la vejez.',
              recognitionClues:
                'Anillos concéntricos índigo oscuro de contraste extremo en el centro de la lámina.',
              differentialNote:
                'Carece por completo de células o núcleos en su interior mineralizado.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
          {
            id: 'pin-40x-capilares',
            name: 'Capilares piales con eritrocitos',
            category: 'Microcirculación pineal',
            shortRole: 'Recogen la melatonina secretada por las prolongaciones perivasculares de los pinealocitos.',
            color: '#EC4899',
            anchor: [17, 62],
            maskRecipe: {
              mode: 'cytology-stain',
              positiveSeeds: [[17, 62], [31, 22], [48, 8], [75, 62], [36, 94]],
              searchRadiusPct: 6,
              stainFilter: 'magenta-dark',
              minE: 0.26,
              maxH: 0.16,
              maxL: 0.64,
              smoothPasses: 0,
              minComponentPx: 5,
              maxComponentPx: 180,
            },
            deepDive: {
              insideComponents: [
                'Capilares delgados en el espesor de los tabiques piales con eritrocitos rojo vivo',
                'Prolongaciones terminales de pinealocitos apoyadas en la pared capilar',
              ],
              functionDetail:
                'Distribuyen rápidamente la melatonina hacia la circulación sistémica y el líquido cefalorraquídeo del tercer ventrículo.',
              recognitionClues:
                'Hileras de pequeños cuerpos rojo brillante alineados dentro de las hendiduras septales claras.',
              differentialNote:
                'La glándula pineal es uno de los órganos circunventriculares con alta permeabilidad vascular para secreción endocrina.',
              sourceCitation: 'Ross Cap. 21 · Gartner & Hiatt Cap. 13',
            },
          },
        ],
      },
    },
  },
  /* =========================================================================
   * 7. PÁNCREAS ENDOCRINO (ISLOTES DE LANGERHANS) — Hito 2 · Sistema Endocrino
   *    Placas reales 4x/10x/40x extraídas de Universidad de Zaragoza (con *_etq.jpg)
   * ========================================================================= */
  {
    id: 'organ-pancreas-endocrino',
    hito: 2,
    systemId: 'sys-endocrino',
    name: 'Páncreas Endocrino (Islotes de Langerhans)',
    subtitle: 'Células beta (insulina), alfa (glucagón), delta (somatostatina) y capilares fenestrados',
    stain: 'H&E',
    thumbnailUrl: '/slides/real/wzar_pancreasendo_4x.jpg',
    sourceCitation: 'Ross Cap. 18 y Cap. 21 · Gartner & Hiatt Cap. 13 · Wzar Zaragoza (PancEndo)',
    libraryProtocolNote:
      'Universidad de Zaragoza: placas reales Olympus DP70 en 4x, 10x y 40x con versiones etiquetadas oficiales (*_etq.jpg). Histology Guide: MH-131 Pancreas (Cap. 13 Endocrine Glands).',
    summary:
      'Cúmulos esferoidales pálidos inmersos entre acinos pancreáticos exocrinos oscuros; regulan la glucemia mediante secreción endocrina directa a capilares fenestrados intra-insulares.',
    libraryLinks: [
      {
        institution: 'Universidad de Zaragoza',
        label: 'Wzar Zaragoza — Páncreas Endocrino (4x · 10x · 40x)',
        url: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/PancreasEndo/PancreasEndo_porta.htm',
      },
      {
        institution: 'Histology Guide',
        label: 'Histology Guide — MH 131 Pancreas (Islotes de Langerhans)',
        url: 'https://histologyguide.com/slideview/MH-131-pancreas/13-slide-1.html',
      },
      ...ENDOCRINE_FULL_LIBRARIES.slice(0, 1),
    ],
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: '/slides/real/wzar_pancreasendo_4x.jpg',
        scaleBarMicrons: 600,
        defaultZoom: 1,
        objectiveOverview:
          'Panorámica real 4x de Universidad de Zaragoza: localiza múltiples islotes de Langerhans pálidos bien delimitados rodeados por acinos serosos basófilos y tabiques interlobulillares.',
        structures: HITO2_REAL_PLATE_STRUCTURES['ext-pancreasendo-wzar-4x'],
      },
      '10x': {
        objective: '10x',
        imageUrl: '/slides/real/wzar_pancreasendo_10x.jpg',
        scaleBarMicrons: 200,
        defaultZoom: 1,
        objectiveOverview:
          'Aumento intermedio real (Zaragoza): distingue los cordones anastomosados pálidos del islote de Langerhans frente a los acinos serosos periféricos oscuros.',
        structures: HITO2_REAL_PLATE_STRUCTURES['ext-pancreasendo-wzar-10x'],
      },
      '40x': {
        objective: '40x',
        imageUrl: '/slides/real/wzar_pancreasendo_40x.jpg',
        scaleBarMicrons: 60,
        defaultZoom: 1,
        objectiveOverview:
          'Gran aumento real 40x (Zaragoza): células endocrinas poligonales pálidas (β centrales, α periféricas y δ), red de capilares fenestrados intra-insulares y borde de acinos serosos.',
        structures: HITO2_REAL_PLATE_STRUCTURES['ext-pancreasendo-wzar-40x'],
      },
    },
  },
];
