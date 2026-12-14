export type HitoNumber = 2 | 3 | 4 | 5;

export type ObjectiveLevel = '4x' | '10x' | '40x';

export type MaskMode =
  | 'boundary-ribbon'
  | 'bounded-layer'
  | 'stain-watershed'
  | 'cytology-stain'
  | 'polygon-tissue';

export type StainFilter =
  | 'any'
  | 'any-tissue'
  | 'lumen-white'
  | 'hematoxylin'
  | 'eosin-pink'
  | 'magenta-dark'
  | 'pale-connective'
  | 'adipose-clear';

export interface NormalizedRoi {
  x: number; // 0..100%
  y: number; // 0..100%
  w: number; // 1..100%
  h: number; // 1..100%
}

export interface PixelMaskRecipe {
  mode: MaskMode;
  /** Optional bounding ROI in percentages (0..100) to focus segmentation on a region */
  roi?: NormalizedRoi;
  /** Seeds [x%, y%] for boundary-ribbon / bounded-layer lumen/colloid flood */
  lumenSeeds?: [number, number][];
  /** Whether boundary-ribbon seeds represent white lumen or colored region (like pink colloid) */
  seedTarget?: 'white-lumen' | 'color-match';
  /** Luminance threshold (0..1) to consider a pixel white lumen/serosal space */
  lumenMinLum?: number;
  /** Distance range in working-grid pixels (480px width) outward from boundary */
  minDistPx?: number;
  maxDistPx?: number;
  /** For bounded-layer: dense eosinophilic barrier threshold (e.g. compact myocardium stopping subendocardium) */
  barrierMinE?: number;
  barrierMaxL?: number;
  /** Positive seeds [x%, y%] for stain-watershed or localized cytology */
  positiveSeeds?: [number, number][];
  /** Negative seeds [x%, y%] to block/exclude adjacent tissues */
  negativeSeeds?: [number, number][];
  /** Color/optical distance tolerance for region growing (0.05..0.6) */
  stainTolerance?: number;
  /** Sobel edge gradient threshold (0.05..0.8) to stop watershed across layer borders */
  edgeBarrier?: number;
  /** Optional local search radius (% of image width) around positiveSeeds for cytology-stain */
  searchRadiusPct?: number;
  /** Semantic stain filter */
  stainFilter?: StainFilter;
  /** Explicit optical thresholds (optional overrides for cytology-stain) */
  minH?: number;
  maxH?: number;
  minE?: number;
  maxE?: number;
  minL?: number;
  maxL?: number;
  minC?: number;
  maxC?: number;
  /** Exclude pure white background/lumen in stain-watershed */
  excludeLumen?: boolean;
  /** Morphological smoothing passes (0..2) */
  smoothPasses?: number;
  /** Minimum connected component pixel count to suppress salt-and-pepper noise */
  minComponentPx?: number;
  /** Optional max connected component size (useful to keep nuclei/intercalated discs crisp) */
  maxComponentPx?: number;
  /** User interactive refinement seeds added on the microscope */
  userIncludeSeeds?: [number, number][];
  userExcludeSeeds?: [number, number][];
  /** Exact anatomical boundary polygon ([x%, y%][]) matching official Zaragoza dotted lines or tissue borders */
  clipPolygon?: [number, number][];
  /** Multiple disjoint anatomical polygons ([x%, y%][][]) combined via union (e.g. multiple islets, capillaries, follicles) */
  includePolygons?: [number, number][][];
  /** Optional cutout polygons ([x%, y%][][]) excluded from the mask */
  excludePolygons?: [number, number][][];
  /** If true in polygon-tissue mode, keep all pixels inside the traced anatomical polygon without punching out pale cytoplasm */
  preserveInterior?: boolean;
}

export type GridDensityMode = 'auto' | '32x20' | '64x40' | '96x60' | '128x80';

export interface StructureDeepDive {
  /** Qué se encuentra dentro de esta estructura */
  insideComponents: string[];
  /** ¿Para qué sirve? (fisiología y rol funcional) */
  functionDetail: string;
  /** Cómo reconocerla con seguridad al microscopio H&E */
  recognitionClues: string;
  /** Diagnóstico diferencial / no confundir con */
  differentialNote: string;
  /** Caracteres microscópicos finos para localizar con la micro-cuadrícula 64×40–128×80 */
  microCharacters?: string[];
  /** Tinciones especiales o MET de referencia en FMED Uruguay, Zaragoza y Histology Guide */
  specialStainsNote?: string;
  /** Referencia oficial verificada en Ross y Gartner & Hiatt */
  sourceCitation?: string;
}

