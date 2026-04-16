import { useMutation } from '@tanstack/react-query';
import { createCategoryRequest } from '@/entities/categories/api/categories.api.ts';
import { toast } from 'sonner';
import { QUERY_CLIENT } from '@/shared/api/query-client.ts';

export const useCategories = (setOpen: (open: boolean) => void) => {
	const createMutation = useMutation({
		mutationFn: createCategoryRequest,
		onSuccess: (data) => {
			QUERY_CLIENT.invalidateQueries({
				queryKey: ['categories'],
			});
			setOpen(false);
			toast.success(`Категория "${data.label}" успешно добавлена`);
		},
		onError: (err) => {
			toast.error(err?.message ?? 'Произошла ошибка при добавлении категории');
		},
	});

	return {
		create: createMutation,
	};
};
