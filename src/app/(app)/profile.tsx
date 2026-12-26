import { SafeAreaView } from 'react-native-safe-area-context'

import ProfileFeature from '@/components/Profile'

export default function ProfileScreen() {
	return (
		<SafeAreaView className='flex-1 items-center justify-center'>
			<ProfileFeature />
		</SafeAreaView>
	)
}
