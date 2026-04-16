import { useGetCategoriesQuery } from '@/entities/categories/model/use-get-categories-query.ts';
import CategoryListItem from '@/entities/categories/ui/category-list-item.tsx';

const CategoryListWidget = () => {
	const { data } = useGetCategoriesQuery();

	return (
		<div className='my-5 flex flex-col gap-4'>
			{data?.map((category) => (
				<CategoryListItem
					key={category.id}
					category={category}
				/>
			))}
		</div>
	);
};

export default CategoryListWidget;
