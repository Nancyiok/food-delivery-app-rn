import { Stack } from 'expo-router'

import { useAuth } from '@/hooks/useAuth'

import { useCheckAuth } from '@/providers/auth/useCheckAuth'

export const RootNavigator = () => {
	const { user } = useAuth()

	// проверка сессии при запуске
	useCheckAuth()

	return (
		<Stack screenOptions={{ headerShown: false }}>
			<Stack.Protected guard={!!user}>
				<Stack.Screen name='(app)' />
			</Stack.Protected>
			<Stack.Protected guard={!user}>
				<Stack.Screen name='login' />
				<Stack.Screen name='sign-up' />
			</Stack.Protected>
		</Stack>
	)
}
