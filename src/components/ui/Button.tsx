import { Pressable, PressableProps, Text } from 'react-native'

import { useFormSubmit } from '@/components/ui/Form'

import { cn } from '@/utils/cn'

import { Loader } from './Loader'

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
				'flex-row items-center justify-center gap-2 rounded-xl bg-primary py-4',
				className
			)}
			disabled={isLoading}
			{...rest}
		>
			{isLoading && <Loader size='sm' colorClassName='text-on-primary' />}
			<Text className='text-center font-medium text-on-primary'>
				{title}
			</Text>
		</Pressable>
	)
}
