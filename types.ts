
export enum ExtractionType {
  WEB = 'WEB',
  MANUAL = 'MANUAL'
}

export interface ExtractionTemplate {
  id: ExtractionType;
  title: string;
  description: string;
  icon: string;
  placeholder: string;
}

export interface StructuredData {
  title: string;
  summary: string;
  keyMetrics: Array<{ label: string; value: string }>;
  details: Array<{ category: string; content: string }>;
  sources?: Array<{ title: string; url: string }>;
}
