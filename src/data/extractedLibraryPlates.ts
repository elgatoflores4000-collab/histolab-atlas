import type { ExtractedSlidePlate, OrganSlide, StructureNode } from '../types/atlas';
import { HITO2_REAL_PLATE_STRUCTURES } from './hito2RealPlateStructures';
import { HITO2_BOOK_PLATES_BY_ORGAN, HITO2_REAL_EXTRACTED_MICRO } from './hito2BookPlates';

function makeDisjointPolygonStructures(structures: StructureNode[]): StructureNode[] {
  const seenPolys: [number, number][][] = [];
  return structures.map((s) => {
    const poly = s.maskRecipe.clipPolygon;
    const next: StructureNode =
      seenPolys.length > 0 && s.maskRecipe.mode === 'polygon-tissue'
        ? {
            ...s,
            maskRecipe: {
              ...s.maskRecipe,
              excludePolygons: [...(s.maskRecipe.excludePolygons ?? []), ...seenPolys],
            },
          }
        : s;
    if (poly && poly.length >= 3) {
      seenPolys.push(poly);
    }
    return next;
  });
}

/**
 * Catálogo completo de microfotografías histológicas REALES extraídas directamente de:
 * - Universidad de Zaragoza (wzar.unizar.es — Olympus DP70 en 4x, 10x y 40x)
 * - Facultad de Medicina Udelar (microscopiovirtual.fmed.edu.uy — H&E, Orceína, PAS-H, HFT Mallory, TCG, Golgi y MET)
 * - Histology Guide (histologyguide.com — Slide Box MH/MHS)
 *
 * Todas las imágenes se sirven localmente desde /slides/real/ sin bloqueos CORS,
 * permitiendo superponer la micro-cuadrícula ultra-fina 128×80, zoom y análisis óptico directo.
 */
