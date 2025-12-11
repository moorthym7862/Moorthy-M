export interface MedicalTerm {
  term: string;
  definition: string;
}

export interface Finding {
  description: string;
  status: 'normal' | 'warning' | 'critical';
}

export interface AnalysisResult {
  summary: string;
  terms: MedicalTerm[];
  findings: Finding[];
  questions: string[];
  isEmergency?: boolean;
  isInfectious?: boolean;
}

export type ViewState = 'landing' | 'uploading' | 'analyzing' | 'results';

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  available: boolean;
}
