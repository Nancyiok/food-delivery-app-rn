import { Image, Text, View } from 'react-native'

import { useAuth } from '@/hooks/useAuth'

import { AuthService } from '@/services/auth/auth.services'

import Layout from '../layout/Layout/Layout'
import { Button } from '../ui/Button'
import Heading from '../ui/Heading'

import { useProfile } from './useProfile'

const ProfileFeature = () => {
	const { setUser } = useAuth()
	const { profile } = useProfile()

	return (
		<Layout>
			<Heading isCenter>Profile</Heading>

			<View className='my-6 items-center justify-center'>
				<Image
					source={{ uri: profile?.avatarPath }}
					className='w-40 h-40 rounded-full'
				/>
			</View>
			<Text className='text-center'>{profile?.name}</Text>
			<Button
				onPress={() => AuthService.logout().then(() => setUser(null))}
				title='Logout'
				className='mt-5'
			/>
		</Layout>
	)
}

export default ProfileFeature
