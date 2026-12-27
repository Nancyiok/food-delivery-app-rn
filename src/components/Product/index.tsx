import { useLocalSearchParams } from 'expo-router'
import { Image, Text, View } from 'react-native'

import { convertPrice } from '@/utils/convertPrice'

import { getImageUrl } from '@/config/api.config'

import FavoriteButton from '../Catalog/FavoriteButton'
import Layout from '../layout/Layout/Layout'
import BackHeader from '../ui/BackHeader'

import AddToCartButton from './AddToCartButton'
import ProductSkeleton from './ProductSkeleton'
import { useProduct } from './useProduct'

const ProductFeature = () => {
	const { slug } = useLocalSearchParams<{ slug: string }>()
	const { product, isLoading } = useProduct(slug)

	return (
		<Layout>
			<BackHeader title={product?.name} isLoading={isLoading} />

			{isLoading ? (
				<ProductSkeleton />
			) : product ? (
				<View className='mb-4 mt-5'>
					<View className='items-center rounded-2xl bg-gray-100 p-6'>
						<Image
							source={{ uri: getImageUrl(product.image) }}
							className='h-60 w-60'
							resizeMode='contain'
						/>
						<FavoriteButton productId={product.id} />
					</View>
					<Text className='mt-5 text-2xl font-medium text-primary'>
						{convertPrice(product.price)}
					</Text>
					<AddToCartButton productId={product.id} />
					<Text className='mt-5 text-base text-muted'>
						{product.description}
					</Text>
				</View>
			) : (
				<Text className='mt-5 text-muted'>Product not found</Text>
			)}
		</Layout>
	)
}

export default ProductFeature
