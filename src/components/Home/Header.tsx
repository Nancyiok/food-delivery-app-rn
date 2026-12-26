import { FC } from 'react'
import { Text, View } from 'react-native'

import { useProfile } from '../Profile/useProfile'
import { IconLink } from '../ui/IconLink'

const Header: FC = () => {
	const { profile } = useProfile()

	return (
		<View className='flex-row items-center justify-between'>
			<Text className='text-2xl font-medium'>
				Hello, {profile?.name}!
			</Text>

			<IconLink href='/cart' icon='shopping-cart' />
		</View>
	)
}

export default Header
