import { FC } from 'react'
import { ScrollView, Text, View } from 'react-native'

import { IProduct } from '@/types/product.interface'

import Heading from '../ui/Heading'

import CatalogSkeleton from './CatalogSkeleton'
import ProductItem from './ProductItem'

interface ICatalog {
	title?: string
	products?: IProduct[]
	isLoading?: boolean
}

const Catalog: FC<ICatalog> = ({ title, products, isLoading }) => {
	return (
		<View className='mb-4 mt-5'>
			{title && <Heading>{title}</Heading>}

			{isLoading ? (
				<CatalogSkeleton />
			) : products?.length ? (
				<ScrollView
					className='mt-5'
					contentContainerClassName='flex-row flex-wrap justify-between gap-y-5'
				>
					{products.map(product => (
						<ProductItem key={product.id} product={product} />
					))}
				</ScrollView>
			) : (
				<Text className='mt-5 text-muted text-center'>Products not found</Text>
			)}
		</View>
	)
}

export default Catalog
