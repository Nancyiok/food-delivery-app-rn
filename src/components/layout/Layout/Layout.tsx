import { FC, PropsWithChildren } from 'react'
import { ScrollView, View } from 'react-native'

import { cn } from '@/utils/cn'

interface ILayout {
	className?: string
}

const Layout: FC<PropsWithChildren<ILayout>> = ({ children, className }) => {
	return (
		<View className={cn('h-full w-full bg-white mt-16 px-4', className)}>
			<ScrollView>{children}</ScrollView>
		</View>
	)
}

export default Layout
