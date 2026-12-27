import { useLocalSearchParams } from 'expo-router'
import { Text } from 'react-native'

import Catalog from '../Catalog/Catalog'
import Layout from '../layout/Layout/Layout'
import BackHeader from '../ui/BackHeader'
import { Loader } from '../ui/Loader'

import { useCategory } from './useCategory'

const CategoryFeature = () => {
	const { slug } = useLocalSearchParams<{ slug: string }>()
	const { category, products, isCategoryLoading, isProductsLoading } =
		useCategory(slug)

	return (
		<Layout>
			<BackHeader title={category?.name} />

			{isCategoryLoading ? (
				<Loader className='mt-5' />
			) : category ? (
				<Catalog
					title='Catalog'
					products={products}
					isLoading={isProductsLoading}
				/>
			) : (
				<Text className='mt-5 text-muted'>Category not found</Text>
			)}
		</Layout>
	)
}

export default CategoryFeature
