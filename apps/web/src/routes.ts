import { type RouteConfig, index, layout, route } from '@react-router/dev/routes';

export default [
  layout('routes/layout.tsx', [
    index('routes/home.tsx'),
    route('budgeting/dashboard', 'routes/budgeting/dashboard.tsx'),
    route('budgeting/categories', 'routes/budgeting/categories.tsx'),
    route('budgeting/transactions', 'routes/budgeting/transactions.tsx'),
    route('investing/dashboard', 'routes/investing/dashboard.tsx'),
    route('points/dashboard', 'routes/points/dashboard.tsx'),
  ]),
] satisfies RouteConfig;
