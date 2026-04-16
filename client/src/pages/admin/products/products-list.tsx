import { useGetProductsQuery } from '@/entities/product/model/use-get-products-query.ts';
import { Link } from 'react-router';
import { PATHS } from '@/config/paths.ts';
import { PlusIcon } from 'lucide-react';
import { Button } from '@/shared/ui/button.tsx';
import ProductCardAdmin from '@/entities/product/ui/product-card-admin';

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
			<section className='grid grid-cols-4 gap-4 mt-4'>
			{data?.map((product) => (
				<ProductCardAdmin key={product.id} product={product} />
			))}
			</section>
		</div>
	);
};

export default ProductsListPage;
