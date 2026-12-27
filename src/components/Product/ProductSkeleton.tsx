import { FC } from 'react'
import { View } from 'react-native'

import Skeleton from '../ui/Skeleton'

const ProductSkeleton: FC = () => {
	return (
		<View className='mb-4 mt-5'>
			<Skeleton className='h-72 rounded-2xl' />
			<Skeleton className='mt-5 h-8 w-20' />
			<Skeleton className='mt-4 h-5' />
			<Skeleton className='mt-2 h-5 w-2/3' />
		</View>
	)
}

export default ProductSkeleton
