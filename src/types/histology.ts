export type HitoNumber = 2 | 3 | 4 | 5;

export type ObjectiveLevel = '4x' | '10x' | '40x';

export type WorkspaceTab = 'drive' | 'extractor' | 'microscope' | 'libraries';

export interface NormalizedBox {
  /** Left edge in percentage (0-100) */
  x: number;
  /** Top edge in percentage (0-100) */
  y: number;
  /** Width in percentage (0-100) */
  width: number;
  /** Height in percentage (0-100) */
  height: number;
}

export interface QuadrangulatedFigure {
  id: string;
  label: string;
  title: string;
  description: string;
  stain: string;
  magnification: string;
  tissueType: string;
  hito: HitoNumber;
  box: NormalizedBox;
}

export interface ExtractedPlate {
  id: string;
  label: string;
  title: string;
  description: string;
  stain: string;
  magnification: string;
  tissueType: string;
  hito: HitoNumber;
  sourceBook: string;
  pageNumber: number;
  croppedDataUrl: string;
  pixelWidth: number;
  pixelHeight: number;
  box: NormalizedBox;
  syncedToDrive: boolean;
  driveFileId?: string;
  createdAt: string;
}

export interface HistologyRegion {
  id: string;
  name: string;
  category: string;
  minObjective: ObjectiveLevel;
  description: string;
  keyFeature: string;
  color: string;
  /** Center anchor point in percentage [x, y] (0-100) */
  anchor: [number, number];
  /** One or more closed polygons (supports outer ring + inner lumen cutout with fillRule="evenodd") */
  rings: [number, number][][];
}

export interface MicroscopeSlide {
  id: string;
  title: string;
  organ: string;
  tissueType: string;
  stain: string;
  hito: HitoNumber;
  sourceLibrary: string;
  sourceUrl?: string;
  imageUrl: string;
  summary: string;
  regions: HistologyRegion[];
}

export interface HitoHtmlAudit {
  id: string;
  filename: string;
  driveFileId?: string;
  driveWebViewLink?: string;
  folderPath: string;
  hito: HitoNumber;
  title: string;
  headings: string[];
  existingImages: string[];
  missingSlots: string[];
  topics: string[];
  wordCount: number;
  aiSummary?: string;
  recommendedExtractions?: string[];
  lastModified: string;
  isDemo?: boolean;
}

export interface DriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  modifiedTime?: string;
  webViewLink?: string;
  parents?: string[];
  folderPath: string;
}

export interface LibraryEntry {
  id: string;
  institution: 'Universidad de Zaragoza' | 'UVigo (MMegías)' | 'Histology Guide' | 'University of Michigan';
  institutionShort: 'Zaragoza' | 'UVigo' | 'Histology Guide' | 'Michigan';
  title: string;
  tissueType: string;
  organ: string;
  stain: string;
  hito: HitoNumber;
  objectives: ObjectiveLevel[];
  officialUrl: string;
  description: string;
  matchedSlideId: string;
  keyHighlights: string[];
}

export type AgentStageStatus = 'idle' | 'running' | 'done' | 'error';

export interface AgentPipelineStep {
  id: 'quadrangulate' | 'crop-caption' | 'annotate' | 'export-drive';
  name: string;
  role: string;
  status: AgentStageStatus;
  detail: string;
}
