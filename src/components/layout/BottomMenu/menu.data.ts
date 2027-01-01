import { IMenuItem } from './menu.interface'
import { ROUTES } from '@/constants/routes'

export const menuItems: IMenuItem[] = [
	{ icon: 'home', path: ROUTES.home },
	{ icon: 'heart', path: ROUTES.favorites },
	{ icon: 'search', path: ROUTES.search },
	{ icon: 'shopping-bag', path: ROUTES.explorer },
	{ icon: 'user', path: ROUTES.profile }
]