export const EXTRACTED_PLATES_BY_ORGAN: Record<string, ExtractedSlidePlate[]> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // HITO 2 · SISTEMA CARDIOVASCULAR
  // ═══════════════════════════════════════════════════════════════════════════
  'organ-corazon': [
    {
      id: 'ext-corazon-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Corazón — Panorámica Endocardio y Miocardio',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_corazon_4x.jpg',
      scaleBarMicrons: 600,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Corazon/CorazonEndo_porta.htm',
      note: 'Microfotografía real Olympus DP70 (Wzar) mostrando la pared ventricular y la transición endocardio-miocardio.',
    },
    {
      id: 'ext-corazon-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Corazón — Endocardio, Cavidad Cardíaca y Miocardio',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_corazon_10x.jpg',
      labeledImageUrl: '/slides/real/wzar_corazon_10x_etq.jpg',
      scaleBarMicrons: 200,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Corazon/CorazonEndo_porta.htm',
      note: 'Corte real a aumento intermedio delimitando cavidad cardíaca, endocardio completo y fascículos miocárdicos.',
    },
    {
      id: 'ext-corazon-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Corazón — Endotelio, Subendotelio, Capa Mioelástica y Subendocardio',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_corazon_40x.jpg',
      labeledImageUrl: '/slides/real/wzar_corazon_40x_etq.jpg',
      scaleBarMicrons: 60,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Corazon/CorazonEndo_porta.htm',
      note: 'Gran aumento real sobre el endocardio: endotelio, fibroblastos, capa subendotelial, mioelástica y subendocardio.',
    },
    {
      id: 'ext-corazon-wzar-mio-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Corazón — Miocardio Longitudinal y Discos Intercalares',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_corazon_mio_40x.jpg',
      labeledImageUrl: '/slides/real/wzar_corazon_mio_40x_etq.jpg',
      scaleBarMicrons: 25,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Corazon/CorazonMio_L_porta.htm',
      note: 'Gran aumento real en corte longitudinal (60x Wzar): cardiomiocito estriado, célula binucleada, lipofuscina y discos intercalares.',
    },
    {
      id: 'ext-corazon-fmed-hft',
      institution: 'FMED Uruguay (Udelar)',
      title: 'Corazón — Hematoxilina Fosfotúngstica de Mallory (#38b)',
      stain: 'HFT Mallory',
      objective: '40x',
      imageUrl: '/slides/real/fmed_corazon_hft.jpg',
      scaleBarMicrons: 50,
      sourceUrl: 'https://microscopiovirtual.fmed.edu.uy/microscopio/38b_corazon_hft1.htm',
      note: 'Tinción especial de FMED Uruguay que tiñe en azul intenso las bandas A/I y los discos intercalares escaleriformes.',
    },
  ],

  'organ-arteria-elastica': [
    {
      id: 'ext-aorta-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Aorta — Panorámica de Pared Elástica',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_aorta_4x.jpg',
      scaleBarMicrons: 600,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Arterias/Aorta_porta.htm',
      note: 'Corte panorámico real de arteria elástica (aorta) destacando el gran espesor de la túnica media laminar.',
    },
    {
      id: 'ext-aorta-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Aorta — Íntima, Media Elástica y Adventicia',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_aorta_10x.jpg',
      labeledImageUrl: '/slides/real/wzar_aorta_10x_etq.jpg',
      scaleBarMicrons: 300,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Arterias/Aorta_porta.htm',
      note: 'Aumento intermedio real con decenas de láminas elásticas fenestradas onduladas alternadas con miocitos lisos.',
    },
    {
      id: 'ext-aorta-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Aorta — Detalle de Membranas Elásticas y Miocitos',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_aorta_40x.jpg',
      labeledImageUrl: '/slides/real/wzar_aorta_40x_etq.jpg',
      scaleBarMicrons: 100,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Arterias/Aorta_porta.htm',
      note: 'Gran aumento real mostrando las bandas refringentes de elastina y núcleos fusiformes de músculo liso.',
    },
    {
      id: 'ext-aorta-fmed-orceina',
      institution: 'FMED Uruguay (Udelar)',
      title: 'Aorta — Tinción de Orceína (#47)',
      stain: 'Orceína',
      objective: '10x',
      imageUrl: '/slides/real/fmed_aorta_orceina.jpg',
      scaleBarMicrons: 200,
      sourceUrl: 'https://microscopiovirtual.fmed.edu.uy/microscopio/47_aorta_orceina.htm',
      note: 'Tinción selectiva de FMED Uruguay: las 40–70 láminas elásticas fenestradas se tiñen en pardo-rojizo intenso.',
    },
  ],

  'organ-arteria-muscular': [
    {
      id: 'ext-artmusc-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Arteria Muscular — Corte Transversal Completo',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_artmusc_4x.jpg',
      labeledImageUrl: '/slides/real/wzar_artmusc_4x_etq.jpg',
      scaleBarMicrons: 700,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Arterias/ArtMusc_HE_porta.htm',
      note: 'Vista real 4x con luz arterial redondeada, túnica media muscular predominante y adventicia periférica.',
    },
    {
      id: 'ext-artmusc-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Arteria Muscular — Íntima, LEI y Túnica Media',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_artmusc_10x.jpg',
      labeledImageUrl: '/slides/real/wzar_artmusc_10x_etq.jpg',
      scaleBarMicrons: 300,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Arterias/ArtMusc_HE_porta.htm',
      note: 'Aumento medio real delimitando con claridad la lámina elástica interna festoneada entre íntima y media.',
    },
    {
      id: 'ext-artmusc-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Arteria Muscular — Endotelio, LEI, Media y Vasa Vasorum',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_artmusc_40x.jpg',
      labeledImageUrl: '/slides/real/wzar_artmusc_40x_etq.jpg',
      scaleBarMicrons: 60,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Arterias/ArtMusc_HE_porta.htm',
      note: 'Gran aumento real sobre endotelio, lámina elástica interna festoneada, miocitos lisos y vasa vasorum.',
    },
    {
      id: 'ext-artmusc-wzar-orceina',
      institution: 'Universidad de Zaragoza',
      title: 'Arteria Muscular — Orceína (LEI y LEE)',
      stain: 'Orceína',
      objective: '10x',
      imageUrl: '/slides/real/wzar_artmusc_orceina.jpg',
      labeledImageUrl: '/slides/real/wzar_artmusc_orceina_etq.jpg',
      scaleBarMicrons: 200,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Arterias/ArtMusc_O_porta.htm',
      note: 'Contraste con orceína de Zaragoza resaltando la lámina elástica interna continua y la externa fenestrada.',
    },
    {
      id: 'ext-artmusc-fmed-orceina',
      institution: 'FMED Uruguay (Udelar)',
      title: 'Arteria Muscular — Orceína (#50)',
      stain: 'Orceína',
      objective: '10x',
      imageUrl: '/slides/real/fmed_artmusc_orceina.jpg',
      scaleBarMicrons: 200,
      sourceUrl: 'https://microscopiovirtual.fmed.edu.uy/microscopio/50_arteria_muscular_orceina.htm',
      note: 'Preparado real de FMED Uruguay para distinguir arteria muscular vs arteria elástica mediante fibras elásticas.',
    },
  ],

  'organ-arteriola-capilares': [
    {
      id: 'ext-arteriola-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Arteriola y Vénula — Lecho Microvascular',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_arteriola_4x.jpg',
      scaleBarMicrons: 500,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Arterias/Arteriola_T_porta.htm',
      note: 'Campo panorámico real mostrando paquetes neurovasculares de resistencia inmersos en tejido conectivo.',
    },
    {
      id: 'ext-arteriola-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Arteriola — 1 a 3 Capas de Músculo Liso',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_arteriola_10x.jpg',
      labeledImageUrl: '/slides/real/wzar_arteriola_10x_etq.jpg',
      scaleBarMicrons: 200,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Arterias/Arteriola_T_porta.htm',
      note: 'Relación pared/luz alta típica de arteriolas frente a vénulas acompañantes de pared muy delgada.',
    },
    {
      id: 'ext-arteriola-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Arteriola — Endotelio y Miocitos Lisos Circulares',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_arteriola_40x.jpg',
      labeledImageUrl: '/slides/real/wzar_arteriola_40x_etq.jpg',
      scaleBarMicrons: 60,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Arterias/Arteriola_T_porta.htm',
      note: 'Gran aumento real con núcleos endoteliales abombados a la luz rodeados por 1–2 capas de músculo liso.',
    },
  ],

  'organ-capilares-sinusoides': [
    {
      id: 'ext-capilares-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Capilares Sanguíneos — Red Microvascular',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_capilares_10x.jpg',
      scaleBarMicrons: 200,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Capilares/Capilares1_porta.htm',
      note: 'Microfotografía real de red capilar en tejido laxo con calibre equivalente a un solo eritrocito (~7–8 µm).',
    },
    {
      id: 'ext-capilares-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Capilar — Célula Endotelial, Eritrocito y Pericito',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_capilares_40x.jpg',
      labeledImageUrl: '/slides/real/wzar_capilares_40x_etq.jpg',
      scaleBarMicrons: 60,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Capilares/Capilares1_porta.htm',
      note: 'Detalle citológico real a 40x: pared unicelular endotelial sin túnica media, pericito externo y hematíes en fila.',
    },
  ],

  'organ-vena-valvula': [
    {
      id: 'ext-vena-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Vena de Mediano Calibre — Luz Irregular Colapsada',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_vena_4x.jpg',
      labeledImageUrl: '/slides/real/wzar_vena_4x_etq.jpg',
      scaleBarMicrons: 600,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Venas/VenaMed_porta.htm',
      note: 'Corte panorámico real mostrando la pared delgada y luz ovalada/colapsable característica del sistema venoso.',
    },
    {
      id: 'ext-vena-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Vena — Predominio de Túnica Adventicia',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_vena_10x.jpg',
      labeledImageUrl: '/slides/real/wzar_vena_10x_etq.jpg',
      scaleBarMicrons: 200,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Venas/VenaMed_porta.htm',
      note: 'Aumento intermedio real donde la túnica adventicia fibrosa supera ampliamente en espesor a la túnica media.',
    },
    {
      id: 'ext-vena-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Vena — Endotelio, Media Delgada y Colágeno Adventicial',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_vena_40x.jpg',
      labeledImageUrl: '/slides/real/wzar_vena_40x_etq.jpg',
      scaleBarMicrons: 60,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/02_ApCircul/Venas/VenaMed_porta.htm',
      note: 'Gran aumento real confirmando ausencia de lámina elástica interna continua prominente.',
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // HITO 2 · SISTEMA RESPIRATORIO (VÍAS ALTAS Y BAJAS)
  // ═══════════════════════════════════════════════════════════════════════════
  'organ-cavidad-nasal-olfatoria': [
    {
      id: 'ext-nasal-h2-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Fosas Nasales — Mucosa Respiratoria y Cartílago (4x)',
      stain: 'H&E',
      objective: '4x',
      imageUrl: HITO2_REAL_EXTRACTED_MICRO.fosas_nasales['4x'].imageUrl,
      scaleBarMicrons: 600,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Resp_porta.htm',
      note: HITO2_REAL_EXTRACTED_MICRO.fosas_nasales['4x'].overview,
      structures: makeDisjointPolygonStructures(HITO2_REAL_EXTRACTED_MICRO.fosas_nasales['4x'].structures),
    },
    {
      id: 'ext-nasal-h2-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Fosas Nasales — Epitelio Respiratorio y Lámina Propia (10x)',
      stain: 'H&E',
      objective: '10x',
      imageUrl: HITO2_REAL_EXTRACTED_MICRO.fosas_nasales['10x'].imageUrl,
      scaleBarMicrons: 200,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Resp_porta.htm',
      note: HITO2_REAL_EXTRACTED_MICRO.fosas_nasales['10x'].overview,
      structures: makeDisjointPolygonStructures(HITO2_REAL_EXTRACTED_MICRO.fosas_nasales['10x'].structures),
    },
    {
      id: 'ext-nasal-h2-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Fosas Nasales — Cilios, Células Caliciformes y Membrana Basal (40x)',
      stain: 'H&E',
      objective: '40x',
      imageUrl: HITO2_REAL_EXTRACTED_MICRO.fosas_nasales['40x'].imageUrl,
      scaleBarMicrons: 60,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Resp_porta.htm',
      note: HITO2_REAL_EXTRACTED_MICRO.fosas_nasales['40x'].overview,
      structures: makeDisjointPolygonStructures(HITO2_REAL_EXTRACTED_MICRO.fosas_nasales['40x'].structures),
    },
    {
      id: 'ext-nasal-fmed',
      institution: 'FMED Uruguay (Udelar)',
      title: 'Fosas Nasales — Cornetes y Mucosa Olfatoria',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/fmed_fosas_nasales.jpg',
      sourceUrl: 'https://microscopiovirtual.fmed.edu.uy/microscopio/fosasnasales-hye.htm',
      note: 'Preparado real de FMED Uruguay con cornetes nasales, plexos venosos cavernosos y epitelio olfatorio alto.',
    },
  ],

  'organ-laringe-epiglotis': [
    {
      id: 'ext-epiglotis-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Epiglotis — Eje de Cartílago Elástico y Dos Caras',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_epiglotis_4x.jpg',
      labeledImageUrl: '/slides/real/wzar_epiglotis_4x_etq.jpg',
      scaleBarMicrons: 700,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Laringe/Epiglotis_porta.htm',
      note: 'Vista panorámica real con cara lingual (epitelio plano estratificado) y cara laríngea (respiratorio) sobre cartílago elástico.',
    },
    {
      id: 'ext-epiglotis-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Epiglotis — Transición Epitelial y Glándulas Mixtas',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_epiglotis_10x.jpg',
      labeledImageUrl: '/slides/real/wzar_epiglotis_10x_etq.jpg',
      scaleBarMicrons: 300,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Laringe/Epiglotis_porta.htm',
      note: 'Aumento intermedio real con lámina propia rica en glándulas seromucosas que perforan la placa cartilaginosa.',
    },
    {
      id: 'ext-epiglotis-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Epiglotis — Condrocitos y Fibras Elásticas',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_epiglotis_40x.jpg',
      labeledImageUrl: '/slides/real/wzar_epiglotis_40x_etq.jpg',
      scaleBarMicrons: 100,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Laringe/Epiglotis_porta.htm',
      note: 'Gran aumento real mostrando la matriz cartilaginosa rica en haces elásticos y grupos isógenos.',
    },
    {
      id: 'ext-laringe-h2-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Laringe — Pliegues Vocales y Ventrículo Laríngeo (4x)',
      stain: 'H&E',
      objective: '4x',
      imageUrl: HITO2_REAL_EXTRACTED_MICRO.laringe['4x'].imageUrl,
      scaleBarMicrons: 700,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Laringe/Laringe_porta.htm',
      note: HITO2_REAL_EXTRACTED_MICRO.laringe['4x'].overview,
      structures: HITO2_REAL_EXTRACTED_MICRO.laringe['4x'].structures,
    },
    {
      id: 'ext-laringe-h2-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Laringe — Cuerda Vocal Verdadera y Músculo Vocal (10x)',
      stain: 'H&E',
      objective: '10x',
      imageUrl: HITO2_REAL_EXTRACTED_MICRO.laringe['10x'].imageUrl,
      scaleBarMicrons: 250,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Laringe/Laringe_porta.htm',
      note: HITO2_REAL_EXTRACTED_MICRO.laringe['10x'].overview,
      structures: HITO2_REAL_EXTRACTED_MICRO.laringe['10x'].structures,
    },
    {
      id: 'ext-laringe-h2-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Laringe — Epitelio Plano Estratificado y Ligamento Vocal (40x)',
      stain: 'H&E',
      objective: '40x',
      imageUrl: HITO2_REAL_EXTRACTED_MICRO.laringe['40x'].imageUrl,
      scaleBarMicrons: 80,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Laringe/Laringe_porta.htm',
      note: HITO2_REAL_EXTRACTED_MICRO.laringe['40x'].overview,
      structures: HITO2_REAL_EXTRACTED_MICRO.laringe['40x'].structures,
    },
  ],

  'organ-traquea': [
    {
      id: 'ext-traquea-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Tráquea — Anillo Cartilaginoso Hialino y Mucosa',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_traquea_4x.jpg',
      labeledImageUrl: '/slides/real/wzar_traquea_4x_etq.jpg',
      scaleBarMicrons: 500,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Traquea/Traquea1_porta.htm',
      note: 'Panorámica real Olympus DP70 de las 4 capas traqueales: mucosa, submucosa glandular, cartílago en C y adventicia.',
    },
    {
      id: 'ext-traquea-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Tráquea — Epitelio, Lámina Propia, Glándulas y Cartílago',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_traquea_10x.jpg',
      labeledImageUrl: '/slides/real/wzar_traquea_10x_etq.jpg',
      scaleBarMicrons: 300,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Traquea/Traquea1_porta.htm',
      note: 'Aumento medio real destacando mucosa respiratoria, lámina propia, acinos seromucosos y cartílago traqueal.',
    },
    {
      id: 'ext-traquea-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Tráquea — Epitelio Pseudoestratificado Ciliado',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_traquea_40x.jpg',
      labeledImageUrl: '/slides/real/wzar_traquea_40x_etq.jpg',
      scaleBarMicrons: 100,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Traquea/Traquea1_porta.htm',
      note: 'Gran aumento real con cilios apicales, cuerpos basales, células caliciformes claras y células basales.',
    },
    {
      id: 'ext-traquea-fmed-pash',
      institution: 'FMED Uruguay (Udelar)',
      title: 'Tráquea — Tinción PAS-Hematoxilina (#76b)',
      stain: 'PAS-H',
      objective: '40x',
      imageUrl: '/slides/real/fmed_traquea_pash.jpg',
      scaleBarMicrons: 60,
      sourceUrl: 'https://microscopiovirtual.fmed.edu.uy/microscopio/76b_traquea_pash.htm',
      note: 'Tinción PAS-H real de FMED Uruguay: tiñe en magenta vivo el moco de células caliciformes y la membrana basal gruesa.',
    },
  ],

  'organ-bronquio-intrapulmonar': [
    {
      id: 'ext-bronquio-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Bronquio Intrapulmonar — Placas de Cartílago Discontinuas',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_bronquio_4x.jpg',
      labeledImageUrl: '/slides/real/wzar_bronquio_4x_etq.jpg',
      scaleBarMicrons: 700,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Pulmon/Bronquio_porta.htm',
      note: 'Panorámica real rodeada por alvéolos pulmonares: diagnostica bronquio por las placas irregulares de cartílago hialino.',
    },
    {
      id: 'ext-bronquio-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Bronquio — Músculo Liso de Reisseisen, Glándulas y Cartílago',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_bronquio_10x.jpg',
      labeledImageUrl: '/slides/real/wzar_bronquio_10x_etq.jpg',
      scaleBarMicrons: 400,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Pulmon/Bronquio_porta.htm',
      note: 'Aumento intermedio real con placa hialina, capa muscular lisa continua, glándulas bronquiales y mucosa.',
    },
    {
      id: 'ext-bronquio-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Bronquio — Epitelio Respiratorio y BALT',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_bronquio_40x.jpg',
      labeledImageUrl: '/slides/real/wzar_bronquio_40x_etq.jpg',
      scaleBarMicrons: 100,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Pulmon/Bronquio_porta.htm',
      note: 'Gran aumento real mostrando epitelio ciliado, células caliciformes y músculo liso bronquial.',
    },
  ],

  'organ-pulmon-alveolos': [
    {
      id: 'ext-pulmon-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Pulmón — Parénquima Esponjoso y Sacos Alveolares',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_alveolo_4x.jpg',
      labeledImageUrl: '/slides/real/wzar_alveolo_4x_etq.jpg',
      scaleBarMicrons: 600,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Pulmon/Alveolo1_porta.htm',
      note: 'Panorámica real de conductos alveolares, sacos alveolares y tabiques capilarizados sin cartílago.',
    },
    {
      id: 'ext-pulmon-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Pulmón — Sacos Alveolares y Tabiques Interalveolares',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_alveolo_10x.jpg',
      labeledImageUrl: '/slides/real/wzar_alveolo_10x_etq.jpg',
      scaleBarMicrons: 200,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Pulmon/Alveolo1_porta.htm',
      note: 'Aumento medio real destacando la delicada malla de tabiques capilarizados y conductos alveolares.',
    },
    {
      id: 'ext-pulmon-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Alvéolos — Neumocitos Tipo I, Tipo II y Macrófagos',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_alveolo_40x.jpg',
      labeledImageUrl: '/slides/real/wzar_alveolo_40x_etq.jpg',
      scaleBarMicrons: 60,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/04_ApResp/Pulmon/Alveolo1_porta.htm',
      note: 'Gran aumento real con neumocitos I aplanados, neumocitos II globosos, macrófagos alveolares y capilares septales.',
    },
    {
      id: 'ext-pulmon-fmed-tcg',
      institution: 'FMED Uruguay (Udelar)',
      title: 'Pulmón — Tricrómico de Cajal-Gallego (#79)',
      stain: 'TCG',
      objective: '10x',
      imageUrl: '/slides/real/fmed_pulmon_tcg.jpg',
      scaleBarMicrons: 200,
      sourceUrl: 'https://microscopiovirtual.fmed.edu.uy/microscopio/79_pulmon_tcg_1.htm',
      note: 'Tricrómico de Cajal-Gallego de FMED Uruguay diferenciando fibras colágenas azules y músculo liso bronquiolar.',
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // HITO 2 · SISTEMA ENDOCRINO
  // ═══════════════════════════════════════════════════════════════════════════
  'organ-hipofisis': [
    {
      id: 'ext-hipofisis-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Hipófisis — Adenohipófisis, Pars Intermedia y Neurohipófisis',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_hipofisis_4x.jpg',
      labeledImageUrl: '/slides/real/wzar_hipofisis_4x_etq.jpg',
      scaleBarMicrons: 1000,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Hipofisis/HipofisisOrg_porta.htm',
      note: 'Vista panorámica real separando la pars distalis celular intensa de la pars nervosa fibrilar pálida.',
    },
    {
      id: 'ext-hipofisis-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Adenohipófisis — Cordones de Acidófilas, Basófilas y Sinusoides',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_hipofisis_10x.jpg',
      scaleBarMicrons: 200,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Hipofisis/HipofisisAdeno_porta.htm',
      note: 'Aumento 10x real (700×450): cordones de células acidófilas, basófilas y cromófobas entre capilares sinusoidales fenestrados.',
    },
    {
      id: 'ext-hipofisis-neuro-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Neurohipófisis — Axones Amielínicos y Pituicitos',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_hipofisis_neuro_10x.jpg',
      scaleBarMicrons: 200,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Hipofisis/HipofisisNeuro_HE_porta.htm',
      note: 'Aumento 10x real de pars nervosa: haces fibrilares pálidos de axones hipotalámicos, pituicitos y capilares.',
    },
    {
      id: 'ext-hipofisis-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Adenohipófisis — Acidófilas, Basófilas y Cromófobas',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_hipofisis_40x.jpg',
      labeledImageUrl: '/slides/real/wzar_hipofisis_40x_etq.jpg',
      scaleBarMicrons: 60,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Hipofisis/HipofisisAdeno_porta.htm',
      note: 'Gran aumento real 40x diferenciando células acidófilas rosadas, basófilas púrpura, cromófobas y capilares sinusoidales.',
    },
    {
      id: 'ext-hipofisis-neuro-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Neurohipófisis — Cuerpos de Herring y Gránulos Secretorios',
      stain: 'Masson',
      objective: '40x',
      imageUrl: '/slides/real/wzar_hipofisis_neuro_40x.jpg',
      labeledImageUrl: '/slides/real/wzar_hipofisis_neuro_40x_etq.jpg',
      scaleBarMicrons: 25,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Hipofisis/HipofisisNeuro_M_porta.htm',
      note: 'Gran aumento real de pars nervosa señalando múltiples cuerpos de Herring, gránulos de oxitocina/ADH y vasos sanguíneos.',
    },
    {
      id: 'ext-hipofisis-fmed-pasog',
      institution: 'FMED Uruguay (Udelar)',
      title: 'Hipófisis — Tinción PAS-Orange G (#107b)',
      stain: 'PAS-Orange G',
      objective: '40x',
      imageUrl: '/slides/real/fmed_hipofisis_pasog.jpg',
      scaleBarMicrons: 60,
      sourceUrl: 'https://microscopiovirtual.fmed.edu.uy/microscopio/107b_hipofisis_pasog.htm',
      note: 'Tinción diferencial de FMED Uruguay: acidófilas en naranja vivo (Orange G) y basófilas glucoproteicas en magenta (PAS+).',
    },
  ],

  'organ-pineal': [
    {
      id: 'ext-pineal-h2-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Glándula Pineal — Cápsula Pial, Lobulillos y Acérvulos (4x)',
      stain: 'H&E',
      objective: '4x',
      imageUrl: HITO2_REAL_EXTRACTED_MICRO.pineal['4x'].imageUrl,
      scaleBarMicrons: 600,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Epifisis/Epifisis_porta.htm',
      note: HITO2_REAL_EXTRACTED_MICRO.pineal['4x'].overview,
      structures: HITO2_REAL_EXTRACTED_MICRO.pineal['4x'].structures,
    },
    {
      id: 'ext-pineal-h2-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Glándula Pineal — Cordones de Pinealocitos y Arenilla Cerebral (10x)',
      stain: 'H&E',
      objective: '10x',
      imageUrl: HITO2_REAL_EXTRACTED_MICRO.pineal['10x'].imageUrl,
      scaleBarMicrons: 200,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Epifisis/Epifisis_porta.htm',
      note: HITO2_REAL_EXTRACTED_MICRO.pineal['10x'].overview,
      structures: HITO2_REAL_EXTRACTED_MICRO.pineal['10x'].structures,
    },
    {
      id: 'ext-pineal-h2-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Glándula Pineal — Pinealocitos, Células Intersticiales y Acérvulos (40x)',
      stain: 'H&E',
      objective: '40x',
      imageUrl: HITO2_REAL_EXTRACTED_MICRO.pineal['40x'].imageUrl,
      scaleBarMicrons: 60,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Epifisis/Epifisis_porta.htm',
      note: HITO2_REAL_EXTRACTED_MICRO.pineal['40x'].overview,
      structures: HITO2_REAL_EXTRACTED_MICRO.pineal['40x'].structures,
    },
  ],

  'organ-tiroides': [
    {
      id: 'ext-tiroides-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Tiroides — Lobulillos de Folículos con Coloide',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_tiroides_4x.jpg',
      labeledImageUrl: '/slides/real/wzar_tiroides_4x_etq.jpg',
      scaleBarMicrons: 600,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Tiroides/Tiroides_porta.htm',
      note: 'Panorámica real de folículos tiroideos esferoidales repletos de coloide eosinófilo homogéneo.',
    },
    {
      id: 'ext-tiroides-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Tiroides — Epitelio Folicular y Vacuolas de Reabsorción',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_tiroides_10x.jpg',
      labeledImageUrl: '/slides/real/wzar_tiroides_10x_etq.jpg',
      scaleBarMicrons: 200,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Tiroides/Tiroides_porta.htm',
      note: 'Aumento medio real evidenciando epitelio cúbico simple y el festoneado periférico del coloide.',
    },
    {
      id: 'ext-tiroides-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Tiroides — Células Foliculares y Parafoliculares (C)',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_tiroides_40x.jpg',
      labeledImageUrl: '/slides/real/wzar_tiroides_40x_etq.jpg',
      scaleBarMicrons: 60,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Tiroides/Tiroides_porta.htm',
      note: 'Gran aumento real con tirocitos cúbicos, coloide y células C más grandes y pálidas sin contacto con el coloide.',
    },
    {
      id: 'ext-tiroides-fmed-met',
      institution: 'FMED Uruguay (Udelar)',
      title: 'Tiroides — Microscopía Electrónica de Transmisión (MET)',
      stain: 'MET',
      objective: 'MET',
      imageUrl: '/slides/real/fmed_tiroides_met.jpg',
      scaleBarMicrons: 10,
      sourceUrl: 'https://microscopiovirtual.fmed.edu.uy/microscopio/tiroides_met.htm',
      note: 'Ultraestructura real (MET) de FMED Uruguay mostrando microvellosidades apicales, RER dilatado y gotitas de coloide.',
    },
  ],

  'organ-paratiroides': [
    {
      id: 'ext-paratiroides-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Paratiroides — Cápsula y Parénquima Compacto',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_paratiroides_4x.jpg',
      labeledImageUrl: '/slides/real/wzar_paratiroides_4x_etq.jpg',
      scaleBarMicrons: 600,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Paratiroides/ParatirOrg_porta.htm',
      note: 'Panorámica real contrastando el parénquima compacto basófilo y adipocitos estromales frente a la tiroides vecina.',
    },
    {
      id: 'ext-paratiroides-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Paratiroides — Cordones Principales e Islotes Oxífilos',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_paratiroides_10x.jpg',
      labeledImageUrl: '/slides/real/wzar_paratiroides_10x_etq.jpg',
      scaleBarMicrons: 200,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Paratiroides/Paratir1_porta.htm',
      note: 'Aumento intermedio real con nidos rosados de células oxífilas entre láminas densas de células principales.',
    },
    {
      id: 'ext-paratiroides-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Paratiroides — Células Principales (PTH) y Oxífilas',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_paratiroides_40x.jpg',
      labeledImageUrl: '/slides/real/wzar_paratiroides_40x_etq.jpg',
      scaleBarMicrons: 60,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Paratiroides/Paratir1_porta.htm',
      note: 'Gran aumento real: células principales pequeñas con núcleo central, células oxífilas eosinófilas y capilares.',
    },
    {
      id: 'ext-paratiroides-fmed-he',
      institution: 'FMED Uruguay (Udelar)',
      title: 'Paratiroides — H&E (#110)',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/fmed_paratiroides_he.jpg',
      scaleBarMicrons: 200,
      sourceUrl: 'https://microscopiovirtual.fmed.edu.uy/microscopio/110_paratiroides_he.htm',
      note: 'Preparado real de FMED Uruguay mostrando tejido adiposo unilocular estromal que aumenta con la edad.',
    },
  ],

  'organ-suprarrenal': [
    {
      id: 'ext-adrenal-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Suprarrenal — Cápsula, Corteza y Médula Central',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_adrenal_4x.jpg',
      labeledImageUrl: '/slides/real/wzar_adrenal_4x_etq.jpg',
      scaleBarMicrons: 2000,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Adrenal/AdrenalOrg_porta.htm',
      note: 'Panorámica real desde la cápsula hasta la médula adrenal: corteza esteroidogénica y médula con vena central.',
    },
    {
      id: 'ext-adrenal-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Suprarrenal — Corteza Completa (Cápsula, Glomerular, Fasciculada y Reticular)',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_adrenal_10x.jpg',
      labeledImageUrl: '/slides/real/wzar_adrenal_10x_etq.jpg',
      scaleBarMicrons: 300,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Adrenal/AdreCort_porta.htm',
      note: 'Aumento 10x completo (700×450, Zaragoza) mostrando cápsula fibrosa, capa glomerular, capa fasciculada con espongiocitos y capa reticular.',
    },
    {
      id: 'ext-adrenal-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Suprarrenal — Médula (Cromafines, Ganglionar y Sinusoides)',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_adrenal_40x.jpg',
      labeledImageUrl: '/slides/real/wzar_adrenal_40x_etq.jpg',
      scaleBarMicrons: 60,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/Adrenal/AdreMed_porta.htm',
      note: 'Gran aumento real sobre la médula adrenal: nidos cromafines, neuronas ganglionares simpáticas y capilares sinusoidales.',
    },
    {
      id: 'ext-adrenal-fmed-he',
      institution: 'FMED Uruguay (Udelar)',
      title: 'Suprarrenal — H&E (#111)',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/fmed_suprarrenal_he.jpg',
      scaleBarMicrons: 200,
      sourceUrl: 'https://microscopiovirtual.fmed.edu.uy/microscopio/111_suprarrenal_he.htm',
      note: 'Preparado real de FMED Uruguay mostrando transición reticular-médula y vena medular central.',
    },
  ],

  'organ-pancreas-endocrino': [
    {
      id: 'ext-pancreasendo-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Páncreas Endocrino — Islotes de Langerhans (Panorámica)',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_pancreasendo_4x.jpg',
      labeledImageUrl: '/slides/real/wzar_pancreasendo_4x_etq.jpg',
      scaleBarMicrons: 600,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/PancreasEndo/PancreasEndo_porta.htm',
      note: 'Panorámica real Olympus DP70 (Zaragoza) señalando múltiples islotes de Langerhans pálidos entre acinos serosos.',
    },
    {
      id: 'ext-pancreasendo-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Páncreas Endocrino — Islote de Langerhans y Acinos',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_pancreasendo_10x.jpg',
      labeledImageUrl: '/slides/real/wzar_pancreasendo_10x_etq.jpg',
      scaleBarMicrons: 200,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/PancreasEndo/PancreasEndo_porta.htm',
      note: 'Aumento intermedio real delimitando cordones celulares pálidos del islote frente a acinos serosos periféricos.',
    },
    {
      id: 'ext-pancreasendo-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Islote de Langerhans — Células Endocrinas y Capilares',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_pancreasendo_40x.jpg',
      labeledImageUrl: '/slides/real/wzar_pancreasendo_40x_etq.jpg',
      scaleBarMicrons: 60,
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/09_SistEndo/PancreasEndo/PancreasEndo_porta.htm',
      note: 'Gran aumento real 40x (Zaragoza) con células endocrinas β/α/δ, capilares fenestrados intra-insulares y acinos serosos.',
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // HITO 3 · SISTEMA DIGESTIVO
  // ═══════════════════════════════════════════════════════════════════════════
  'organ-intestino-delgado': [
    {
      id: 'ext-yeyuno-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Yeyuno — Vellosidades, Criptas y Pliegues de Kerckring',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_yeyuno_4x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/IntDelg/ID_Yeyuno_porta.htm',
      note: 'Corte panorámico real de yeyuno con largas vellosidades digitiformes y las 4 capas del tubo digestivo.',
    },
    {
      id: 'ext-yeyuno-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Yeyuno — Vellosidades Intestinales y Criptas de Lieberkühn',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_yeyuno_10x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/IntDelg/ID_Yeyuno_porta.htm',
      note: 'Aumento medio real destacando lámina propia axial con vaso quilífero central y muscular de la mucosa.',
    },
    {
      id: 'ext-yeyuno-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Yeyuno — Enterocitos con Chapa Estriada y Caliciformes',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_yeyuno_40x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/IntDelg/ID_Yeyuno_porta.htm',
      note: 'Gran aumento real con chapa estriada apical (microvellosidades) y células caliciformes mucosecretoras.',
    },
  ],

  'organ-higado-lobulillo': [
    {
      id: 'ext-higado-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Hígado — Lobulillos Hepáticos Clásicos',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_higado_4x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/Higado/Higado_porta.htm',
      note: 'Panorámica real de parénquima hepático con venas centrales y espacios porta en los vértices.',
    },
    {
      id: 'ext-higado-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Hígado — Trabéculas de Remak y Espacio Porta',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_higado_10x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/Higado/Higado_porta.htm',
      note: 'Aumento intermedio real delimitando la tríada portal (rama porta, arteriola hepática y conductillo biliar).',
    },
    {
      id: 'ext-higado-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Hígado — Hepatocitos, Sinusoides y Células de Kupffer',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_higado_40x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/Higado/Higado_porta.htm',
      note: 'Gran aumento real con hepatocitos poliédricos binucleados y sinusoides capilares interpuestos.',
    },
    {
      id: 'ext-higado-fmed-golgi',
      institution: 'FMED Uruguay (Udelar)',
      title: 'Hígado — Impregnación Argéntica de Golgi (Canalículos Biliares)',
      stain: 'Golgi (Plata)',
      objective: '40x',
      imageUrl: '/slides/real/fmed_higado_golgi.jpg',
      sourceUrl: 'https://microscopiovirtual.fmed.edu.uy/microscopio/68c_higado_golgi.htm',
      note: 'Tinción especial de FMED Uruguay que revela en negro la red poligonal tridimensional de canalículos biliares.',
    },
  ],

  'organ-esofago': [
    {
      id: 'ext-esofago-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Esófago — Corte Transversal Completo',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_esofago_4x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/Esofago/EsofagoCT_porta.htm',
      note: 'Microfotografía real 4x con luz estrellada, mucosa gruesa, submucosa y muscular externa.',
    },
    {
      id: 'ext-esofago-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Esófago — Mucosa, Muscular de la Mucosa y Submucosa',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_esofago_10x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/Esofago/EsofagoCT_porta.htm',
      note: 'Aumento medio real delimitando el epitelio plano estratificado no queratinizado y lámina propia papilar.',
    },
    {
      id: 'ext-esofago-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Esófago — Epitelio Plano Estratificado No Queratinizado',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_esofago_40x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/Esofago/EsofagoCT_porta.htm',
      note: 'Gran aumento real con células escamosas nucleadas hasta la superficie apical.',
    },
  ],

  'organ-estomago-fundico': [
    {
      id: 'ext-estomago-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Estómago Fundus — Panorámica de Pared Gástrica',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_estomago_4x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/Estomago/EstomagoFundus1_porta.htm',
      note: 'Corte panorámico real de mucosa fúndica alta, submucosa y gruesa túnica muscular.',
    },
    {
      id: 'ext-estomago-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Estómago Fundus — Fositas y Glándulas Fúndicas',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_estomago_10x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/Estomago/EstomagoFundus1_porta.htm',
      note: 'Aumento medio real mostrando fositas gástricas cortas (1/4 del espesor) y glándulas tubulares rectas.',
    },
    {
      id: 'ext-estomago-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Estómago — Células Parietales (HCl) y Principales',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_estomago_40x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/Estomago/EstomagoFundus1_porta.htm',
      note: 'Gran aumento real con células parietales eosinófilas redondeadas y principales basófilas.',
    },
  ],

  'organ-colon': [
    {
      id: 'ext-colon-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Colon — Mucosa sin Vellosidades y Criptas Paralelas',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_colon_4x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/IntGrueso/IG_ColonMuc_porta.htm',
      note: 'Panorámica real confirmando superficie luminal lisa sin vellosidades y glándulas tubulares rectas.',
    },
    {
      id: 'ext-colon-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Colon — Criptas de Lieberkühn y Muscular de la Mucosa',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_colon_10x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/IntGrueso/IG_ColonMuc_porta.htm',
      note: 'Aumento medio real repleto de cálices mucosos claros a lo largo de toda la profundidad de las criptas.',
    },
    {
      id: 'ext-colon-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Colon — Células Caliciformes y Colonocitos',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_colon_40x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/IntGrueso/IG_ColonMuc_porta.htm',
      note: 'Gran aumento real diferenciando la abundancia extrema de células caliciformes y lámina propia celular.',
    },
  ],

  'organ-pancreas': [
    {
      id: 'ext-pancreas-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Páncreas — Lobulillos Acinares e Islotes de Langerhans',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_pancreas_4x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/Pancreas/PancreasExo_porta.htm',
      note: 'Panorámica real con parénquima seroso intensamente teñido salpicado de islotes endocrinos pálidos.',
    },
    {
      id: 'ext-pancreas-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Páncreas — Acinos Serosos y Conductos Interlobulillares',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_pancreas_10x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/Pancreas/PancreasExo_porta.htm',
      note: 'Aumento medio real separando islotes endocrinos vascularizados, acinos serosos y tabiques interlobulillares.',
    },
    {
      id: 'ext-pancreas-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Páncreas — Gránulos de Cimógeno y Células Centroacinares',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_pancreas_40x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/05_ApDig/Pancreas/PancreasExo_porta.htm',
      note: 'Gran aumento real con doble polaridad tintorial acinar (basal basófila, apical eosinófila) y células centroacinares.',
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // HITO 4 · SISTEMA URINARIO Y TEJIDOS DE SOSTÉN
  // ═══════════════════════════════════════════════════════════════════════════
  'organ-rinon': [
    {
      id: 'ext-rinon-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Riñón — Corteza, Túbulos Contorneados y Corpúsculo',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_rinon_10x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/06_ApUrin/Rinon/RinonCortCR1_porta.htm',
      note: 'Microfotografía real contrastando túbulos proximales eosinófilos frente a túbulos distales más claros.',
    },
    {
      id: 'ext-rinon-fmed-pash',
      institution: 'FMED Uruguay (Udelar)',
      title: 'Riñón — Tinción PAS-Hematoxilina (#90b)',
      stain: 'PAS-H',
      objective: '40x',
      imageUrl: '/slides/real/fmed_rinon_pash.jpg',
      sourceUrl: 'https://microscopiovirtual.fmed.edu.uy/microscopio/90b_rinon_pash.htm',
      note: 'PAS-H real de FMED Uruguay resaltando en magenta brillante el borde en cepillo proximal y las membranas basales.',
    },
  ],

  'organ-corteza-renal-glomerulo': [
    {
      id: 'ext-glomerulo-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Corteza Renal — Laberinto Cortical y Corpúsculos',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_rinon_4x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/06_ApUrin/Rinon/RinonCortCR1_porta.htm',
      note: 'Panorámica real de corteza renal con numerosos corpúsculos de Malpighi y rayos medulares.',
    },
    {
      id: 'ext-glomerulo-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Corpúsculo Renal — Glomérulo y Espacio de Bowman',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_rinon_10x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/06_ApUrin/Rinon/RinonCortCR1_porta.htm',
      note: 'Aumento medio real mostrando la cápsula de Bowman, el ovillo capilar glomerular y los túbulos circundantes.',
    },
    {
      id: 'ext-glomerulo-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Glomérulo — Podocitos, Mácula Densa y Polo Vascular',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_rinon_40x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/06_ApUrin/Rinon/RinonCortCR1_porta.htm',
      note: 'Gran aumento real con hoja parietal plana, asas capilares glomerulares y mácula densa yuxtaglomerular.',
    },
    {
      id: 'ext-glomerulo-fmed-pash',
      institution: 'FMED Uruguay (Udelar)',
      title: 'Riñón — Membrana Basal Glomerular PAS-H (#90b)',
      stain: 'PAS-H',
      objective: '40x',
      imageUrl: '/slides/real/fmed_rinon_pash.jpg',
      sourceUrl: 'https://microscopiovirtual.fmed.edu.uy/microscopio/90b_rinon_pash.htm',
      note: 'Tinción PAS-H real de FMED Uruguay para trazar la membrana basal glomerular y el borde en cepillo.',
    },
  ],

  'organ-vejiga-urotelio': [
    {
      id: 'ext-vejiga-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Vejiga Urinaria — Mucosa Plegada y Músculo Detrusor',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_vejiga_4x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/06_ApUrin/ViasUrin/Vejiga_porta.htm',
      note: 'Panorámica real de vejiga contraída con pliegues mucosos altos y haces musculares plexiformes.',
    },
    {
      id: 'ext-vejiga-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Vejiga — Epitelio de Transición (Urotelio) y Lámina Propia',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_vejiga_10x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/06_ApUrin/ViasUrin/Vejiga_porta.htm',
      note: 'Aumento medio real del urotelio de 5–7 estratos celulares sobre lámina propia fibroelástica.',
    },
    {
      id: 'ext-vejiga-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Vejiga — Células en Paraguas (Globosas) con Placas Apicales',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_vejiga_40x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/06_ApUrin/ViasUrin/Vejiga_porta.htm',
      note: 'Gran aumento real con células superficiales en cúpula (frecuentemente binucleadas) y borde apical acidófilo.',
    },
  ],

  'organ-cartilago-hialino': [
    {
      id: 'ext-cartilago-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Cartílago Hialino — Panorámica con Pericondrio',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_cartilago_4x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_hg/03_TejCart/CartHial_porta.htm',
      note: 'Microfotografía real 4x de placa cartilaginosa hialina basófila envuelta por pericondrio bilateral.',
    },
    {
      id: 'ext-cartilago-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Cartílago Hialino — Condroblastos y Grupos Isógenos',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_cartilago_10x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_hg/03_TejCart/CartHial_porta.htm',
      note: 'Aumento medio real mostrando la maduración desde pericondrio condrogénico hasta grupos isógenos centrales.',
    },
    {
      id: 'ext-cartilago-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Cartílago Hialino — Matriz Territorial y Condroplastos',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_cartilago_40x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_hg/03_TejCart/CartHial_porta.htm',
      note: 'Gran aumento real evidenciando el halo basófilo territorial rico en proteoglucanos alrededor de cada laguna.',
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // HITO 5 · SISTEMA REPRODUCTOR Y ÓRGANOS DE LOS SENTIDOS
  // ═══════════════════════════════════════════════════════════════════════════
  'organ-testiculo': [
    {
      id: 'ext-testiculo-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Testículo — Lobulillos y Túbulos Seminíferos',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_testiculo_4x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/07_ApGenMasc/Testiculo/Testiculo_porta.htm',
      note: 'Panorámica real de perfiles tubulares seminíferos separados por tejido intersticial laxo.',
    },
    {
      id: 'ext-testiculo-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Testículo — Epitelio Seminífero e Intersticio de Leydig',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_testiculo_10x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/07_ApGenMasc/Testiculo/Testiculo_porta.htm',
      note: 'Aumento medio real mostrando la progresión espermatogénica y cúmulos eosinófilos de células de Leydig.',
    },
    {
      id: 'ext-testiculo-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Testículo — Espermatocitos, Sertoli y Espermátides',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_testiculo_40x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/07_ApGenMasc/Testiculo/Testiculo_porta.htm',
      note: 'Gran aumento real con espermatogonias basales, espermatocitos en profase meiótica y núcleos pálidos de Sertoli.',
    },
  ],

  'organ-ovario': [
    {
      id: 'ext-ovario-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Ovario — Corteza Folicular y Estroma Fusocelular',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_ovario_4x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/08_ApGenFem/Ovario/Ovario1Cort_porta.htm',
      note: 'Panorámica real de corteza ovárica con folículos primordiales subcapsulares y folículos antrales.',
    },
    {
      id: 'ext-ovario-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Ovario — Folículo Antral, Granulosa y Tecas',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_ovario_10x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/08_ApGenFem/Ovario/Ovario1Cort_porta.htm',
      note: 'Aumento medio real delimitando el antro folicular con licor folicular, estrato granuloso y teca interna.',
    },
    {
      id: 'ext-ovario-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Ovario — Ovocito, Zona Pelúcida y Corona Radiada',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_ovario_40x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/08_ApGenFem/Ovario/Ovario1Cort_porta.htm',
      note: 'Gran aumento real sobre el ovocito rodeado por la banda eosinófila de zona pelúcida y células de la granulosa.',
    },
  ],

  'organ-utero': [
    {
      id: 'ext-utero-wzar-4x',
      institution: 'Universidad de Zaragoza',
      title: 'Útero — Endometrio Proliferativo y Miometrio',
      stain: 'H&E',
      objective: '4x',
      imageUrl: '/slides/real/wzar_utero_4x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/08_ApGenFem/ViasGenitales/UteroEndoProl_porta.htm',
      note: 'Panorámica real con estrato funcional y basal del endometrio reposando sobre el grueso miometrio.',
    },
    {
      id: 'ext-utero-wzar-10x',
      institution: 'Universidad de Zaragoza',
      title: 'Útero — Glándulas Endometriales y Estroma Celular',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/wzar_utero_10x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/08_ApGenFem/ViasGenitales/UteroEndoProl_porta.htm',
      note: 'Aumento medio real con glándulas tubulares rectas a levemente onduladas e irrigación espiral.',
    },
    {
      id: 'ext-utero-wzar-40x',
      institution: 'Universidad de Zaragoza',
      title: 'Útero — Epitelio Glandular Endometrial y Mitosis',
      stain: 'H&E',
      objective: '40x',
      imageUrl: '/slides/real/wzar_utero_40x.jpg',
      sourceUrl: 'http://wzar.unizar.es/acad/histologia/paginas_he/08_ApGenFem/ViasGenitales/UteroEndoProl_porta.htm',
      note: 'Gran aumento real del epitelio cilíndrico simple endometrial y fibroblastos estromales fusiformes.',
    },
  ],

  'organ-retina-cornea': [
    {
      id: 'ext-retina-fmed-he',
      institution: 'FMED Uruguay (Udelar)',
      title: 'Retina y Pared Ocular — H&E (#119)',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/fmed_retina_he.jpg',
      sourceUrl: 'https://microscopiovirtual.fmed.edu.uy/microscopio/119_retina_he.htm',
      note: 'Microfotografía real de FMED Uruguay mostrando las 10 capas paralelas de la retina neural, coroides y esclera.',
    },
  ],

  'organ-organo-corti': [
    {
      id: 'ext-oido-fmed-he',
      institution: 'FMED Uruguay (Udelar)',
      title: 'Oído Interno — Cóclea y Órgano de Corti (#120)',
      stain: 'H&E',
      objective: '10x',
      imageUrl: '/slides/real/fmed_oido_he.jpg',
      sourceUrl: 'https://microscopiovirtual.fmed.edu.uy/microscopio/120_oido_he.htm',
      note: 'Microfotografía real de FMED Uruguay mostrando las tres rampas cocleares, membrana de Reissner y órgano de Corti.',
    },
  ],
};

/**
 * Adjunta automáticamente todas las placas reales extraídas de las universidades a cada órgano del atlas,
 * hidratando las estructuras calibradas (pines amarillos + sombreado H&E) y promoviendo las placas reales
 * de Zaragoza directamente como objetivos principales 4x/10x/40x del Hito 2.
 */
const LEGACY_EXTRACTED_ALIAS: Record<string, string> = {
  'organ-h3-esofago': 'organ-esofago',
  'organ-h3-estomago': 'organ-estomago-fundico',
  'organ-h3-yeyuno_ileon': 'organ-intestino-delgado',
  'organ-h3-colon': 'organ-colon',
  'organ-h3-higado': 'organ-higado-lobulillo',
  'organ-h3-pancreas': 'organ-pancreas',
  'organ-h3-rinon': 'organ-corteza-renal-glomerulo',
  'organ-h3-vejiga': 'organ-vejiga-urotelio',
  'organ-h4-ovario': 'organ-ovario',
  'organ-h4-utero': 'organ-utero',
  'organ-h4-testiculo': 'organ-testiculo',
  'organ-h5-retina': 'organ-retina-cornea',
  'organ-h5-coclea': 'organ-organo-corti',
};

export function attachExtractedPlates(organs: OrganSlide[]): OrganSlide[] {
  return organs.map((organ) => {
    const aliasId = LEGACY_EXTRACTED_ALIAS[organ.id];
    const rawPlates =
      EXTRACTED_PLATES_BY_ORGAN[organ.id] ??
      (aliasId ? EXTRACTED_PLATES_BY_ORGAN[aliasId] : undefined) ??
      organ.extractedPlates ??
      [];
    const hydrated = rawPlates.map((p) => {
      const calibrated = HITO2_REAL_PLATE_STRUCTURES[p.id];
      return calibrated && calibrated.length > 0 ? { ...p, structures: calibrated } : p;
    });
    const bookPlates = HITO2_BOOK_PLATES_BY_ORGAN[organ.id] ?? organ.bookPlates;

    if (organ.hito !== 2 || hydrated.length === 0) {
      return {
        ...organ,
        extractedPlates: hydrated,
        bookPlates,
      };
    }

    const pickPrimaryZaragoza = (obj: '4x' | '10x' | '40x') =>
      hydrated.find(
        (p) =>
          p.institution === 'Universidad de Zaragoza' &&
          p.objective === obj &&
          p.stain === 'H&E' &&
          p.structures &&
          p.structures.length > 0
      ) ??
      hydrated.find(
        (p) =>
          p.institution === 'Universidad de Zaragoza' &&
          p.objective === obj &&
          p.structures &&
          p.structures.length > 0
      );

    const nextObjectives = { ...organ.objectives };
    let promotedCover: string | null = null;

    for (const obj of ['4x', '10x', '40x'] as const) {
      const realPlate =
        pickPrimaryZaragoza(obj) ??
        (obj === '4x' && organ.id === 'organ-capilares-sinusoides'
          ? pickPrimaryZaragoza('10x')
          : undefined);
      if (realPlate && realPlate.structures && realPlate.structures.length > 0) {
        const useRealOverview =
          realPlate.id.startsWith('ext-nasal-h2-') || realPlate.id.startsWith('ext-pineal-h2-');
        nextObjectives[obj] = {
          ...organ.objectives[obj],
          imageUrl: realPlate.imageUrl,
          scaleBarMicrons: realPlate.scaleBarMicrons ?? organ.objectives[obj].scaleBarMicrons,
          objectiveOverview: useRealOverview
            ? realPlate.note
            : organ.objectives[obj].objectiveOverview,
          defaultZoom: 1,
          structures: realPlate.structures,
        };
        if (!promotedCover && (obj === '4x' || obj === '10x')) {
          promotedCover = realPlate.imageUrl;
        }
      }
    }

    return {
      ...organ,
      thumbnailUrl: promotedCover ?? organ.thumbnailUrl,
      objectives: nextObjectives,
      extractedPlates: hydrated,
      bookPlates,
    };
  });
}
