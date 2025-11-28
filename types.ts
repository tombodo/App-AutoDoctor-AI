export interface CarSelection {
  make: string;
  year: string;
  model: string;
}

export interface DiagnosisResult {
  problemName: string;
  description: string;
  symptomsMatched: string[];
  fixSteps: string[];
  partsNeeded: string[];
  diyCostEstimate: string;
  mechanicCostEstimate: string;
  difficulty: 'Facile' | 'Moyen' | 'Difficile' | 'Expert';
  urgency: 'Faible' | 'Moyenne' | 'Haute' | 'Critique';
}

export interface DiagnosisResponse {
  diagnoses: DiagnosisResult[];
  disclaimer: string;
}
