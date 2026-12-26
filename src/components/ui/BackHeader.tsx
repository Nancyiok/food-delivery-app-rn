import { useRouter } from 'expo-router'
import { FC } from 'react'
import { Pressable, View } from 'react-native'

import { FeatherIcon } from './FeatherIcon'
import Heading from './Heading'

interface IBackHeader {
	title?: string
}

const BackHeader: FC<IBackHeader> = ({ title }) => {
	const router = useRouter()

	const goBack = () =>
		router.canGoBack() ? router.back() : router.replace('/')

	return (
		<View className='flex-row items-center gap-3'>
			<Pressable
				onPress={goBack}
				hitSlop={8}
				accessibilityRole='button'
				accessibilityLabel='Go back'
			>
				<FeatherIcon
					name='arrow-left'
					size={26}
					className='text-muted'
				/>
			</Pressable>
			<Heading className='flex-1'>{title}</Heading>
		</View>
	)
}

export default BackHeader
