import { StatusBar } from 'expo-status-bar'

import HomeFeature from '@/components/Home'

export default function HomeScreen() {
	return (
		<>
			<HomeFeature />
			<StatusBar style="auto" />
		</>
	)
}
