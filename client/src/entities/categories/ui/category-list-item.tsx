import type { CategoryType } from '@/entities/categories/model/types.ts';
import { Card, CardAction, CardHeader, CardTitle } from '@/shared/ui/card.tsx';
import CategoryItemDeleteButton from '@/entities/categories/ui/category-item-delete-button.tsx';
import CategoryItemEditButton from '@/entities/categories/ui/category-item-edit-button.tsx';

type PropsType = { category: CategoryType };
const CategoryListItem = ({ category }: PropsType) => {
	return (
		<Card className='p-4 flex-row justify-between items-center'>
			<CardHeader className='p-0'>
				<CardTitle>{category.label}</CardTitle>
			</CardHeader>
			<CardAction className='p-0 flex items-center gap-2'>
				<CategoryItemEditButton />
				<CategoryItemDeleteButton />
			</CardAction>
		</Card>
	);
};

export default CategoryListItem;
