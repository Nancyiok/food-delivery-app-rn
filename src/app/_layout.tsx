import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import Toast from '@/components/ui/Toast'

import { AuthProvider } from '@/providers/auth/AuthProvider'

import { RootNavigator } from '@/navigation/RootNavigator'

import '../global.css'

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: false
		}
	}
})

export default function RootLayout() {
	return (
		<QueryClientProvider client={queryClient}>
			<AuthProvider>
				<RootNavigator />
			</AuthProvider>
			<Toast />
		</QueryClientProvider>
	)
}
