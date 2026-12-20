import { SafeAreaView } from 'react-native-safe-area-context'

import { SignUpForm } from '@/components/AuthForms/SignUpForm'

export default function SignUpScreen() {
	return (
		<SafeAreaView className='flex-1'>
			<SignUpForm />
		</SafeAreaView>
	)
}
