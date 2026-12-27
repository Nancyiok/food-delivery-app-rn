import { Text, View } from 'react-native'
import Toast from 'react-native-toast-message'

import { useCart } from '@/hooks/useCart'

import { convertPrice } from '@/utils/convertPrice'

import Layout from '../layout/Layout/Layout'
import BackHeader from '../ui/BackHeader'
import { Button } from '../ui/Button'

import CartItem from './CartItem'

const CartFeature = () => {
	const { items, total } = useCart()

	// TODO: send the order when the backend gets an orders endpoint
	const placeOrder = () => {
		Toast.show({
			type: 'info',
			text1: 'Checkout is not available yet'
		})
	}

	return (
		<Layout>
			<BackHeader title='Cart' />

			{items.length ? (
				<View className='mb-4 mt-5'>
					<View className='gap-4'>
						{items.map(item => (
							<CartItem key={item.id} item={item} />
						))}
					</View>

					<View className='mt-5 flex-row items-center justify-between border-t border-line pt-4'>
						<Text className='text-lg text-muted'>Total</Text>
						<Text className='text-2xl font-medium text-primary'>
							{convertPrice(total)}
						</Text>
					</View>

					<Button
						title='Place order'
						onPress={placeOrder}
						accessibilityRole='button'
						className='mt-5 active:bg-primary-light'
					/>
				</View>
			) : (
				<Text className='mt-5 text-center text-muted'>
					Your cart is empty
				</Text>
			)}
		</Layout>
	)
}

export default CartFeature
