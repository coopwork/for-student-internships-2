import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/shared/ui/dialog.tsx';
import { Button } from '@/shared/ui/button.tsx';
import { Loader, PlusIcon } from 'lucide-react';
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
} from '@/shared/ui/field.tsx';
import { Controller, useForm } from 'react-hook-form';
import { Input } from '@/shared/ui/input.tsx';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCategories } from '@/entities/categories/model/use-categories.ts';
import { useState } from 'react';

const formSchema = z.object({
	name: z.string().min(1, ''),
	label: z.string().min(1, ''),
});

const CategoryCreateButton = () => {
	const [open, setOpen] = useState(false);
	const { create } = useCategories(setOpen);
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: '',
			label: '',
		},
	});

	async function onSubmit(data: z.infer<typeof formSchema>) {
		create.mutate(data);
		// form.reset();
	}

	return (
		<Dialog
			open={open}
			onOpenChange={setOpen}
		>
			<DialogTrigger asChild>
				<Button>
					<PlusIcon /> Добавить категорию
				</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Добавление категории</DialogTitle>
					<DialogDescription />
				</DialogHeader>
				<form onSubmit={form.handleSubmit(onSubmit)}>
					<FieldGroup>
						<Controller
							name='name'
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel htmlFor='name'>Имя</FieldLabel>
									<Input
										{...field}
										id='name'
										aria-invalid={fieldState.invalid}
										placeholder='Введите имя категории'
										autoComplete='off'
									/>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
						<Controller
							name='label'
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel htmlFor='label'>Label</FieldLabel>
									<Input
										{...field}
										id='label'
										aria-invalid={fieldState.invalid}
										placeholder='Введите label категории'
										autoComplete='off'
									/>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
					</FieldGroup>
					{create.error?.message && (
						<div className='text-destructive mt-3'>
							<p>{create.error?.message}</p>
						</div>
					)}
					<DialogFooter className='w-full mt-7'>
						<DialogClose asChild>
							<Button
								type='button'
								variant='outline'
							>
								Отменить
							</Button>
						</DialogClose>
						<Button
							disabled={create.isPending}
							type='submit'
						>
							{create.isPending && <Loader className='animate-spin' />} Добавить
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
};

export default CategoryCreateButton;
