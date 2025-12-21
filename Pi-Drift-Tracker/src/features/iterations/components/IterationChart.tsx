import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { useMemo } from 'react';
import { useIterations } from '@/features/iterations/hooks/useIterations';
import { useEpics } from '@/features/epics/hooks/useEpics';
import { ChartWrapper } from '@/shared/components/ChartWrapper';
import { Loader } from '@/shared/components/Loader';
import Typography from '@mui/material/Typography';

interface ChartDataPoint {
  iterationName: string;
  [epicName: string]: string | number;
}

export function IterationChart() {
  const { iterations, loading: iterationsLoading, error: iterationsError } = useIterations();
  const { items: epics, loading: epicsLoading, error: epicsError } = useEpics();

  const chartData: ChartDataPoint[] = useMemo(() => {
    if (!iterations.length || !epics.length) return [];

    return iterations.map((iteration) => {
      const epicsInIteration = epics.filter(
        (epic) => epic.iterationId === iteration.id
      );

      const dataPoint: ChartDataPoint = {
        iterationName: iteration.name,
      };

      epicsInIteration.forEach((epic) => {
        dataPoint[epic.name] = epic.completedPoints;
      });

      return dataPoint;
    });
  }, [iterations, epics]);

  const epicNames = useMemo(() => {
    return Array.from(new Set(epics.map((e) => e.name)));
  }, [epics]);

  const loading = iterationsLoading || epicsLoading;
  const error = iterationsError || epicsError;

  const getBarColor = (index: number): string => {
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
    return colors[index % colors.length];
  };

  return (
    <ChartWrapper title="Iteration-wise Completed Points">
      {loading && <Loader />}

      {!loading && error && (
        <Typography color="error" variant="body2">
          {error}
        </Typography>
      )}

      {!loading && !error && chartData.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          No data available for iterations.
        </Typography>
      )}

      {!loading && !error && chartData.length > 0 && (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <XAxis dataKey="iterationName" />
            <YAxis />
            <Tooltip />
            <Legend />
            {epicNames.map((name, index) => (
              <Bar
                key={name}
                dataKey={name}
                fill={getBarColor(index)}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      )}
    </ChartWrapper>
  );
}
