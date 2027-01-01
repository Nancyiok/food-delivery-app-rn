import { Image } from 'expo-image'
import { useRouter } from 'expo-router'
import { Text, View } from 'react-native'

import { ROUTES } from '@/constants/routes'

import { Button } from '../ui/Button'
import Heading from '../ui/Heading'

const ThanksFeature = () => {
	const router = useRouter()

	return (
		<View className='flex-1 items-center justify-center bg-white px-4'>
			<Image
				source={require('@/assets/images/order-success.svg')}
				style={{ width: 280, height: 260 }}
				contentFit='contain'
			/>
			<Heading isCenter className='mt-6 text-2xl'>
				Thank you for your order!
			</Heading>
			<Text className='mt-2 text-center text-base text-muted'>
				Your payment was successful. We are already preparing your food.
			</Text>
			<Button
				title='Back to home'
				onPress={() => router.replace(ROUTES.home)}
				accessibilityRole='button'
				className='mt-8 w-full active:bg-primary-light'
			/>
		</View>
	)
}

export default ThanksFeature
