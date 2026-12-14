import type { OrganSlide } from '../types/atlas';

/**
 * Lámina real de Uretra (Femenina y Masculina Esponjosa) procedente de
 * VCU Digital Histology (Colecciones Drexel University & University of Iowa),
 * calibrada en 4x, 10x y 40x para completar el aparato urinario del Hito 3
 * (Riñón → Uréter → Vejiga Urinaria → Uretra).
 */
export const URETRA_ORGAN: OrganSlide = {
  id: 'organ-h3-uretra',
  hito: 3,
  systemId: 'sys-urinario',
  name: 'Uretra (Mucosa Uretral y Glándulas de Littré)',
  subtitle: 'Epitelio variable, plexo venoso esponjoso y glándulas periuretrales',
  stain: 'Tricrómico de Masson (4x) · H&E (10x / 40x)',
  thumbnailUrl: '/slides/real/vcu_uretra_4x.jpg',
  summary:
    'Conducto fibromuscular terminal que conduce la orina desde la vejiga al exterior. A diferencia del uréter, presenta una luz irregular en hendidura o media luna, epitelio que cambia de urotelio a cilíndrico estratificado/pseudoestratificado y finalmente plano estratificado, glándulas mucosas periuretrales de Littré y un abundante plexo venoso esponjoso en la lámina propia.',
  sourceCitation:
    'VCU Digital Histology (Drexel Univ. & Univ. of Iowa) · Ross & Pawlina 9.ª ed. Cap. 20 · Gartner 5.ª ed. Cap. 19',
  libraryLinks: [],
  objectives: {
    '4x': {
      objective: '4x',
      imageUrl: '/slides/real/vcu_uretra_4x.jpg',
      scaleBarMicrons: 500,
      defaultZoom: 1,
      objectiveOverview:
        'Corte transversal completo de uretra en Tricrómico de Masson (4x): observa la luz irregular en media luna con pliegues mucosos y criptas, rodeada por una amplia lámina propia azul rica en fibras elásticas y senos venosos (plexo esponjoso), y por fuera las capas musculares lisas y el esfínter estriado periférico en rojo.',
      structures: [
        {
          id: 'utr4_muc',
          name: 'Luz Uretral Irregular y Mucosa Plegada',
          category: 'Mucosa y Epitelio',
          shortRole:
            'Luz colapsada en hendidura o media luna con pliegues longitudinales y criptas mucosas tapizadas por epitelio estratificado (que cambia según el segmento).',
          color: '#FACC15',
          anchor: [52, 55],
          maskRecipe: {
            mode: 'polygon-tissue',
            clipPolygon: [
              [35, 42],
              [42, 38],
              [52, 41],
              [59, 51],
              [60, 62],
              [57, 73],
              [45, 76],
              [41, 74],
              [45, 62],
              [47, 52],
              [39, 56],
              [35, 53],
            ],
            preserveInterior: true,
            smoothPasses: 1,
            minComponentPx: 20,
          },
          deepDive: {
            insideComponents: [
              'Luz irregular en forma de hendidura o media luna con recesos profundos (lagunas de Morgagni)',
              'Epitelio de revestimiento variable: urotelio proximal → cilíndrico estratificado/pseudoestratificado en porción media → plano estratificado no queratinizado distal',
              'Invaginaciones mucosas que continúan hacia glándulas periuretrales mucosas',
            ],
            functionDetail:
              'Permite el paso distensible de la orina manteniendo el cierre pasivo de la luz en reposo gracias a la coaptación de sus pliegues mucosos.',
            recognitionClues:
              'A diferencia de la estrella simétrica del uréter, la luz uretral es más asimétrica, en hendidura o media luna, con criptas anexas.',
            differentialNote:
              'No confundir con uréter: el uréter tiene luz estrellada simétrica con urotelio uniforme y carece de glándulas mucosas de Littré y de plexo venoso esponjoso.',
            sourceCitation: 'VCU Digital Histology (Urethra) · Ross & Pawlina 9.ª ed. Cap. 20',
          },
        },
        {
          id: 'utr4_lp',
          name: 'Lámina Propia Fibroelástica y Plexo Venoso Submucoso',
          category: 'Tejido Conectivo Vascular',
          shortRole:
            'Amplia capa conectiva fibroelástica (teñida de azul en Masson) atravesada por numerosos vasos y senos venosos congestivos de pared delgada.',
          color: '#FACC15',
          anchor: [31, 36],
          maskRecipe: {
            mode: 'polygon-tissue',
            clipPolygon: [
              [46, 15],
              [63, 18],
              [76, 30],
              [81, 48],
              [78, 66],
              [66, 80],
              [47, 84],
              [28, 78],
              [20, 62],
              [21, 42],
              [29, 25],
            ],
            excludePolygons: [
              [
                [35, 42],
                [42, 38],
                [52, 41],
                [59, 51],
                [60, 62],
                [57, 73],
                [45, 76],
                [41, 74],
                [45, 62],
                [47, 52],
                [39, 56],
                [35, 53],
              ],
            ],
            preserveInterior: false,
            lumenMinLum: 0.91,
            smoothPasses: 1,
            minComponentPx: 25,
          },
          deepDive: {
            insideComponents: [
              'Fibras colágenas (azules en Masson) y abundante red elástica que mantiene cerrada la luz en reposo',
              'Plexo venoso extenso de paredes finas (homólogo al cuerpo esponjoso masculino)',
              'Conductos y acinos mucosos parauretrales (de Skene en mujer / de Littré en varón)',
            ],
            functionDetail:
              'La turgencia vascular del plexo venoso submucoso contribuye decisivamente a la continencia urinaria sellando la mucosa uretral.',
            recognitionClues:
              'En Tricrómico de Masson se observa el abundante colágeno azul salpicado de múltiples lagunas vasculares llenas de eritrocitos rojo-anaranjados.',
            differentialNote:
              'El uréter posee una lámina propia conectiva mucho más compacta y sin plexo venoso eréctil/esponjoso ni glándulas mucosas.',
            sourceCitation: 'Ross & Pawlina 9.ª ed. Cap. 20 · Gartner 5.ª ed. Cap. 19',
          },
        },
        {
          id: 'utr4_musc',
          name: 'Capa Muscular Lisa y Esfínter Estriado Periférico',
          category: 'Capa Muscular',
          shortRole:
            'Bandas externas rojas (en Masson) formadas por músculo liso (longitudinal interno y circular externo) rodeado en la periferia por músculo esquelético voluntario del esfínter uretral externo.',
          color: '#FACC15',
          anchor: [87, 36],
          maskRecipe: {
            mode: 'polygon-tissue',
            clipPolygon: [
              [2, 2],
              [78, 2],
              [96, 18],
              [99, 50],
              [99, 98],
              [2, 98],
            ],
            excludePolygons: [
              [
                [46, 15],
                [63, 18],
                [76, 30],
                [81, 48],
                [78, 66],
                [66, 80],
                [47, 84],
                [28, 78],
                [20, 62],
                [21, 42],
                [29, 25],
              ],
            ],
            preserveInterior: false,
            lumenMinLum: 0.91,
            smoothPasses: 1,
            minComponentPx: 25,
          },
          deepDive: {
            insideComponents: [
              'Capa muscular lisa interna (longitudinal) y externa (circular) intercalada con haces de colágeno',
              'Fibras musculares esqueléticas estriadas en la periferia (esfínter uretral externo voluntario)',
              'Vasos nutricios y ramos nerviosos somáticos (nervio pudendo) y autónomos',
            ],
            functionDetail:
              'El músculo liso garantiza el tono basal involuntario, mientras que el esfínter muscular estriado periférico ejerce el control voluntario de la micción.',
            recognitionClues:
              'En la periferia derecha y superior destacan fascículos musculares de rojo intenso dispuestos en anillo concéntrico.',
            differentialNote:
              'La presencia de músculo esquelético estriado en la periferia distal descarta al uréter (solo músculo liso) y a la vejiga (detrusor 100% liso plexiforme).',
            sourceCitation: 'VCU Digital Histology (Excretory Passageways 10) · Ross 9.ª ed.',
          },
        },
      ],
    },
    '10x': {
      objective: '10x',
      imageUrl: '/slides/real/vcu_uretra_10x.jpg',
      scaleBarMicrons: 150,
      defaultZoom: 1,
      objectiveOverview:
        'Aumento intermedio (10x H&E) de la mucosa de la uretra esponjosa: identifica al ras de la luz el epitelio cilíndrico estratificado/pseudoestratificado basófilo, los grandes ácinos mucosos claros de las glándulas de Littré abriéndose hacia la luz, y la lámina propia vascularizada.',
      structures: [
        {
          id: 'utr10_epi',
          name: 'Epitelio Cilíndrico Estratificado / Pseudoestratificado',
          category: 'Epitelio de Revestimiento',
          shortRole:
            'Epitelio multicelular muy basófilo de núcleos ovalados superpuestos en varios niveles que reviste la luz de la uretra membranosa y esponjosa.',
          color: '#FACC15',
          anchor: [24, 34],
          maskRecipe: {
            mode: 'polygon-tissue',
            clipPolygon: [
              [16, 0],
              [55, 0],
              [54, 16],
              [60, 22],
              [53, 35],
              [28, 34],
              [21, 56],
              [19, 86],
              [15, 100],
              [2, 100],
              [12, 68],
              [17, 25],
              [20, 15],
              [42, 23],
              [46, 17],
              [20, 8],
            ],
            preserveInterior: false,
            lumenMinLum: 0.89,
            smoothPasses: 1,
            minComponentPx: 20,
          },
          deepDive: {
            insideComponents: [
              'Células basales cúbicas pequeñas apoyadas sobre la membrana basal',
              'Células superficiales cilíndricas o prismáticas con núcleos ovoides alargados',
              'Células mucosas intraepiteliales intercaladas que lubrican la superficie luminal',
            ],
            functionDetail:
              'Protege la mucosa uretral frente a la hiperosmolaridad de la orina y las secreciones seminales sin descamarse.',
            recognitionClues:
              'Franja densamente celular y morada oscura al borde exacto de la luz blanca; sus células superficiales son cilíndricas/altas, nunca en paraguas abombadas.',
            differentialNote:
              'Clave vs. Uréter y Vejiga: en la uretra media/esponjosa NO hay células en sombrilla/paraguas (urotelio), sino epitelio cilíndrico estratificado o pseudoestratificado.',
            sourceCitation: 'VCU Digital Histology (Excretory Passageways 9) · Ross 9.ª ed.',
          },
        },
        {
          id: 'utr10_littre',
          name: 'Glándulas Periuretrales Mucosas de Littré',
          category: 'Rasgo Patognomónico',
          shortRole:
            'Grandes ácinos y túbulos mucosos pálidos y espumosos situados en la lámina propia que desembocan directamente en la luz uretral.',
          color: '#FACC15',
          anchor: [66, 36],
          maskRecipe: {
            mode: 'polygon-tissue',
            clipPolygon: [
              [53, 3],
              [68, 2],
              [74, 14],
              [70, 28],
              [84, 30],
              [91, 45],
              [88, 60],
              [96, 72],
              [95, 98],
              [65, 98],
              [61, 66],
              [72, 56],
              [57, 52],
              [52, 34],
            ],
            preserveInterior: true,
            smoothPasses: 1,
            minComponentPx: 25,
          },
          deepDive: {
            insideComponents: [
              'Células mucosas piramidales de citoplasma muy claro y aspecto espumoso lleno de gránulos de mucinógeno',
              'Núcleos heterocromáticos pequeños y aplanados rechazados contra la membrana basal',
              'Conductos excretores cortos revestidos por epitelio cúbico/cilíndrico que drenan en las lagunas de Morgagni',
            ],
            functionDetail:
              'Secretan moco alcalino protector que neutraliza restos ácidos de orina y lubrica el conducto uretral.',
            recognitionClues:
              'Masas redondeadas pálidas casi transparentes con un rosario de núcleos basales oscuros en la periferia, incrustadas justo debajo del epitelio.',
            differentialNote:
              'Patognomónicas de la uretra: ni el uréter ni la vejiga poseen glándulas mucosas tubuloacinares en su lámina propia.',
            sourceCitation: 'Ross & Pawlina 9.ª ed. Cap. 20 · Gartner 5.ª ed. Cap. 19',
          },
        },
        {
          id: 'utr10_lp',
          name: 'Lámina Propia y Sinusoides Vasculares',
          category: 'Estroma Vascular',
          shortRole:
            'Tejido conectivo fibroelástico eosinófilo salpicado de vasos sanguíneos dilatados llenos de eritrocitos rosados brillantes.',
          color: '#FACC15',
          anchor: [44, 62],
          maskRecipe: {
            mode: 'polygon-tissue',
            clipPolygon: [
              [22, 35],
              [52, 35],
              [57, 52],
              [68, 57],
              [61, 70],
              [64, 99],
              [16, 99],
              [20, 62],
            ],
            preserveInterior: false,
            lumenMinLum: 0.92,
            smoothPasses: 1,
            minComponentPx: 20,
          },
          deepDive: {
            insideComponents: [
              'Haces de colágeno tipo I, fibras elásticas y fibroblastos fusiformes',
              'Capilares y vénulas dilatadas (plexo esponjoso) repletas de eritrocitos eosinófilos',
              'Linfocitos y mastocitos residentes en la mucosa',
            ],
            functionDetail:
              'Nutre al epitelio y a las glándulas de Littré, y aporta la trama fibroelástica y vascular del cuerpo esponjoso.',
            recognitionClues:
              'Estroma rosado fibroso entre el epitelio basófilo (izquierda) y los ácinos claros de Littré (derecha), con lagos vasculares rojos redondeados.',
            differentialNote:
              'Los sinusoides congestivos continuos con el cuerpo esponjoso diferencian de inmediato la lámina propia uretral de la lámina propia del uréter.',
            sourceCitation: 'VCU Digital Histology (Drexel Univ.) · Ross & Pawlina 9.ª ed.',
          },
        },
      ],
    },
    '40x': {
      objective: '40x',
      imageUrl: '/slides/real/vcu_uretra_40x.jpg',
      scaleBarMicrons: 50,
      defaultZoom: 1,
      objectiveOverview:
        'Gran aumento (40x H&E) de la unión epitelio-glandular uretral: distingue célula por célula el epitelio cilíndrico estratificado con su membrana basal nítida, el citoplasma espumoso claro del ácino mucoso de Littré y los vasos repletos de eritrocitos.',
      structures: [
        {
          id: 'utr40_epi',
          name: 'Células del Epitelio Cilíndrico Estratificado Uretral',
          category: 'Citología Epitelial',
          shortRole:
            'Múltiples hileras de núcleos basófilos densamente empaquetados; las células apicales son cilíndricas/cuboides altas con borde luminal liso.',
          color: '#FACC15',
          anchor: [32, 32],
          maskRecipe: {
            mode: 'polygon-tissue',
            clipPolygon: [
              [10, 0],
              [69, 0],
              [67, 25],
              [65, 42],
              [34, 41],
              [22, 62],
              [18, 99],
              [0, 99],
              [4, 60],
              [11, 23],
              [23, 18],
              [55, 31],
              [58, 22],
              [16, 10],
            ],
            preserveInterior: false,
            lumenMinLum: 0.89,
            smoothPasses: 1,
            minComponentPx: 20,
          },
          deepDive: {
            insideComponents: [
              'Estrato basal germinativo de células cúbicas bajas sobre la lámina basal',
              'Capas intermedias poliédricas y capa superficial de células cilíndricas con núcleos elongados',
              'Ausencia total de placas rígidas de uroplaquinas y de células en paraguas binucleadas',
            ],
            functionDetail:
              'Constituye la barrera epitelial resistente y autorrenovable de la uretra esponjosa y membranosa.',
            recognitionClues:
              'En 40x observa cómo las células superficiales NO son escamosas aplanadas (como en esófago) ni globosas binucleadas en sombrilla (como en vejiga).',
            differentialNote:
              'Compara directamente con Vejiga 40x: aquí faltan las células en paraguas de Dogiel con borde convexo festoneado; y frente a Esófago 40x, aquí no hay capas escamosas aplanadas superficiales.',
            sourceCitation: 'VCU Digital Histology (Excretory Passageways 9) · Gartner 5.ª ed.',
          },
        },
        {
          id: 'utr40_acino',
          name: 'Ácino Mucoso de Glándula de Littré',
          category: 'Citología Secretora',
          shortRole:
            'Células mucosas altas de citoplasma claro espumoso (mucina no teñida por H&E) con núcleos oscuros aplastados contra la base del ácino.',
          color: '#FACC15',
          anchor: [83, 40],
          maskRecipe: {
            mode: 'polygon-tissue',
            clipPolygon: [
              [68, 3],
              [96, 4],
              [99, 68],
              [86, 77],
              [70, 62],
              [66, 36],
            ],
            preserveInterior: true,
            smoothPasses: 1,
            minComponentPx: 25,
          },
          deepDive: {
            insideComponents: [
              'Gotas de mucinógeno pálido que ocupan casi todo el volumen citoplasmático apical',
              'Núcleos heterocromáticos comprimidos en semiluna contra el polo basal',
              'Lámina basal delgada separando el ácino de los vasos de la lámina propia',
            ],
            functionDetail:
              'Sintetiza y libera secreción mucosa lubricante y alcalinizante hacia la luz uretral.',
            recognitionClues:
              'Imagen clásica de ácino mucoso puro en H&E: citoplasma blanco-rosado espumoso y núcleos pegados a la membrana basal.',
            differentialNote:
              'Inexistente en uréter y vejiga; encontrar ácinos mucosos pálidos desembocando bajo el epitelio urinario confirma uretra.',
            sourceCitation: 'Ross & Pawlina 9.ª ed. Cap. 20 · Gartner 5.ª ed. Cap. 19',
          },
        },
        {
          id: 'utr40_vasos',
          name: 'Vasos Congestivos y Lámina Propia Subepitelial',
          category: 'Microvasculatura',
          shortRole:
            'Capilares y vénulas de pared endotelial fina distendidos por columnas compactas de eritrocitos eosinófilos en el estroma conectivo.',
          color: '#FACC15',
          anchor: [52, 72],
          maskRecipe: {
            mode: 'polygon-tissue',
            clipPolygon: [
              [22, 43],
              [65, 43],
              [74, 72],
              [85, 98],
              [19, 98],
            ],
            preserveInterior: false,
            lumenMinLum: 0.92,
            smoothPasses: 1,
            minComponentPx: 20,
          },
          deepDive: {
            insideComponents: [
              'Eritrocitos anucleados bicóncavos fuertemente eosinófilos empacados dentro de la luz vascular',
              'Células endoteliales aplanadas tapizando cada vénula y sinusoide',
              'Fibras colágenas rosadas y fibroblastos de la lámina propia',
            ],
            functionDetail:
              'Asegura la irrigación subepitelial y forma parte del lecho vascular esponjoso perimetral de la uretra.',
            recognitionClues:
              'Estructuras circulares u ovaladas repletas de discos rosado-rojizos brillantes (eritrocitos) justo debajo del epitelio.',
            differentialNote:
              'La riqueza de lagos venosos subepiteliales distingue la uretra de otros conductos excretores de calibre similar.',
            sourceCitation: 'VCU Digital Histology · Ross & Pawlina 9.ª ed.',
          },
        },
      ],
    },
  },
};
