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
import { TrashIcon } from 'lucide-react';
import { Button } from '@/shared/ui/button.tsx';

const CategoryItemDeleteButton = () => {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button
					size='icon'
					variant='destructive'
				>
					<TrashIcon />
				</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Подтверждение удаления</DialogTitle>
					<DialogDescription>
						Вы действительно хотите удалить данную категорию?
					</DialogDescription>
				</DialogHeader>
				<DialogFooter>
					<DialogClose asChild>
						<Button variant='outline'>Отменить</Button>
					</DialogClose>
					<Button variant='destructive'>Удалить</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

export default CategoryItemDeleteButton;
