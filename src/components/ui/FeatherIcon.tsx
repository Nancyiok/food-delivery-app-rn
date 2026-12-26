import { Feather } from '@react-native-vector-icons/feather'
import { cssInterop } from 'nativewind'

cssInterop(Feather, {
	className: {
		target: 'style',
		nativeStyleToProp: { color: true }
	}
})

export const FeatherIcon = Feather
