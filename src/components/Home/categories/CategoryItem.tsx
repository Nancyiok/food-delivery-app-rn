import { FC } from 'react'
import { Image, Text, View } from 'react-native'

import { ICategory } from '@/types/category.interface'

import { getImageUrl } from '@/config/api.config'

interface ICategoryItem {
	category: ICategory
}

const CategoryItem: FC<ICategoryItem> = ({ category }) => {
	return (
		<View className='w-20 items-center'>
			<View className='rounded-xl bg-gray-100 p-4'>
				<Image
					source={{ uri: getImageUrl(category.image) }}
					className='h-10 w-10'
					resizeMode='contain'
				/>
			</View>
			<Text
				numberOfLines={1}
				className='mt-2 text-sm font-medium text-foreground'
			>
				{category.name}
			</Text>
		</View>
	)
}

export default CategoryItem
