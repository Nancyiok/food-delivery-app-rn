import { Link } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function HomeScreen() {
	return (
		<>
			<SafeAreaView style={{ flex: 1 }}>
				<Text>Delivery app</Text>
				<Link href='/login'>
					<Text>To login</Text>
				</Link>
			</SafeAreaView>
			<StatusBar style='light' />
		</>
	)
}
