import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { fetchEpicById, clearSelectedEpic } from '@/features/epics/epicsSlice';
import { Loader } from '@/shared/components/Loader';
import { Card } from '@/shared/components/Card';
import { Button } from '@/shared/components/Button';
import { calculateDrift, formatDrift } from '@/shared/utils/calculations';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';

function EpicDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { selectedEpic, loading, error } = useAppSelector((state) => state.epics);

  useEffect(() => {
    if (id) {
      dispatch(fetchEpicById(id));
    }

    return () => {
      dispatch(clearSelectedEpic());
    };
  }, [dispatch, id]);

  const handleBack = () => {
    navigate('/dashboard');
  };

  const getRiskColor = (risk: string) => {
    const colorMap = {
      low: 'success',
      medium: 'warning',
      high: 'error',
    } as const;
    return colorMap[risk as keyof typeof colorMap] || 'default';
  };

  if (loading && !selectedEpic) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <Loader />
      </Box>
    );
  }

  if (error && !selectedEpic) {
    return (
      <Box p={3}>
        <Typography color="error" variant="body2" mb={2}>
          {error}
        </Typography>
        <Button onClick={handleBack}>Back to Dashboard</Button>
      </Box>
    );
  }

  if (!selectedEpic) {
    return (
      <Box p={3}>
        <Typography variant="body2" color="text.secondary" mb={2}>
          Epic not found.
        </Typography>
        <Button onClick={handleBack}>Back to Dashboard</Button>
      </Box>
    );
  }

  const drift = calculateDrift(
    selectedEpic.plannedPoints,
    selectedEpic.completedPoints
  );

  return (
    <Box p={3}>
      <Box mb={2} display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h5">{selectedEpic.name}</Typography>
        <Button onClick={handleBack}>Back to Dashboard</Button>
      </Box>

      <Card>
        <Box display="flex" justifyContent="space-between" mb={2}>
          <Box>
            <Typography variant="subtitle1" gutterBottom>
              Owner: {selectedEpic.owner}
            </Typography>
            <Typography variant="subtitle2" color="text.secondary">
              Team: {selectedEpic.teamName}
            </Typography>
          </Box>
          <Box textAlign="right">
            <Typography variant="subtitle2" color="text.secondary">
              Planned / Completed
            </Typography>
            <Typography variant="h6">
              {selectedEpic.plannedPoints} / {selectedEpic.completedPoints}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              Drift: {formatDrift(drift)}
            </Typography>
            <Box mt={1}>
              <Chip
                label={selectedEpic.riskLevel.toUpperCase()}
                color={getRiskColor(selectedEpic.riskLevel)}
                size="small"
              />
            </Box>
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box mb={2}>
          <Typography variant="subtitle1" gutterBottom>
            Description
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {selectedEpic.description}
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box>
          <Typography variant="subtitle1" gutterBottom>
            Risk Factors
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Risk level is derived from drift percentage. Higher drift indicates higher risk
            of not meeting PI objectives.
          </Typography>
        </Box>
      </Card>
    </Box>
  );
}

export default EpicDetailPage;
