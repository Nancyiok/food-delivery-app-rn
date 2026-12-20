import { Pressable, PressableProps, Text } from 'react-native'

import { useFormSubmit } from '@/components/ui/Form'

interface IButton extends Omit<PressableProps, 'children'> {
	title: string
	type?: 'button' | 'submit'
	className?: string
}

export const Button = ({
	title,
	type = 'button',
	className = '',
	onPress,
	...rest
}: IButton) => {
	const submit = useFormSubmit()

	return (
		<Pressable
			onPress={type === 'submit' && submit ? submit : onPress}
			className={`items-center rounded-xl bg-orange-500 py-3 ${className}`}
			{...rest}
		>
			<Text className='text-base font-semibold text-white'>{title}</Text>
		</Pressable>
	)
}
