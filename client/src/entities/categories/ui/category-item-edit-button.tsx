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
import { EditIcon } from 'lucide-react';

const CategoryItemEditButton = () => {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button
					size='icon'
					variant='outline'
				>
					<EditIcon />
				</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Редактирование категории</DialogTitle>
					<DialogDescription />
				</DialogHeader>
				<DialogFooter>
					<DialogClose asChild>
						<Button variant='outline'>Отменить</Button>
					</DialogClose>
					<Button>Сохранить</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

export default CategoryItemEditButton;
