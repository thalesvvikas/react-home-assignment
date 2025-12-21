import { Card } from './Card';

interface ChartWrapperProps {
  title: string;
  children: React.ReactNode;
}

export const ChartWrapper: React.FC<ChartWrapperProps> = ({ title, children }) => (
  <Card>
    <h2 style={{ fontWeight: 600, marginBottom: 16 }}>{title}</h2>
    {children}
  </Card>
);
