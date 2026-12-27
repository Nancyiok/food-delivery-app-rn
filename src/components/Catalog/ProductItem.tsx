import { Link } from 'expo-router'
import { FC } from 'react'
import { Image, Pressable, Text, View } from 'react-native'

import { IProduct } from '@/types/product.interface'

import { getImageUrl } from '@/config/api.config'

interface IProductItem {
	product: IProduct
}

const ProductItem: FC<IProductItem> = ({ product }) => {
	return (
		<Link
			href={{
				pathname: '/product/[slug]',
				params: { slug: product.slug }
			}}
			asChild
		>
			<Pressable className='w-[48%]'>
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
					<Text numberOfLines={1} className='mt-1 text-sm text-muted'>
						{product.category.name}
					</Text>
				)}
				<Text className='mt-1 font-medium text-primary'>
					${product.price}
				</Text>
			</Pressable>
		</Link>
	)
}

export default ProductItem
