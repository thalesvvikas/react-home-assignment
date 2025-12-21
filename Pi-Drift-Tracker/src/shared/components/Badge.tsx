import { Chip } from '@mui/material';
import { RiskLevel } from '@/shared/types/common';

interface RiskBadgeProps {
  risk: RiskLevel;
}

export function RiskBadge({ risk }: RiskBadgeProps) {
  const colorMap = {
    low: 'success',
    medium: 'warning',
    high: 'error',
  } as const;

  return (
    <Chip
      label={risk.toUpperCase()}
      color={colorMap[risk]}
      size="small"
    />
  );
}
