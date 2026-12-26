import { FC } from 'react'
import { Text, View } from 'react-native'

import { IProduct } from '@/types/product.interface'

import { Loader } from '../ui/Loader'

import ProductItem from './ProductItem'

interface IProducts {
	products?: IProduct[]
	isLoading?: boolean
}

const Products: FC<IProducts> = ({ products, isLoading }) => {
	if (isLoading) return <Loader className='mt-5' />

	if (!products?.length)
		return <Text className='mt-5 text-muted'>Products not found</Text>

	return (
		<View className='mb-4 mt-5 flex-row flex-wrap justify-between gap-y-5'>
			{products.map(product => (
				<ProductItem key={product.id} product={product} />
			))}
		</View>
	)
}

export default Products
