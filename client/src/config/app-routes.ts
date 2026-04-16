import { PATHS } from '@/config/paths.ts';
import { lazy } from 'react';
import CommonLayout from '@/widgets/layouts/common-layout.tsx';
import AuthLayout from '@/widgets/layouts/auth-layout.tsx';
import AdminLayout from '@/widgets/layouts/admin-layout.tsx';

const SignInPage = lazy(() => import('@/pages/auth/sign-in.tsx'));
const SignUpPage = lazy(() => import('@/pages/auth/sign-up.tsx'));
const HomePage = lazy(() => import('@/pages/home.tsx'));
const OrderPage = lazy(() => import('@/pages/user/order.tsx'));
const ProductsPage = lazy(() => import('@/pages/products.tsx'));
const ProductDetailsPage = lazy(() => import('@/pages/product-details.tsx'));
const ProductsCreatePage = lazy(
	() => import('@/pages/admin/products/products-create.tsx'),
);
const ProductsEditPage = lazy(
	() => import('@/pages/admin/products/products-edit.tsx'),
);

const AdminDashboardPage = lazy(() => import('@/pages/admin/dashboard.tsx'));
const AdminProductsListPage = lazy(
	() => import('@/pages/admin/products/products-list.tsx'),
);
const AdminCategoriesPage = lazy(() => import('@/pages/admin/categories.tsx'));

const COMMON = [
	{
		path: PATHS.HOME,
		element: HomePage,
		layout: CommonLayout,
	},
	{
		path: PATHS.PRODUCTS,
		element: ProductsPage,
		layout: CommonLayout,
	},
	{
		path: PATHS.PRODUCT_BY_ID(':productId'),
		element: ProductDetailsPage,
		layout: CommonLayout,
	},
] as const;

const UNKNOWN = [
	...COMMON,
	{
		path: PATHS.SIGN_IN,
		element: SignInPage,
		layout: AuthLayout,
	},
	{
		path: PATHS.SING_UP,
		element: SignUpPage,
		layout: AuthLayout,
	},
] as const;

const USER = [
	...COMMON,
	{
		path: PATHS.ORDER,
		element: OrderPage,
		layout: CommonLayout,
	},
] as const;

const ADMIN = [
	...USER,
	{
		path: PATHS.ADMIN_DASHBOARD,
		element: AdminDashboardPage,
		layout: AdminLayout,
	},
	{
		path: PATHS.ADMIN_PRODUCTS,
		element: AdminProductsListPage,
		layout: AdminLayout,
	},
	{
		path: PATHS.ADMIN_CREATE_PRODUCT,
		element: ProductsCreatePage,
		layout: AdminLayout,
	},
	{
		path: PATHS.ADMIN_EDIT_PRODUCT(':productId'),
		element: ProductsEditPage,
		layout: AdminLayout,
	},
	{
		path: PATHS.ADMIN_CREATE_PRODUCT,
		element: AdminDashboardPage,
		layout: AdminLayout,
	},
	{
		path: PATHS.ADMIN_SEE_PRODUCT(':productId'),
		element: AdminDashboardPage,
		layout: AdminLayout,
	},
	{
		path: PATHS.ADMIN_EDIT_PRODUCT(':productId'),
		element: AdminDashboardPage,
		layout: AdminLayout,
	},
	{
		path: PATHS.ADMIN_CATEGORIES,
		element: AdminCategoriesPage,
		layout: AdminLayout,
	},
] as const;

export const ROUTES = {
	UNKNOWN,
	USER,
	ADMIN,
} as const;
