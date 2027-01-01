import { FC } from 'react'
import { Text, View } from 'react-native'

import { useProfile } from '../Profile/useProfile'
import { IconLink } from '../ui/IconLink'
import Skeleton from '../ui/Skeleton'

import { ROUTES } from '@/constants/routes'

const Header: FC = () => {
	const { profile, isLoading } = useProfile()

	return (
		<View className='flex-row items-center justify-between'>
			{isLoading ? (
				<Skeleton className='h-8 w-48' />
			) : (
				<Text className='text-2xl font-medium'>
					Hello, {profile?.name}!
				</Text>
			)}

			<IconLink href={ROUTES.cart} icon='shopping-cart' />
		</View>
	)
}

export default Header
