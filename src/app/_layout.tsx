import Toast from '@/components/ui/Toast'

import { AuthProvider } from '@/providers/auth/AuthProvider'

import { RootNavigator } from '@/navigation/RootNavigator'

import '../global.css'

export default function RootLayout() {
	return (
		<>
			<AuthProvider>
				<RootNavigator />
			</AuthProvider>
			<Toast />
		</>
	)
}
