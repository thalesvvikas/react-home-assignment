import { Epic, Iteration } from '@/shared/types/common';
import { calculateDrift, getRiskLevelFromDrift } from '@/shared/utils/calculations';

export const mockIterations: Iteration[] = [
  {
    id: 'iter-1',
    name: 'Iteration-1',
    startDate: '2025-01-01',
    endDate: '2025-01-14',
  },
  {
    id: 'iter-2',
    name: 'Iteration-2',
    startDate: '2025-01-15',
    endDate: '2025-01-28',
  },
  {
    id: 'iter-3',
    name: 'Iteration-3',
    startDate: '2025-01-29',
    endDate: '2025-02-11',
  },
];

const epicData = [
  {
    id: 'epic-1',
    name: 'User Authentication System',
    description: 'Implement OAuth2 and JWT-based authentication with social login support',
    plannedPoints: 50,
    completedPoints: 45,
    owner: 'John Doe',
    teamName: 'Platform Team',
    iterationId: 'iter-1',
  },
  {
    id: 'epic-2',
    name: 'Payment Gateway Integration',
    description: 'Integrate Stripe and Razorpay payment systems with webhook handling',
    plannedPoints: 80,
    completedPoints: 50,
    owner: 'Jane Smith',
    teamName: 'Commerce Team',
    iterationId: 'iter-1',
  },
  {
    id: 'epic-3',
    name: 'Real-time Notification Service',
    description: 'Build WebSocket-based notification system with push notifications',
    plannedPoints: 60,
    completedPoints: 55,
    owner: 'Mike Johnson',
    teamName: 'Platform Team',
    iterationId: 'iter-1',
  },
  {
    id: 'epic-4',
    name: 'Analytics Dashboard',
    description: 'Create comprehensive analytics dashboard with data visualization',
    plannedPoints: 70,
    completedPoints: 65,
    owner: 'Sarah Williams',
    teamName: 'Data Team',
    iterationId: 'iter-2',
  },
  {
    id: 'epic-5',
    name: 'Mobile App API',
    description: 'Develop RESTful APIs for mobile application with rate limiting',
    plannedPoints: 90,
    completedPoints: 40,
    owner: 'Alex Brown',
    teamName: 'Mobile Team',
    iterationId: 'iter-2',
  },
  {
    id: 'epic-6',
    name: 'Search Engine Optimization',
    description: 'Implement Elasticsearch for full-text search capabilities',
    plannedPoints: 55,
    completedPoints: 60,
    owner: 'Chris Davis',
    teamName: 'Platform Team',
    iterationId: 'iter-2',
  },
  {
    id: 'epic-7',
    name: 'Email Campaign System',
    description: 'Build automated email campaign system with templates and scheduling',
    plannedPoints: 65,
    completedPoints: 30,
    owner: 'Emma Wilson',
    teamName: 'Marketing Team',
    iterationId: 'iter-3',
  },
  {
    id: 'epic-8',
    name: 'Inventory Management',
    description: 'Create inventory tracking system with real-time stock updates',
    plannedPoints: 75,
    completedPoints: 70,
    owner: 'David Lee',
    teamName: 'Commerce Team',
    iterationId: 'iter-3',
  },
];

// Calculate risk level for each epic
export const mockEpics: Epic[] = epicData.map((epic) => ({
  ...epic,
  riskLevel: getRiskLevelFromDrift(
    calculateDrift(epic.plannedPoints, epic.completedPoints)
  ),
}));

// Helper to get unique team names
export const getTeamNames = (): string[] => {
  return Array.from(new Set(mockEpics.map((epic) => epic.teamName)));
};
