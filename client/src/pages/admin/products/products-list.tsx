import { useGetProductsQuery } from '@/entities/product/model/use-get-products-query.ts';
import { Link } from 'react-router';
import { PATHS } from '@/config/paths.ts';
import { PlusIcon } from 'lucide-react';
import { Button } from '@/shared/ui/button.tsx';

const ProductsListPage = () => {
	const { data } = useGetProductsQuery();
	return (
		<div>
			<div className='flex items-center justify-between gap-2'>
				<h1>Товары</h1>
				<Button asChild>
					<Link to={PATHS.ADMIN_CREATE_PRODUCT}>
						<PlusIcon /> Добавить товар
					</Link>
				</Button>
			</div>
			{data?.map((product) => (
				<div key={product.id}>{product.name}</div>
			))}
		</div>
	);
};

export default ProductsListPage;
