import { RiskLevel } from '@/shared/types/common';

/**
 * Calculate drift percentage: (Planned - Completed) / Planned * 100
 * Positive = behind schedule, Negative = ahead of schedule
 */
export const calculateDrift = (planned: number, completed: number): number => {
  if (planned === 0) return 0;
  return ((planned - completed) / planned) * 100;
};

/**
 * Determine risk level based on drift percentage
 */
export const getRiskLevelFromDrift = (drift: number): RiskLevel => {
  if (drift <= 10) return 'low';
  if (drift <= 30) return 'medium';
  return 'high';
};

/**
 * Format drift percentage for display
 */
export const formatDrift = (drift: number): string => {
  const sign = drift > 0 ? '+' : '';
  return `${sign}${drift.toFixed(1)}%`;
};
