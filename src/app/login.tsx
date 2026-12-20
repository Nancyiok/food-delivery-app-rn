import { SafeAreaView } from 'react-native-safe-area-context'

import { LoginForm } from '@/components/AuthForms/LoginForm'

export default function LoginScreen() {
	return (
		<SafeAreaView className='flex-1'>
			<LoginForm />
		</SafeAreaView>
	)
}
