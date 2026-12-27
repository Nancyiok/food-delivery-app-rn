import { FC } from 'react'
import { View } from 'react-native'

import { cn } from '@/utils/cn'

interface ISkeleton {
	className?: string
}

const Skeleton: FC<ISkeleton> = ({ className }) => {
	return (
		<View
			className={cn('animate-pulse rounded-lg bg-gray-200', className)}
		/>
	)
}

export default Skeleton
