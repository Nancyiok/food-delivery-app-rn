import { FC } from 'react'
import { View } from 'react-native'

import Skeleton from '@/components/ui/Skeleton'

const CategoriesSkeleton: FC = () => {
	return (
		<View className='mt-5 flex-row gap-5 overflow-hidden'>
			{[1, 2, 3, 4].map(item => (
				<View key={item} className='w-20 items-center'>
					<Skeleton className='h-20 w-20 rounded-xl' />
					<Skeleton className='mt-3 h-4 w-14' />
				</View>
			))}
		</View>
	)
}

export default CategoriesSkeleton
