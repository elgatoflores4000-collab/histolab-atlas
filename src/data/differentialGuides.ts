import type { HitoNumber } from '../types/atlas';

export interface DifferentialCriterion {
  criterion: string;
  thisOrgan: string;
  otherOrgan: string;
}

export interface OrganConfusionTrap {
  targetOrganId: string;
  targetName: string;
  severity: 'alta' | 'media';
  whyStudentsConfuse: string;
  decisiveCriteria: DifferentialCriterion[];
  examRule: string;
}

export interface OrganDifferentialGuide {
  organId: string;
  hito: HitoNumber;
  organName: string;
  diagnosticSignature: string;
  epitheliumOrParenchyma: string;
  lumenOrArchitecture: string;
  wallOrStroma: string;
  confusions: OrganConfusionTrap[];
}

export interface FeaturedExamTrap {
  id: string;
  hito: HitoNumber;
  title: string;
  subtitle: string;
  organAId: string;
  organAName: string;
  organBId: string;
  organBName: string;
  fatalMistake: string;
  decisiveCriteria: DifferentialCriterion[];
  quickMemoryRule: string;
}

/**
 * Comparaciones clásicas de examen (errores fatales más frecuentes en prácticas
 * de microscopía de Histología Hitos 2–5, verificadas con Ross 9.ª y Gartner 5.ª).
 */
export const FEATURED_EXAM_TRAPS: FeaturedExamTrap[] = [
  {
    id: 'trap-vejiga-esofago',
    hito: 3,
    title: 'Vejiga Urinaria vs. Esófago',
    subtitle: 'El error #1 en examen práctico: ambos tienen epitelio grueso estratificado y pliegues mucosos',
    organAId: 'organ-h3-vejiga',
    organAName: 'Vejiga Urinaria',
    organBId: 'organ-h3-esofago',
    organBName: 'Esófago',
    fatalMistake:
      'Confundir el urotelio grueso de la vejiga contraída con el epitelio plano estratificado no queratinizado del esófago al mirar solo en 4x.',
    decisiveCriteria: [
      {
        criterion: 'Epitelio (clave en 40x)',
        thisOrgan: 'Urotelio (epitelio de transición): células apicales en paraguas/sombrilla, globosas, abombadas hacia la luz, a menudo binucleadas con placa apical eosinófila rígida.',
        otherOrgan: 'Plano estratificado NO queratinizado: células superficiales completamente aplanadas/escamosas con núcleos finos horizontales paralelos a la luz.',
      },
      {
        criterion: 'Luz y glándulas',
        thisOrgan: 'Pliegues mucosos anchos sin glándulas en la lámina propia ni submucosa verdadera.',
        otherOrgan: 'Luz estrellada con papilas conectivas altas y glándulas mucosas esofágicas propias en la submucosa.',
      },
      {
        criterion: 'Capa muscular',
        thisOrgan: 'Músculo detrusor: 3 capas gruesas de músculo liso entrelazadas en todas direcciones (aspecto plexiforme, sin bordes nítidos entre capas).',
        otherOrgan: 'Muscular de la mucosa muy gruesa + muscular externa en 2 capas bien separadas (circular interna y longitudinal externa; músculo estriado en 1/3 superior).',
      },
    ],
    quickMemoryRule:
      'Mira la última fila pegada a la luz en 40x: si son "globos abombados" (paraguas) + músculo revuelto → VEJIGA; si son "escamas planas" + glándulas submucosas → ESÓFAGO.',
  },
  {
    id: 'trap-ureter-uretra',
    hito: 3,
    title: 'Uréter vs. Uretra',
    subtitle: 'Conductos excretores urinarios: luz estrellada simétrica vs. plexo esponjoso y glándulas de Littré',
    organAId: 'organ-h3-ureter',
    organAName: 'Uréter',
    organBId: 'organ-h3-uretra',
    organBName: 'Uretra',
    fatalMistake:
      'Diagnosticar cualquier tubo urinario pequeño con mucosa plegada como uréter sin revisar el epitelio ni las glándulas periuretrales.',
    decisiveCriteria: [
      {
        criterion: 'Forma de la luz',
        thisOrgan: 'Luz estrellada clásica y simétrica (en estrella de 4–6 puntas) que nunca posee criptas glandulares.',
        otherOrgan: 'Luz irregular en hendidura o media luna con recesos profundos (lagunas de Morgagni).',
      },
      {
        criterion: 'Epitelio y glándulas',
        thisOrgan: 'Urotelio uniforme de 4–5 capas con células en paraguas; SIN glándulas en toda su pared.',
        otherOrgan: 'Epitelio variable (cilíndrico estratificado/pseudoestratificado en porción media → plano estratificado distal) CON glándulas mucosas de Littré/Skene.',
      },
      {
        criterion: 'Lámina propia y muscular',
        thisOrgan: 'Lámina propia conectiva compacta sin lagos venosos; muscular lisa invertida (longitudinal interna y circular externa) sin músculo esquelético.',
        otherOrgan: 'Lámina propia muy vascular con plexo venoso eréctil/esponjoso y esfínter externo de músculo estriado en la porción distal.',
      },
    ],
    quickMemoryRule:
      'Luz en estrella limpia + urotelio puro + cero glándulas = URÉTER. Ácinos mucosos claros (Littré) + senos venosos esponjosos = URETRA.',
  },
  {
    id: 'trap-arteria-musc-vena',
    hito: 2,
    title: 'Arteria Muscular vs. Vena Mediana',
    subtitle: 'Cómo nunca invertir arteria y vena en cortes de paquete vasculonervioso',
    organAId: 'organ-arteria-muscular',
    organAName: 'Arteria Muscular',
    organBId: 'organ-vena-valvula',
    organBName: 'Vena Mediana con Válvula',
    fatalMistake:
      'Guiarse solo por el tamaño de la luz en lugar del grosor relativo de la túnica media frente a la adventicia.',
    decisiveCriteria: [
      {
        criterion: 'Forma de la luz',
        thisOrgan: 'Luz redonda, abierta y rígida que conserva su contorno circular incluso vacía.',
        otherOrgan: 'Luz amplia, irregular o colapsada/aplanada, con frecuencia repleta de eritrocitos o con valvas proyectadas.',
      },
      {
        criterion: 'Lámina elástica interna',
        thisOrgan: 'Línea festoneada/ondulada muy prominente, refringente y continua bajo el endotelio.',
        otherOrgan: 'Ausente o muy delgada e incompleta; puede mostrar válvulas endoteliales con eje conectivo.',
      },
      {
        criterion: 'Capa dominante',
        thisOrgan: 'Túnica MEDIA gruesa (10–40 capas de músculo liso circular); más gruesa que la adventicia.',
        otherOrgan: 'Túnica ADVENTICIA colágena es la capa más gruesa (media delgada de apenas 3–6 capas musculares).',
      },
    ],
    quickMemoryRule:
      'Luz redonda + línea ondulada brillante (LEI) + media dominante = ARTERIA. Luz colapsada + adventicia más gruesa que la media (+ válvulas) = VENA.',
  },
  {
    id: 'trap-traquea-bronquio',
    hito: 2,
    title: 'Tráquea vs. Bronquio Intrapulmonar',
    subtitle: 'Anillo cartilaginoso único en C vs. placas discontinuas de cartílago rodeadas de alvéolos',
    organAId: 'organ-traquea',
    organAName: 'Tráquea',
    organBId: 'organ-bronquio-intrapulmonar',
    organBName: 'Bronquio Intrapulmonar',
    fatalMistake:
      'Identificar ambos solo por el epitelio respiratorio ciliado y el cartílago hialino sin mirar la disposición del cartílago ni el parénquima vecino.',
    decisiveCriteria: [
      {
        criterion: 'Cartílago hialino',
        thisOrgan: 'Anillo único grande en forma de herradura (C), abierto atrás por el músculo traqueal.',
        otherOrgan: 'Múltiples placas o islotes cartilaginosos irregulares y discontinuos rodeando la luz.',
      },
      {
        criterion: 'Músculo liso',
        thisOrgan: 'Solo presente en la pared posterior (músculo traqueal); NO forma anillo completo bajo la mucosa.',
        otherOrgan: 'Anillo circunferencial completo de músculo liso (músculo de Reisseisen) entre la mucosa y la submucosa.',
      },
      {
        criterion: 'Entorno periférico',
        thisOrgan: 'Adventicia conectiva externa sin parénquima alveolar alrededor.',
        otherOrgan: 'Rodeado externamente por parénquima pulmonar esponjoso lleno de alvéolos.',
      },
    ],
    quickMemoryRule:
      'Cartílago en anillo continuo sin alvéolos afuera = TRÁQUEA. Placas sueltas de cartílago + anillo completo de músculo liso + alvéolos afuera = BRONQUIO.',
  },
  {
    id: 'trap-duodeno-ileon-colon',
    hito: 3,
    title: 'Duodeno vs. Yeyuno/Íleon vs. Colon',
    subtitle: 'Las 3 claves infalibles del intestino: Brunner, Peyer y ausencia de vellosidades',
    organAId: 'organ-h3-duodeno',
    organAName: 'Duodeno',
    organBId: 'organ-h3-colon',
    organBName: 'Colon',
    fatalMistake:
      'Confundir las criptas profundas del colon con vellosidades intestinales o mezclar glándulas de Brunner con placas de Peyer.',
    decisiveCriteria: [
      {
        criterion: 'Vellosidades intestinales',
        thisOrgan: 'SÍ tiene vellosidades digitiformes/foliáceas que sobresalen hacia la luz + criptas de Lieberkühn.',
        otherOrgan: 'NO tiene vellosidades: superficie luminal completamente plana con criptas rectas muy ricas en células caliciformes.',
      },
      {
        criterion: 'Submucosa',
        thisOrgan: 'Duodeno: glándulas mucosas pálidas de BRUNNER en la submucosa (Yeyuno: submucosa vacía; Íleon: placas de PEYER).',
        otherOrgan: 'Sin glándulas en la submucosa; nódulos linfoides solitarios ocasionales.',
      },
      {
        criterion: 'Muscular externa',
        thisOrgan: 'Capas circular interna y longitudinal externa uniformes alrededor de todo el perímetro.',
        otherOrgan: 'Capa longitudinal externa condensada en 3 bandas gruesas: tenias del colon.',
      },
    ],
    quickMemoryRule:
      '¿Hay vellosidades? NO → COLON. ¿SÍ? Busca en submucosa: ácinos mucosos claros = DUODENO; folículos linfoides gigantes = ÍLEON; nada = YEYUNO.',
  },
  {
    id: 'trap-parotida-pancreas',
    hito: 3,
    title: 'Glándula Parótida vs. Páncreas',
    subtitle: 'Ambos son 100% ácinos serosos oscuros: busca islotes de Langerhans, conductos estriados y adipocitos',
    organAId: 'organ-h3-parotida',
    organAName: 'Glándula Parótida',
    organBId: 'organ-h3-pancreas',
    organBName: 'Páncreas',
    fatalMistake:
      'Ver un mar de ácinos serosos basófilos y marcar páncreas sin buscar islotes endocrinos ni conductos estriados.',
    decisiveCriteria: [
      {
        criterion: 'Islotes endocrinos',
        thisOrgan: 'AUSENTES. Todo el parénquima son ácinos serosos puros entremezclados con adipocitos blancos.',
        otherOrgan: 'PRESENTES: Islotes de Langerhans (cúmulos pálidos redondeados muy vascularizados).',
      },
      {
        criterion: 'Conductos intralobulillares',
        thisOrgan: 'Abundantes conductos ESTRIADOS eosinófilos brillantes y conductos intercalares.',
        otherOrgan: 'SIN conductos estriados; en cambio presenta células CENTROACINARES pálidas dentro del centro de los ácinos.',
      },
      {
        criterion: 'Adipocitos intralobulillares',
        thisOrgan: 'Muy abundantes y característicos dispersos entre los ácinos serosos.',
        otherOrgan: 'Escasos dentro del lobulillo (solo en tabiques interlobulillares).',
      },
    ],
    quickMemoryRule:
      'Ácinos serosos + conductos estriados rosas + muchos adipocitos = PARÓTIDA. Ácinos serosos + islotes pálidos de Langerhans + células centroacinares = PÁNCREAS.',
  },
  {
    id: 'trap-prostata-vesicula',
    hito: 4,
    title: 'Próstata vs. Vesícula Seminal',
    subtitle: 'Estroma fibromuscular y cuerpos amiláceos vs. laberinto mucoso en panal de abeja',
    organAId: 'organ-h4-prostata',
    organAName: 'Próstata',
    organBId: 'organ-h4-vesicula_seminal',
    organBName: 'Vesícula Seminal',
    fatalMistake:
      'Confundir las glándulas tubuloalveolares plegadas de la próstata con los pliegues anastomosados de la vesícula seminal.',
    decisiveCriteria: [
      {
        criterion: 'Arquitectura glandular',
        thisOrgan: 'Alvéolos glandulares separados rodeados por abundante ESTROMA FIBROMUSCULAR (músculo liso entre cada glándula).',
        otherOrgan: 'Pliegues mucosos finísimos que se anastomosan entre sí formando un "panal de abeja" dentro de una gran luz común.',
      },
      {
        criterion: 'Contenido luminal',
        thisOrgan: 'Concreciones prostáticas eosinófilas laminadas (CUERPOS AMILÁCEOS) muy características.',
        otherOrgan: 'Secreción eosinófila homogénea sin cuerpos amiláceos; lipofuscina parda en el epitelio.',
      },
      {
        criterion: 'Capa muscular',
        thisOrgan: 'Músculo liso mezclado íntimamente dentro del estroma interglandular (sin capas separadas).',
        otherOrgan: 'Pared muscular lisa externa bien definida en 2 capas (circular interna y longitudinal externa).',
      },
    ],
    quickMemoryRule:
      'Cuerpos amiláceos laminados + músculo liso entre las glándulas = PRÓSTATA. Pliegues en encaje/panal de abeja + pared muscular externa = VESÍCULA SEMINAL.',
  },
  {
    id: 'trap-piel-gruesa-delgada',
    hito: 4,
    title: 'Piel Gruesa vs. Piel Delgada',
    subtitle: 'No mires solo el grosor total: busca estrato lúcido, folículos pilosos y glándulas sebáceas',
    organAId: 'organ-h4-piel_gruesa',
    organAName: 'Piel Gruesa',
    organBId: 'organ-h4-piel_delgada',
    organBName: 'Piel Delgada',
    fatalMistake:
      'Creer que toda piel con epidermis ancha es piel gruesa sin revisar la presencia de folículos pilosos o glándulas sebáceas.',
    decisiveCriteria: [
      {
        criterion: 'Estratos epidérmicos',
        thisOrgan: '5 estratos completos: incluye ESTRATO LÚCIDO refringente y un estrato córneo gigantesco.',
        otherOrgan: '4 estratos (carece de estrato lúcido); estrato córneo delgado y descamativo.',
      },
      {
        criterion: 'Anexos dérmicos',
        thisOrgan: 'SIN folículos pilosos, SIN glándulas sebáceas y SIN músculo erector del pelo (solo glándulas sudoríparas ecrinas).',
        otherOrgan: 'CON folículos pilosos, glándulas sebáceas espumosas asociadas y músculo liso erector del pelo.',
      },
      {
        criterion: 'Ubicación anatómica',
        thisOrgan: 'Exclusiva de palmas de manos y plantas de pies (cresta papilar profunda para huellas dactilares).',
        otherOrgan: 'Resto de la superficie corporal (cuero cabelludo, tronco, extremidades).',
      },
    ],
    quickMemoryRule:
      '¿Ves un solo folículo piloso o glándula sebácea? Es PIEL DELGADA automáticamente. Córneo enorme + estrato lúcido + cero pelos = PIEL GRUESA.',
  },
  {
    id: 'trap-cerebro-cerebelo',
    hito: 5,
    title: 'Corteza Cerebral vs. Cerebelo',
    subtitle: '6 capas difusas con neuronas piramidales vs. 3 capas nítidas en laminillas con células de Purkinje',
    organAId: 'organ-h5-cerebro',
    organAName: 'Corteza Cerebral',
    organBId: 'organ-h5-cerebelo',
    organBName: 'Cerebelo',
    fatalMistake:
      'Confundir la sustancia gris cortical plegada de ambos órganos en 4x sin observar el contraste abrupto de la capa granulosa cerebelosa.',
    decisiveCriteria: [
      {
        criterion: 'Número de capas',
        thisOrgan: '6 capas de transición gradual (isocórtex) sin frontera brusca entre capas vecinas.',
        otherOrgan: '3 capas ultra nítidas en cada laminilla (folia): molecular pálida, monocapa de Purkinje y granulosa hiperbasófila.',
      },
      {
        criterion: 'Neurona insignia',
        thisOrgan: 'Células PIRAMIDALES triangulares (y gigantes de Betz) con dendrita apical apuntando hacia la piamadre.',
        otherOrgan: 'Células de PURKINJE piriformes gigantes alineadas en una sola fila exacta entre molecular y granulosa.',
      },
      {
        criterion: 'Capa granulosa',
        thisOrgan: 'Dispersa y de densidad moderada (capas II y IV).',
        otherOrgan: 'Banda morada intensísima ("mar de puntos azules") de millones de neuronas granulares minúsculas.',
      },
    ],
    quickMemoryRule:
      'Frontera neta entre banda rosa (molecular) y banda morada densísima (granulosa) con fila de células gigantes en medio = CEREBELO. 6 capas graduales con pirámides = CEREBRO.',
  },
];

