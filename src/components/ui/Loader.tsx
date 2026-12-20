import { ActivityIndicator, View } from 'react-native'

import { cn } from '@/utils/cn'

type LoaderSize = 'sm' | 'md' | 'lg' | 'xl'

interface ILoader {
	size?: LoaderSize
	colorClassName?: string
	className?: string
}

const SIZES: Record<LoaderSize, { size: 'small' | 'large'; scale: number }> = {
	sm: { size: 'small', scale: 1 },
	md: { size: 'large', scale: 1 },
	lg: { size: 'large', scale: 1.5 },
	xl: { size: 'large', scale: 2 }
}

export const Loader = ({
	size = 'md',
	colorClassName = 'text-primary',
	className = ''
}: ILoader) => {
	const { size: baseSize, scale } = SIZES[size]

	return (
		<View className={cn('items-center justify-center', className)}>
			<ActivityIndicator
				size={baseSize}
				className={colorClassName}
				style={{ transform: [{ scale }] }}
			/>
		</View>
	)
}
