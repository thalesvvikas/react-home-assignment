import { Card as MUICard, CardContent, CardHeader, CardProps } from '@mui/material';
import { ReactNode } from 'react';

interface CustomCardProps extends Omit<CardProps, 'title'> {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
}

export function Card({ title, action, children, ...rest }: CustomCardProps) {
  return (
    <MUICard {...rest}>
      {title && <CardHeader title={title} action={action} />}
      <CardContent>{children}</CardContent>
    </MUICard>
  );
}
