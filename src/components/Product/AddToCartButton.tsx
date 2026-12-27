import { useState } from 'react'
import { Pressable, Text } from 'react-native'

import { useActions } from '@/hooks/useActions'

import { cn } from '@/utils/cn'

import { FeatherIcon } from '../ui/FeatherIcon'

type Props = {
	productId: string
}

const AddToCartButton = ({ productId }: Props) => {
	const [isInCart, setIsInCart] = useState(false)
	const textColor = cn('text-on-primary', isInCart && 'text-primary')

	const { addToCart, removeFromCart } = useActions()

	return (
		<Pressable
			onPress={() => setIsInCart(prev => !prev)}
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
