import { useRouter } from 'expo-router'
import { FC } from 'react'
import { Pressable, View } from 'react-native'

import { FeatherIcon } from './FeatherIcon'
import Heading from './Heading'
import Skeleton from './Skeleton'
import { ROUTES } from '@/constants/routes'
import { HIT_SLOP } from '@/constants/ui'

interface IBackHeader {
	title?: string
	isLoading?: boolean
}

const BackHeader: FC<IBackHeader> = ({ title, isLoading }) => {
	const router = useRouter()

	const goBack = () =>
		router.canGoBack() ? router.back() : router.replace(ROUTES.home)

	return (
		<View className='flex-row items-center gap-3'>
			<Pressable
				onPress={goBack}
				hitSlop={HIT_SLOP}
				accessibilityRole='button'
				accessibilityLabel='Go back'
			>
				<FeatherIcon
					name='arrow-left'
					size={26}
					className='text-muted'
				/>
			</Pressable>
			{isLoading ? (
				<Skeleton className='h-7 w-32' />
			) : (
				<Heading className='flex-1'>{title}</Heading>
			)}
		</View>
	)
}

export default BackHeader
