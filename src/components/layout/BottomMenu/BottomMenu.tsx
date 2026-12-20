import { View } from 'react-native'

import MenuItem from './MenuItem'
import { menuItems } from './menu.data'

const BottomMenu = () => {
	return (
		<View className='flex-row items-center justify-between border-t border-line bg-surface px-2 py-3'>
			{menuItems.map(item => (
				<MenuItem key={item.path.toString()} item={item} />
			))}
		</View>
	)
}

export default BottomMenu
