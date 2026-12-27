import { useLocalSearchParams } from 'expo-router'
import { Text } from 'react-native'

import Catalog from '../Catalog/Catalog'
import Layout from '../layout/Layout/Layout'
import BackHeader from '../ui/BackHeader'

import { useCategory } from './useCategory'

const CategoryFeature = () => {
	const { slug } = useLocalSearchParams<{ slug: string }>()
	const { category, products, isCategoryLoading, isProductsLoading } =
		useCategory(slug)

	return (
		<Layout>
			<BackHeader title={category?.name} isLoading={isCategoryLoading} />

			{isCategoryLoading || category ? (
				<Catalog
					title='Catalog'
					products={products}
					isLoading={isCategoryLoading || isProductsLoading}
				/>
			) : (
				<Text className='mt-5 text-muted'>Category not found</Text>
			)}
		</Layout>
	)
}

export default CategoryFeature
