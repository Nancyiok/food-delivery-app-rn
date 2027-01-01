import { Pressable, Text } from 'react-native'

import { useActions } from '@/hooks/useActions'
import { useCart } from '@/hooks/useCart'

import { IProduct } from '@/types/product.interface'

import { cn } from '@/utils/cn'

import { FeatherIcon } from '../ui/FeatherIcon'

import { MIN_QUANTITY } from '@/constants/shop'

type Props = {
	product: IProduct
}

const AddToCartButton = ({ product }: Props) => {
	const { addToCart, removeFromCart } = useActions()

	const { items } = useCart()

	const isInCart = items.some(cartItem => cartItem.product.id === product.id)

	const cartHandler = () => {
		if (isInCart) {
			removeFromCart(product.id)
		} else {
			addToCart({ product, quantity: MIN_QUANTITY })
		}
	}

	const textColor = cn('text-on-primary', isInCart && 'text-primary')

	return (
		<Pressable
			onPress={cartHandler}
			accessibilityRole='button'
			className={cn(
				'mt-5 flex-row items-center justify-center gap-3 rounded-xl border-2 border-primary bg-primary py-4 active:bg-primary-light',
				isInCart && 'bg-primary/10 active:bg-primary/20'
			)}
		>
			<FeatherIcon
				name={isInCart ? 'check' : 'shopping-cart'}
				size={20}
				className={textColor}
			/>
			<Text className={cn('text-base font-medium', textColor)}>
				{isInCart ? 'In cart' : 'Add to cart'}
			</Text>
		</Pressable>
	)
}

export default AddToCartButton
