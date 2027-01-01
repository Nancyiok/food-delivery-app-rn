import { Link } from 'expo-router'
import { FC } from 'react'
import { Image, Pressable, Text, View } from 'react-native'

import { ICategory } from '@/types/category.interface'

import { getImageUrl } from '@/config/api.config'

import { ROUTES } from '@/constants/routes'

interface ICategoryItem {
	category: ICategory
}

const CategoryItem: FC<ICategoryItem> = ({ category }) => {
	
	return (
		<Link
			href={{
				pathname: ROUTES.category,
				params: { slug: category.slug }
			}}
			asChild
		>
			<Pressable className='w-20 items-center'>
				<View className='rounded-xl bg-gray-100 p-5 mx-2'>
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
			</Pressable>
		</Link>
	)
}

export default CategoryItem
