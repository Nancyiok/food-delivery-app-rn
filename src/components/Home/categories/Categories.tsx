import { FC } from 'react'
import { ScrollView, Text, View } from 'react-native'

import Heading from '@/components/ui/Heading'

import CategoriesSkeleton from './CategoriesSkeleton'
import CategoryItem from './CategoryItem'
import { useGetAllCategories } from './useGetAllCategories'

const Categories: FC = () => {
	const { categories, isLoading } = useGetAllCategories()

	return (
		<View className='mb-4 mt-5'>
			<Heading>Categories</Heading>

			{isLoading ? (
				<CategoriesSkeleton />
			) : categories?.length ? (
				<ScrollView
					horizontal
					showsHorizontalScrollIndicator={false}
					className='mt-5 '
					contentContainerClassName='gap-5'
				>
					{categories.map(category => (
						<CategoryItem key={category.id} category={category} />
					))}
				</ScrollView>
			) : (
				<Text className='mt-5 text-muted'>Categories not found</Text>
			)}
		</View>
	)
}

export default Categories
