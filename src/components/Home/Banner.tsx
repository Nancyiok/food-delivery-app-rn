import { Link } from 'expo-router'
import { FC } from 'react'
import { Image, Pressable, Text, View } from 'react-native'

const Banner: FC = () => {
	return (
		<View className='mt-5 w-full rounded-2xl bg-[#47AA52] p-5'>
			<View className='pr-28'>
				<Text className='text-xl font-medium text-white'>
					Fast delivery - delicious choice every time!
				</Text>

				<Link href='/explorer' asChild>
					<Pressable className='mt-4 w-28 rounded-full bg-black py-2'>
						<Text className='text-center font-medium text-white'>
							Order now
						</Text>
					</Pressable>
				</Link>
			</View>

			<Image
				source={require('@/assets/images/courier.png')}
				className='absolute bottom-0 right-4 h-[136px] w-[107px]'
			/>
		</View>
	)
}

export default Banner
