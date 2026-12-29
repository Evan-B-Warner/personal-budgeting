import type { Route } from './+types/dashboard';

export async function loader({ params: _params }: Route.LoaderArgs) {
  return {};
}

const Dashboard = ({ loaderData: _loaderData }: Route.ComponentProps) => {
  return <p>Coming Soon</p>;
};

export default Dashboard;
