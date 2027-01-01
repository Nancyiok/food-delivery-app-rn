import { Image } from 'expo-image'
import { Link } from 'expo-router'
import { FC } from 'react'
import { Pressable, Text, View } from 'react-native'

import { ROUTES } from '@/constants/routes'

const Banner: FC = () => {
	return (
		<View className='mt-5 w-full rounded-2xl bg-primary-light p-5'>
			<View className='pr-28'>
				<Text className='text-xl font-medium text-white'>
					Fast delivery - delicious choice every time!
				</Text>

				<Link href={ROUTES.explorer} asChild>
					<Pressable className='mt-4 w-28 rounded-full bg-black py-2'>
						<Text className='text-center font-medium text-white'>
							Order now
						</Text>
					</Pressable>
				</Link>
			</View>

			<Image
				source={require('@/assets/images/courier.svg')}
				style={{
					position: 'absolute',
					bottom: 0,
					right: 16,
					width: 107,
					height: 136
				}}
				contentFit='contain'
			/>
		</View>
	)
}

export default Banner
