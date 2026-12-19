import { useState } from 'react'
import { Pressable, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { LoginForm } from '@/components/AuthForms/LoginForm'
import { SignUpForm } from '@/components/AuthForms/SignUpForm'

export default function AuthScreen() {
	const [isReg, setIsReg] = useState(false)

	return (
		<SafeAreaView className='flex-1 justify-center'>
			<Text className='mb-4 px-5 text-2xl font-bold text-gray-900'>
				{isReg ? 'Registration' : 'Login'}
			</Text>

			{isReg ? <SignUpForm /> : <LoginForm />}

			<Pressable onPress={() => setIsReg(!isReg)} className='mt-4 px-5'>
				<Text className='text-center text-sm text-gray-700'>
					{isReg
						? 'Already have an account? Sign in'
						: "Don't have an account? Sign up"}
				</Text>
			</Pressable>
		</SafeAreaView>
	)
}
