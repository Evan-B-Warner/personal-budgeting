import type { Route } from './+types/categories';

export async function loader({ params: _params }: Route.LoaderArgs) {
  return {};
}

export const Categories = ({ loaderData: _loaderData }: Route.ComponentProps) => {
  return <p>Categories</p>;
};

export default Categories;
