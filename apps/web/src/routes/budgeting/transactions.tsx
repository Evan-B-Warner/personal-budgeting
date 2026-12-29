import type { Route } from './+types/transactions';

export async function loader({ params: _params }: Route.LoaderArgs) {
  return {};
}

const Transactions = ({ loaderData: _loaderData }: Route.ComponentProps) => {
  return <p>Transaction</p>;
};

export default Transactions;
