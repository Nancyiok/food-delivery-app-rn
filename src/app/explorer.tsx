import { Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ExplorerScreen() {
	return (
		<SafeAreaView className='flex-1 items-center justify-center'>
			<Text className='text-xl font-medium text-foreground'>
				Explorer
			</Text>
		</SafeAreaView>
	)
}
