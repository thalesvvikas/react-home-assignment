import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  MenuItem,
  Box,
  Chip,
  Typography,
} from '@mui/material';
import { Card } from '@/shared/components/Card';
import { Loader } from '@/shared/components/Loader';
import { useEpics } from '@/features/epics/hooks/useEpics';
import { useEpicFilters } from '@/features/epics/hooks/useEpicFilters';
import { calculateDrift, formatDrift } from '@/shared/utils/calculations';
import type { RiskLevel } from '@/shared/types/common';

export function EpicSummaryTable() {
  const navigate = useNavigate();
  const { items, loading, error } = useEpics();
  const { teamFilter, searchFilter, teams, setTeam, setSearch } = useEpicFilters();

  const epicsWithDrift = useMemo(
    () =>
      items.map((epic) => ({
        ...epic,
        driftPercentage: calculateDrift(epic.plannedPoints, epic.completedPoints),
      })),
    [items]
  );

  const handleRowClick = (id: string) => {
    navigate(`/epic/${id}`);
  };

  const getRiskColor = (risk: RiskLevel) => {
    const colorMap = {
      low: 'success',
      medium: 'warning',
      high: 'error',
    } as const;
    return colorMap[risk];
  };

  const getDriftColor = (drift: number) => {
    if (drift > 30) return 'error.main';
    if (drift > 10) return 'warning.main';
    return 'success.main';
  };

  return (
    <Card
      title="Epic Summary"
      action={
        <Box display="flex" gap={2}>
          <TextField
            select
            size="small"
            label="Team"
            value={teamFilter}
            onChange={(e) => setTeam(e.target.value)}
            sx={{ minWidth: 160 }}
          >
            {teams.map((team) => (
              <MenuItem key={team} value={team}>
                {team === 'all' ? 'All Teams' : team}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            size="small"
            label="Search epics"
            placeholder="Search..."
            value={searchFilter}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ minWidth: 200 }}
          />
        </Box>
      }
    >
      {loading && <Loader />}

      {!loading && error && (
        <Typography color="error" variant="body2">
          {error}
        </Typography>
      )}

      {!loading && !error && (
        <TableContainer component={Paper} sx={{ maxHeight: 500 }}>
          <Table stickyHeader size="small">
            <TableHead>
              <TableRow>
                <TableCell>Epic Name</TableCell>
                <TableCell align="right">Planned Points</TableCell>
                <TableCell align="right">Completed Points</TableCell>
                <TableCell align="right">Drift %</TableCell>
                <TableCell>Owner</TableCell>
                <TableCell align="center">Risk</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {epicsWithDrift.map((epic) => (
                <TableRow
                  key={epic.id}
                  hover
                  sx={{ cursor: 'pointer' }}
                  onClick={() => handleRowClick(epic.id)}
                >
                  <TableCell>{epic.name}</TableCell>
                  <TableCell align="right">{epic.plannedPoints}</TableCell>
                  <TableCell align="right">{epic.completedPoints}</TableCell>
                  <TableCell align="right">
                    <Typography sx={{ color: getDriftColor(epic.driftPercentage) }}>
                      {formatDrift(epic.driftPercentage)}
                    </Typography>
                  </TableCell>
                  <TableCell>{epic.owner}</TableCell>
                  <TableCell align="center">
                    <Chip
                      label={epic.riskLevel.toUpperCase()}
                      color={getRiskColor(epic.riskLevel)}
                      size="small"
                    />
                  </TableCell>
                </TableRow>
              ))}
              {epicsWithDrift.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    <Typography variant="body2" color="text.secondary">
                      No epics found
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Card>
  );
}
