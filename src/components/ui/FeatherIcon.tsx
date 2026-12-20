import { Feather } from '@react-native-vector-icons/feather'
import { cssInterop } from 'nativewind'

// Цвет иконки берём из className (text-*), а не из пропа color
cssInterop(Feather, {
	className: {
		target: 'style',
		nativeStyleToProp: { color: true }
	}
})

export const FeatherIcon = Feather
