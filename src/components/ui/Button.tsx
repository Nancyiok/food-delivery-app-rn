import { Pressable, PressableProps, Text } from 'react-native'

interface IButton extends Omit<PressableProps, 'children'> {
	title: string
	className?: string
}

export const Button = ({ title, className = '', ...rest }: IButton) => {
	return (
		<Pressable
			className={`items-center rounded-xl bg-orange-500 py-3 ${className}`}
			{...rest}
		>
			<Text className='text-base font-semibold text-white'>{title}</Text>
		</Pressable>
	)
}
