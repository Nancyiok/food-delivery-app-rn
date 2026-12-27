import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons'
import { cssInterop } from 'nativewind'

cssInterop(MaterialDesignIcons, {
	className: {
		target: 'style',
		nativeStyleToProp: { color: true }
	}
})

export const MaterialIcon = MaterialDesignIcons
