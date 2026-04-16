export const PATHS = {
	SIGN_IN: '/sign-in',
	SING_UP: '/sign-up',
	HOME: '/',
	PRODUCTS: '/products',
	PRODUCT_BY_ID: (id: string | number) => `/products/${id}`,
	ORDER: '/order',
	ADMIN_DASHBOARD: '/admin/dashboard',
	ADMIN_PRODUCTS: '/admin/products',
	ADMIN_CREATE_PRODUCT: '/admin/products/create',
	ADMIN_SEE_PRODUCT: (id: string | number) => `/admin/products/${id}`,
	ADMIN_EDIT_PRODUCT: (id: string | number) => `/admin/products/${id}/edit`,
	ADMIN_CATEGORIES: '/admin/categories',
} as const;
