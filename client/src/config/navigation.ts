import { PATHS } from '@/config/paths.ts';

const HEADER = [
	{
		title: 'Все товары',
		href: PATHS.PRODUCTS,
		description: 'Полный список товаров',
	},
] as const;

const ADMIN = [
	{
		title: 'Статистика',
		url: '#',
		items: [
			{
				title: 'Метрики',
				url: PATHS.ADMIN_DASHBOARD,
			},
		],
	},
	{
		title: 'Продукты',
		url: '#',
		items: [
			{
				title: 'Список товаров',
				url: PATHS.ADMIN_PRODUCTS,
			},
			{
				title: 'Список категорий',
				url: PATHS.ADMIN_CATEGORIES,
			},
		],
	},
] as const;

export const NAVIGATION = {
	HEADER,
	ADMIN,
} as const;
