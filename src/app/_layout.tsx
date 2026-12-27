import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'

import Toast from '@/components/ui/Toast'

import { AuthProvider } from '@/providers/auth/AuthProvider'

import { RootNavigator } from '@/navigation/RootNavigator'

import '../global.css'
import { persistor, store } from '@/store/store'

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
			<Provider store={store}>
				<PersistGate persistor={persistor} loading={null}>
					<AuthProvider>
						<RootNavigator />
					</AuthProvider>
					<Toast />
				</PersistGate>
			</Provider>
		</QueryClientProvider>
	)
}
