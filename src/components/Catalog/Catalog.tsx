import { FC, ReactNode } from 'react'
import { ScrollView, Text, View } from 'react-native'

import { IProduct } from '@/types/product.interface'

import { cn } from '@/utils/cn'

import Heading from '../ui/Heading'

import CatalogSkeleton from './CatalogSkeleton'
import ProductItem from './ProductItem'

interface ICatalog {
	title?: string
	products?: IProduct[]
	isLoading?: boolean
	emptyState?: ReactNode
}

const Catalog: FC<ICatalog> = ({
	title,
	products,
	isLoading,
	emptyState
}) => {
	const isEmpty = !isLoading && products?.length === 0

	return (
		<View className={cn('mb-4 mt-5', isEmpty && emptyState && 'grow')}>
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
			) : isEmpty && emptyState ? (
				emptyState
			) : (
				<Text className='mt-5 text-muted text-center'>Products not found</Text>
			)}
		</View>
	)
}

export default Catalog
