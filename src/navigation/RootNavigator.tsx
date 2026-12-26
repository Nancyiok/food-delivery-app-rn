import { Stack } from 'expo-router'

import { useAuth } from '@/hooks/useAuth'

import { useCheckAuth } from '@/providers/auth/useCheckAuth'

import colors from '@/constants/colors'

export const RootNavigator = () => {
	const { user } = useAuth()

	useCheckAuth()

	return (
		<Stack
			screenOptions={{
				headerShown: false,
				contentStyle: { backgroundColor: colors.surface }
			}}
		>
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
