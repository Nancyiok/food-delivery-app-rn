import { FC } from 'react'
import { View } from 'react-native'

import Skeleton from '../ui/Skeleton'

const CatalogSkeleton: FC = () => {
	return (
		<View className='mt-5 flex-row flex-wrap justify-between gap-y-5'>
			{[1, 2, 3, 4].map(item => (
				<View key={item} className='w-[48%]'>
					<Skeleton className='h-36 rounded-xl' />
					<Skeleton className='mt-3 h-5 w-28' />
					<Skeleton className='mt-2 h-4 w-16' />
					<Skeleton className='mt-1 h-6 w-[55px] rounded-full' />
				</View>
			))}
		</View>
	)
}

export default CatalogSkeleton
