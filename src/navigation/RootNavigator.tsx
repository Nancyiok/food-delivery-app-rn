import { Stack } from 'expo-router'

import { useAuth } from '@/hooks/useAuth'

export const RootNavigator = () => {
	const { user } = useAuth()

	return (
		<Stack screenOptions={{ headerShown: false }}>
			<Stack.Protected guard={!!user}>
				<Stack.Screen name='index' />
			</Stack.Protected>
			<Stack.Protected guard={!user}>
				<Stack.Screen name='login' />
				<Stack.Screen name='sign-up' />
			</Stack.Protected>
		</Stack>
	)
}
