import { Text, View } from 'react-native'

import { useCart } from '@/hooks/useCart'

import { convertPrice } from '@/utils/convertPrice'

import Layout from '../layout/Layout/Layout'
import BackHeader from '../ui/BackHeader'
import { Button } from '../ui/Button'
import EmptyState from '../ui/EmptyState'

import CartItem from './CartItem'
import { useCheckout } from './useCheckout'

const CartFeature = () => {
	const { items, total } = useCart()

	const { onCheckout } = useCheckout()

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
						onPress={onCheckout}
						accessibilityRole='button'
						className='mt-5 active:bg-primary-light'
					/>
				</View>
			) : (
				<EmptyState
					image={require('@/assets/images/empty-cart.svg')}
					title='Your cart is empty'
					text='Add something tasty and it will appear here'
				/>
			)}
		</Layout>
	)
}

export default CartFeature
