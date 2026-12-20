import { Slot } from 'expo-router'
import { View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import BottomMenu from '@/components/layout/BottomMenu/BottomMenu'

export default function AppLayout() {
	return (
		<SafeAreaView className='flex-1'>
			<View className='flex-1'>
				<Slot />
			</View>
			<BottomMenu />
		</SafeAreaView>
	)
}