/**
 * Mapa exhaustivo de diagnóstico diferencial para TODOS los 64 órganos del atlas (Hitos 2–5).
 * Cada entrada resuelve qué define al órgano y cómo distinguirlo de los órganos con los que
 * más se confunde en evaluaciones prácticas de microscopía.
 */
export const ORGAN_DIFFERENTIAL_GUIDES: Record<string, OrganDifferentialGuide> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // HITO 2 — CARDIOVASCULAR, RESPIRATORIO Y ENDOCRINO (17 ÓRGANOS)
  // ═══════════════════════════════════════════════════════════════════════════
  'organ-corazon': {
    organId: 'organ-corazon',
    hito: 2,
    organName: 'Corazón',
    diagnosticSignature: 'Fibras musculares estriadas ramificadas con núcleos CENTRALES + discos intercalares + fibras de Purkinje subendocárdicas.',
    epitheliumOrParenchyma: 'Endocardio (endotelio plano simple + subendocardio con fibras de Purkinje pálidas).',
    lumenOrArchitecture: '3 capas parietales: Endocardio (interno), Miocardio (grueso central) y Epicardio (mesotelio + grasa subepicárdica).',
    wallOrStroma: 'Cardiomiocitos unidos por discos intercalares escaleriformes y abundantes capilares en el endomisio.',
    confusions: [
      {
        targetOrganId: 'organ-h3-lengua',
        targetName: 'Músculo Esquelético (Lengua)',
        severity: 'alta',
        whyStudentsConfuse: 'Ambos muestran estrías transversales eosinófilas muy marcadas en 40x.',
        decisiveCriteria: [
          { criterion: 'Posición nuclear', thisOrgan: '1–2 núcleos CENTRALES con halo claro perinuclear.', otherOrgan: 'Múltiples núcleos PERIFÉRICOS aplastados bajo el sarcolema.' },
          { criterion: 'Arquitectura', thisOrgan: 'Fibras ramificadas anastomosadas con discos intercalares transversales.', otherOrgan: 'Fibras cilíndricas largas paralelas sin ramificaciones ni discos.' },
        ],
        examRule: 'Núcleo en el centro + disco intercalar + ramificación = MIOCARDIO (Corazón).',
      },
    ],
  },
  'organ-arteria-elastica': {
    organId: 'organ-arteria-elastica',
    hito: 2,
    organName: 'Arteria Elástica (Aorta)',
    diagnosticSignature: 'Túnica media gigantesca repleta de 40–70 láminas elásticas concéntricas fenestradas y onduladas.',
    epitheliumOrParenchyma: 'Endotelio plano simple sobre subendotelio grueso con células miointimales.',
    lumenOrArchitecture: 'Luz enorme circular; la túnica media domina el 75–80% del espesor de la pared.',
    wallOrStroma: 'Láminas elásticas alternadas con músculo liso; adventicia delgada con vasa vasorum.',
    confusions: [
      {
        targetOrganId: 'organ-arteria-muscular',
        targetName: 'Arteria Muscular',
        severity: 'alta',
        whyStudentsConfuse: 'Ambas tienen pared arterial gruesa y túnica media prominente.',
        decisiveCriteria: [
          { criterion: 'Túnica media', thisOrgan: 'Láminas elásticas onduladas continuas (40–70 capas) que predominan sobre el músculo.', otherOrgan: 'Músculo liso circular compacto (10–40 capas) sin láminas elásticas masivas.' },
          { criterion: 'Lámina elástica interna', thisOrgan: 'Se confunde con la primera lámina elástica de la media.', otherOrgan: 'Una sola línea festoneada brillantísima y aislada bajo la íntima.' },
        ],
        examRule: 'Media llena de ondas elásticas paralelas ("hojas onduladas") = ARTERIA ELÁSTICA.',
      },
    ],
  },
  'organ-arteria-muscular': {
    organId: 'organ-arteria-muscular',
    hito: 2,
    organName: 'Arteria Muscular',
    diagnosticSignature: 'Luz redonda abierta + Lámina Elástica Interna (LEI) ondulada brillante + túnica media muscular más gruesa que la adventicia.',
    epitheliumOrParenchyma: 'Endotelio plano simple apoyado directamente sobre una LEI festoneada prominente.',
    lumenOrArchitecture: 'Corte circular rígido con relación pared/luz alta.',
    wallOrStroma: 'Túnica media de 10–40 capas de músculo liso circular concéntrico + lámina elástica externa.',
    confusions: [
      {
        targetOrganId: 'organ-vena-valvula',
        targetName: 'Vena Mediana con Válvula',
        severity: 'alta',
        whyStudentsConfuse: 'Suelen aparecer juntas en el mismo corte de paquete vasculonervioso.',
        decisiveCriteria: [
          { criterion: 'Luz', thisOrgan: 'Redonda y abierta.', otherOrgan: 'Colapsada, ovalada o irregular y más amplia.' },
          { criterion: 'Capa más gruesa', thisOrgan: 'Túnica MEDIA muscular lisa.', otherOrgan: 'Túnica ADVENTICIA colágena.' },
          { criterion: 'LEI y válvulas', thisOrgan: 'LEI ondulada muy nítida; nunca tiene válvulas.', otherOrgan: 'Sin LEI prominente; puede presentar válvulas proyectadas a la luz.' },
        ],
        examRule: 'Media dominante + LEI festoneada = ARTERIA MUSCULAR; adventicia dominante + luz colapsada = VENA.',
      },
    ],
  },
  'organ-arteriola-capilares': {
    organId: 'organ-arteriola-capilares',
    hito: 2,
    organName: 'Arteriola y Capilares',
    diagnosticSignature: 'Arteriola con 1–3 capas de músculo liso circular y luz pequeña; capilar formado solo por 1 célula endotelial y lámina basal.',
    epitheliumOrParenchyma: 'Endotelio plano simple; pericitos abrazando capilares.',
    lumenOrArchitecture: 'Vasos microscópicos (<100 µm en arteriola; 7–9 µm en capilar, cabe 1 solo eritrocito).',
    wallOrStroma: 'Arteriola: 1–2 capas de miocitos lisos; vénula postcapilar: pared aún más fina sin músculo continuo.',
    confusions: [
      {
        targetOrganId: 'organ-capilares-sinusoides',
        targetName: 'Capilares Sinusoides',
        severity: 'media',
        whyStudentsConfuse: 'Ambos son microvasos de pared endotelial muy delgada.',
        decisiveCriteria: [
          { criterion: 'Diámetro y contorno', thisOrgan: 'Calibre regular y estrecho (7–10 µm), lámina basal continua.', otherOrgan: 'Calibre muy amplio e irregular (30–40 µm), lámina basal discontinua o ausente.' },
        ],
        examRule: 'Si cabe 1 eritrocito justo en un anillo endotelial fino = CAPILAR CONTINUO; si hay 1–3 capas musculares rodeando = ARTERIOLA.',
      },
    ],
  },
  'organ-capilares-sinusoides': {
    organId: 'organ-capilares-sinusoides',
    hito: 2,
    organName: 'Capilares Sinusoides',
    diagnosticSignature: 'Conductos vasculares anchos e irregulares de pared endotelial fenestrada discontinua entre cordones celulares (hígado, bazo, médula ósea).',
    epitheliumOrParenchyma: 'Endotelio discontinuo con hendiduras amplias y macrófagos asociados (células de Kupffer en hígado).',
    lumenOrArchitecture: 'Trayectos tortuosos de 30–40 µm que se adaptan a las placas del órgano parenquimatoso.',
    wallOrStroma: 'Sin túnica media muscular; lámina basal incompleta o ausente.',
    confusions: [
      {
        targetOrganId: 'organ-arteriola-capilares',
        targetName: 'Arteriola y Capilares',
        severity: 'media',
        whyStudentsConfuse: 'Ambos contienen eritrocitos delimitados por endotelio aplanado.',
        decisiveCriteria: [
          { criterion: 'Forma y diámetro', thisOrgan: 'Anchos, irregulares, sinuosos, entre cordones de hepatocitos o células endocrinas.', otherOrgan: 'Tubulares, estrechos y de diámetro constante (8 µm).' },
        ],
        examRule: 'Canales amplios e irregulares entre cordones parenquimatosos con endotelio muy plano = SINUSOIDES.',
      },
    ],
  },
  'organ-vena-valvula': {
    organId: 'organ-vena-valvula',
    hito: 2,
    organName: 'Vena Mediana con Válvula',
    diagnosticSignature: 'Luz amplia o colapsada con pliegues valvulares proyectados + Túnica Adventicia más gruesa que la Media.',
    epitheliumOrParenchyma: 'Endotelio revistiendo la luz y ambas caras de las valvas semilunares.',
    lumenOrArchitecture: 'Pared delgada en relación al gran diámetro luminal; presencia de válvulas unidireccionales.',
    wallOrStroma: 'Media fina (3–6 capas musculares) + adventicia colágena muy desarrollada con haces longitudinales.',
    confusions: [
      {
        targetOrganId: 'organ-arteria-muscular',
        targetName: 'Arteria Muscular',
        severity: 'alta',
        whyStudentsConfuse: 'Misma tríada íntima-media-adventicia en el paquete vascular.',
        decisiveCriteria: [
          { criterion: 'Relación Media/Adventicia', thisOrgan: 'Adventicia es la capa más gruesa.', otherOrgan: 'Media muscular es la capa más gruesa.' },
          { criterion: 'Válvulas y LEI', thisOrgan: 'Puede presentar válvulas; carece de LEI festoneada gruesa.', otherOrgan: 'LEI brillante festoneada; jamás tiene válvulas.' },
        ],
        examRule: 'Adventicia gruesa + luz irregular/colapsada + válvulas = VENA.',
      },
    ],
  },
  'organ-cavidad-nasal-olfatoria': {
    organId: 'organ-cavidad-nasal-olfatoria',
    hito: 2,
    organName: 'Cavidad Nasal y Mucosa Olfatoria',
    diagnosticSignature: 'Epitelio pseudoestratificado MUY ALTO SIN células caliciformes + glándulas serosas de Bowman y filetes nerviosos en la lámina propia.',
    epitheliumOrParenchyma: 'Epitelio olfatorio alto con 3 hileras nucleares (sustentaculares, neuronas olfatorias, basales).',
    lumenOrArchitecture: 'Superficie con vesículas olfatorias y cilios inmóviles; lámina propia muy vascularizada.',
    wallOrStroma: 'Glándulas túbulo-alveolares serosas de Bowman + abundantes haces de axones amielínicos (nervio olfatorio).',
    confusions: [
      {
        targetOrganId: 'organ-traquea',
        targetName: 'Tráquea (Epitelio Respiratorio)',
        severity: 'alta',
        whyStudentsConfuse: 'Ambos tienen epitelio cilíndrico pseudoestratificado en la vía aérea.',
        decisiveCriteria: [
          { criterion: 'Células caliciformes', thisOrgan: 'AUSENTES en el epitelio olfatorio.', otherOrgan: 'MUY ABUNDANTES (vacuolas claras de mucina).' },
          { criterion: 'Lámina propia', thisOrgan: 'Glándulas serosas de Bowman + grandes fascículos nerviosos olfatorios.', otherOrgan: 'Glándulas seromucosas + anillo de cartílago hialino.' },
        ],
        examRule: 'Epitelio pseudoestratificado altísimo SIN caliciformes + nervios olfatorios + glándulas de Bowman = MUCOSA OLFATORIA.',
      },
    ],
  },
  'organ-laringe-epiglotis': {
    organId: 'organ-laringe-epiglotis',
    hito: 2,
    organName: 'Laringe y Epiglotis',
    diagnosticSignature: 'Eje central de CARTÍLAGO ELÁSTICO cubierto por epitelio plano estratificado en cara lingual y epitelio respiratorio en cara laríngea.',
    epitheliumOrParenchyma: 'Transición epitelial doble: plano estratificado no queratinizado (cara lingual) → respiratorio ciliado (cara laríngea).',
    lumenOrArchitecture: 'Lámina en lengüeta con cartílago central rico en fibras elásticas oscuras.',
    wallOrStroma: 'Cartílago elástico + glándulas seromucosas laríngeas en la cara posterior.',
    confusions: [
      {
        targetOrganId: 'organ-traquea',
        targetName: 'Tráquea',
        severity: 'media',
        whyStudentsConfuse: 'Ambos presentan cartílago y epitelio respiratorio ciliado.',
        decisiveCriteria: [
          { criterion: 'Tipo de cartílago', thisOrgan: 'Cartílago ELÁSTICO (matriz repleta de fibras elásticas oscuras).', otherOrgan: 'Cartílago HIALINO homogéneo y vítreo.' },
          { criterion: 'Revestimiento doble', thisOrgan: 'Dos caras distintas (epitelio plano estratificado en una y respiratorio en la otra).', otherOrgan: 'Solo epitelio respiratorio tapizando una luz tubular.' },
        ],
        examRule: 'Cartílago elástico central + cambio de epitelio plano estratificado a respiratorio = EPIGLOTIS / LARINGE.',
      },
    ],
  },
  'organ-traquea': {
    organId: 'organ-traquea',
    hito: 2,
    organName: 'Tráquea',
    diagnosticSignature: 'Epitelio respiratorio ciliado con caliciformes + membrana basal gruesa + anillo único en C de cartílago hialino.',
    epitheliumOrParenchyma: 'Epitelio cilíndrico pseudoestratificado ciliado con abundantes células caliciformes.',
    lumenOrArchitecture: 'Luz tubular amplia sostenida por un solo anillo continuo de cartílago hialino en herradura.',
    wallOrStroma: 'Submucosa con glándulas seromucosas traqueales; sin anillo muscular completo (solo músculo traqueal posterior).',
    confusions: [
      {
        targetOrganId: 'organ-bronquio-intrapulmonar',
        targetName: 'Bronquio Intrapulmonar',
        severity: 'alta',
        whyStudentsConfuse: 'Ambos comparten epitelio respiratorio, glándulas seromucosas y cartílago hialino.',
        decisiveCriteria: [
          { criterion: 'Cartílago', thisOrgan: 'Anillo único continuo en C.', otherOrgan: 'Placas discontinuas de cartílago.' },
          { criterion: 'Músculo liso y alvéolos', thisOrgan: 'Sin anillo muscular circunferencial ni alvéolos alrededor.', otherOrgan: 'Anillo completo de músculo liso (Reisseisen) + alvéolos pulmonares rodeando el tubo.' },
        ],
        examRule: 'Cartílago único en C + sin alvéolos periféricos = TRÁQUEA.',
      },
    ],
  },
  'organ-bronquio-intrapulmonar': {
    organId: 'organ-bronquio-intrapulmonar',
    hito: 2,
    organName: 'Bronquio Intrapulmonar',
    diagnosticSignature: 'Placas discontinuas de cartílago hialino + anillo continuo de músculo liso (Reisseisen) + rodeado de alvéolos pulmonares.',
    epitheliumOrParenchyma: 'Epitelio cilíndrico pseudoestratificado ciliado con caliciformes y pliegues mucosos.',
    lumenOrArchitecture: 'Tubo aéreo inmerso dentro del parénquima pulmonar esponjoso.',
    wallOrStroma: 'Músculo liso circunferencial + glándulas seromucosas + islotes separados de cartílago hialino.',
    confusions: [
      {
        targetOrganId: 'organ-pulmon-alveolos',
        targetName: 'Bronquiolo (Pulmón)',
        severity: 'alta',
        whyStudentsConfuse: 'Ambos están rodeados de alvéolos en el mismo corte pulmonar.',
        decisiveCriteria: [
          { criterion: 'Cartílago y glándulas', thisOrgan: 'SÍ posee placas de cartílago hialino y glándulas submucosas.', otherOrgan: 'NO tiene cartílago ni glándulas submucosas.' },
          { criterion: 'Epitelio', thisOrgan: 'Pseudoestratificado ciliado con caliciformes.', otherOrgan: 'Cilíndrico/cúbico simple ciliado con células club (de Clara).' },
        ],
        examRule: 'Si hay cartílago o glándulas en un conducto dentro del pulmón = BRONQUIO; sin cartílago ni glándulas = BRONQUIOLO.',
      },
    ],
  },
  'organ-pulmon-alveolos': {
    organId: 'organ-pulmon-alveolos',
    hito: 2,
    organName: 'Pulmón (Bronquiolo y Alvéolos)',
    diagnosticSignature: 'Parénquima en encaje aéreo con tabiques finísimos (neumocitos I y II) y bronquiolos SIN cartílago ni glándulas.',
    epitheliumOrParenchyma: 'Alvéolos: neumocitos tipo I planos (barrera hematogaseosa) y tipo II cúbicos (surfactante); bronquiolo: epitelio cúbico/cilíndrico con células club.',
    lumenOrArchitecture: 'Red esponjosa de sacos aéreos poligonales separados por tabiques interalveolares capilares.',
    wallOrStroma: 'Fibras elásticas finas, capilares continuos y macrófagos alveolares ("células del polvo").',
    confusions: [
      {
        targetOrganId: 'organ-tiroides',
        targetName: 'Glándula Tiroides',
        severity: 'media',
        whyStudentsConfuse: 'En 4x ambos muestran múltiples espacios redondeados delimitados por paredes finas.',
        decisiveCriteria: [
          { criterion: 'Contenido de los espacios', thisOrgan: 'Vacíos (aire), paredes ultrafinas de epitelio plano y capilares.', otherOrgan: 'Rellenos de COLOIDE rosado homogéneo y rodeados por epitelio cúbico simple.' },
        ],
        examRule: 'Espacios vacíos poligonales de pared ultrafina + bronquiolos = PULMÓN; espacios rellenos de coloide rosado = TIROIDES.',
      },
    ],
  },
  'organ-hipofisis': {
    organId: 'organ-hipofisis',
    hito: 2,
    organName: 'Hipófisis (Pituitaria)',
    diagnosticSignature: 'Dos lóbulos radicalmente opuestos: Adenohipófisis celular (acidófilas, basófilas, cromófobas) + Neurohipófisis fibrosa pálida con cuerpos de Herring.',
    epitheliumOrParenchyma: 'Pars distalis en cordones celulares de 3 tintes; Pars nervosa de axones amielínicos y pituicitos; Pars intermedia con quistes de Rathke.',
    lumenOrArchitecture: 'Órgano bipartito con frontera clara marcada por quistes coloides de la pars intermedia.',
    wallOrStroma: 'Red capilar sinusoidal fenestrada en adenohipófisis; tracto hipotálamo-hipofisario en neurohipófisis.',
    confusions: [
      {
        targetOrganId: 'organ-h5-nervio',
        targetName: 'Nervio Periférico (vs. Neurohipófisis)',
        severity: 'media',
        whyStudentsConfuse: 'La neurohipófisis vista sola en 40x parece tejido nervioso fibroso.',
        decisiveCriteria: [
          { criterion: 'Cuerpos de Herring y vecindad', thisOrgan: 'Contiene dilataciones eosinófilas (cuerpos de Herring), pituicitos y linda con quistes de pars intermedia y adenohipófisis.', otherOrgan: 'Axones mielínicos con halo claro organizados en fascículos con perineuro.' },
        ],
        examRule: 'Células de 3 colores (rosa, morado, claro) pegadas a tejido fibroso pálido con quistes en medio = HIPÓFISIS.',
      },
    ],
  },
  'organ-pineal': {
    organId: 'organ-pineal',
    hito: 2,
    organName: 'Glándula Pineal (Epífisis)',
    diagnosticSignature: 'Lobulillos de pinealocitos con concreciones calcificadas basófilas concéntricas ("arenilla cerebral" / acérvulos cerebrales).',
    epitheliumOrParenchyma: 'Pinealocitos (núcleos grandes eucromáticos) y células intersticiales gliales (núcleos alargados oscuros).',
    lumenOrArchitecture: 'Lobulillos incompletos divididos por tabiques piales vascularizados.',
    wallOrStroma: 'Arenilla cerebral (corpora arenacea) fuertemente basófila laminada, patognomónica.',
    confusions: [
      {
        targetOrganId: 'organ-paratiroides',
        targetName: 'Glándula Paratiroides',
        severity: 'media',
        whyStudentsConfuse: 'Ambas forman nidos compactos de células endocrinas pequeñas.',
        decisiveCriteria: [
          { criterion: 'Marcador patognomónico', thisOrgan: 'Arenilla cerebral (acérvulos calcificados morados oscuros).', otherOrgan: 'Células oxífilas rosadas brillantes + abundantes adipocitos entre cordones.' },
        ],
        examRule: 'Nidos celulares neuroendocrinos + calcificaciones moradas laminadas (arenilla cerebral) = GLÁNDULA PINEAL.',
      },
    ],
  },
  'organ-tiroides': {
    organId: 'organ-tiroides',
    hito: 2,
    organName: 'Glándula Tiroides',
    diagnosticSignature: 'Folículos esféricos cerrados tapizados por epitelio cúbico simple y rellenos de COLOIDE rosado homogéneo (+ células C parafoliculares).',
    epitheliumOrParenchyma: 'Células foliculares cúbicas (T3/T4) y células parafoliculares C más grandes y pálidas (calcitonina).',
    lumenOrArchitecture: 'Única glándula endocrina que almacena su hormona extracelularmente en grandes folículos cerrados.',
    wallOrStroma: 'Estroma reticular finísimo con abundantes capilares fenestrados rodeando cada folículo.',
    confusions: [
      {
        targetOrganId: 'organ-h4-mama',
        targetName: 'Glándula Mamaria Lactante',
        severity: 'alta',
        whyStudentsConfuse: 'Ambas tienen sacos redondeados con secreción eosinófila en la luz.',
        decisiveCriteria: [
          { criterion: 'Conductos excretores', thisOrgan: 'AUSENTES (glándula endocrina pura, folículos 100% cerrados).', otherOrgan: 'PRESENTES: conductos galactóforos interlobulillares y secreción espumosa con gotas lipídicas.' },
          { criterion: 'Borde del contenido', thisOrgan: 'Coloide vítreo homogéneo con artefacto de retracción festoneado.', otherOrgan: 'Leche granular con vacuolas claras de lípidos y secreción apocrina.' },
        ],
        examRule: 'Folículos llenos de coloide vítreo SIN ningún conducto excretor = TIROIDES.',
      },
    ],
  },
  'organ-paratiroides': {
    organId: 'organ-paratiroides',
    hito: 2,
    organName: 'Glándula Paratiroides',
    diagnosticSignature: 'Cordones densos de células principales pequeñas + islotes de células OXÍFILAS grandes intensamente eosinófilas + adipocitos crecientes con la edad.',
    epitheliumOrParenchyma: 'Células principales (PTH, pequeñas) y células oxífilas (citoplasma rosa intenso lleno de mitocondrias).',
    lumenOrArchitecture: 'Masa encapsulada compacta sin folículos, frecuentemente adosada a la cápsula tiroidea.',
    wallOrStroma: 'Tabiques finos, capilares fenestrados y tejido adiposo intercalado.',
    confusions: [
      {
        targetOrganId: 'organ-suprarrenal',
        targetName: 'Corteza Suprarrenal',
        severity: 'media',
        whyStudentsConfuse: 'Ambas muestran cordones endocrinos sin folículos.',
        decisiveCriteria: [
          { criterion: 'Zonificación', thisOrgan: 'Parénquima uniforme sin capas concéntricas, con células oxífilas rosadas y adipocitos.', otherOrgan: '3 zonas corticales bien diferenciadas (glomerular, fasciculada espongiocítica y reticular) + médula central.' },
        ],
        examRule: 'Sin capas concéntricas + células principales pequeñas + nidos de oxífilas rosas + adipocitos = PARATIROIDES.',
      },
    ],
  },
  'organ-suprarrenal': {
    organId: 'organ-suprarrenal',
    hito: 2,
    organName: 'Glándula Suprarrenal',
    diagnosticSignature: 'Corteza en 3 capas exactas (Glomerular en arcos, Fasciculada en cordones de espongiocitos pálidos, Reticular anastomosada) + Médula basófila central.',
    epitheliumOrParenchyma: 'Corteza esteroidogénica (espongiocitos espumosos) y médula de células cromafines basófilas con gran vena medular.',
    lumenOrArchitecture: 'Zonificación concéntrica nítida de cápsula hacia el centro medular.',
    wallOrStroma: 'Sinusoides radiales rectos en fasciculada y gran vena suprarrenal central con músculo liso longitudinal.',
    confusions: [
      {
        targetOrganId: 'organ-paratiroides',
        targetName: 'Paratiroides / Hígado',
        severity: 'media',
        whyStudentsConfuse: 'Los cordones de la zona fasciculada pueden recordar placas celulares.',
        decisiveCriteria: [
          { criterion: 'Espongiocitos y 3 zonas', thisOrgan: 'Células con citoplasma muy espumoso por lípidos (espongiocitos) dispuestas en 3 zonas + médula central.', otherOrgan: 'Paratiroides carece de 3 zonas y de espongiocitos; hígado tiene tríadas portales y venas centrales.' },
        ],
        examRule: '3 zonas corticales concéntricas (arcos → columnas espumosas → red) + médula central = SUPRARRENAL.',
      },
    ],
  },
  'organ-pancreas-endocrino': {
    organId: 'organ-pancreas-endocrino',
    hito: 2,
    organName: 'Páncreas Endocrino (Islotes de Langerhans)',
    diagnosticSignature: 'Islotes esféricos PÁLIDOS de cordones endocrinos rodeados por un mar oscuro de ácinos serosos exocrinos.',
    epitheliumOrParenchyma: 'Células β (insulina, centrales), α (glucagón, periféricas) y δ (somatostatina) en cordones pálidos.',
    lumenOrArchitecture: 'Esferas claras bien delimitadas (100–200 µm) inmersas entre ácinos serosos basófilos.',
    wallOrStroma: 'Red capilar fenestrada densa intrainsular; cápsula reticular finísima.',
    confusions: [
      {
        targetOrganId: 'organ-h3-parotida',
        targetName: 'Glándula Parótida',
        severity: 'alta',
        whyStudentsConfuse: 'El fondo de ácinos serosos oscuros es casi idéntico.',
        decisiveCriteria: [
          { criterion: 'Islotes pálidos', thisOrgan: 'PRESENTES: esferas claras sin luz ni conducto excretor (islotes de Langerhans).', otherOrgan: 'AUSENTES: solo ácinos serosos, conductos estriados rosas y adipocitos.' },
        ],
        examRule: 'Esferas pálidas endocrinas flotando en un mar de ácinos serosos oscuros = PÁNCREAS ENDOCRINO.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // HITO 3 — DIGESTIVO DE BOCA A ANO, GLÁNDULAS ANEXAS Y URINARIO (21 ÓRGANOS)
  // ═══════════════════════════════════════════════════════════════════════════
  'organ-h3-labio': {
    organId: 'organ-h3-labio',
    hito: 3,
    organName: 'Labio (Piel, Bermellón y Mucosa Labial)',
    diagnosticSignature: 'Transición de 3 caras en un mismo corte: piel con pelos (externa) → bermellón con papilas altas (borde) → mucosa húmeda con glándulas labiales (interna) + eje de músculo orbicular.',
    epitheliumOrParenchyma: 'Plano estratificado queratinizado (piel) → paraqueratinizado/delgado muy vascular (bermellón) → no queratinizado grueso (mucosa).',
    lumenOrArchitecture: 'Estructura en lengüeta con 2 superficies epiteliales distintas y músculo esquelético central.',
    wallOrStroma: 'Músculo esquelético orbicular de los labios en el eje central + glándulas salivales menores labiales en submucosa.',
    confusions: [
      {
        targetOrganId: 'organ-h4-piel_delgada',
        targetName: 'Piel Delgada / Párpado',
        severity: 'media',
        whyStudentsConfuse: 'El párpado también tiene piel externa, mucosa interna y músculo estriado central.',
        decisiveCriteria: [
          { criterion: 'Anexos internos', thisOrgan: 'Glándulas salivales menores labiales mucosas/mixtas y bermellón con papilas dérmicas altísimas.', otherOrgan: 'Párpado tiene tarso fibroso denso con glándulas sebáceas gigantes de Meibomio y conjuntiva.' },
        ],
        examRule: 'Piel con pelos de un lado + mucosa gruesa húmeda con glándulas salivales del otro + músculo orbicular en medio = LABIO.',
      },
    ],
  },
  'organ-h3-paladar': {
    organId: 'organ-h3-paladar',
    hito: 3,
    organName: 'Paladar Duro y Paladar Blando',
    diagnosticSignature: 'Mucosa masticatoria queratinizada firmemente anclada al periostio óseo (paladar duro) o eje muscular con cara bucal escamosa y cara nasal respiratoria (paladar blando).',
    epitheliumOrParenchyma: 'Plano estratificado queratinizado/paraqueratinizado en cara bucal; respiratorio ciliado en cara nasal del paladar blando.',
    lumenOrArchitecture: 'Mucosa bucal con crestas epiteliales profundas y lámina propia fibrosa densa + glándulas palatinas mucosas.',
    wallOrStroma: 'Tejido óseo trabecular subyacente (paladar duro) o músculo esquelético (paladar blando).',
    confusions: [
      {
        targetOrganId: 'organ-h3-esofago',
        targetName: 'Esófago / Mucosa Bucal',
        severity: 'media',
        whyStudentsConfuse: 'Todos tienen epitelio plano estratificado grueso y glándulas mucosas subyacentes.',
        decisiveCriteria: [
          { criterion: 'Plano profundo', thisOrgan: 'Anclaje directo sobre hueso palatino (paladar duro) o transición a epitelio respiratorio en la cara opuesta (paladar blando).', otherOrgan: 'Esófago es un tubo con muscular de la mucosa y muscular externa circunferencial.' },
        ],
        examRule: 'Mucosa queratinizada + glándulas mucosas palatinas pegadas al hueso o enfrentadas a epitelio respiratorio = PALADAR.',
      },
    ],
  },
  'organ-h3-diente': {
    organId: 'organ-h3-diente',
    hito: 3,
    organName: 'Diente y Periodonto',
    diagnosticSignature: 'Túbulos dentinarios paralelos en la dentina, empalizada de odontoblastos bordeando la pulpa mesenquimatosa y ligamento periodontal fibroso.',
    epitheliumOrParenchyma: 'Dentina tubular mineralizada, pulpa dental laxa con odontoblastos periféricos, cemento y ligamento periodontal.',
    lumenOrArchitecture: 'Cavidad pulpar central rodeada por dentina gruesa; espacio vacío en cortes descalcificados donde estaba el esmalte.',
    wallOrStroma: 'Fibras colágenas de Sharpey del ligamento periodontal uniendo cemento con hueso alveolar.',
    confusions: [
      {
        targetOrganId: 'organ-h3-paladar',
        targetName: 'Hueso Compacto',
        severity: 'media',
        whyStudentsConfuse: 'Dentina y hueso son tejidos mineralizados eosinófilos.',
        decisiveCriteria: [
          { criterion: 'Células incluidas', thisOrgan: 'Dentina es ACELULAR (solo prolongaciones en túbulos paralelos; los odontoblastos quedan en fila en el borde pulpar).', otherOrgan: 'Hueso contiene osteocitos dentro de lagunas en osteonas concéntricas.' },
        ],
        examRule: 'Matriz estriada por túbulos paralelos sin osteocitos + fila de odontoblastos junto a pulpa laxa = DIENTE.',
      },
    ],
  },
  'organ-h3-lengua': {
    organId: 'organ-h3-lengua',
    hito: 3,
    organName: 'Lengua (Papilas y Corpúsculos Gustativos)',
    diagnosticSignature: 'Haces de músculo esquelético entrecruzados en 3 planos perpendiculares + superficie dorsal con papilas (filiformes, fungiformes, foliadas y caliciformes).',
    epitheliumOrParenchyma: 'Epitelio plano estratificado con papilas filiformes queratinizadas en punta y caliciformes con corpúsculos gustativos en el surco.',
    lumenOrArchitecture: 'Cara dorsal papilada irregular y cara ventral lisa no queratinizada.',
    wallOrStroma: 'Músculo esquelético en 3 direcciones (longitudinal, transversal, vertical) + glándulas serosas de von Ebner bajo las papilas caliciformes.',
    confusions: [
      {
        targetOrganId: 'organ-corazon',
        targetName: 'Miocardio (Corazón)',
        severity: 'media',
        whyStudentsConfuse: 'Ambos muestran músculo estriado cortado en múltiples orientaciones.',
        decisiveCriteria: [
          { criterion: 'Núcleos y revestimiento', thisOrgan: 'Núcleos PERIFÉRICOS múltiples + revestimiento dorsal de papilas linguales y glándulas de von Ebner.', otherOrgan: 'Núcleos CENTRALES + discos intercalares + endocardio.' },
        ],
        examRule: 'Músculo esquelético en 3 planos perpendiculares + papilas linguales dorsales = LENGUA.',
      },
    ],
  },
  'organ-h3-esofago': {
    organId: 'organ-h3-esofago',
    hito: 3,
    organName: 'Esófago',
    diagnosticSignature: 'Epitelio plano estratificado NO queratinizado (células superficiales aplanadas) + muscular de la mucosa gruesa + glándulas mucosas esofágicas en la submucosa.',
    epitheliumOrParenchyma: 'Epitelio plano estratificado no queratinizado de 20–30 capas con núcleos conservados hasta la luz.',
    lumenOrArchitecture: 'Luz estrellada colapsada con pliegues longitudinales y papilas conectivas altas.',
    wallOrStroma: 'Submucosa con glándulas mucosas esofágicas propias + muscular externa en 2 capas (estriada en 1/3 sup., mixta en 1/3 medio, lisa en 1/3 inf.).',
    confusions: [
      {
        targetOrganId: 'organ-h3-vejiga',
        targetName: 'Vejiga Urinaria',
        severity: 'alta',
        whyStudentsConfuse: 'Ambas poseen epitelio grueso multicapa y mucosa plegada.',
        decisiveCriteria: [
          { criterion: 'Células superficiales', thisOrgan: 'Planas/escamosas con núcleos finos horizontales.', otherOrgan: 'Globosas en paraguas/sombrilla (urotelio), a menudo binucleadas.' },
          { criterion: 'Glándulas y muscular', thisOrgan: 'Glándulas mucosas en submucosa + muscular externa en 2 capas ordenadas.', otherOrgan: 'Sin glándulas submucosas + detrusor plexiforme en 3 haces revueltos.' },
        ],
        examRule: 'Superficie escamosa plana + muscular de la mucosa + glándulas submucosas = ESÓFAGO (nunca Vejiga).',
      },
      {
        targetOrganId: 'organ-h4-cervix_vagina',
        targetName: 'Vagina',
        severity: 'alta',
        whyStudentsConfuse: 'Ambas tienen epitelio plano estratificado no queratinizado grueso.',
        decisiveCriteria: [
          { criterion: 'Glándulas y muscular de la mucosa', thisOrgan: 'SÍ tiene muscular de la mucosa y glándulas esofágicas submucosas.', otherOrgan: 'NO tiene glándulas en su pared ni muscular de la mucosa; citoplasma epitelial muy claro por glucógeno.' },
        ],
        examRule: 'Epitelio plano estratificado húmedo CON muscular de la mucosa y glándulas submucosas = ESÓFAGO; SIN glándulas ni muscular de la mucosa = VAGINA.',
      },
    ],
  },
  'organ-h3-estomago': {
    organId: 'organ-h3-estomago',
    hito: 3,
    organName: 'Estómago (Fundus / Cuerpo Gástrico)',
    diagnosticSignature: 'Epitelio cilíndrico simple mucosecretor SIN células caliciformes + fositas gástricas + glándulas tubulares con células parietales rosadas y principales basófilas.',
    epitheliumOrParenchyma: 'Células mucosas superficiales uniformes + glándulas fúndicas (parietales eosinófilas en "huevo frito" + principales moradas).',
    lumenOrArchitecture: 'Pliegues gruesos (arrugas gástricas) con fositas cortas (1/4 del espesor mucoso en fundus) y glándulas largas rectas.',
    wallOrStroma: 'Muscular externa de 3 capas (oblicua interna, circular media, longitudinal externa).',
    confusions: [
      {
        targetOrganId: 'organ-h3-colon',
        targetName: 'Colon',
        severity: 'alta',
        whyStudentsConfuse: 'Ninguno de los dos tiene vellosidades y ambos muestran glándulas tubulares rectas.',
        decisiveCriteria: [
          { criterion: 'Células caliciformes', thisOrgan: 'AUSENTES (todas las células superficiales son mucosas gástricas idénticas).', otherOrgan: 'MUY ABUNDANTES (criptas llenas de vacuolas claras caliciformes).' },
          { criterion: 'Células parietales', thisOrgan: 'Abundantes células grandes rosadas brillantes (parietales) y basófilas en la base (principales).', otherOrgan: 'Ausentes.' },
        ],
        examRule: 'Sin vellosidades + sin caliciformes + células parietales rosadas brillantes = ESTÓMAGO.',
      },
    ],
  },
  'organ-h3-duodeno': {
    organId: 'organ-h3-duodeno',
    hito: 3,
    organName: 'Intestino Delgado — Duodeno',
    diagnosticSignature: 'Vellosidades intestinales anchas (epitelio con borde en cepillo y caliciformes) + GLÁNDULAS MUCOSAS DE BRUNNER pálidas en la submucosa.',
    epitheliumOrParenchyma: 'Enterocitos con chapa estriada + células caliciformes + criptas de Lieberkühn con células de Paneth.',
    lumenOrArchitecture: 'Vellosidades altas digitiformes/foliáceas proyectadas a la luz.',
    wallOrStroma: 'Submucosa ocupada por lóbulos de glándulas mucosas tubuloalveolares de Brunner (alcalinas).',
    confusions: [
      {
        targetOrganId: 'organ-h3-yeyuno_ileon',
        targetName: 'Yeyuno e Íleon',
        severity: 'alta',
        whyStudentsConfuse: 'Los tres segmentos del intestino delgado tienen vellosidades y criptas de Lieberkühn.',
        decisiveCriteria: [
          { criterion: 'Submucosa', thisOrgan: 'Repleta de glándulas mucosas claras de BRUNNER.', otherOrgan: 'Yeyuno: submucosa vacía con pliegues circulares altos; Íleon: grandes PLACAS DE PEYER linfoides.' },
        ],
        examRule: 'Vellosidades + glándulas mucosas claras debajo de la muscular de la mucosa = DUODENO (100% seguro).',
      },
    ],
  },
  'organ-h3-yeyuno_ileon': {
    organId: 'organ-h3-yeyuno_ileon',
    hito: 3,
    organName: 'Intestino Delgado — Yeyuno e Íleon',
    diagnosticSignature: 'Vellosidades intestinales SIN glándulas de Brunner; el Íleon se identifica de inmediato por las grandes PLACAS DE PEYER linfoides en lámina propia y submucosa.',
    epitheliumOrParenchyma: 'Enterocitos con borde en cepillo, abundantes células caliciformes y células de Paneth eosinófilas en el fondo de criptas.',
    lumenOrArchitecture: 'Pliegues circulares (válvulas conniventes) revestidos de vellosidades largas (yeyuno) o más cortas sobre placas de Peyer (íleon).',
    wallOrStroma: 'Submucosa sin glándulas; agregados foliculares linfoides con centros germinativos (Placas de Peyer) en borde antimesentérico del íleon.',
    confusions: [
      {
        targetOrganId: 'organ-h3-duodeno',
        targetName: 'Duodeno',
        severity: 'alta',
        whyStudentsConfuse: 'Epitelio de vellosidades idéntico.',
        decisiveCriteria: [
          { criterion: 'Contenido submucoso', thisOrgan: 'SIN glándulas de Brunner; presenta Placas de Peyer linfoides (íleon).', otherOrgan: 'CON glándulas mucosas pálidas de Brunner en toda la submucosa.' },
        ],
        examRule: 'Vellosidades + folículos linfoides gigantes en un solo lado = ÍLEON; vellosidades sin Brunner ni Peyer = YEYUNO.',
      },
      {
        targetOrganId: 'organ-h3-apendice',
        targetName: 'Apéndice Cecal',
        severity: 'media',
        whyStudentsConfuse: 'Ambos poseen grandes folículos linfoides con centros germinativos en el intestino.',
        decisiveCriteria: [
          { criterion: 'Vellosidades y distribución linfoide', thisOrgan: 'CON vellosidades intestinales; placas de Peyer solo en un sector de la pared.', otherOrgan: 'SIN vellosidades; anillo completo de folículos linfoides rodeando una luz pequeña.' },
        ],
        examRule: 'Vellosidades + folículos en un lado = ÍLEON; sin vellosidades + anillo linfoide 360° = APÉNDICE.',
      },
    ],
  },
  'organ-h3-colon': {
    organId: 'organ-h3-colon',
    hito: 3,
    organName: 'Intestino Grueso — Colon',
    diagnosticSignature: 'Superficie luminal PLANA (SIN vellosidades) + criptas de Lieberkühn rectas cargadas de células caliciformes + tenias musculares externas.',
    epitheliumOrParenchyma: 'Colonocitos absortivos y altísima densidad de células caliciformes ("tubos de ensayo llenos de burbujas").',
    lumenOrArchitecture: 'Mucosa de borde apical liso sin proyecciones digitiformes.',
    wallOrStroma: 'Submucosa sin glándulas; muscular longitudinal externa agrupada en 3 tenias del colon.',
    confusions: [
      {
        targetOrganId: 'organ-h3-duodeno',
        targetName: 'Intestino Delgado',
        severity: 'alta',
        whyStudentsConfuse: 'Al ver criptas profundas en corte oblicuo pueden parecer vellosidades.',
        decisiveCriteria: [
          { criterion: 'Proyecciones a la luz', thisOrgan: 'Superficie superior PLANA y pareja; cero vellosidades.', otherOrgan: 'Vellosidades libres que se proyectan hacia la luz como dedos.' },
        ],
        examRule: 'Techo luminal plano + criptas rectas repleta de caliciformes = COLON.',
      },
    ],
  },
  'organ-h3-apendice': {
    organId: 'organ-h3-apendice',
    hito: 3,
    organName: 'Apéndice Cecal (Vermiforme)',
    diagnosticSignature: 'Tubo colónico pequeño SIN vellosidades rodeado en sus 360° por un anillo confluente de folículos linfoides secundarios.',
    epitheliumOrParenchyma: 'Mucosa tipo colon (criptas cortas con caliciformes) interrumpida por nódulos linfoides.',
    lumenOrArchitecture: 'Luz estrecha e irregular (a menudo triangular o estrellada) con pared gruesa linfoide.',
    wallOrStroma: 'Anillo circunferencial de GALT que invade submucosa + muscular externa continua (sin tenias).',
    confusions: [
      {
        targetOrganId: 'organ-h3-yeyuno_ileon',
        targetName: 'Íleon (Placas de Peyer)',
        severity: 'alta',
        whyStudentsConfuse: 'Ambos son segmentos intestinales con abundantes nódulos linfoides.',
        decisiveCriteria: [
          { criterion: 'Vellosidades y luz', thisOrgan: 'SIN vellosidades; tubo entero pequeño visible en 4x con anillo linfoide 360°.', otherOrgan: 'CON vellosidades intestinales; luz grande y placas de Peyer solo en un lado.' },
        ],
        examRule: 'Corte completo de tubo pequeño + sin vellosidades + corona completa de folículos linfoides = APÉNDICE.',
      },
    ],
  },
  'organ-h3-conducto-anal': {
    organId: 'organ-h3-conducto-anal',
    hito: 3,
    organName: 'Conducto Anal y Unión Anorrectal',
    diagnosticSignature: 'Transición abrupta (Línea Pectínea) de mucosa colónica con criptas caliciformes → epitelio plano estratificado no queratinizado → piel perianal queratinizada + plexos hemorroidales.',
    epitheliumOrParenchyma: 'Cambio triple en una misma lámina: cilíndrico simple caliciforme → plano estratificado húmedo → queratinizado con anexos.',
    lumenOrArchitecture: 'Columnas anales y válvulas sobre la línea pectínea.',
    wallOrStroma: 'Venas dilatadas (plexo hemorroidal) + esfínter anal interno (músculo liso) y externo (músculo esquelético).',
    confusions: [
      {
        targetOrganId: 'organ-h3-esofago',
        targetName: 'Unión Gastroesofágica',
        severity: 'media',
        whyStudentsConfuse: 'Ambas son uniones abruptas entre epitelio plano estratificado y epitelio cilíndrico simple.',
        decisiveCriteria: [
          { criterion: 'Epitelio cilíndrico contiguo', thisOrgan: 'Criptas colónicas cargadas de CÉLULAS CALICIFORMES + plexo venoso hemorroidal y piel con pelos distalmente.', otherOrgan: 'Mucosa gástrica SIN células caliciformes y con glándulas cardiales.' },
        ],
        examRule: 'Transición directa de criptas con caliciformes a epitelio escamoso + grandes venas submucosas = CONDUCTO ANAL.',
      },
    ],
  },
  'organ-h3-parotida': {
    organId: 'organ-h3-parotida',
    hito: 3,
    organName: 'Glándula Parótida (100% Serosa)',
    diagnosticSignature: '100% ácinos serosos oscuros + abundantes adipocitos intralobulillares + conductos estriados eosinófilos + CERO islotes de Langerhans.',
    epitheliumOrParenchyma: 'Ácinos serosos puros de núcleos redondos basales y gránulos de cimógeno; conductos intercalares y estriados.',
    lumenOrArchitecture: 'Lobulillos separados por tabiques fibrosos con conductos excretores.',
    wallOrStroma: 'Tejido adiposo unilocular característico mezclado entre los ácinos.',
    confusions: [
      {
        targetOrganId: 'organ-h3-pancreas',
        targetName: 'Páncreas',
        severity: 'alta',
        whyStudentsConfuse: 'Ambos son glándulas serosas puras de tinción morada oscura.',
        decisiveCriteria: [
          { criterion: 'Islotes y conductos', thisOrgan: 'SIN islotes de Langerhans; SÍ tiene conductos estriados rosados y muchos adipocitos.', otherOrgan: 'CON islotes pálidos de Langerhans y células centroacinares; SIN conductos estriados.' },
        ],
        examRule: '100% serosa + conductos estriados + adipocitos y cero islotes = PARÓTIDA.',
      },
    ],
  },
  'organ-h3-submandibular': {
    organId: 'organ-h3-submandibular',
    hito: 3,
    organName: 'Glándula Submandibular (Submaxilar)',
    diagnosticSignature: 'Glándula MIXTA de predominio seroso (~80% seroso / 20% mucoso) con típicas SEMILUNAS SEROSAS de von Ebner coronando los túbulos mucosos claros.',
    epitheliumOrParenchyma: 'Ácinos serosos oscuros, túbulos mucosos pálidos con casquetes serosos (semilunas) y conductos estriados muy desarrollados.',
    lumenOrArchitecture: 'Lobulillos heterogéneos "bicolor" (morado predominante con parches claros).',
    wallOrStroma: 'Tabiques conectivos con conductos excretores interlobulillares.',
    confusions: [
      {
        targetOrganId: 'organ-h3-sublingual',
        targetName: 'Glándula Sublingual',
        severity: 'alta',
        whyStudentsConfuse: 'Ambas son salivales mixtas con semilunas serosas.',
        decisiveCriteria: [
          { criterion: 'Proporción seroso/mucoso', thisOrgan: 'Predominio SEROSO (oscuro): la mayoría del campo son ácinos serosos con conductos estriados largos.', otherOrgan: 'Predominio MUCOSO (pálido/espumoso): casi todo el campo es blanco-espumoso y los conductos estriados son escasos.' },
        ],
        examRule: 'Mixta pero mayormente OSCURA (serosa) + muchos conductos estriados = SUBMANDIBULAR.',
      },
    ],
  },
  'organ-h3-sublingual': {
    organId: 'organ-h3-sublingual',
    hito: 3,
    organName: 'Glándula Sublingual (Predominio Mucoso)',
    diagnosticSignature: 'Glándula mixta de claro PREDOMINIO MUCOSO (~80% túbulos pálidos espumosos) con semilunas serosas pequeñas y conductos estriados muy escasos.',
    epitheliumOrParenchyma: 'Túbulos mucosos claros de núcleos basales aplanados coronados por semilunas serosas.',
    lumenOrArchitecture: 'Aspecto panorámico muy pálido y espumoso en 4x.',
    wallOrStroma: 'Tabiques fibrosos con escasos conductos estriados.',
    confusions: [
      {
        targetOrganId: 'organ-h3-submandibular',
        targetName: 'Glándula Submandibular',
        severity: 'alta',
        whyStudentsConfuse: 'Ambas combinan elementos serosos y mucosos.',
        decisiveCriteria: [
          { criterion: 'Color global en 4x', thisOrgan: 'Muy PÁLIDA y espumosa (>75% mucosa).', otherOrgan: 'Predominantemente OSCURA/morada (>75% serosa).' },
        ],
        examRule: 'Salival mixta casi toda pálida/espumosa con pocas semilunas oscuras = SUBLINGUAL.',
      },
    ],
  },
  'organ-h3-higado': {
    organId: 'organ-h3-higado',
    hito: 3,
    organName: 'Hígado (Lobulillo Clásico y Tríada Portal)',
    diagnosticSignature: 'Lobulillos poligonales de cordones radiales de hepatocitos eosinófilos convergiendo en una VENA CENTRAL + TRÍADAS PORTALES en las esquinas.',
    epitheliumOrParenchyma: 'Hepatocitos poliédricos grandes (frecuentemente binucleados) separados por sinusoides con células de Kupffer.',
    lumenOrArchitecture: 'Arquitectura radial en rueda de carreta centrada en la vénula hepática terminal.',
    wallOrStroma: 'Espacios porta (Glisson) con rama de arteria hepática, vena porta y conductillo biliar cúbico.',
    confusions: [
      {
        targetOrganId: 'organ-suprarrenal',
        targetName: 'Corteza Suprarrenal',
        severity: 'media',
        whyStudentsConfuse: 'En 40x los cordones celulares con sinusoides pueden parecerse.',
        decisiveCriteria: [
          { criterion: 'Tríadas y hepatocitos', thisOrgan: 'Tríadas portales (arteria + vena + conducto biliar cúbico) + hepatocitos eosinófilos sin 3 capas corticales.', otherOrgan: 'Espongiocitos espumosos organizados en 3 zonas concéntricas bajo una cápsula.' },
        ],
        examRule: 'Cordones radiales hacia una vena central + tríada portal con conducto biliar = HÍGADO.',
      },
    ],
  },
  'organ-h3-vesicula': {
    organId: 'organ-h3-vesicula',
    hito: 3,
    organName: 'Vesícula Biliar',
    diagnosticSignature: 'Pliegues mucosos irregulares con epitelio cilíndrico simple SIN células caliciformes + SENOS DE ROKITANSKY-ASCHOFF + SIN submucosa ni muscular de la mucosa.',
    epitheliumOrParenchyma: 'Epitelio cilíndrico simple alto uniforme (microvellosidades) sin caliciformes.',
    lumenOrArchitecture: 'Pliegues profundos anastomosados en reposo con invaginaciones diverticulares.',
    wallOrStroma: 'Solo 3 capas: mucosa, capa fibromuscular desordenada y serosa/adventicia (FALTA muscular de la mucosa y submucosa).',
    confusions: [
      {
        targetOrganId: 'organ-h3-duodeno',
        targetName: 'Intestino Delgado',
        severity: 'alta',
        whyStudentsConfuse: 'Los pliegues mucosos altos pueden simular vellosidades intestinales.',
        decisiveCriteria: [
          { criterion: 'Células caliciformes y capas', thisOrgan: 'ZERO células caliciformes, SIN muscular de la mucosa y SIN submucosa.', otherOrgan: 'Abundantes células caliciformes + criptas + muscular de la mucosa + submucosa clara.' },
        ],
        examRule: 'Pliegues tipo vellosidad SIN caliciformes + SIN muscular de la mucosa + senos de Rokitansky-Aschoff = VESÍCULA BILIAR.',
      },
    ],
  },
  'organ-h3-pancreas': {
    organId: 'organ-h3-pancreas',
    hito: 3,
    organName: 'Páncreas (Exocrino y Endocrino)',
    diagnosticSignature: 'Ácinos serosos oscuros con células CENTROACINARES pálidas + ISLOTES DE LANGERHANS claros + ausencia total de conductos estriados.',
    epitheliumOrParenchyma: 'Ácinos serosos piramidales (base basófila, ápice eosinófilo) + islotes endocrinos pálidos.',
    lumenOrArchitecture: 'Lobulillos compactos con islotes esféricos pálidos dispersos.',
    wallOrStroma: 'Sin conductos estriados; conductos intercalares nacen dentro del ácino (células centroacinares).',
    confusions: [
      {
        targetOrganId: 'organ-h3-parotida',
        targetName: 'Glándula Parótida',
        severity: 'alta',
        whyStudentsConfuse: 'Misma tinción serosa pura oscura.',
        decisiveCriteria: [
          { criterion: 'Islotes y centroacinares', thisOrgan: 'SÍ tiene islotes de Langerhans y células centroacinares; NO tiene conductos estriados.', otherOrgan: 'NO tiene islotes ni centroacinares; SÍ tiene conductos estriados y abundantes adipocitos.' },
        ],
        examRule: 'Ácinos serosos + islotes pálidos + cero conductos estriados = PÁNCREAS.',
      },
    ],
  },
  'organ-h3-rinon': {
    organId: 'organ-h3-rinon',
    hito: 3,
    organName: 'Riñón (Corteza, Glomérulo y Túbulos)',
    diagnosticSignature: 'Corpúsculos renales (ovillo glomerular + espacio de Bowman) rodeados de túbulos contorneados proximales (rosados con borde en cepillo) y distales (luz limpia).',
    epitheliumOrParenchyma: 'Glomérulos fenestrados + TCP (epitelio cúbico eosinófilo alto, luz sucia) + TCD (cúbico más pálido, luz nítida, mácula densa).',
    lumenOrArchitecture: 'Corteza laberíntica con glomérulos y rayos medulares; médula estriada con asas de Henle y conductos colectores.',
    wallOrStroma: 'Intersticio escaso muy vascularizado (capilares peritubulares y vasos rectos).',
    confusions: [
      {
        targetOrganId: 'organ-h4-testiculo',
        targetName: 'Testículo (Médula Renal vs. Túbulos)',
        severity: 'media',
        whyStudentsConfuse: 'Múltiples cortes transversales tubulares empaquetados.',
        decisiveCriteria: [
          { criterion: 'Epitelio y glomérulos', thisOrgan: 'Epitelio simple (cúbico/plano) en túbulos + presencia de CORPÚSCULOS RENALES en la corteza.', otherOrgan: 'Epitelio seminífero estratificado complejo con espermatozoides y células de Leydig.' },
        ],
        examRule: 'Corpúsculos de Malpighi (ovillo capilar dentro de cápsula de Bowman) = RIÑÓN inconfundible.',
      },
    ],
  },
  'organ-h3-ureter': {
    organId: 'organ-h3-ureter',
    hito: 3,
    organName: 'Uréter',
    diagnosticSignature: 'Luz ESTRELLADA simétrica + UROTELIO uniforme (4–5 capas) + CERO glándulas + muscular lisa invertida (longitudinal interna y circular externa).',
    epitheliumOrParenchyma: 'Urotelio (epitelio de transición) con células en paraguas apicales.',
    lumenOrArchitecture: 'Corte transversal tubular pequeño con luz estrellada limpia de 4–6 pliegues.',
    wallOrStroma: 'Lámina propia conectiva sin vasos eréctiles + 2 capas musculares lisas (3 en tercio distal) + adventicia adiposa.',
    confusions: [
      {
        targetOrganId: 'organ-h3-uretra',
        targetName: 'Uretra',
        severity: 'alta',
        whyStudentsConfuse: 'Ambos son tubos excretores urinarios de calibre parecido.',
        decisiveCriteria: [
          { criterion: 'Luz y glándulas', thisOrgan: 'Luz estrellada simétrica; CERO glándulas en toda la pared.', otherOrgan: 'Luz en hendidura/media luna con lagunas y glándulas mucosas de Littré/Skene.' },
          { criterion: 'Epitelio y vascularización', thisOrgan: 'Urotelio uniforme; lámina propia sin plexo esponjoso.', otherOrgan: 'Epitelio cilíndrico estratificado o escamoso + plexo venoso esponjoso + esfínter estriado distal.' },
        ],
        examRule: 'Estrella simétrica + urotelio puro + cero glándulas + muscular lisa invertida = URÉTER.',
      },
      {
        targetOrganId: 'organ-h4-deferente',
        targetName: 'Conducto Deferente',
        severity: 'alta',
        whyStudentsConfuse: 'Ambos son tubos de pared muscular gruesa y luz pequeña estrellada.',
        decisiveCriteria: [
          { criterion: 'Epitelio y pared muscular', thisOrgan: 'Urotelio sin estereocilios; pared muscular moderada (2 capas principales).', otherOrgan: 'Epitelio cilíndrico pseudoestratificado con ESTEREOCILIOS + pared muscular colosal de 3 capas (long-circ-long).' },
        ],
        examRule: 'Urotelio sin estereocilios + luz estrellada moderada = URÉTER; estereocilios + pared muscular monstruosa = DEFERENTE.',
      },
    ],
  },
  'organ-h3-vejiga': {
    organId: 'organ-h3-vejiga',
    hito: 3,
    organName: 'Vejiga Urinaria (Urotelio y Detrusor)',
    diagnosticSignature: 'UROTELIO grueso (6–8 capas) rematado por CÉLULAS EN PARAGUAS globosas binucleadas + MÚSCULO DETRUSOR en 3 haces gruesos entrelazados (plexiforme).',
    epitheliumOrParenchyma: 'Urotelio con células basales, intermedias en raqueta y superficiales en paraguas/sombrilla con placa apical de uroplaquinas.',
    lumenOrArchitecture: 'Pliegues mucosos anchos sin glándulas ni muscular de la mucosa continua.',
    wallOrStroma: 'Músculo liso detrusor potentísimo con haces cortados longitudinal, oblicua y transversalmente a la vez.',
    confusions: [
      {
        targetOrganId: 'organ-h3-esofago',
        targetName: 'Esófago',
        severity: 'alta',
        whyStudentsConfuse: 'El epitelio de 6–8 capas de la vejiga relajada imita en 4x al epitelio plano estratificado del esófago.',
        decisiveCriteria: [
          { criterion: 'Fila apical en 40x', thisOrgan: 'Células en PARAGUAS globosas/abombadas (frecuentemente binucleadas) con cutícula eosinófila.', otherOrgan: 'Células ESCAMOSAS totalmente planas con núcleos horizontales.' },
          { criterion: 'Glándulas y músculo', thisOrgan: 'SIN glándulas submucosas; músculo detrusor entrelazado en haces revueltos.', otherOrgan: 'CON glándulas mucosas esofágicas + muscular de la mucosa + 2 capas externas ordenadas.' },
        ],
        examRule: 'Células globosas en paraguas en la luz + detrusor plexiforme + sin glándulas = VEJIGA URINARIA.',
      },
      {
        targetOrganId: 'organ-h3-ureter',
        targetName: 'Uréter',
        severity: 'media',
        whyStudentsConfuse: 'Ambos poseen urotelio (epitelio de transición).',
        decisiveCriteria: [
          { criterion: 'Espesor y muscular', thisOrgan: 'Pared muy gruesa con detrusor en haces gruesos entremezclados en todas direcciones; urotelio de 6–8 capas.', otherOrgan: 'Tubo pequeño completo de luz estrellada con 2 capas musculares ordenadas; urotelio de 4–5 capas.' },
        ],
        examRule: 'Músculo liso grueso desordenado (detrusor) + urotelio de 6–8 capas = VEJIGA.',
      },
    ],
  },
  'organ-h3-uretra': {
    organId: 'organ-h3-uretra',
    hito: 3,
    organName: 'Uretra (Mucosa Uretral y Glándulas de Littré)',
    diagnosticSignature: 'Luz irregular en hendidura/media luna + epitelio cilíndrico estratificado o escamoso + GLÁNDULAS MUCOSAS DE LITTRÉ + plexo venoso esponjoso.',
    epitheliumOrParenchyma: 'Variable por segmento: urotelio proximal → cilíndrico estratificado/pseudoestratificado medio → plano estratificado distal.',
    lumenOrArchitecture: 'Luz asimétrica con lagunas de Morgagni y desembocaduras glandulares.',
    wallOrStroma: 'Lámina propia fibroelástica con plexo venoso eréctil (cuerpo esponjoso) + músculo liso y esfínter estriado periférico.',
    confusions: [
      {
        targetOrganId: 'organ-h3-ureter',
        targetName: 'Uréter',
        severity: 'alta',
        whyStudentsConfuse: 'Ambos son conductos urinarios con pliegues mucosos.',
        decisiveCriteria: [
          { criterion: 'Glándulas y plexo venoso', thisOrgan: 'Glándulas mucosas de LITTRÉ/Skene + abundantes senos venosos esponjosos.', otherOrgan: 'CERO glándulas y lámina propia sin senos venosos eréctiles.' },
          { criterion: 'Epitelio y músculo', thisOrgan: 'Epitelio cilíndrico estratificado o escamoso + esfínter estriado periférico.', otherOrgan: 'Urotelio puro + solo músculo liso.' },
        ],
        examRule: 'Glándulas mucosas claras (Littré) + senos venosos esponjosos + epitelio no urotelial = URETRA.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // HITO 4 — REPRODUCTOR FEMENINO, MASCULINO Y TEGUMENTARIO (14 ÓRGANOS)
  // ═══════════════════════════════════════════════════════════════════════════
  'organ-h4-ovario': {
    organId: 'organ-h4-ovario',
    hito: 4,
    organName: 'Ovario',
    diagnosticSignature: 'Epitelio germinativo cúbico simple + túnica albugínea + corteza repleta de FOLÍCULOS OVÁRICOS en distintos estadios (primordiales a Graaf) y cuerpo lúteo.',
    epitheliumOrParenchyma: 'Folículos con ovocito central, células de la granulosa, zona pelúcida eosinófila y tecas.',
    lumenOrArchitecture: 'Corteza celular densa (estroma en remolino) y médula central fibrovascular laxa.',
    wallOrStroma: 'Estroma cortical fusiforme denso ("en espiral") sin glándulas exocrinas.',
    confusions: [
      {
        targetOrganId: 'organ-tiroides',
        targetName: 'Tiroides (Folículos)',
        severity: 'media',
        whyStudentsConfuse: 'Los folículos antrales rellenos de líquido folicular pueden recordar folículos tiroideos.',
        decisiveCriteria: [
          { criterion: 'Ovocito y pared', thisOrgan: 'Pared estratificada de granulosa + OVOCITO visible (cúmulo oóforo) + folículos primordiales bajo la cápsula.', otherOrgan: 'Epitelio cúbico de 1 sola capa + coloide homogéneo sin ovocito.' },
        ],
        examRule: 'Folículos con múltiples capas de granulosa + ovocito + estroma cortical en remolino = OVARIO.',
      },
    ],
  },
  'organ-h4-trompa': {
    organId: 'organ-h4-trompa',
    hito: 4,
    organName: 'Trompa Uterina',
    diagnosticSignature: 'Pliegues mucosos RAMIFICADOS en laberinto ("encaje arborescente") tapizados por epitelio cilíndrico simple ciliado + células en tachuela.',
    epitheliumOrParenchyma: 'Epitelio cilíndrico simple con células ciliadas y células secretoras intercalares.',
    lumenOrArchitecture: 'Luz laberíntica casi ocupada por pliegues primarios, secundarios y terciarios.',
    wallOrStroma: 'Sin submucosa ni muscular de la mucosa; capa muscular lisa (circular interna y longitudinal externa) + serosa.',
    confusions: [
      {
        targetOrganId: 'organ-h3-ureter',
        targetName: 'Uréter / Vesícula Seminal',
        severity: 'alta',
        whyStudentsConfuse: 'Todos son tubos musculares con mucosa plegada.',
        decisiveCriteria: [
          { criterion: 'Epitelio y pliegues', thisOrgan: 'Pliegues arborizados libres con CILIOS en epitelio cilíndrico simple.', otherOrgan: 'Uréter: luz en estrella con urotelio; Vesícula seminal: pliegues fusionados en panal con lipofuscina sin cilios.' },
        ],
        examRule: 'Laberinto arborescente de pliegues libres + epitelio cilíndrico simple CILIADO = TROMPA UTERINA.',
      },
    ],
  },
  'organ-h4-utero': {
    organId: 'organ-h4-utero',
    hito: 4,
    organName: 'Útero (Endometrio y Miometrio)',
    diagnosticSignature: 'Endometrio (capa funcional con glándulas tubulares y arterias espirales + capa basal) apoyado directamente sobre un MIOMETRIO masivo sin submucosa.',
    epitheliumOrParenchyma: 'Epitelio cilíndrico simple superficial + glándulas endometriales rectas (proliferativa) o tortuosas en serrucho (secretora).',
    lumenOrArchitecture: 'Estroma endometrial muy celular basófilo (células estromales) sobre pared muscular gigantesca.',
    wallOrStroma: 'Miometrio en 3–4 estratos entrelazados con estrato vascular intermedio; SIN submucosa.',
    confusions: [
      {
        targetOrganId: 'organ-h3-estomago',
        targetName: 'Estómago / Colon',
        severity: 'media',
        whyStudentsConfuse: 'Glándulas tubulares rectas bajo epitelio cilíndrico simple.',
        decisiveCriteria: [
          { criterion: 'Estroma y miometrio', thisOrgan: 'Estroma endometrial densísimo + arterias espirales + miometrio gigante sin muscular de la mucosa ni submucosa.', otherOrgan: 'Tubo digestivo tiene muscular de la mucosa, submucosa clara y células parietales/caliciformes.' },
        ],
        examRule: 'Glándulas tubulares en estroma celular denso apoyadas directo sobre músculo liso gigantesco (sin submucosa) = ÚTERO.',
      },
    ],
  },
  'organ-h4-cervix_vagina': {
    organId: 'organ-h4-cervix_vagina',
    hito: 4,
    organName: 'Cérvix y Vagina',
    diagnosticSignature: 'Cérvix: unión escamocolumnar (exocérvix plano estratificado ↔ endocérvix mucoso alto con quistes de Naboth). Vagina: epitelio plano estratificado rico en glucógeno SIN glándulas.',
    epitheliumOrParenchyma: 'Epitelio plano estratificado no queratinizado de células claras (glucógeno) + epitelio cilíndrico simple mucosecretor en endocérvix.',
    lumenOrArchitecture: 'Zona de transformación abrupta en cérvix; pliegues vaginales sin glándulas ni muscular de la mucosa.',
    wallOrStroma: 'Estroma cervical fibroso denso (85% colágeno); pared vaginal fibromuscular con abundante plexo venoso.',
    confusions: [
      {
        targetOrganId: 'organ-h3-esofago',
        targetName: 'Esófago',
        severity: 'alta',
        whyStudentsConfuse: 'Vagina y esófago comparten un epitelio plano estratificado no queratinizado idéntico.',
        decisiveCriteria: [
          { criterion: 'Glándulas y muscular de la mucosa', thisOrgan: 'Vagina: CERO glándulas en la pared y SIN muscular de la mucosa; células epiteliales muy claras ("vacías" por glucógeno).', otherOrgan: 'Esófago: CON muscular de la mucosa gruesa y glándulas mucosas en la submucosa.' },
        ],
        examRule: 'Epitelio escamoso húmedo claro SIN glándulas ni muscular de la mucosa = VAGINA; con transición a glándulas mucosas altas = CÉRVIX.',
      },
    ],
  },
  'organ-h4-placenta': {
    organId: 'organ-h4-placenta',
    hito: 4,
    organName: 'Placenta',
    diagnosticSignature: 'Múltiples cortes transversales de VELLOSIDADES CORIÓNICAS (eje mesenquimatoso con capilares fetales) revestidas por sincitiotrofoblasto multinucleado flotando en sangre materna.',
    epitheliumOrParenchyma: 'Sincitiotrofoblasto externo con nudos sincitiales + citotrofoblasto (prominente en 1.er trimestre) + células de Hofbauer.',
    lumenOrArchitecture: 'Islotes ramificados rodeados por espacio intervelloso lleno de eritrocitos maternos.',
    wallOrStroma: 'Mesénquima velloso con capilares fetales y depósitos de fibrinoide.',
    confusions: [
      {
        targetOrganId: 'organ-h4-trompa',
        targetName: 'Trompa Uterina',
        severity: 'media',
        whyStudentsConfuse: 'Múltiples proyecciones ramificadas en sección transversal.',
        decisiveCriteria: [
          { criterion: 'Revestimiento y espacio', thisOrgan: 'Islotes aislados cubiertos por SINCITIOTROFOBLASTO multinucleado (sin límites celulares) rodeados de sangre materna.', otherOrgan: 'Pliegues unidos a una pared muscular tubular con epitelio cilíndrico ciliado.' },
        ],
        examRule: 'Islotes flotantes con borde multinucleado oscuro (sincitiotrofoblasto) y capilares internos = PLACENTA.',
      },
    ],
  },
  'organ-h4-mama': {
    organId: 'organ-h4-mama',
    hito: 4,
    organName: 'Glándula Mamaria',
    diagnosticSignature: 'Lobulillos de conductillos/alvéolos con doble capa celular (epitelial + mioepitelial) inmersos en tejido conectivo intralobulillar laxo y abundante estroma fibroadiposo interlobulillar.',
    epitheliumOrParenchyma: 'Epitelio cúbico/cilíndrico sobre células mioepiteliales; en lactancia, alvéolos dilatados con gotas lipídicas.',
    lumenOrArchitecture: 'Islotes glandulares bien separados por gruesos tabiques de colágeno denso y tejido adiposo.',
    wallOrStroma: 'Contraste clásico entre estroma intralobulillar laxo y estroma interlobulillar fibroso denso.',
    confusions: [
      {
        targetOrganId: 'organ-tiroides',
        targetName: 'Tiroides (vs. Mama Lactante)',
        severity: 'alta',
        whyStudentsConfuse: 'Los alvéolos dilatados con secreción en mama lactante simulan folículos tiroideos.',
        decisiveCriteria: [
          { criterion: 'Conductos y secreción', thisOrgan: 'Presencia de CONDUCTOS GALACTÓFOROS excretores + vacuolas claras lipídicas en la secreción apocrina.', otherOrgan: 'Sin conductos excretores; coloide homogéneo sin gotas de grasa.' },
        ],
        examRule: 'Alvéolos/conductillos con estroma laxo intralobulillar + conductos excretores + grasa interlobulillar = GLÁNDULA MAMARIA.',
      },
    ],
  },
  'organ-h4-testiculo': {
    organId: 'organ-h4-testiculo',
    hito: 4,
    organName: 'Testículo',
    diagnosticSignature: 'Túbulos seminíferos tapizados por epitelio estratificado complejo (espermatogonias → espermatocitos → espermátides/espermatozoides + Sertoli) y células intersticiales de Leydig eosinófilas.',
    epitheliumOrParenchyma: 'Epitelio seminífero con figuras meióticas evidentes y colas de espermatozoides hacia la luz.',
    lumenOrArchitecture: 'Túbulos contorneados muy empaquetados bajo una gruesa túnica albugínea blanca.',
    wallOrStroma: 'Células mioides peritubulares + nidos de células de Leydig rosadas (testosterona) en los triángulos intersticiales.',
    confusions: [
      {
        targetOrganId: 'organ-h4-epididimo',
        targetName: 'Epidídimo',
        severity: 'alta',
        whyStudentsConfuse: 'Ambos muestran cortes tubulares llenos de espermatozoides en la luz.',
        decisiveCriteria: [
          { criterion: 'Epitelio tubular', thisOrgan: 'Epitelio seminífero ESTRATIFICADO complejo (5–6 hileras de células en meiosis) SIN estereocilios.', otherOrgan: 'Epitelio cilíndrico PSEUDOESTRATIFICADO uniforme alto CON largos ESTEREOCILIOS en penacho.' },
        ],
        examRule: 'Múltiples etapas de meiosis en la pared + células de Leydig entre túbulos = TESTÍCULO.',
      },
    ],
  },
  'organ-h4-epididimo': {
    organId: 'organ-h4-epididimo',
    hito: 4,
    organName: 'Epidídimo',
    diagnosticSignature: 'Túbulos de contorno uniforme revestidos por epitelio cilíndrico pseudoestratificado alto con largos ESTEREOCILIOS y luz repleta de masas de espermatozoides.',
    epitheliumOrParenchyma: 'Células principales altas con penachos de estereocilios + células basales redondas pequeñas.',
    lumenOrArchitecture: 'Conducto único muy enrollado dando cortes circulares regulares con músculo liso circular fino.',
    wallOrStroma: '1–3 capas delgadas de músculo liso circular alrededor de cada corte tubular.',
    confusions: [
      {
        targetOrganId: 'organ-h4-testiculo',
        targetName: 'Testículo',
        severity: 'alta',
        whyStudentsConfuse: 'Ambos contienen abundantes espermatozoides en el lumen.',
        decisiveCriteria: [
          { criterion: 'Pared del túbulo', thisOrgan: 'Epitelio pseudoestratificado liso de altura pareja con ESTEREOCILIOS largos.', otherOrgan: 'Epitelio seminífero estratificado desordenado con espermatocitos en meiosis.' },
        ],
        examRule: 'Estereocilios largos en cepillo + luz llena de espermatozoides + pared muscular delgada = EPIDÍDIMO.',
      },
    ],
  },
  'organ-h4-deferente': {
    organId: 'organ-h4-deferente',
    hito: 4,
    organName: 'Conducto Deferente',
    diagnosticSignature: 'Luz pequeña festoneada con epitelio pseudoestratificado con ESTEREOCILIOS rodeada por una pared muscular lisa COLOSAL de 3 capas (longitudinal interna, circular media, longitudinal externa).',
    epitheliumOrParenchyma: 'Epitelio cilíndrico pseudoestratificado con estereocilios sobre lámina propia elástica.',
    lumenOrArchitecture: 'La relación espesor-pared / diámetro-luz es la mayor de todos los conductos del cuerpo.',
    wallOrStroma: '3 capas musculares lisas gruesísimas en el cordón espermático.',
    confusions: [
      {
        targetOrganId: 'organ-h3-ureter',
        targetName: 'Uréter',
        severity: 'alta',
        whyStudentsConfuse: 'Ambos son conductos musculares estrechos de luz estrellada.',
        decisiveCriteria: [
          { criterion: 'Epitelio y muscular', thisOrgan: 'Epitelio pseudoestratificado con ESTEREOCILIOS + pared muscular descomunal de 3 capas.', otherOrgan: 'UROTELIO (células en paraguas) sin estereocilios + muscular mucho más fina de 2 capas.' },
        ],
        examRule: 'Pared muscular gigantesca de 3 capas + luz minúscula con estereocilios = CONDUCTO DEFERENTE.',
      },
    ],
  },
  'organ-h4-vesicula_seminal': {
    organId: 'organ-h4-vesicula_seminal',
    hito: 4,
    organName: 'Vesícula Seminal',
    diagnosticSignature: 'Pliegues mucosos primarios, secundarios y terciarios que se ANASTOMOSAN formando un "panal de abeja" + epitelio con pigmento pardo de lipofuscina + pared muscular externa de 2 capas.',
    epitheliumOrParenchyma: 'Epitelio cilíndrico simple o pseudoestratificado (células cilíndricas + basales) con gránulos de lipofuscina.',
    lumenOrArchitecture: 'Cavidad única dividida en criptas intercomunicadas por crestas finísimas.',
    wallOrStroma: 'Capa muscular lisa externa en 2 estratos (circular interna y longitudinal externa).',
    confusions: [
      {
        targetOrganId: 'organ-h4-prostata',
        targetName: 'Próstata',
        severity: 'alta',
        whyStudentsConfuse: 'Ambas son glándulas sexuales accesorias masculinas de mucosa plegada.',
        decisiveCriteria: [
          { criterion: 'Estroma y concreciones', thisOrgan: 'Pliegues finísimos en encaje/panal sin estroma muscular entre pliegues ni cuerpos amiláceos.', otherOrgan: 'Alvéolos separados por grueso estroma fibromuscular + CUERPOS AMILÁCEOS laminados.' },
        ],
        examRule: 'Encaje anastomosado en panal de abeja + pared muscular externa = VESÍCULA SEMINAL.',
      },
    ],
  },
  'organ-h4-prostata': {
    organId: 'organ-h4-prostata',
    hito: 4,
    organName: 'Próstata',
    diagnosticSignature: 'Glándulas tubuloalveolares con pliegues papilares inmersas en abundante ESTROMA FIBROMUSCULAR + concreciones eosinófilas laminadas (CUERPOS AMILÁCEOS).',
    epitheliumOrParenchyma: 'Epitelio cilíndrico simple/pseudoestratificado sobre células basales.',
    lumenOrArchitecture: 'Alvéolos de tamaño variable con cuerpos amiláceos concéntricos en la luz.',
    wallOrStroma: 'Haces gruesos de músculo liso y colágeno rodeando cada glándula.',
    confusions: [
      {
        targetOrganId: 'organ-h4-vesicula_seminal',
        targetName: 'Vesícula Seminal',
        severity: 'alta',
        whyStudentsConfuse: 'Ambas muestran epitelio secretor plegado masculino.',
        decisiveCriteria: [
          { criterion: 'Cuerpos amiláceos y estroma', thisOrgan: 'Cuerpos amiláceos laminados + músculo liso íntimamente mezclado entre los alvéolos.', otherOrgan: 'Sin cuerpos amiláceos; panal de abeja dentro de una pared muscular periférica.' },
        ],
        examRule: 'Cuerpos amiláceos + músculo liso entre las glándulas = PRÓSTATA.',
      },
    ],
  },
  'organ-h4-pene': {
    organId: 'organ-h4-pene',
    hito: 4,
    organName: 'Pene (Tejido Eréctil y Uretra Esponjosa)',
    diagnosticSignature: '3 cilindros eréctiles de espacios vasculares cavernosos (2 cuerpos cavernosos dorsales + 1 cuerpo esponjoso ventral atravesado por la uretra) envueltos por gruesa túnica albugínea.',
    epitheliumOrParenchyma: 'Sinusoides eréctiles revestidos por endotelio separados por trabéculas fibromusculares + uretra esponjosa con glándulas de Littré.',
    lumenOrArchitecture: 'Corte transversal simétrico con arterias profundas helicinas y piel delgada externa.',
    wallOrStroma: 'Túnica albugínea colágena densísima rodeando los cuerpos cavernosos.',
    confusions: [
      {
        targetOrganId: 'organ-h3-uretra',
        targetName: 'Uretra Femenina',
        severity: 'media',
        whyStudentsConfuse: 'Ambas exhiben luz uretral rodeada de espacios venosos.',
        decisiveCriteria: [
          { criterion: 'Cuerpos cavernosos y albugínea', thisOrgan: 'Incluye los 2 grandes cuerpos cavernosos dorsales envueltos por gruesa túnica albugínea y piel peneana externa.', otherOrgan: 'Tubo uretral aislado con plexo venoso submucoso y esfínter estriado sin cuerpos cavernosos.' },
        ],
        examRule: '3 masas cavernosas vasculares + túnica albugínea gruesa + uretra ventral = PENE.',
      },
    ],
  },
  'organ-h4-piel_gruesa': {
    organId: 'organ-h4-piel_gruesa',
    hito: 4,
    organName: 'Piel Gruesa',
    diagnosticSignature: '5 estratos epidérmicos completos (incluye ESTRATO LÚCIDO y córneo gigantesco) + papilas dérmicas altas + CERO folículos pilosos ni glándulas sebáceas.',
    epitheliumOrParenchyma: 'Epitelio plano estratificado queratinizado gruesísimo (basal, espinoso, granuloso, lúcido, córneo).',
    lumenOrArchitecture: 'Crestas epidérmicas profundas interdigitadas con papilas dérmicas ricas en corpúsculos de Meissner.',
    wallOrStroma: 'Dermis papilar laxa, dermis reticular densa e hipodermis con glándulas sudoríparas ecrinas y corpúsculos de Pacini.',
    confusions: [
      {
        targetOrganId: 'organ-h4-piel_delgada',
        targetName: 'Piel Delgada',
        severity: 'alta',
        whyStudentsConfuse: 'Ambas tienen epidermis queratinizada y dermis.',
        decisiveCriteria: [
          { criterion: 'Estrato lúcido y pelos', thisOrgan: 'CON estrato lúcido y córneo enorme; SIN pelos ni glándulas sebáceas.', otherOrgan: 'SIN estrato lúcido; CON folículos pilosos, glándulas sebáceas y músculo erector.' },
        ],
        examRule: 'Estrato córneo monumental + estrato lúcido + cero pelos = PIEL GRUESA.',
      },
    ],
  },
  'organ-h4-piel_delgada': {
    organId: 'organ-h4-piel_delgada',
    hito: 4,
    organName: 'Piel Delgada y Anexos Cutáneos',
    diagnosticSignature: 'Epidermis queratinizada de 4 estratos (SIN estrato lúcido) + FOLÍCULOS PILOSOS + GLÁNDULAS SEBÁCEAS espumosas + músculo erector del pelo.',
    epitheliumOrParenchyma: 'Epitelio plano estratificado queratinizado delgado; anexos pilosebáceos en dermis.',
    lumenOrArchitecture: 'Estrato córneo fino descamativo y uniones dermoepidérmicas suaves.',
    wallOrStroma: 'Dermis con folículos pilosos, glándulas sebáceas holocrinas claras y glándulas sudoríparas.',
    confusions: [
      {
        targetOrganId: 'organ-h4-piel_gruesa',
        targetName: 'Piel Gruesa',
        severity: 'alta',
        whyStudentsConfuse: 'Si la epidermis está un poco gruesa en corte oblicuo puede engañar.',
        decisiveCriteria: [
          { criterion: 'Anexos', thisOrgan: 'Presencia de al menos un folículo piloso o glándula sebácea = piel delgada.', otherOrgan: 'Ausencia total de pelos y glándulas sebáceas.' },
        ],
        examRule: 'Cualquier corte de piel con folículos pilosos o glándulas sebáceas = PIEL DELGADA.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // HITO 5 — SISTEMA NERVIOSO, OJO Y OÍDO/SENTIDOS (12 ÓRGANOS)
  // ═══════════════════════════════════════════════════════════════════════════
  'organ-h5-cerebro': {
    organId: 'organ-h5-cerebro',
    hito: 5,
    organName: 'Corteza Cerebral (Cerebro)',
    diagnosticSignature: '6 capas corticales graduales (isocórtex) dominadas por CÉLULAS PIRAMIDALES triangulares con dendrita apical dirigida a la piamadre.',
    epitheliumOrParenchyma: 'Neuronas piramidales (capas III y V, gigantes de Betz), estrelladas/granulares y neuroglía sobre neuropilo rosado.',
    lumenOrArchitecture: 'Sustancia gris periférica gradual sobre sustancia blanca central con fibras mielínicas.',
    wallOrStroma: 'Piamadre vascularizada superficial; ausencia de capa granulosa densísima en banda neta.',
    confusions: [
      {
        targetOrganId: 'organ-h5-cerebelo',
        targetName: 'Cerebelo',
        severity: 'alta',
        whyStudentsConfuse: 'Ambos tienen corteza gris plegada sobre sustancia blanca.',
        decisiveCriteria: [
          { criterion: 'Capas y neurona clave', thisOrgan: '6 capas graduales con neuronas PIRAMIDALES triangulares.', otherOrgan: '3 capas ultra definidas con fila única de células de PURKINJE entre molecular rosa y granulosa morada densísima.' },
        ],
        examRule: '6 capas suaves con pirámides = CEREBRO; 3 capas bruscas con fila de Purkinje = CEREBELO.',
      },
    ],
  },
  'organ-h5-cerebelo': {
    organId: 'organ-h5-cerebelo',
    hito: 5,
    organName: 'Cerebelo',
    diagnosticSignature: 'Laminillas (folias) de 3 capas tajantes: Molecular rosa pálida → fila única de CÉLULAS DE PURKINJE gigantes → Granulosa morada intensísima.',
    epitheliumOrParenchyma: 'Células de Purkinje piriformes con árbol dendrítico hacia la molecular; millones de células granulares pequeñas.',
    lumenOrArchitecture: 'Árbol de la vida: eje central de sustancia blanca rodeado por las 3 capas corticales.',
    wallOrStroma: 'Neuropilo denso en capa molecular y glomérulos cerebelosos eosinófilos en capa granulosa.',
    confusions: [
      {
        targetOrganId: 'organ-h5-cerebro',
        targetName: 'Corteza Cerebral',
        severity: 'alta',
        whyStudentsConfuse: 'Ambos son corteza del SNC.',
        decisiveCriteria: [
          { criterion: 'Contraste de capas', thisOrgan: 'Frontera tajante entre capa molecular pálida y capa granulosa morada saturada con células de Purkinje en la línea.', otherOrgan: 'Transición difusa en 6 capas sin capa granulosa hiperbasófila compacta.' },
        ],
        examRule: 'Banda rosa + monocapa de células gigantes de Purkinje + banda morada densísima = CEREBELO.',
      },
    ],
  },
  'organ-h5-medula': {
    organId: 'organ-h5-medula',
    hito: 5,
    organName: 'Médula Espinal',
    diagnosticSignature: 'Sustancia GRIS CENTRAL en forma de H / mariposa (con grandes motoneuronas multipolares en astas anteriores) rodeada por sustancia BLANCA periférica y conducto ependimario central.',
    epitheliumOrParenchyma: 'Motoneuronas alfa gigantes con grumos de Nissl basófilos en astas ventrales; epitelio ependimario en el conducto central.',
    lumenOrArchitecture: 'Inversión topográfica respecto al encéfalo: blanca afuera, gris en H adentro.',
    wallOrStroma: 'Cordones blancos periféricos con axones mielínicos en corte transversal y fisura mediana anterior profunda.',
    confusions: [
      {
        targetOrganId: 'organ-h5-ganglio',
        targetName: 'Ganglio Espinal (en 40x)',
        severity: 'media',
        whyStudentsConfuse: 'En 40x las motoneuronas del asta anterior son somas enormes con nucléolo prominente igual que las neuronas ganglionares.',
        decisiveCriteria: [
          { criterion: 'Forma del soma y entorno', thisOrgan: 'Neuronas MULTIPOLARES estrelladas rodeadas de neuropilo rosado (SIN corona de células satélite).', otherOrgan: 'Neuronas PSEUDOUNIPOLARES redondas abrazadas por una corona nítida de células satélite.' },
        ],
        examRule: 'Gris central en H + blanca afuera + motoneuronas estrelladas en neuropilo = MÉDULA ESPINAL.',
      },
    ],
  },
  'organ-h5-plexo_coroideo': {
    organId: 'organ-h5-plexo_coroideo',
    hito: 5,
    organName: 'Plexo Coroideo, Epéndimo e Hipocampo',
    diagnosticSignature: 'Penachos papilares frondosos revestidos por epitelio cúbico simple (epéndimo modificado) sobre un eje capilar fenestrado productor de LCR.',
    epitheliumOrParenchyma: 'Células epiteliales coroideas cúbicas con microvellosidades apicales y uniones estrechas (barrera hemato-LCR).',
    lumenOrArchitecture: 'Vellosidades tortuosas proyectadas dentro de la luz ventricular.',
    wallOrStroma: 'Eje conjuntivo pial muy vascularizado con capilares dilatados.',
    confusions: [
      {
        targetOrganId: 'organ-h4-placenta',
        targetName: 'Vellosidades Placentarias',
        severity: 'media',
        whyStudentsConfuse: 'Ambos forman árboles vellosos vascularizados flotando en un espacio.',
        decisiveCriteria: [
          { criterion: 'Epitelio de cubierta', thisOrgan: 'Epitelio CÚBICO SIMPLE de células individuales bien delimitadas (núcleos redondos en collar) sin sangre en el espacio ventricular.', otherOrgan: 'Sincitiotrofoblasto multinucleado sin bordes celulares inmerso en sangre materna.' },
        ],
        examRule: 'Vellosidades de epitelio cúbico simple en collar con capilares centrales dentro de un ventrículo = PLEXO COROIDEO.',
      },
    ],
  },
  'organ-h5-ganglio': {
    organId: 'organ-h5-ganglio',
    hito: 5,
    organName: 'Ganglio Espinal (Raíz Dorsal)',
    diagnosticSignature: 'Grandes somas neuronales REDONDOS pseudounipolares (núcleo central en "ojo de búho") rodeados por una corona completa de CÉLULAS SATÉLITE y encapsulados en tejido conectivo.',
    epitheliumOrParenchyma: 'Neuronas sensitivas pseudounipolares grandes con cuerpos de Nissl + células satélite aplanadas en anillo.',
    lumenOrArchitecture: 'Nidos de somas neuronales agrupados en la periferia atravesados por fascículos de fibras mielínicas.',
    wallOrStroma: 'Cápsula fibrosa externa continua con el epineuro.',
    confusions: [
      {
        targetOrganId: 'organ-h5-medula',
        targetName: 'Asta Anterior de Médula Espinal',
        severity: 'alta',
        whyStudentsConfuse: 'Ambos contienen somas neuronales enormes con nucléolo muy visible.',
        decisiveCriteria: [
          { criterion: 'Células satélite y forma', thisOrgan: 'Somas REDONDOS lisos rodeados por un anillo completo de células satélite + fascículos nerviosos periféricos.', otherOrgan: 'Somas ESTRELLADOS multipolares inmersos en neuropilo sin cápsula de células satélite.' },
        ],
        examRule: 'Somas redondos gigantes en ojo de búho + collar perfecto de células satélite = GANGLIO ESPINAL.',
      },
    ],
  },
  'organ-h5-nervio': {
    organId: 'organ-h5-nervio',
    hito: 5,
    organName: 'Nervio Periférico y Nervio Óptico',
    diagnosticSignature: 'Fascículos nerviosos envueltos en epineuro, PERINEURO laminar y endoneuro; en corte transversal cada fibra muestra un punto central (axón) dentro de un halo claro (mielina disuelta).',
    epitheliumOrParenchyma: 'Axones mielínicos con vaina de Schwann (halos claros redondeados) y núcleos de células de Schwann.',
    lumenOrArchitecture: 'Aspecto ondulado en corte longitudinal; aspecto en "anillos espumosos con punto central" en corte transversal.',
    wallOrStroma: '3 envolturas conectivas concéntricas: Epineuro (externo), Perineuro (fascicular) y Endoneuro (intrafascicular).',
    confusions: [
      {
        targetOrganId: 'organ-h3-lengua',
        targetName: 'Tendón / Músculo Liso (en corte longitudinal)',
        severity: 'alta',
        whyStudentsConfuse: 'En corte longitudinal los nervios forman bandas rosadas onduladas parecidas al tejido conectivo denso o músculo liso.',
        decisiveCriteria: [
          { criterion: 'Envolturas y halos de mielina', thisOrgan: 'Fibras en zigzag con hendiduras claras (espacios de mielina), nódulos de Ranvier y PERINEURO rodeando fascículos.', otherOrgan: 'Tendón: fibras colágenas rectas compactas sin mielina ni perineuro; Músculo liso: núcleos en cigarro sin halos claros.' },
        ],
        examRule: 'Fascículos con perineuro laminar + axones puntiformes dentro de halos blancos de mielina = NERVIO PERIFÉRICO.',
      },
    ],
  },
  'organ-h5-cornea': {
    organId: 'organ-h5-cornea',
    hito: 5,
    organName: 'Globo Ocular y Córnea',
    diagnosticSignature: '5 capas paralelas avasculares ultra ordenadas: Epitelio plano estratificado NO queratinizado → Membrana de Bowman → Estroma laminar colágeno (90%) → Membrana de Descemet → Endotelio plano simple.',
    epitheliumOrParenchyma: 'Epitelio anterior de 5–6 capas lisas (sin papilas) + estroma laminar avascular + endotelio posterior monocapa.',
    lumenOrArchitecture: 'Lámina curva transparente de espesor uniforme sin ningún vaso sanguíneo.',
    wallOrStroma: 'Laminillas ortogonales de colágeno tipo I con queratocitos aplanados entre ellas.',
    confusions: [
      {
        targetOrganId: 'organ-h3-esofago',
        targetName: 'Esófago / Piel (solo mirando el epitelio)',
        severity: 'media',
        whyStudentsConfuse: 'Epitelio plano estratificado no queratinizado en la cara anterior.',
        decisiveCriteria: [
          { criterion: 'Borde basal y estroma', thisOrgan: 'Unión basal 100% RECTA (sin papilas conectivas), membrana de Bowman acelular y estroma avascular rematado atrás por Descemet y endotelio.', otherOrgan: 'Esófago tiene papilas conectivas altas, vasos abundantes y capas musculares.' },
        ],
        examRule: 'Epitelio escamoso sobre base totalmente recta + estroma avascular laminado + Descemet + endotelio posterior = CÓRNEA.',
      },
    ],
  },
  'organ-h5-iris_ciliar': {
    organId: 'organ-h5-iris_ciliar',
    hito: 5,
    organName: 'Iris, Cuerpo Ciliar y Cristalino',
    diagnosticSignature: 'Iris: estroma pigmentado con doble epitelio pigmentario posterior; Cuerpo ciliar: procesos ciliares con doble epitelio (externo pigmentado, interno NO pigmentado) + músculo ciliar.',
    epitheliumOrParenchyma: 'Doble epitelio cúbico ciliar (productor de humor acuoso) y fibras cristalinas anucleadas.',
    lumenOrArchitecture: 'Prolongaciones digitiformes pigmentadas (procesos ciliares) detrás del diafragma iridiano.',
    wallOrStroma: 'Abundantes melanocitos pardos, músculo esfínter/dilatador de la pupila y músculo ciliar liso.',
    confusions: [
      {
        targetOrganId: 'organ-h5-plexo_coroideo',
        targetName: 'Plexo Coroideo (vs. Procesos Ciliares)',
        severity: 'media',
        whyStudentsConfuse: 'Ambos son proyecciones papilares secretoras de líquido con eje vascular.',
        decisiveCriteria: [
          { criterion: 'Doble epitelio pigmentado', thisOrgan: 'Procesos ciliares tienen DOBLE capa epitelial (una fuertemente pigmentada de melanina parda y otra clara interna).', otherOrgan: 'Plexo coroideo tiene 1 sola capa cúbica sin melanina.' },
        ],
        examRule: 'Proyecciones con doble epitelio (uno negro-pardo de melanina y otro claro) junto al músculo ciliar = CUERPO CILIAR / IRIS.',
      },
    ],
  },
  'organ-h5-retina': {
    organId: 'organ-h5-retina',
    hito: 5,
    organName: 'Retina',
    diagnosticSignature: '10 capas estratificadas inconfundibles con 3 bandas nucleares paralelas (Nuclear Externa gruesa, Nuclear Interna media, Células Ganglionares) apoyadas sobre Epitelio Pigmentario oscuro.',
    epitheliumOrParenchyma: 'Fotorreceptores (conos y bastones), células bipolares/horizontales/amacrinas y células ganglionares.',
    lumenOrArchitecture: 'Bandas alternantes moradas (nucleares) y rosas (plexiformes) de precisión geométrica.',
    wallOrStroma: 'Descansa sobre coroides pigmentada vascular y esclerótica fibrosa.',
    confusions: [
      {
        targetOrganId: 'organ-h5-cerebelo',
        targetName: 'Cerebelo (en 10x)',
        severity: 'media',
        whyStudentsConfuse: 'Bandas alternas basófilas y eosinófilas muy bien delimitadas.',
        decisiveCriteria: [
          { criterion: 'Número de bandas nucleares', thisOrgan: '3 bandas de núcleos paralelas + capa de fotorreceptores + epitelio pigmentario pardo + coroides.', otherOrgan: 'Solo 1 banda granulosa gruesa + monocapa de Purkinje sin pigmento melánico.' },
        ],
        examRule: '3 franjas moradas nucleares paralelas + capa pigmentaria parda basal = RETINA.',
      },
    ],
  },
  'organ-h5-parpado_lagrimal': {
    organId: 'organ-h5-parpado_lagrimal',
    hito: 5,
    organName: 'Párpado y Glándula Lagrimal',
    diagnosticSignature: 'Párpado: piel fina externa + músculo orbicular + placa tarsal con enormes GLÁNDULAS SEBÁCEAS DE MEIBOMIO + conjuntiva interna. Lagrimal: túbulo-ácinos serosos pálidos con mioepiteliales.',
    epitheliumOrParenchyma: 'Piel queratinizada externa vs. epitelio cilíndrico estratificado con caliciformes en conjuntiva palpebral.',
    lumenOrArchitecture: 'Pliegue de doble cara con placa tarsal fibrosa central y pestañas en el borde libre.',
    wallOrStroma: 'Glándulas tarsales sebáceas gigantes (Meibomio) independientes de folículos pilosos.',
    confusions: [
      {
        targetOrganId: 'organ-h3-labio',
        targetName: 'Labio',
        severity: 'alta',
        whyStudentsConfuse: 'Ambos son pliegues con piel externa, mucosa interna y músculo orbicular en el centro.',
        decisiveCriteria: [
          { criterion: 'Glándulas y mucosa interna', thisOrgan: 'Glándulas sebáceas gigantes de MEIBOMIO dentro del tarso fibroso + conjuntiva con caliciformes.', otherOrgan: 'Glándulas salivales labiales mucosas/mixtas + mucosa bucal plana estratificada gruesa sin caliciformes.' },
        ],
        examRule: 'Piel + músculo orbicular + placa tarsal con glándulas sebáceas gigantes de Meibomio = PÁRPADO.',
      },
    ],
  },
  'organ-h5-coclea': {
    organId: 'organ-h5-coclea',
    hito: 5,
    organName: 'Oído Interno (Cóclea y Órgano de Corti)',
    diagnosticSignature: '3 rampas en espiral dentro de hueso temporal (Vestibular, Media/Coclear y Timpánica) con el ÓRGANO DE CORTI sobre la membrana basilar bajo la membrana tectoria.',
    epitheliumOrParenchyma: 'Células ciliadas internas/externas, túnel de Corti, membrana tectoria acelular, estría vascular y membrana de Reissner.',
    lumenOrArchitecture: 'Corte triangular característico del conducto coclear rodeado de hueso y ganglio espiral en el modiolo.',
    wallOrStroma: 'Estría vascular (único epitelio vascularizado del organismo) en la pared lateral.',
    confusions: [
      {
        targetOrganId: 'organ-h5-retina',
        targetName: 'Estructuras neurosensoriales del globo ocular',
        severity: 'media',
        whyStudentsConfuse: 'Ambos son órganos sensoriales delicados dentro de cavidades.',
        decisiveCriteria: [
          { criterion: 'Arquitectura', thisOrgan: 'Triángulo del conducto coclear entre 2 rampas vacías, incrustado en HUESO, con membrana tectoria flotante.', otherOrgan: 'Lámina curva de 10 capas paralelas sobre coroides pigmentada.' },
        ],
        examRule: 'Conducto triangular dentro de hueso + membrana de Reissner + Órgano de Corti bajo membrana tectoria = CÓCLEA.',
      },
    ],
  },
  'organ-h5-gusto': {
    organId: 'organ-h5-gusto',
    hito: 5,
    organName: 'Órgano del Gusto (Papilas y Mucosa Lingual)',
    diagnosticSignature: 'CORPÚSCULOS GUSTATIVOS ovalados pálidos en forma de "barril" incrustados verticalmente dentro del epitelio plano estratificado lateral de las papilas caliciformes y foliadas.',
    epitheliumOrParenchyma: 'Células neuroepiteliales gustativas, de sostén y basales abriéndose por un poro gustativo apical.',
    lumenOrArchitecture: 'Surco profundo alrededor de la papila caliciforme bañado por conductos de las glándulas serosas de von Ebner.',
    wallOrStroma: 'Glándulas serosas puras de von Ebner subyacentes y fibras nerviosas sensitivas.',
    confusions: [
      {
        targetOrganId: 'organ-h3-esofago',
        targetName: 'Epitelio Esofágico / Bucal Común',
        severity: 'media',
        whyStudentsConfuse: 'Mismo epitelio plano estratificado no queratinizado grueso.',
        decisiveCriteria: [
          { criterion: 'Corpúsculos en barril', thisOrgan: 'Cuerpos ovalados pálidos ("barriles") insertados dentro del espesor del epitelio junto al surco papilar + glándulas de von Ebner.', otherOrgan: 'Epitelio homogéneo sin corpúsculos gustativos ni surcos papilares.' },
        ],
        examRule: 'Barriles pálidos intraepiteliales mirando al surco + glándulas serosas de von Ebner abajo = ÓRGANO DEL GUSTO.',
      },
    ],
  },
};

export function getOrganDifferentialGuide(organId: string): OrganDifferentialGuide | null {
  return ORGAN_DIFFERENTIAL_GUIDES[organId] ?? null;
}

export function getTrapsForHito(hito: HitoNumber | 'all'): FeaturedExamTrap[] {
  if (hito === 'all') return FEATURED_EXAM_TRAPS;
  return FEATURED_EXAM_TRAPS.filter((t) => t.hito === hito);
}
