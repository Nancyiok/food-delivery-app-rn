import { FC, PropsWithChildren } from 'react'
import { ScrollView, View } from 'react-native'

import { cn } from '@/utils/cn'

interface ILayout {
	className?: string
}

const Layout: FC<PropsWithChildren<ILayout>> = ({ children, className }) => {
	return (
		<View className={cn('h-full w-full bg-white px-4 pt-4', className)}>
			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerClassName='grow'
			>
				{children}
			</ScrollView>
		</View>
	)
}

export default Layout
