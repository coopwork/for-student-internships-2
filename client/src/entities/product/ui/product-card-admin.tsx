import {
	Card,
	CardAction,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from '@/shared/ui/card.tsx';
import { Badge } from '@/shared/ui/badge.tsx';
import { Link } from 'react-router';
import { PATHS } from '@/config/paths.ts';
import { Button } from '@/shared/ui/button.tsx';
import { ShoppingCartIcon } from 'lucide-react';
import type { ProductType } from '@/entities/product/model/types.ts';
import { ENV } from '@/config/environments.ts';
import NO_IMAGE from '@/shared/assets/images/No_Product_Image_Available.webp';
import { id } from 'date-fns/locale';
import { useMutation } from '@tanstack/react-query';
import { deleteProductRequest } from '@/entities/product/api/product.api.ts';
import { QUERY_CLIENT } from '@/shared/api/query-client.ts';
import { toast } from 'sonner';

const ProductCardAdmin = ({ product }: { product: ProductType }) => {
	const product_image = product.image
		? typeof product.image === 'string'
			? `${ENV.CORE_API_URL}${product.image}`
			: `${ENV.CORE_API_URL}${product.image[0]}`
		: NO_IMAGE;

	const deleteMutation = useMutation({
		mutationFn: deleteProductRequest, onSuccess: (isDeleted) => {
			if(isDeleted) {
				QUERY_CLIENT.invalidateQueries({
					queryKey: ['products'],
				});
			}
			else{
				toast.error('Ошибка при удалении продукта');
			}
		}, onError: () => {toast.error('Ошибка при удалении продукта');}
	})

	return (
		<Card className='relative mx-auto w-full max-w-sm pt-0 justify-between'>
			<div className='absolute inset-0 z-30 aspect-video bg-linear-to-t from-black/25 to-transparent' />
			<img
				src={product_image}
				alt={product.name}
				className='relative z-20 aspect-video w-full object-cover'
			/>
			<CardHeader>
				<CardAction>
					<Badge variant='secondary'>Featured</Badge>
				</CardAction>
				<CardTitle className='line-clamp-2'>{product.name}</CardTitle>
				<CardDescription className='line-clamp-3'>
					{product.description}
				</CardDescription>
				<p className='text-xl font-bold'>{product.price}$</p>
			</CardHeader>

			<CardFooter className='flex flex-col gap-2'>
				<Button
					className='w-full'
					variant='outline'
				>
					<Link to={PATHS.ADMIN_EDIT_PRODUCT(product.id)}>Редактировать</Link>
				</Button>
				<Button
					className='w-full'
					variant='destructive'
					onClick={() => deleteMutation.mutate(product.id)}
				>
					Удалить
				</Button>
			</CardFooter>
		</Card>
	);
};

export default ProductCardAdmin;
