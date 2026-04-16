import CategoryListWidget from '@/widgets/category/category-list-widget.tsx';
import CreateCategoryWidget from '@/widgets/category/create-category-widget.tsx';

const CategoriesPage = () => {
	return (
		<div>
			<div className='flex items-center justify-between gap-2'>
				<h1>Категории</h1>
				<CreateCategoryWidget />
			</div>
			<CategoryListWidget />
		</div>
	);
};

export default CategoriesPage;
