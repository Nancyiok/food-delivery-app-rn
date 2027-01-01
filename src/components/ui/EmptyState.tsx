import { Image, ImageProps } from 'expo-image'
import { FC } from 'react'
import { Text, View } from 'react-native'

import Heading from './Heading'

interface IEmptyState {
	image: ImageProps['source']
	title: string
	text: string
}

const EmptyState: FC<IEmptyState> = ({ image, title, text }) => {
	return (
		<View className='grow items-center justify-center py-6'>
			<Image
				source={image}
				style={{ width: 216, height: 198 }}
				contentFit='contain'
			/>
			<Heading isCenter className='mt-4'>
				{title}
			</Heading>
			<Text className='mt-2 text-center text-muted'>{text}</Text>
		</View>
	)
}

export default EmptyState