export interface StructureNode {
  id: string;
  name: string;
  category: string;
  /** Breve rol funcional visible en el panel derecho principal */
  shortRole: string;
  /** Color calibrado para sombreado orgánico y contorno (cuando no es foco amarillo) */
  color: string;
  /** Punto de anclaje (%) para centrar y posicionar indicador discreto */
  anchor: [number, number];
  /** Receta de segmentación píxel a píxel */
  maskRecipe: PixelMaskRecipe;
  /** Contenido del subpanel de profundización al hacer clic */
  deepDive: StructureDeepDive;
}

export interface ObjectivePlate {
  objective: ObjectiveLevel;
  imageUrl: string;
  scaleBarMicrons: number;
  /** Zoom inicial recomendado sobre esta imagen */
  defaultZoom: number;
  /** Descripción breve de qué se observa en este objetivo */
  objectiveOverview: string;
  /** Estructuras progresivas correspondientes exactamente a este objetivo */
  structures: StructureNode[];
}

export interface LibraryReferenceLink {
  institution:
    | 'FMED Uruguay (Udelar)'
    | 'Universidad de Zaragoza'
    | 'UVigo (MMegías)'
    | 'Histology Guide'
    | 'University of Michigan';
  label: string;
  url: string;
}

export interface ExtractedSlidePlate {
  id: string;
  institution: LibraryReferenceLink['institution'];
  title: string;
  stain: string;
  objective: ObjectiveLevel | 'MET';
  imageUrl: string;
  /** Versión oficial con etiquetas del atlas universitario (ej. *_etq.jpg de Zaragoza) */
  labeledImageUrl?: string;
  /** Barra de escala calibrada en micrómetros para esta placa real */
  scaleBarMicrons?: number;
  /** Estructuras calibradas directamente sobre esta placa real (pines amarillos + sombreado H&E) */
  structures?: StructureNode[];
  sourceUrl: string;
  note: string;
}

export interface BookPlate {
  id: string;
  idx: number;
  title: string;
  source: string;
  book: 'ross' | 'gartner' | 'geneser' | string;
  imageUrl: string;
  explanation: string;
  glossary: Array<[string, string]>;
  structures: StructureNode[];
}

export interface OrganSlide {
  id: string;
  hito: HitoNumber;
  systemId: string;
  name: string;
  subtitle: string;
  stain: string;
  thumbnailUrl: string;
  summary: string;
  /** Referencia bibliográfica oficial (Ross / Gartner & Hiatt) */
  sourceCitation?: string;
  /** Protocolos de tinciones especiales y cortes virtuales verificados en bibliotecas universitarias */
  libraryProtocolNote?: string;
  /** Subgrupo anatómico opcional (ej. "Vías respiratorias altas", "Vías respiratorias bajas") */
  anatomicalGroup?: string;
  objectives: Record<ObjectiveLevel, ObjectivePlate>;
  /** Microfotografías reales extraídas de Zaragoza, FMED Uruguay y Histology Guide */
  extractedPlates?: ExtractedSlidePlate[];
  /** Láminas oficiales de libros (Ross 9.ª, Gartner 5.ª, Geneser) con regiones anatómicas punteadas */
  bookPlates?: BookPlate[];
  libraryLinks: LibraryReferenceLink[];
  /** Si fue creada por el usuario / IA */
  isCustom?: boolean;
}

/**
 * Ficha oficial de un órgano presente en Ross / Gartner & Hiatt y bibliotecas virtuales
 * listo para que el estudiante cargue su propia placa real desde libro PDF o imagen.
 */
export interface OfficialOrganReference {
  id: string;
  hito: HitoNumber;
  systemId: string;
  name: string;
  subtitle: string;
  sourceCitation: string;
  keyStructures: {
    '4x': string;
    '10x': string;
    '40x': string;
  };
  summary: string;
  libraryLinks: LibraryReferenceLink[];
}

export interface AtlasSystem {
  id: string;
  hito: HitoNumber;
  name: string;
  description: string;
  organIds: string[];
}

export interface AtlasHito {
  number: HitoNumber;
  title: string;
  subtitle: string;
  summary: string;
  systemIds: string[];
}

export interface MaskAuditResult {
  approved: boolean;
  qualityScore: number;
  qualityNote: string;
  correctionSummary: string;
  adjustedRecipe?: Partial<PixelMaskRecipe>;
}

export interface TextbookAgentReport {
  hito: HitoNumber;
  textbookSources: string[];
  summary: string;
  verifiedOrgans: Array<{
    organName: string;
    systemName: string;
    chapterRef: string;
    essentialPlates: string[];
    keyDiagnosticCriteria: string;
  }>;
}

export interface VirtualLibrariesAgentReport {
  hito: HitoNumber;
  institutionsChecked: string[];
  summary: string;
  libraryMatches: Array<{
    organName: string;
    institution: string;
    recommendedStain: string;
    keyObjectives: string;
    studyTip: string;
  }>;
}

export interface DualAgentHitoSynthesis {
  hito: HitoNumber;
  generatedAt: string;
  textbook: TextbookAgentReport;
  libraries: VirtualLibrariesAgentReport;
}
