export type RiskLevel = 'low' | 'medium' | 'high';

export interface Epic {
  id: string;
  name: string;
  description: string;
  plannedPoints: number;
  completedPoints: number;
  owner: string;
  teamName: string;
  riskLevel: RiskLevel;
  iterationId: string;
}

export interface Iteration {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
}

export interface EpicWithDrift extends Epic {
  driftPercentage: number;
}

export interface ApiError {
  message: string;
  code?: string;
}
