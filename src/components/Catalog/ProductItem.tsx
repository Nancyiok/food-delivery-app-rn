import { Link } from 'expo-router'
import { FC } from 'react'
import { Image, Pressable, Text, View } from 'react-native'

import { IProduct } from '@/types/product.interface'

import { convertPrice } from '@/utils/convertPrice'

import { getImageUrl } from '@/config/api.config'

import FavoriteButton from './FavoriteButton'
import { ROUTES } from '@/constants/routes'

interface IProductItem {
	product: IProduct
}

const ProductItem: FC<IProductItem> = ({ product }) => {
	return (
		<View className='w-[48%]'>
			<Link
				href={{
					pathname: ROUTES.product,
					params: { slug: product.slug }
				}}
				asChild
			>
				<Pressable>
					<View className='items-center rounded-xl bg-gray-100 p-4'>
						<Image
							source={{ uri: getImageUrl(product.image) }}
							className='h-28 w-28'
							resizeMode='contain'
						/>
					</View>
					<Text
						numberOfLines={1}
						className='mt-2 font-medium text-foreground'
					>
						{product.name}
					</Text>
					{product.category && (
						<Text
							numberOfLines={1}
							className='mt-1 text-sm text-muted'
						>
							{product.category.name}
						</Text>
					)}
					<Text className='mt-1 w-[55px] rounded-full bg-primary-light py-0.5 text-center text-sm font-normal text-white'>
						{convertPrice(product.price)}
					</Text>
				</Pressable>
			</Link>
			<FavoriteButton productId={product.id} />
		</View>
	)
}

export default ProductItem
