import { useState } from 'react'
import { View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function AuthScreen() {
	const [isReg, setIsReg] = useState(false)
	return (
		<SafeAreaView style={{ flex: 1 }}>
			<View></View>
		</SafeAreaView>
	)
}
