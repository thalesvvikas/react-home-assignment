import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import { EpicSummaryTable } from '@/features/epics/components/EpicSummaryTable';
import { IterationChart } from '@/features/iterations/components/IterationChart';
import Typography from '@mui/material/Typography';

export function Dashboard() {
  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Typography variant="h4" gutterBottom>
        PI Drift Dashboard
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 7 }}>
          <EpicSummaryTable />
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <IterationChart />
        </Grid>
      </Grid>
    </Container>
  );
}
