import { Link, usePathname } from 'expo-router'
import { Pressable } from 'react-native'

import { FeatherIcon } from '@/components/ui/FeatherIcon'

import { IMenuItem } from './menu.interface'

interface IMenuItemProps {
	item: IMenuItem
}

const MenuItem = ({ item }: IMenuItemProps) => {
	const pathname = usePathname()
	const isActive = pathname === item.path

	return (
		<Link href={item.path} asChild>
			<Pressable className='w-[20%] items-center'>
				<FeatherIcon
					name={item.icon}
					size={26}
					className={isActive ? 'text-primary' : 'text-placeholder'}
				/>
			</Pressable>
		</Link>
	)
}

export default MenuItem
