import { StripeProvider } from '@stripe/stripe-react-native'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'

import Toast from '@/components/ui/Toast'

import { AuthProvider } from '@/providers/auth/AuthProvider'

import { RootNavigator } from '@/navigation/RootNavigator'

import { persistor, store } from '@/store/store'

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
			<Provider store={store}>
				<PersistGate persistor={persistor} loading={null}>
					<StripeProvider
						publishableKey={process.env.STRIPE_KEY as string}
					>
						<AuthProvider>
							<RootNavigator />
						</AuthProvider>
						<Toast />
					</StripeProvider>
				</PersistGate>
			</Provider>
		</QueryClientProvider>
	)
}
