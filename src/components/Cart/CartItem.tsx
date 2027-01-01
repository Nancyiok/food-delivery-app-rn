import { Link } from 'expo-router'
import { FC } from 'react'
import { Image, Pressable, Text, View } from 'react-native'

import { useActions } from '@/hooks/useActions'

import { ICartItem } from '@/types/cart.interface'

import { cn } from '@/utils/cn'
import { convertPrice } from '@/utils/convertPrice'

import { getImageUrl } from '@/config/api.config'

import { FeatherIcon } from '../ui/FeatherIcon'

import { ROUTES } from '@/constants/routes'
import { MIN_QUANTITY } from '@/constants/shop'
import { HIT_SLOP } from '@/constants/ui'

interface ICartItemProps {
	item: ICartItem
}

const CartItem: FC<ICartItemProps> = ({ item }) => {
	const { changeQuantity, removeFromCart } = useActions()
	const { id, product, quantity } = item
	const isMinQuantity = quantity === MIN_QUANTITY

	return (
		<View className='flex-row items-center gap-4'>
			<Link
				href={{
					pathname: ROUTES.product,
					params: { slug: product.slug }
				}}
				asChild
			>
				<Pressable className='rounded-xl bg-gray-100 p-3'>
					<Image
						source={{ uri: getImageUrl(product.image) }}
						className='h-16 w-16'
						resizeMode='contain'
					/>
				</Pressable>
			</Link>

			<View className='flex-1'>
				<Text numberOfLines={1} className='font-medium text-foreground'>
					{product.name}
				</Text>
				<Text className='mt-1 text-sm text-primary'>
					{convertPrice(product.price)}
				</Text>

				<View className='mt-2 flex-row items-center gap-3'>
					<Pressable
						onPress={() => changeQuantity({ id, type: 'minus' })}
						disabled={isMinQuantity}
						hitSlop={HIT_SLOP}
						accessibilityRole='button'
						accessibilityLabel='Decrease quantity'
						className={cn(
							'rounded-full bg-gray-100 p-1.5',
							isMinQuantity && 'opacity-40'
						)}
					>
						<FeatherIcon
							name='minus'
							size={16}
							className='text-muted'
						/>
					</Pressable>
					<Text className='min-w-5 text-center font-medium text-foreground'>
						{quantity}
					</Text>
					<Pressable
						onPress={() => changeQuantity({ id, type: 'plus' })}
						hitSlop={HIT_SLOP}
						accessibilityRole='button'
						accessibilityLabel='Increase quantity'
						className='rounded-full bg-gray-100 p-1.5'
					>
						<FeatherIcon
							name='plus'
							size={16}
							className='text-muted'
						/>
					</Pressable>
				</View>
			</View>

			<Pressable
				onPress={() => removeFromCart(id)}
				hitSlop={HIT_SLOP}
				accessibilityRole='button'
				accessibilityLabel='Remove from cart'
			>
				<FeatherIcon name='trash-2' size={20} className='text-danger' />
			</Pressable>
		</View>
	)
}

export default CartItem
