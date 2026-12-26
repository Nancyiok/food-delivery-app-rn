import { usePathname } from 'expo-router'

import { IconLink } from '@/components/ui/IconLink'

import { IMenuItem } from './menu.interface'

interface IMenuItemProps {
	item: IMenuItem
}

const MenuItem = ({ item }: IMenuItemProps) => {
	const pathname = usePathname()
	const isActive = pathname === item.path

	return (
		<IconLink
			href={item.path}
			icon={item.icon}
			className='w-[20%] items-center'
			iconClassName={isActive ? 'text-primary' : 'text-placeholder'}
		/>
	)
}

export default MenuItem
