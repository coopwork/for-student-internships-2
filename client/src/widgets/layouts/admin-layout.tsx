import type { ReactNode } from 'react';
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarInset,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarProvider,
	SidebarRail,
	SidebarTrigger,
} from '@/shared/ui/sidebar.tsx';
import { Separator } from '@/shared/ui/separator.tsx';
import { NAVIGATION } from '@/config/navigation.ts';
import { BotIcon } from 'lucide-react';
import { Button } from '@/shared/ui/button.tsx';
import { Link } from 'react-router';
import { PATHS } from '@/config/paths.ts';

const AdminLayout = ({ children }: { children: ReactNode }) => {
	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarHeader>
					<div className='flex items-center gap-2'>
						<BotIcon className='size-12' />
						<span className='font-bold text-xl'>
							ROBO/<span className='text-destructive'>ADMIN</span>
						</span>
					</div>
				</SidebarHeader>
				<SidebarContent>
					{NAVIGATION.ADMIN.map((item) => (
						<SidebarGroup key={item.title}>
							<SidebarGroupLabel>{item.title}</SidebarGroupLabel>
							<SidebarGroupContent>
								<SidebarMenu>
									{item.items.map((item) => (
										<SidebarMenuItem key={item.title}>
											<SidebarMenuButton asChild>
												<Link to={item.url}>{item.title}</Link>
											</SidebarMenuButton>
										</SidebarMenuItem>
									))}
								</SidebarMenu>
							</SidebarGroupContent>
						</SidebarGroup>
					))}
				</SidebarContent>
				<SidebarRail />
				<SidebarFooter>
					<Button
						asChild
						variant='ghost'
					>
						<Link to={PATHS.HOME}>Выйти</Link>
					</Button>
				</SidebarFooter>
			</Sidebar>
			<SidebarInset>
				<header className='flex h-16 shrink-0 items-center gap-2 border-b px-4'>
					<SidebarTrigger className='-ml-1' />
					<Separator
						orientation='vertical'
						className='mr-2 data-[orientation=vertical]:h-4'
					/>
				</header>
				<div className='flex flex-1 flex-col gap-4 p-4'>{children}</div>
			</SidebarInset>
		</SidebarProvider>
	);
};

export default AdminLayout;
