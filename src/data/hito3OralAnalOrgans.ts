import type { OrganSlide } from '../types/atlas';

/**
 * Órganos de cavidad oral (Labio, Paladar Duro/Blando, Diente y Periodonto)
 * y terminación del tubo digestivo (Conducto Anal y Unión Anorrectal)
 * para completar el recorrido anatómico del Hito 3 de boca a ano.
 */
export const HITO3_ORAL_ANAL_ORGANS: OrganSlide[] = [
  {
    id: 'organ-h3-labio',
    hito: 3,
    systemId: 'sys-digestivo',
    name: 'Labio (Piel, Bermellón y Mucosa Labial)',
    subtitle: 'Cavidad Oral · Tubo Digestivo',
    stain: 'Tricrómico de Masson (4x) y H&E (10x, 40x)',
    thumbnailUrl: '/slides/real/vcu_labio_4x.jpg',
    summary:
      'Corte sagital completo del labio con sus tres superficies (piel delgada externa, zona roja o bermellón y mucosa oral húmeda), núcleo de músculo orbicular y glándulas labiales mixtas.',
    sourceCitation: 'Ross & Pawlina 9.ª ed. Cap. 16 (Cavidad Bucal y Labios) · Gartner 5.ª ed. Cap. 16',
    libraryLinks: [],
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: '/slides/real/vcu_labio_4x.jpg',
        scaleBarMicrons: 1000,
        defaultZoom: 1,
        objectiveOverview:
          'Panorámica sagital completa del labio (Tricrómico de Masson): distingue a la izquierda la mucosa oral con glándulas labiales, arriba el bermellón sin anexos, en el centro el músculo orbicular de los labios y a la derecha la piel externa con folículos pilosos.',
        structures: [
          {
            id: 'lab4_berm',
            name: 'Zona del Bermellón (Borde Rojo)',
            category: 'Zona de transición mucocutánea',
            shortRole:
              'Epitelio plano estratificado delgado y translúcido sin folículos pilosos ni glándulas sudoríparas, penetrado por papilas dérmicas muy altas y vascularizadas.',
            color: '#FACC15',
            anchor: [50, 7],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [17, 26],
                [24, 15],
                [35, 7],
                [48, 3],
                [64, 5],
                [77, 13],
                [88, 26],
                [93, 42],
                [88, 44],
                [81, 29],
                [71, 18],
                [59, 12],
                [47, 11],
                [36, 14],
                [27, 21],
                [21, 30],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Epitelio plano estratificado delgado levemente queratinizado y translúcido',
                'Papilas dérmicas muy profundas cargadas de asas capilares sanguíneas (dan el color rojo labial)',
                'Ausencia de folículos pilosos y glándulas sudoríparas (ocasionales glándulas sebáceas ectópicas de Fordyce)',
              ],
              functionDetail:
                'Forma el límite rojizo sensible del labio; al carecer de glándulas lubricantes propias depende de la humectación salival periódica de la lengua.',
              recognitionClues:
                'Arco superior oscuro y continuo entre la mucosa gruesa de la izquierda y la piel con pelos de la derecha.',
              differentialNote:
                'A diferencia de la piel facial adyacente, no presenta folículos pilosos ni glándulas sudoríparas, y sus papilas conjuntivas llegan casi a la superficie.',
              sourceCitation: 'Ross Cap. 16 · VCU Digital Histology (Lip 1)',
            },
          },
          {
            id: 'lab4_muc',
            name: 'Mucosa Labial Interna (Cara Oral)',
            category: 'Mucosa de revestimiento',
            shortRole:
              'Epitelio plano estratificado no queratinizado grueso y húmedo que tapiza el vestíbulo bucal sobre una lámina propia fibroelástica.',
            color: '#FACC15',
            anchor: [13, 62],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [8, 99],
                [7, 78],
                [11, 56],
                [14, 34],
                [19, 27],
                [22, 34],
                [19, 58],
                [16, 80],
                [16, 99],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Epitelio plano estratificado húmedo (no queratinizado) con células superficiales nucleadas',
                'Lámina propia de tejido conectivo laxo a denso con papilas cortas',
                'Ausencia de muscular de la mucosa (característica de toda la cavidad oral)',
              ],
              functionDetail:
                'Protege la cara interna labial contra el roce alimentario manteniendo una superficie flexible y constantemente lubricada por las glándulas labiales.',
              recognitionClues:
                'Banda epitelial claramente más gruesa y de borde basal festoneado a lo largo de todo el margen izquierdo del corte.',
              differentialNote:
                'Es mucho más gruesa que la epidermis de la cara externa y nunca exhibe estrato córneo anucleado ni folículos pilosos.',
              sourceCitation: 'Ross Cap. 16 · Gartner Cap. 16',
            },
          },
          {
            id: 'lab4_gland',
            name: 'Glándulas Labiales (Salivales Menores)',
            category: 'Submucosa oral',
            shortRole:
              'Lobulillos de glándulas tubuloacinares mixtas (predominio mucoso) alojados en la submucosa de la cara interna labial.',
            color: '#FACC15',
            anchor: [26, 86],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [20, 74],
                [23, 63],
                [29, 63],
                [33, 72],
                [32, 97],
                [20, 99],
                [18, 86],
              ],
              preserveInterior: false,
              lumenMinLum: 0.94,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Ácinos mucosos pálidos y semilunas serosas agrupados en lobulillos bien delimitados',
                'Tabiques interlobulillares de colágeno (teñidos en azul con Tricrómico de Masson)',
                'Conductos excretores cortos que atraviesan la lámina propia hacia el vestíbulo oral',
              ],
              functionDetail:
                'Secretan saliva rica en mucina de forma continua para lubricar los labios, encías y dientes anteriores.',
              recognitionClues:
                'Dos grandes masas lobuladas de aspecto espumoso y reticulado en el cuadrante inferior izquierdo, entre la mucosa y el músculo orbicular.',
              differentialNote:
                'Se ubican exclusivamente en el lado mucoso interno; jamás aparecen del lado de la piel cutánea externa.',
              sourceCitation: 'Ross Cap. 16 · VCU Digital Histology',
            },
          },
          {
            id: 'lab4_orb',
            name: 'Músculo Orbicular de los Labios',
            category: 'Núcleo muscular esquelético',
            shortRole:
              'Haces compactos de músculo estriado esquelético voluntario que forman el eje central móvil del labio.',
            color: '#FACC15',
            anchor: [53, 47],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [29, 46],
                [36, 30],
                [50, 21],
                [69, 21],
                [83, 35],
                [88, 52],
                [77, 61],
                [62, 62],
                [51, 74],
                [46, 98],
                [32, 98],
                [33, 67],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Fascículos de fibras musculares estriadas esqueléticas en cortes transversales y oblicuos',
                'Perimisio y endomisio fibroso teñido en azul intenso con Tricrómico de Masson',
                'Fibras nerviosas motoras del nervio facial (PC VII) y arterias labiales',
              ],
              functionDetail:
                'Permite el cierre esfinteriano de la boca, la succión, la articulación fonética y la expresión facial.',
              recognitionClues:
                'Enorme masa central compuesta por polígonos gris-rosados separados por finos tabiques azules de colágeno.',
              differentialNote:
                'A diferencia del músculo liso visceral, sus fibras son estriadas voluntarias de gran diámetro con múltiples núcleos periféricos.',
              sourceCitation: 'Ross Cap. 16 · Gartner Cap. 16',
            },
          },
          {
            id: 'lab4_piel',
            name: 'Cara Cutánea Externa (Piel y Folículos Pilosos)',
            category: 'Superficie epidérmica externa',
            shortRole:
              'Piel delgada queratinizada dotada de folículos pilosos oblicuos, glándulas sebáceas y glándulas sudoríparas ecrinas.',
            color: '#FACC15',
            anchor: [75.9, 78.3],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [52, 99],
                [53, 76],
                [64, 62],
                [81, 61],
                [93, 52],
                [95, 66],
                [87, 81],
                [79, 98],
              ],
              preserveInterior: false,
              lumenMinLum: 0.93,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Epidermis delgada con epitelio plano estratificado queratinizado',
                'Folículos pilosos cortados oblicuamente con tallo piloso y vaina radicular',
                'Glándulas sebáceas holocrinas claras anexas a los folículos y glándulas sudoríparas',
              ],
              functionDetail:
                'Ofrece barrera queratinizada protectora frente a la desecación, radiación UV y fricción externa.',
              recognitionClues:
                'Margen inferior derecho con numerosos tubos ovoides inclinados (folículos pilosos) y glándulas sebáceas lobuladas.',
              differentialNote:
                'La presencia de folículos pilosos y glándulas sebáceas identifica de inmediato la cara cutánea externa frente a la mucosa labial.',
              sourceCitation: 'Ross Cap. 16 · VCU Digital Histology (Lip 1)',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: '/slides/real/vcu_labio_10x.jpg',
        scaleBarMicrons: 200,
        defaultZoom: 1,
        objectiveOverview:
          'Aumento intermedio (H&E) de la zona del bermellón labial: aprecia la delgadez del epitelio superficial, las crestas epiteliales profundas y las papilas dérmicas altas que acercan los capilares a la superficie.',
        structures: [
          {
            id: 'lab10_epi',
            name: 'Epitelio del Bermellón y Crestas Epiteliales',
            category: 'Epitelio plano estratificado',
            shortRole:
              'Epitelio translúcido con estrato córneo muy fino y profundas proyecciones basales (crestas epiteliales) que anclan la mucosa.',
            color: '#FACC15',
            anchor: [38, 28],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [0, 82],
                [10, 52],
                [24, 30],
                [44, 17],
                [67, 11],
                [84, 5],
                [100, 6],
                [100, 24],
                [81, 21],
                [61, 28],
                [46, 43],
                [30, 50],
                [17, 68],
                [6, 92],
                [0, 96],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Estrato basal germinativo intensamente basófilo sobre la membrana basal',
                'Estrato espinoso de queratinocitos poligonales unidos por desmosomas',
                'Estrato superficial delgado con paraqueratinización u ortoqueratinización muy fina',
              ],
              functionDetail:
                'Proporciona resistencia al estiramiento y permite que el lecho capilar subyacente transparente dando el color rosado-rojo labial.',
              recognitionClues:
                'Banda arqueada rosado-violácea en la superficie superior que emite prolongaciones digitiformes hacia abajo.',
              differentialNote:
                'Carece de estrato córneo grueso como la piel palmar y no muestra folículos pilosos atravesando el epitelio.',
              sourceCitation: 'Ross Cap. 16 · VCU Digital Histology (Lip 2)',
            },
          },
          {
            id: 'lab10_pap',
            name: 'Papilas Dérmicas Altas y Capilares',
            category: 'Lámina propia papilar',
            shortRole:
              'Proyecciones delgadas de tejido conectivo laxo que ascienden casi hasta la superficie epitelial cargadas de asas capilares.',
            color: '#FACC15',
            anchor: [54, 42],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [17, 68],
                [30, 50],
                [46, 43],
                [61, 28],
                [81, 21],
                [100, 24],
                [100, 52],
                [72, 54],
                [44, 62],
                [24, 78],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Tejido conectivo laxo vascularizado con fibras colágenas finas y fibroblastos',
                'Asas capilares sanguíneas superficiales y terminaciones nerviosas sensitivas',
                'Interdigitación estrecha con las crestas epiteliales para resistir el cizallamiento',
              ],
              functionDetail:
                'Nutre el epitelio avascular, explica el tono rojizo fisiológico del bermellón y aporta alta sensibilidad táctil y térmica.',
              recognitionClues:
                'Banda de tejido conectivo más pálido que se intercala inmediatamente debajo y entre las crestas epiteliales.',
              differentialNote:
                'Sus papilas son notablemente más altas y delgadas que las de la piel delgada común.',
              sourceCitation: 'Ross Cap. 16 · Gartner Cap. 16',
            },
          },
          {
            id: 'lab10_lp',
            name: 'Corion Profundo y Vasos Submucosos',
            category: 'Tejido conectivo denso',
            shortRole:
              'Red de colágeno irregular, vénulas y arteriolas labiales que enlaza la lámina propia con los haces superficiales del músculo orbicular.',
            color: '#FACC15',
            anchor: [58, 76],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [8, 99],
                [24, 78],
                [44, 62],
                [72, 54],
                [100, 52],
                [100, 99],
              ],
              preserveInterior: false,
              lumenMinLum: 0.93,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Haces entrelazados de fibras colágenas tipo I y fibras elásticas',
                'Plexo vascular labial (arteriolas y vénulas de pared delgada)',
                'Inserción de fibras musculares estriadas del orbicular en la profundidad',
              ],
              functionDetail:
                'Aporta sostén mecánico, elasticidad y flujo sanguíneo abundante al borde libre labial.',
              recognitionClues:
                'Mitad inferior más densa y eosinófila recorrida por perfiles vasculares de luz clara.',
              differentialNote:
                'Presenta haces colágenos más gruesos y menos celularidad que la estrecha lámina propia papilar superficial.',
              sourceCitation: 'VCU Digital Histology (Lip 2)',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: '/slides/real/vcu_labio_40x.jpg',
        scaleBarMicrons: 50,
        defaultZoom: 1,
        objectiveOverview:
          'Gran aumento (H&E) de las glándulas labiales menores: identifica los ácinos mucosos claros con núcleos basales aplanados, los conductos excretores de epitelio cúbico/cilíndrico y las fibras estriadas del músculo orbicular.',
        structures: [
          {
            id: 'lab40_acin',
            name: 'Ácinos Mucosos y Mixtos Labiales',
            category: 'Unidades secretoras exocrinas',
            shortRole:
              'Adenómeros redondeados de citoplasma claro espumoso rico en mucinógeno con núcleos basales aplanados y semilunas serosas.',
            color: '#FACC15',
            anchor: [46, 54],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [30, 48],
                [36, 18],
                [53, 5],
                [72, 6],
                [72, 26],
                [61, 46],
                [58, 74],
                [49, 98],
                [30, 98],
              ],
              preserveInterior: false,
              lumenMinLum: 0.95,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Células mucosas piramidales con citoplasma pálido vacuolado por mucinógeno',
                'Núcleos heterocromáticos aplanados desplazados contra la membrana basal',
                'Semilunas serosas ocasionales y células mioepiteliales periféricas',
              ],
              functionDetail:
                'Elaboran una secreción mucosa viscosa y rica en glucoproteínas que hidrata y protege la mucosa del vestíbulo oral.',
              recognitionClues:
                'Conglomerados centrales de alvéolos rosado-pálidos de aspecto espumoso con luces diminutas.',
              differentialNote:
                'A diferencia de los ácinos serosos puros de la parótida (muy basófilos y granulares), los mucosos labiales se ven pálidos y con núcleos basales planos.',
              sourceCitation: 'Ross Cap. 16 · VCU Digital Histology (Lip 4)',
            },
          },
          {
            id: 'lab40_cond',
            name: 'Conducto Excretor Salival',
            category: 'Sistema ductal',
            shortRole:
              'Conducto sinuoso revestido por epitelio cúbico a cilíndrico biestratificado que drena la secreción labial hacia la cavidad bucal.',
            color: '#FACC15',
            anchor: [77.1, 32.4],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [64, 58],
                [71, 30],
                [76, 6],
                [88, 7],
                [86, 36],
                [82, 62],
                [69, 64],
              ],
              preserveInterior: false,
              lumenMinLum: 0.94,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Epitelio cúbico simple a biestratificado con núcleos redondeados intensamente basófilos',
                'Luz ductal amplia y sinuosa rodeada por una vaina de tejido conectivo colágeno',
              ],
              functionDetail:
                'Conduce y modifica electrolíticamente la saliva producida por los lobulillos labiales hasta su desembocadura en la mucosa oral.',
              recognitionClues:
                'Tubo en forma de "S" en el tercio superior derecho con pared violeta oscura muy celular rodeando una luz blanca.',
              differentialNote:
                'Su pared de núcleos redondeados y citoplasma eosinófilo compacto lo diferencia claramente de los ácinos mucosos pálidos adyacentes.',
              sourceCitation: 'VCU Digital Histology (Lip 4)',
            },
          },
          {
            id: 'lab40_musc',
            name: 'Fascículo del Músculo Orbicular',
            category: 'Músculo estriado esquelético',
            shortRole:
              'Fibras musculares estriadas eosinófilas que se intercalan entre los lobulillos de las glándulas labiales.',
            color: '#FACC15',
            anchor: [26, 62],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [21, 95],
                [23, 35],
                [29, 25],
                [33, 36],
                [29, 95],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Fibras cilíndricas intensamente eosinófilas (rosado brillante) con estriaciones transversales',
                'Núcleos alargados y periféricos inmediatamente debajo del sarcolema',
              ],
              functionDetail:
                'Al contraerse moviliza el labio y comprime suavemente los lobulillos glandulares favoreciendo la expulsión de saliva.',
              recognitionClues:
                'Banda vertical rosado-intensa y homogénea situada en el tercio izquierdo separando dos lobulillos glandulares.',
              differentialNote:
                'Su coloración eosinófila uniforme y núcleos estrictamente subsarcolémicos la distinguen del colágeno y del músculo liso.',
              sourceCitation: 'Ross Cap. 16 · Gartner Cap. 16',
            },
          },
        ],
      },
    },
  },

  {
    id: 'organ-h3-paladar',
    hito: 3,
    systemId: 'sys-digestivo',
    name: 'Paladar Duro y Paladar Blando',
    subtitle: 'Cavidad Oral · Tubo Digestivo',
    stain: 'H&E',
    thumbnailUrl: '/slides/real/hg_paladar_4x.jpg',
    summary:
      'Techo de la cavidad bucal: mucosa masticatoria con crestas y papilas profundas firmemente unida al periostio del hueso palatino (paladar duro) y glándulas palatinas mucosas menores (continuidad hacia el paladar blando).',
    sourceCitation: 'Ross & Pawlina 9.ª ed. Cap. 16 (Mucosa Masticatoria y Paladar) · Histology Guide MHS-246',
    libraryLinks: [],
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: '/slides/real/hg_paladar_4x.jpg',
        scaleBarMicrons: 500,
        defaultZoom: 1,
        objectiveOverview:
          'Corte panorámico del paladar duro (H&E): de arriba hacia abajo muestra la lámina de hueso palatino con periostio, la gruesa submucosa fibrosa densa (mucoperiostio) y las crestas basales del epitelio masticatorio oral.',
        structures: [
          {
            id: 'pal4_hueso',
            name: 'Lámina Ósea Palatina y Periostio',
            category: 'Esqueleto del paladar duro',
            shortRole:
              'Placa horizontal de hueso laminar compacto que separa la cavidad oral de la nasal y ancla el mucoperiostio.',
            color: '#FACC15',
            anchor: [50, 10],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [0, 0],
                [100, 0],
                [100, 21],
                [50, 22],
                [0, 24],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Matriz ósea laminar intensamente eosinófila con osteocitos alojados en lagunas',
                'Conductos vasculares intraóseos y capa perióstica fibrosa en su borde inferior',
                'Fibras de Sharpey que anclan firmemente la submucosa al hueso',
              ],
              functionDetail:
                'Proporciona un techo rígido e inmóvil contra el cual la lengua comprime el bolo alimenticio durante la masticación y deglución.',
              recognitionClues:
                'Banda superior rosada muy homogénea y compacta salpicada de diminutos núcleos de osteocitos y bordeada abajo por periostio celular.',
              differentialNote:
                'La presencia de hueso laminar define el paladar duro; en el paladar blando posterior el eje óseo es reemplazado por músculo esquelético.',
              sourceCitation: 'Ross Cap. 16 · Histology Guide MHS-246',
            },
          },
          {
            id: 'pal4_sub',
            name: 'Submucosa Fibrosa Densa (Mucoperiostio)',
            category: 'Tejido conectivo de anclaje',
            shortRole:
              'Gruesa capa de tejido conectivo denso irregular que une el epitelio masticatorio directamente al periostio impidiendo el deslizamiento.',
            color: '#FACC15',
            anchor: [50, 58],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [0, 25],
                [100, 22],
                [100, 88],
                [50, 90],
                [0, 90],
              ],
              preserveInterior: false,
              lumenMinLum: 0.91,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Haces gruesos entrelazados de colágeno tipo I (tejido conectivo denso irregular)',
                'Fibroblastos, vasos sanguíneos palatinos mayores y haces nerviosos',
                'En regiones posterolaterales y paladar blando aloja lóbulos de glándulas palatinas mucosas y tejido adiposo',
              ],
              functionDetail:
                'Absorbe y distribuye las fuerzas de compresión y cizallamiento masticatorio evitando desgarros de la mucosa palatina.',
              recognitionClues:
                'Amplia franja media rosada fibrosa dispuesta entre la placa ósea superior y las crestas epiteliales violáceas inferiores.',
              differentialNote:
                'A diferencia del tubo digestivo distal, carece por completo de muscular de la mucosa que separe lámina propia y submucosa.',
              sourceCitation: 'Ross Cap. 16 · Gartner Cap. 16',
            },
          },
          {
            id: 'pal4_epi',
            name: 'Crestas del Epitelio Masticatorio Oral',
            category: 'Mucosa masticatoria',
            shortRole:
              'Epitelio plano estratificado queratinizado/paraqueratinizado con crestas profundas que resisten el roce abrasivo del alimento.',
            color: '#FACC15',
            anchor: [72, 95],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [0, 90],
                [100, 89],
                [100, 100],
                [0, 100],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Proyecciones epiteliales basales (crestas epiteliales) ricas en células madre basales',
                'Interdigitación estrecha con papilas coriónicas vasculares',
                'Estratos espinoso y superficial resistentes a la abrasión',
              ],
              functionDetail:
                'Protege la bóveda palatina frente a la fricción mecánica continua de los alimentos sólidos y la lengua.',
              recognitionClues:
                'Festón basófilo (morado oscuro) en forma de dientes profundos a lo largo del margen inferior de la lámina.',
              differentialNote:
                'Sus crestas son mucho más profundas y regulares que las de la mucosa de revestimiento del carrillo o piso de boca.',
              sourceCitation: 'Histology Guide MHS-246 · Ross Cap. 16',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: '/slides/real/hg_paladar_10x.jpg',
        scaleBarMicrons: 200,
        defaultZoom: 1,
        objectiveOverview:
          'Aumento intermedio (H&E) de la submucosa posterolateral del paladar (transición paladar duro-blando): observa los lobulillos de glándulas salivales palatinas mucosas puras y sus conductos excretores.',
        structures: [
          {
            id: 'pal10_tc',
            name: 'Haces Colágenos Submucosos',
            category: 'Estroma fibrocolágeno',
            shortRole:
              'Tejido conectivo denso que envuelve los lobulillos glandulares palatinos y los ancla al plano profundo.',
            color: '#FACC15',
            anchor: [20, 26],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [0, 0],
                [41, 0],
                [41, 38],
                [26, 52],
                [0, 56],
              ],
              preserveInterior: false,
              lumenMinLum: 0.91,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Fibras colágenas onduladas intensamente eosinófilas',
                'Fibroblastos con núcleos fusiformes alargados',
                'Fibras elásticas (más abundantes al aproximarse al paladar blando)',
              ],
              functionDetail:
                'Brinda soporte estructural y continuidad entre el mucoperiostio del paladar duro y la aponeurosis palatina del velo del paladar.',
              recognitionClues:
                'Cuadrante superior izquierdo ocupado por cintas rosadas onduladas sin ácinos glandulares.',
              differentialNote:
                'En el paladar blando este estroma limita directamente con haces de músculo estriado esquelético (elevador y tensor del velo).',
              sourceCitation: 'Histology Guide MHS-246 · Ross Cap. 16',
            },
          },
          {
            id: 'pal10_cond',
            name: 'Conductos Excretores Palatinos',
            category: 'Sistema ductal salival',
            shortRole:
              'Conductos tapizados por epitelio cúbico/cilíndrico que recogen la mucina y la vierten sobre la mucosa oral del paladar.',
            color: '#FACC15',
            anchor: [44, 55],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [8, 56],
                [29, 54],
                [47, 40],
                [56, 45],
                [49, 68],
                [28, 72],
                [10, 69],
              ],
              preserveInterior: false,
              lumenMinLum: 0.93,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Epitelio cúbico simple a biestratificado con núcleos redondeados oscuros',
                'Luz ductal dilatada ópticamente clara rodeada por tejido conectivo periductal',
              ],
              functionDetail:
                'Transporta la secreción mucosa lubricante hacia los orificios glandulares de la superficie palatina.',
              recognitionClues:
                'Dos conductos de pared morada delgada y luz blanca elongada en el centro-izquierda de la preparación.',
              differentialNote:
                'Sus células epiteliales son bajas y basófilas con luz amplia, a diferencia de las células mucosas altas y espumosas de los ácinos.',
              sourceCitation: 'Histology Guide MHS-246',
            },
          },
          {
            id: 'pal10_gland',
            name: 'Glándulas Palatinas Menores (Ácinos Mucosos)',
            category: 'Glándulas salivales menores',
            shortRole:
              'Ácinos mucosos puros dispuestos en racimos en la submucosa del paladar duro posterior y abundantes en el paladar blando.',
            color: '#FACC15',
            anchor: [74, 38],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [42, 0],
                [100, 0],
                [100, 100],
                [22, 100],
                [22, 74],
                [52, 68],
                [57, 44],
                [42, 36],
              ],
              preserveInterior: false,
              lumenMinLum: 0.94,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Células mucosas altas de citoplasma claro espumoso (mucinógeno PAS-positivo)',
                'Núcleos basales comprimidos contra la membrana basal',
                'Células mioepiteliales y tabiques con linfocitos y células plasmáticas (productoras de IgA)',
              ],
              functionDetail:
                'Lubrican continuamente el techo bucal y el bolo alimenticio antes de su paso hacia la orofaringe.',
              recognitionClues:
                'Racimos violáceo-pálidos de contornos redondeados que llenan la mitad derecha e inferior del campo.',
              differentialNote:
                'Las glándulas palatinas son casi exclusivamente mucosas (sin abundantes semilunas serosas), lo que las distingue de la submandibular.',
              sourceCitation: 'Ross Cap. 16 · Histology Guide MHS-246',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: '/slides/real/hg_paladar_40x.jpg',
        scaleBarMicrons: 50,
        defaultZoom: 1,
        objectiveOverview:
          'Gran aumento citológico (H&E) del epitelio masticatorio palatino: distingue las papilas coriónicas altas, las crestas epiteliales basales/espinosas y el estrato superficial paraqueratinizado.',
        structures: [
          {
            id: 'pal40_pap',
            name: 'Papilas Coriónicas (Dérmicas) Altas',
            category: 'Lámina propia papilar',
            shortRole:
              'Columnas delgadas de tejido conectivo laxo vascular que se invaginan profundamente dentro del epitelio masticatorio.',
            color: '#FACC15',
            anchor: [58, 22],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [0, 0],
                [100, 0],
                [100, 14],
                [87, 48],
                [76, 48],
                [73, 8],
                [64, 52],
                [56, 52],
                [49, 10],
                [42, 54],
                [32, 50],
                [28, 6],
                [16, 46],
                [6, 44],
                [0, 14],
              ],
              preserveInterior: false,
              lumenMinLum: 0.94,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Fibras colágenas finas, fibroblastos y capilares sanguíneos fenestrados/continuos',
                'Terminaciones nerviosas libres y corpúsculos táctiles',
              ],
              functionDetail:
                'Aumenta la superficie de anclaje dermoepidérmico para inmovilizar el epitelio y acerca el aporte nutricional a las capas germinativas.',
              recognitionClues:
                'Lengüetas rosado-pálidas casi verticales que descienden desde el borde superior intercalándose entre los pilares oscuros del epitelio.',
              differentialNote:
                'Presentan escasos núcleos fusiformes dispersos y matriz fibrilar rosada, en contraste con los núcleos epiteliales apiñados de las crestas.',
              sourceCitation: 'Histology Guide MHS-246 · Ross Cap. 16',
            },
          },
          {
            id: 'pal40_basal',
            name: 'Estratos Basal y Espinoso (Crestas Epiteliales)',
            category: 'Epitelio masticatorio',
            shortRole:
              'Capas germinativa y de resistencia mecánica con abundantes desmosomas y tonofilamentos de queratina.',
            color: '#FACC15',
            anchor: [25, 36],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [0, 15],
                [8, 45],
                [14, 10],
                [29, 8],
                [34, 52],
                [43, 12],
                [54, 10],
                [59, 54],
                [66, 8],
                [75, 10],
                [80, 50],
                [89, 10],
                [100, 10],
                [100, 76],
                [0, 76],
              ],
              preserveInterior: false,
              lumenMinLum: 0.93,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Estrato basal cúbico/cilíndrico con mitosis activas y ocasionales melanocitos',
                'Estrato espinoso grueso de queratinocitos poligonales con puentes intercelulares (desmosomas)',
                'Células de Langerhans presentadoras de antígenos intraepiteliales',
              ],
              functionDetail:
                'Renueva continuamente el epitelio oral sometido a desgaste masticatorio y distribuye la tensión mecánica mediante la red de desmosomas.',
              recognitionClues:
                'Pilares celulares morado-oscuros de núcleos apretados que se unen abajo en una banda poligonal continua.',
              differentialNote:
                'A diferencia del epitelio de piel gruesa, aquí no se observa un estrato lúcido refringente ni una capa granulosa gruesa continua.',
              sourceCitation: 'Ross Cap. 16 · Histology Guide MHS-246',
            },
          },
          {
            id: 'pal40_sup',
            name: 'Estrato Superficial Paraqueratinizado',
            category: 'Superficie de fricción oral',
            shortRole:
              'Células escamosas muy aplanadas y eosinófilas que conservan núcleos picnóticos oscuros frente a la cavidad bucal.',
            color: '#FACC15',
            anchor: [50, 89],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [0, 77],
                [100, 77],
                [100, 100],
                [0, 100],
              ],
              preserveInterior: false,
              lumenMinLum: 0.93,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Escamas queratinizadas aplanadas intensamente eosinófilas',
                'Núcleos alargados y condensados (picnóticos) retenidos en la superficie (paraqueratinización)',
              ],
              functionDetail:
                'Actúa como escudo directo contra la abrasión térmica y mecánica durante la masticación.',
              recognitionClues:
                'Franja inferior rosado-salmón brillante con núcleos delgados y horizontales paralelos a la luz oral.',
              differentialNote:
                'En el epitelio ortoqueratinizado (piel) los núcleos desaparecen por completo en el estrato córneo; en el paraqueratinizado del paladar y encía persisten núcleos picnóticos.',
              sourceCitation: 'Ross Cap. 16 · Gartner Cap. 16',
            },
          },
        ],
      },
    },
  },

  {
    id: 'organ-h3-diente',
    hito: 3,
    systemId: 'sys-digestivo',
    name: 'Diente y Periodonto',
    subtitle: 'Cavidad Oral · Tubo Digestivo',
    stain: 'H&E (corte descalcificado)',
    thumbnailUrl: '/slides/real/vcu_diente_4x.jpg',
    summary:
      'Órgano dentario in situ en su alvéolo óseo: dentina con túbulos dentinarios, predentina, odontoblastos en empalizada, pulpa dental, cemento, ligamento periodontal, hueso alveolar y encía.',
    sourceCitation: 'Ross & Pawlina 9.ª ed. Cap. 16 (Dientes y Tejidos de Sostén) · VCU Digital Histology',
    libraryLinks: [],
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: '/slides/real/vcu_diente_4x.jpg',
        scaleBarMicrons: 1000,
        defaultZoom: 1,
        objectiveOverview:
          'Panorámica longitudinal de un diente descalcificado in situ (H&E, Univ. de Michigan): el esmalte se disolvió con el ácido, exponiendo la masa de dentina, el conducto pulpar, la encía marginal y el hueso alveolar circundante.',
        structures: [
          {
            id: 'die4_dent',
            name: 'Dentina Coronaria y Radicular',
            category: 'Tejido duro calcificado del diente',
            shortRole:
              'Constituye la mayor parte del volumen dentario; matriz calcificada (70% hidroxiapatita) recorrida por millones de túbulos dentinarios.',
            color: '#FACC15',
            anchor: [50, 38],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [39, 4],
                [50, 2],
                [58, 6],
                [62, 32],
                [60, 68],
                [56, 97],
                [47, 97],
                [44, 65],
                [40, 32],
              ],
              excludePolygons: [
                [
                  [51, 73],
                  [56, 73],
                  [56, 92],
                  [51, 92],
                ],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Colágeno tipo I mineralizado con cristales de hidroxiapatita (70% inorgánico)',
                'Túbulos dentinarios paralelos que alojan las prolongaciones odontoblásticas',
                'Espacio claro superior donde originalmente se hallaba el esmalte (disuelto en la descalcificación)',
              ],
              functionDetail:
                'Soporta las cargas oclusales elásticamente evitando la fractura del esmalte y protege la pulpa vital.',
              recognitionClues:
                'Voluminoso cuerpo central en forma de pera teñido de rosado-lila uniforme que ocupa el eje vertical de la lámina.',
              differentialNote:
                'A diferencia del hueso alveolar vecino, la dentina es completamente avascular y carece de células encerradas en lagunas (solo contiene prolongaciones celulares).',
              sourceCitation: 'Ross Cap. 16 · VCU Digital Histology (Tooth 1)',
            },
          },
          {
            id: 'die4_pulp',
            name: 'Conducto Pulpar (Pulpa Dental)',
            category: 'Tejido conectivo vital central',
            shortRole:
              'Cavidad interna de tejido conectivo mucoso laxo altamente vascularizado e inervado que mantiene vivos a los odontoblastos.',
            color: '#FACC15',
            anchor: [54, 83],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [51, 73],
                [56, 73],
                [56, 92],
                [51, 92],
              ],
              preserveInterior: false,
              lumenMinLum: 0.94,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Tejido conectivo mesenquimatoso laxo con fibroblastos estrellados y sustancia fundamental abundante',
                'Arteriolas, capilares y fibras nerviosas sensitivas (dolor dentinario) que ingresan por el foramen apical',
                'Empalizada periférica de odontoblastos adosados a la predentina',
              ],
              functionDetail:
                'Nutre y mantiene la vitalidad de la dentina durante toda la vida y media la respuesta sensitiva y reparadora (dentina terciaria).',
              recognitionClues:
                'Estrecha hendidura vertical oscura y celular en el tercio inferior central de la raíz dentaria.',
              differentialNote:
                'Se sitúa estrictamente dentro de la dentina, nunca por fuera en el ligamento periodontal.',
              sourceCitation: 'Ross Cap. 16 · Gartner Cap. 16',
            },
          },
          {
            id: 'die4_enc',
            name: 'Encía y Mucosa Gingival',
            category: 'Periodonto de protección',
            shortRole:
              'Mucosa masticatoria de epitelio plano estratificado queratinizado/paraqueratinizado que rodea el cuello del diente sellando el surco gingival.',
            color: '#FACC15',
            anchor: [67, 45],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [61, 24],
                [68, 25],
                [71, 52],
                [77, 74],
                [79, 99],
                [67, 99],
                [65, 56],
                [61, 40],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Epitelio gingival oral con crestas profundas, epitelio del surco y epitelio de unión',
                'Lámina propia fibrosa densa con fibras colágenas dentogingivales',
              ],
              functionDetail:
                'Sella biológicamente la unión dentogingival impidiendo la entrada de bacterias orales hacia el ligamento periodontal y el hueso alveolar.',
              recognitionClues:
                'Picos mucosos triangulares que abrazan ambos lados del cuello del diente (especialmente nítido a la derecha con epitelio morado festoneado).',
              differentialNote:
                'Carece de submucosa y de glándulas salivales; se adhiere directamente al cemento cervical y al periostio alveolar.',
              sourceCitation: 'Ross Cap. 16 · VCU Digital Histology',
            },
          },
          {
            id: 'die4_hueso',
            name: 'Hueso Alveolar (Proceso Alveolar)',
            category: 'Periodonto de inserción',
            shortRole:
              'Hueso compacto y esponjoso maxilar/mandibular que forma la cavidad del alvéolo donde se insertan las fibras de Sharpey.',
            color: '#FACC15',
            anchor: [31.3, 61.6],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [22, 54],
                [35, 34],
                [41, 44],
                [44, 72],
                [46, 99],
                [21, 99],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Lámina dura cortical (hueso fasciculado donde se anclan las fibras del ligamento periodontal)',
                'Trabéculas de hueso esponjoso rodeando amplios espacios medulares claros',
                'Osteocitos en lagunas, osteoblastos y osteoclastos de remodelación constante',
              ],
              functionDetail:
                'Sostiene mecánicamente al diente y se remodela continuamente en respuesta a las fuerzas masticatorias y ortodónticas.',
              recognitionClues:
                'Gran armazón rosado fenestrado por espacios medulares blancos a la izquierda de la raíz dentaria.',
              differentialNote:
                'Su remodelación celular con osteonas y médula ósea lo diferencia por completo de la dentina avascular.',
              sourceCitation: 'Ross Cap. 16 · Gartner Cap. 16',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: '/slides/real/vcu_diente_10x.jpg',
        scaleBarMicrons: 200,
        defaultZoom: 1,
        objectiveOverview:
          'Aumento intermedio del periodonto (H&E): recorre de izquierda a derecha el epitelio gingival masticatorio, las fibras gingivales, la cresta del hueso alveolar con osteonas, el ligamento periodontal y la dentina radicular.',
        structures: [
          {
            id: 'die10_enc',
            name: 'Epitelio Gingival Masticatorio',
            category: 'Periodonto de protección',
            shortRole:
              'Epitelio plano estratificado con profundas crestas epiteliales que resiste la fricción del cepillado y los alimentos.',
            color: '#FACC15',
            anchor: [17, 46],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [18, 0],
                [37, 0],
                [33, 28],
                [25, 58],
                [10, 99],
                [0, 99],
                [0, 56],
                [9, 25],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Estrato basal basófilo formando crestas epiteliales largas y paralelas',
                'Estrato espinoso amplio y superficie paraqueratinizada/ortoqueratinizada',
              ],
              functionDetail:
                'Actúa como barrera mecánica e inmunológica primaria alrededor de la corona clínica del diente.',
              recognitionClues:
                'Banda epitelial gris-violácea festoneada en dientes agudos a lo largo de todo el borde izquierdo.',
              differentialNote:
                'A diferencia del epitelio de unión del surco (muy fino y sin crestas), el epitelio gingival oral muestra crestas sumamente prominentes.',
              sourceCitation: 'VCU Digital Histology (Periodontium 4)',
            },
          },
          {
            id: 'die10_lp',
            name: 'Fibras Gingivales y Lámina Propia',
            category: 'Tejido conectivo gingival',
            shortRole:
              'Haces densos de colágeno tipo I (grupos dentogingival, alveologingival y transeptal) que ciñen firmemente la encía al cuello dentario.',
            color: '#FACC15',
            anchor: [45, 36],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [38, 0],
                [53, 0],
                [73, 30],
                [76, 56],
                [55, 56],
                [28, 72],
                [14, 98],
                [10, 98],
                [26, 56],
                [34, 24],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Haces gruesos de fibras colágenas ordenadas en abanico desde el cemento y la cresta ósea',
                'Fibroblastos, vasos sanguíneos gingivales y discreto infiltrado linfocitario subepitelial',
              ],
              functionDetail:
                'Mantiene la encía marginal firmemente adosada al diente evitando la formación de bolsas periodontales.',
              recognitionClues:
                'Región fibrosa rosado-pálida en abanico por encima de la cresta redondeada del hueso alveolar.',
              differentialNote:
                'Su textura fibrosa laxa-densa sin osteonas la distingue del hueso alveolar denso inmediatamente inferior.',
              sourceCitation: 'Ross Cap. 16 · VCU Digital Histology',
            },
          },
          {
            id: 'die10_hueso',
            name: 'Cresta del Hueso Alveolar (Osteonas)',
            category: 'Tejido óseo laminar',
            shortRole:
              'Hueso compacto laminar con sistemas de Havers que conforma la pared de soporte del alvéolo dentario.',
            color: '#FACC15',
            anchor: [52, 80],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [16, 99],
                [36, 70],
                [57, 57],
                [70, 58],
                [76, 76],
                [80, 99],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Sistemas de Havers (osteonas) con conductos vasculares centrales rodeados de laminillas concéntricas',
                'Osteocitos en lagunas óseas y líneas de cemento de remodelación',
              ],
              functionDetail:
                'Absorbe y transfiere a los maxilares las fuerzas masticatorias transmitidas por el ligamento periodontal.',
              recognitionClues:
                'Masa rosada sólida en el centro-inferior punteada por orificios redondeados blancos con vasos (conductos de Havers).',
              differentialNote:
                'Los conductos de Havers concéntricos confirman tejido óseo laminar compacto.',
              sourceCitation: 'VCU Digital Histology (Periodontium 4)',
            },
          },
          {
            id: 'die10_lpd',
            name: 'Ligamento Periodontal y Cemento',
            category: 'Articulación gonfosis',
            shortRole:
              'Tejido conectivo fibroso celular altamente vascularizado que suspende la raíz dentaria (cemento) dentro del alvéolo óseo.',
            color: '#FACC15',
            anchor: [80, 74],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [68, 35],
                [76, 35],
                [92, 99],
                [81, 99],
                [75, 72],
                [70, 54],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Fibras principales de colágeno (fibras de Sharpey) insertadas en el cemento radicular y el hueso alveolar',
                'Abundantes fibroblastos de rápido recambio colágeno, vasos sanguíneos y mecanorreceptores propioceptivos',
                'Fina banda basófila de cemento acelular cubriendo la dentina radicular',
              ],
              functionDetail:
                'Actúa como amortiguador hidráulico-fibroso de la masticación, permite el movimiento fisiológico mínimo y aporta propiocepción oclusal.',
              recognitionClues:
                'Franja diagonal muy celular y vascularizada encajada como un corredor estrecho entre el hueso alveolar y la dentina derecha.',
              differentialNote:
                'Es mucho más celular y vascular que la dentina acelular adyacente y carece de osteonas.',
              sourceCitation: 'Ross Cap. 16 · Gartner Cap. 16',
            },
          },
          {
            id: 'die10_dent',
            name: 'Dentina Radicular',
            category: 'Tejido duro del diente',
            shortRole:
              'Pared mineralizada de la raíz dentaria cubierta externamente por cemento y recorrida por túbulos dentinarios.',
            color: '#FACC15',
            anchor: [88, 32],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [66, 0],
                [100, 0],
                [100, 99],
                [93, 99],
                [76, 33],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Matriz colágena mineralizada homogénea con finas estrías paralelas (túbulos dentinarios)',
                'Zona granular de Tomes y capa delgada de cemento en su límite externo izquierdo',
              ],
              functionDetail:
                'Confiere resistencia estructural a la raíz y transfiere las cargas oclusales hacia el ligamento periodontal.',
              recognitionClues:
                'Amplia columna lila-rosada lisa y completamente acelular en el margen derecho de la preparación.',
              differentialNote:
                'Se diferencia del hueso alveolar por carecer por completo de osteocitos, lagunas y conductos vasculares.',
              sourceCitation: 'Ross Cap. 16 · VCU Digital Histology',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: '/slides/real/vcu_diente_40x.jpg',
        scaleBarMicrons: 50,
        defaultZoom: 1,
        objectiveOverview:
          'Gran aumento citológico (H&E) de la interfase pulpo-dentinaria: aprecia en secuencia perfecta la pulpa dental laxa, la empalizada de odontoblastos, la banda eosinófila de predentina y la dentina mineralizada con túbulos dentinarios.',
        structures: [
          {
            id: 'die40_pulp',
            name: 'Pulpa Dental (Tejido Conectivo Laxo)',
            category: 'Zona rica en células y núcleo pulpar',
            shortRole:
              'Estroma mesenquimatoso laxo vascularizado que nutre a los odontoblastos y contiene fibroblastos y capilares.',
            color: '#FACC15',
            anchor: [24, 42],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [0, 0],
                [76, 0],
                [56, 36],
                [38, 68],
                [21, 100],
                [0, 100],
              ],
              preserveInterior: false,
              lumenMinLum: 0.95,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Fibroblastos estrellados inmersos en matriz gelatinosa rica en proteoglucanos',
                'Capilares sanguíneos con eritrocitos (naranja-rojo) y fibras nerviosas amielínicas',
                'Zona pobre en células (de Weil) justo debajo de los odontoblastos',
              ],
              functionDetail:
                'Aporta oxígeno, nutrientes y células mesenquimatosas de reserva para reparar lesiones dentinarias.',
              recognitionClues:
                'Amplio triángulo izquierdo de textura esponjosa muy pálida salpicado de núcleos fusiformes y capilares con eritrocitos.',
              differentialNote:
                'Su aspecto laxo y reticular contrasta drásticamente con la empalizada basófila compacta de odontoblastos.',
              sourceCitation: 'Ross Cap. 16 · VCU Digital Histology (Tooth 6)',
            },
          },
          {
            id: 'die40_odon',
            name: 'Capa de Odontoblastos en Empalizada',
            category: 'Células formadoras de dentina',
            shortRole:
              'Hilera columnar pseudoestratificada de células polarizadas que sintetizan continuamente predentina y emiten prolongaciones hacia los túbulos.',
            color: '#FACC15',
            anchor: [54, 46],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [77, 0],
                [85, 0],
                [64, 38],
                [45, 70],
                [28, 100],
                [22, 100],
                [39, 68],
                [57, 36],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Núcleos ovalados intensamente basófilos alineados en empalizada junto al polo pulpar',
                'RER y aparato de Golgi supranucleares muy desarrollados para secretar colágeno tipo I',
                'Prolongación odontoblástica (fibra de Tomes) que penetra en cada túbulo dentinario',
              ],
              functionDetail:
                'Produce dentina primaria, secundaria (durante toda la vida) y reparadora ante caries o desgaste.',
              recognitionClues:
                'Cinta diagonal muy oscura y continua de núcleos apretados que cruza la imagen de arriba-derecha hacia abajo-izquierda.',
              differentialNote:
                'A diferencia de los ameloblastos (que desaparecen al erupcionar el diente), los odontoblastos persisten activos toda la vida.',
              sourceCitation: 'Ross Cap. 16 · Gartner Cap. 16',
            },
          },
          {
            id: 'die40_pred',
            name: 'Predentina (Matriz Orgánica Reciente)',
            category: 'Dentina no mineralizada',
            shortRole:
              'Banda estrecha de colágeno tipo I recién secretado por los odontoblastos, aún sin calcificar.',
            color: '#FACC15',
            anchor: [60, 48],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [86, 0],
                [92, 0],
                [70, 38],
                [52, 70],
                [35, 100],
                [29, 100],
                [46, 70],
                [65, 38],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Fibrillas de colágeno tipo I no calcificadas y proteoglucanos',
                'Atravesada perpendicularmente por las prolongaciones odontoblásticas nacientes',
              ],
              functionDetail:
                'Constituye el frente activo de aposición dentinaria y protege a la dentina de la reabsorción interna.',
              recognitionClues:
                'Banda estrecha rosado-salmón brillante e intensamente eosinófila pegada a la derecha de los odontoblastos.',
              differentialNote:
                'Se distingue de la dentina madura por su tinción rosada más clara y luminosa (sin el matiz violáceo de las sales calcificadas).',
              sourceCitation: 'Ross Cap. 16 · VCU Digital Histology (Tooth 6)',
            },
          },
          {
            id: 'die40_dent',
            name: 'Dentina Mineralizada con Túbulos Dentinarios',
            category: 'Tejido duro dentinario',
            shortRole:
              'Matriz calcificada violáceo-rosada surcada por finos conductillos paralelos (túbulos dentinarios) en toda su anchura.',
            color: '#FACC15',
            anchor: [76, 62],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [93, 0],
                [100, 0],
                [100, 100],
                [36, 100],
                [53, 70],
                [71, 38],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Dentina peritubular altamente mineralizada y dentina intertubular colágena',
                'Túbulos dentinarios paralelos que albergan prolongaciones odontoblásticas y líquido dentinario',
                'Límite ondulado de mineralización globular (calcosferitas) en su borde con la predentina',
              ],
              functionDetail:
                'Confiere solidez elástica al diente y transmite estímulos hidrodinámicos hacia las fibras nerviosas pulpares.',
              recognitionClues:
                'Gran zona rosado-violácea a la derecha recorrida por estrías paralelas oblicuas extraordinariamente nítidas.',
              differentialNote:
                'Las estrías finas paralelas y la ausencia absoluta de cuerpos celulares la identifican inequívocamente como dentina madura.',
              sourceCitation: 'Ross Cap. 16 · Gartner Cap. 16',
            },
          },
        ],
      },
    },
  },

  {
    id: 'organ-h3-conducto-anal',
    hito: 3,
    systemId: 'sys-digestivo',
    name: 'Conducto Anal y Unión Anorrectal',
    subtitle: 'Tubo Digestivo Terminal',
    stain: 'H&E',
    thumbnailUrl: '/slides/real/wzar_anal_4x.jpg',
    summary:
      'Porción terminal del tubo digestivo: transición brusca desde mucosa colorrectal con criptas de Lieberkühn al epitelio plano estratificado del conducto anal (línea pectínea), plexo venoso hemorroidal y grueso esfínter anal interno.',
    sourceCitation: 'Ross & Pawlina 9.ª ed. Cap. 17 (Conducto Anal) · Universidad de Zaragoza (ApDig IG_CanalAnal)',
    libraryLinks: [],
    objectives: {
      '4x': {
        objective: '4x',
        imageUrl: '/slides/real/wzar_anal_4x.jpg',
        scaleBarMicrons: 2000,
        defaultZoom: 1,
        objectiveOverview:
          'Corte panorámico longitudinal del conducto anal (H&E, Univ. de Zaragoza): muestra el engrosamiento masivo de la capa muscular circular formando el esfínter anal interno (izquierda), la submucosa vascularizada y la mucosa anorrectal festoneada (derecha).',
        structures: [
          {
            id: 'ana4_esf',
            name: 'Esfínter Anal Interno (Músculo Liso)',
            category: 'Muscular externa engrosada',
            shortRole:
              'Engrosamiento notable de la capa circular interna de músculo liso involuntario responsable del tono basal de continencia fecal.',
            color: '#FACC15',
            anchor: [38, 56],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [4, 72],
                [18, 42],
                [35, 14],
                [56, 0],
                [76, 0],
                [75, 28],
                [62, 58],
                [48, 99],
                [4, 99],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Fascículos gruesos de células musculares lisas separados por finos tabiques conjuntivos',
                'Inervación autonómica involuntaria (simpática excitadora y parasimpática inhibidora)',
                'Músculo longitudinal conjunto y fibras estriadas del esfínter externo más allá de su margen izquierdo',
              ],
              functionDetail:
                'Mantiene cerrado el conducto anal en reposo (aporta ~75–85% de la presión basal de continencia) y se relaja reflejamente ante la distensión rectal.',
              recognitionClues:
                'Inmensa masa muscular rosada ovoide, surcada por hendiduras oblicuas, que ocupa toda la mitad izquierda y central del corte.',
              differentialNote:
                'A diferencia del colon habitual donde la muscular circular es delgada, en el conducto anal se engrosa de manera espectacular formando el esfínter interno.',
              sourceCitation: 'Ross Cap. 17 · Universidad de Zaragoza',
            },
          },
          {
            id: 'ana4_sub',
            name: 'Submucosa y Plexo Hemorroidal',
            category: 'Túnica submucosa vascular',
            shortRole:
              'Tejido conectivo fibroelástico ricamente irrigado que contiene los plexos venosos hemorroidales (cojinetes anales).',
            color: '#FACC15',
            anchor: [69, 64],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [49, 99],
                [63, 58],
                [76, 28],
                [77, 0],
                [90, 0],
                [85, 36],
                [78, 72],
                [67, 99],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Tejido conectivo fibroelástico denso con fibras musculares lisas submucosas (músculo de Treitz)',
                'Plexos venosos hemorroidales interno y externo (cuya dilatación origina las hemorroides)',
                'Arteriolas rectales y terminaciones nerviosas viscerales/somáticas',
              ],
              functionDetail:
                'Amortigua el cierre hermético del conducto anal como cojinete vascular y nutre la mucosa anorrectal.',
              recognitionClues:
                'Banda rosada más intensa y vascularizada que corre paralela entre el borde derecho del esfínter y el epitelio superficial.',
              differentialNote:
                'Carece de glándulas de Brunner o placas de Peyer; destaca por sus vasos venosos dilatados de pared fina.',
              sourceCitation: 'Ross Cap. 17 · Gartner Cap. 17',
            },
          },
          {
            id: 'ana4_muc',
            name: 'Mucosa del Conducto Anal (Zona de Transición)',
            category: 'Revestimiento luminal anal',
            shortRole:
              'Revestimiento de epitelio plano estratificado resistente a la fricción que reemplaza a la mucosa cilíndrica rectal hacia el orificio anal.',
            color: '#FACC15',
            anchor: [85, 42],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [68, 99],
                [79, 72],
                [86, 36],
                [91, 0],
                [100, 0],
                [96, 36],
                [85, 76],
                [76, 99],
              ],
              preserveInterior: false,
              lumenMinLum: 0.91,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Zona colorrectal superior (criptas con células caliciformes en el ángulo superior derecho)',
                'Zona de transición anal (ATZ) con epitelio cilíndrico a plano estratificado no queratinizado',
                'Zona escamosa/cutánea inferior que se continúa con la piel perianal queratinizada',
              ],
              functionDetail:
                'Protege el canal terminal frente a la abrasión mecánica del tránsito fecal gracias al cambio de epitelio simple a estratificado.',
              recognitionClues:
                'Cinta ondulada de color magenta intenso que recorre el borde libre derecho mirando hacia la luz blanca.',
              differentialNote:
                'La transición brusca de criptas intestinales a epitelio plano estratificado sin queratina marca la unión anorrectal (línea pectínea).',
              sourceCitation: 'Ross Cap. 17 · Universidad de Zaragoza',
            },
          },
        ],
      },
      '10x': {
        objective: '10x',
        imageUrl: '/slides/real/wzar_anal_10x.jpg',
        scaleBarMicrons: 300,
        defaultZoom: 1,
        objectiveOverview:
          'Aumento intermedio exactamente sobre la unión anorrectal / línea pectínea (H&E, Univ. de Zaragoza): contrasta las últimas criptas colorrectales con células caliciformes (arriba derecha) con el inicio brusco del epitelio plano estratificado anal.',
        structures: [
          {
            id: 'ana10_rect',
            name: 'Zona Colorrectal (Criptas de Lieberkühn)',
            category: 'Mucosa rectal distal',
            shortRole:
              'Epitelio cilíndrico simple con abundantes células caliciformes secretoras de moco y criptas rectas cortas.',
            color: '#FACC15',
            anchor: [91, 16],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [79, 0],
                [100, 0],
                [100, 31],
                [82, 26],
                [79, 14],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Epitelio cilíndrico simple con colonocitos absorbentes y abundantes células caliciformes claras',
                'Glándulas intestinales tubulares rectas (criptas de Lieberkühn) más cortas que en el colon',
                'Lámina propia celular con linfocitos y células plasmáticas',
              ],
              functionDetail:
                'Lubrica las heces con moco protector justo antes de su paso por la zona de transición anal.',
              recognitionClues:
                'Glándulas ovaladas con células espumosas claras (caliciformes) confinadas estrictamente a la esquina superior derecha.',
              differentialNote:
                'Termina de golpe en la línea pectínea, donde desaparecen las células caliciformes y el epitelio se vuelve pluriestratificado.',
              sourceCitation: 'Ross Cap. 17 · Universidad de Zaragoza',
            },
          },
          {
            id: 'ana10_trans',
            name: 'Línea Pectínea y Epitelio de Transición Anal',
            category: 'Unión mucocutánea anorrectal',
            shortRole:
              'Epitelio plano estratificado no queratinizado grueso y ondulado que reviste el conducto anal por debajo de las columnas anales.',
            color: '#FACC15',
            anchor: [68, 66],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [33, 99],
                [35, 76],
                [46, 68],
                [64, 72],
                [69, 64],
                [57, 42],
                [58, 25],
                [72, 22],
                [81, 31],
                [100, 32],
                [100, 44],
                [82, 54],
                [68, 49],
                [76, 70],
                [69, 90],
                [46, 86],
                [45, 99],
              ],
              preserveInterior: false,
              lumenMinLum: 0.91,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Capa basal cúbica intensamente basófila apoyada sobre la lámina basal',
                'Múltiples hileras de células poligonales espinosas y capa superficial aplanada nucleada',
                'Carece de folículos pilosos y glándulas sudoríparas (presentes recién en la piel perianal externa)',
              ],
              functionDetail:
                'Soporta el elevado esfuerzo mecánico de la defecación y constituye un hito embriológico entre el endodermo (recto) y el ectodermo (proctodeo).',
              recognitionClues:
                'Cinta fucsia-magenta muy gruesa y serpenteante que bordea toda la luz blanca inferior y derecha.',
              differentialNote:
                'Su cambio abrupto desde el epitelio simple con células caliciformes es análogo a la unión gastroesofágica (pero sin glándulas gástricas).',
              sourceCitation: 'Ross Cap. 17 · Universidad de Zaragoza',
            },
          },
          {
            id: 'ana10_sub',
            name: 'Lámina Propia y Plexo Venoso Submucoso',
            category: 'Corion y submucosa anal',
            shortRole:
              'Tejido conectivo fibroelástico laxo-denso recorrido por vénulas del plexo hemorroidal y fibras musculares lisas aisladas.',
            color: '#FACC15',
            anchor: [44, 46],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [16, 99],
                [24, 0],
                [78, 0],
                [78, 22],
                [57, 25],
                [56, 44],
                [67, 64],
                [61, 70],
                [44, 67],
                [33, 76],
                [32, 99],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Fibras colágenas y elásticas con abundantes fibroblastos',
                'Vénulas dilatadas del plexo hemorroidal y pequeñas arteriolas',
                'Desaparición progresiva de la muscular de la mucosa a nivel de la línea pectínea',
              ],
              functionDetail:
                'Provee sostén elástico, drenaje venoso portocava (anastomosis crítica) e inervación sensitiva.',
              recognitionClues:
                'Amplia región central rosado-pálida y laxa encuadrada entre el esfínter a la izquierda y el arco epitelial a la derecha.',
              differentialNote:
                'Es mucho más laxa y heterogénea que los fascículos rosados compactos del esfínter anal interno.',
              sourceCitation: 'Ross Cap. 17 · Universidad de Zaragoza',
            },
          },
          {
            id: 'ana10_esf',
            name: 'Fibras del Esfínter Anal Interno',
            category: 'Muscular lisa circular',
            shortRole:
              'Haces de músculo liso eosinófilo que bordean profundamente la submucosa anal manteniendo el cierre tónico.',
            color: '#FACC15',
            anchor: [10, 24],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [0, 0],
                [23, 0],
                [16, 65],
                [0, 65],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Células musculares lisas fusiformes con núcleos alargados en cigarro',
                'Endomisio reticular y finos vasos nutricios',
              ],
              functionDetail:
                'Mantiene la continencia involuntaria basal del conducto anal.',
              recognitionClues:
                'Fascículos oblicuos rosado-intenso paralelos ubicados en el ángulo superior izquierdo.',
              differentialNote:
                'Sus fibras son paralelas, compactas y más intensamente eosinófilas que el tejido conectivo submucoso contiguo.',
              sourceCitation: 'Universidad de Zaragoza',
            },
          },
        ],
      },
      '40x': {
        objective: '40x',
        imageUrl: '/slides/real/wzar_anal_40x.jpg',
        scaleBarMicrons: 200,
        defaultZoom: 1,
        objectiveOverview:
          'Gran aumento citológico (H&E, Univ. de Zaragoza) del epitelio plano estratificado no queratinizado de la zona de transición anal: observa la polaridad desde el estrato basal germinativo hasta las células escamosas superficiales nucleadas.',
        structures: [
          {
            id: 'ana40_lp',
            name: 'Lámina Propia Fibroelástica Vascular',
            category: 'Tejido conectivo subepitelial',
            shortRole:
              'Estroma conectivo ondulado con fibras colágenas, elásticas, fibroblastos y capilares que nutre el epitelio anal.',
            color: '#FACC15',
            anchor: [48, 28],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [0, 0],
                [69, 0],
                [81, 32],
                [77, 52],
                [61, 56],
                [43, 40],
                [21, 29],
                [0, 35],
              ],
              preserveInterior: false,
              lumenMinLum: 0.92,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Fibras colágenas onduladas y abundantes fibras elásticas',
                'Fibroblastos, capilares sanguíneos y linfocitos migrantes',
              ],
              functionDetail:
                'Nutre el grueso epitelio avascular por difusión y aporta elasticidad para la dilatación fisiológica durante la defecación.',
              recognitionClues:
                'Núcleo conectivo rosado-claro y fibroso alojado dentro de la concavidad superior del arco epitelial.',
              differentialNote:
                'Sus núcleos están espaciados entre fibras onduladas, a diferencia de las células epiteliales estrechamente adosadas.',
              sourceCitation: 'Universidad de Zaragoza · Ross Cap. 17',
            },
          },
          {
            id: 'ana40_bas',
            name: 'Estrato Basal y Parabasal',
            category: 'Capa germinativa epitelial',
            shortRole:
              'Hilera profunda de células cúbicas/cilíndricas con núcleos oscuros muy apiñados encargadas de la regeneración epitelial constante.',
            color: '#FACC15',
            anchor: [65, 58],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [0, 36],
                [21, 30],
                [43, 41],
                [62, 57],
                [78, 53],
                [82, 32],
                [70, 0],
                [79, 0],
                [89, 34],
                [84, 62],
                [62, 68],
                [40, 52],
                [20, 41],
                [0, 48],
              ],
              preserveInterior: false,
              lumenMinLum: 0.91,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Células basales cúbicas con alta relación núcleo/citoplasma y actividad mitótica',
                'Hemidesmosomas que anclan el epitelio a la membrana basal',
              ],
              functionDetail:
                'Reemplaza continuamente las células superficiales descamadas por el paso fecal.',
              recognitionClues:
                'Banda estrecha de color fucsia-morado muy oscuro que delinea todo el contorno interno (basal) del epitelio.',
              differentialNote:
                'Su densidad nuclear y basofilia intensa contrastan con el estrato espinoso más claro y ancho hacia la luz.',
              sourceCitation: 'Ross Cap. 17 · Universidad de Zaragoza',
            },
          },
          {
            id: 'ana40_sup',
            name: 'Estrato Espinoso y Superficial No Queratinizado',
            category: 'Epitelio plano estratificado húmedo',
            shortRole:
              'Capas medias de células poliédricas ricas en glucógeno que se aplanan progresivamente hacia la luz conservando sus núcleos.',
            color: '#FACC15',
            anchor: [44, 65],
            maskRecipe: {
              mode: 'polygon-tissue',
              clipPolygon: [
                [0, 49],
                [20, 42],
                [40, 53],
                [62, 69],
                [84, 63],
                [90, 34],
                [80, 0],
                [90, 0],
                [98, 42],
                [90, 74],
                [70, 92],
                [38, 80],
                [16, 70],
                [17, 99],
                [0, 99],
              ],
              preserveInterior: false,
              lumenMinLum: 0.91,
              smoothPasses: 1,
            },
            deepDive: {
              insideComponents: [
                'Células poligonales claras en el estrato intermedio unidas por desmosomas',
                'Células escamosas superficiales aplanadas con núcleos visibles (epitelio no queratinizado)',
              ],
              functionDetail:
                'Protege la pared anal contra el roce abrasivo manteniendo una superficie húmeda y elástica.',
              recognitionClues:
                'Amplia franja rosado-clara que se extiende desde la capa basal oscura hasta el borde luminal festoneado.',
              differentialNote:
                'Al conservar núcleos hasta la superficie y carecer de escamas córneas anucleadas, se distingue de la epidermis cutánea perianal.',
              sourceCitation: 'Ross Cap. 17 · Universidad de Zaragoza',
            },
          },
        ],
      },
    },
  },
];
