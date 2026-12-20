import { Pressable, PressableProps, Text } from 'react-native'

import { useFormSubmit } from '@/components/ui/Form'

import { Loader } from './Loader'
import { cn } from '@/utils/cn'

interface IButton extends Omit<PressableProps, 'children'> {
	title: string
	type?: 'button' | 'submit'
	className?: string
	isLoading?: boolean
}

export const Button = ({
	title,
	type = 'button',
	className = '',
	onPress,
	isLoading,
	...rest
}: IButton) => {
	const submit = useFormSubmit()

	return (
		<Pressable
			onPress={type === 'submit' && submit ? submit : onPress}
			className={cn(
				'items-center gap-1 rounded-lg bg-primary py-3',
				className
			)}
			disabled={isLoading}
			{...rest}
		>
			{isLoading && <Loader size='sm' colorClassName='text-white' />}
			<Text className='text-center font-medium text-white'>{title}</Text>
		</Pressable>
	)
}
