import { useStripe } from '@stripe/stripe-react-native'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'expo-router'

import { useActions } from '@/hooks/useActions'
import { useCart } from '@/hooks/useCart'

import { OrderService } from '@/services/order.service'

import { MUTATION_KEYS } from '@/constants/query-keys'
import { ROUTES } from '@/constants/routes'
import { MERCHANT_NAME } from '@/constants/shop'

export const useCheckout = () => {
	const router = useRouter()
	const { items } = useCart()
	const { reset } = useActions()

	const { initPaymentSheet, presentPaymentSheet } = useStripe()

	const { mutateAsync: placeOrder } = useMutation({
		mutationKey: [MUTATION_KEYS.placeOrder],
		mutationFn: () =>
			OrderService.place({
				items: items.map(item => ({
					price: item.product.price,
					quantity: item.quantity,
					productId: item.product.id
				}))
			})
	})

	const onCheckout = async () => {
		try {
			const { clientSecret } = await placeOrder()

			const { error } = await initPaymentSheet({
				merchantDisplayName: MERCHANT_NAME,
				paymentIntentClientSecret: clientSecret
			})

			if (error) {
				console.error('Error initializing payment sheet:', error)
				return
			}

			const { error: paymentError } = await presentPaymentSheet()

			if (paymentError) {
				console.error('Error presenting payment sheet:', paymentError)
				return
			}

			reset()
			router.replace(ROUTES.thanks)
		} catch (error) {
			console.error('Error during checkout:', error)
		}
	}

	return { onCheckout }
}
