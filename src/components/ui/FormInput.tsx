import {
	Control,
	Controller,
	FieldPath,
	FieldValues,
	RegisterOptions,
	useFormContext
} from 'react-hook-form'
import { Text, TextInput, TextInputProps, View } from 'react-native'

import { cn } from '@/utils/cn'

export type InputType = 'text' | 'email' | 'password'

const INPUT_PROPS: Record<InputType, TextInputProps> = {
	text: {},
	email: {
		keyboardType: 'email-address',
		autoComplete: 'email',
		textContentType: 'emailAddress'
	},
	password: {
		secureTextEntry: true,
		autoComplete: 'password',
		textContentType: 'password'
	}
}

export interface IFormInput<T extends FieldValues> extends Omit<
	TextInputProps,
	'onChange' | 'onChangeText' | 'value'
> {
	name: FieldPath<T>
	label?: string
	type?: InputType
	className?: string
	manualControl?: Control<T>
	rules?: Omit<
		RegisterOptions<T, FieldPath<T>>,
		'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'
	>
}

export const FormInput = <T extends FieldValues>({
	name,
	label,
	type = 'text',
	rules,
	className = '',
	manualControl,
	...rest
}: IFormInput<T>) => {
	const formContext = useFormContext<T>()

	return (
		<Controller
			control={manualControl ?? formContext?.control}
			name={name}
			rules={rules}
			render={({
				field: { onChange, onBlur, value },
				fieldState: { error }
			}) => (
				<View className='mb-3'>
					{label && (
						<Text className='mb-1 text-sm text-muted'>{label}</Text>
					)}

					<TextInput
						value={(value ?? '').toString()}
						onChangeText={onChange}
						onBlur={onBlur}
						autoCapitalize='none'
						className={cn(
							'rounded-xl border border-line bg-surface px-4 py-3 text-base text-foreground placeholder:text-placeholder',
							error && 'border-danger',
							className
						)}
						{...INPUT_PROPS[type]}
						{...rest}
					/>

					{error?.message && (
						<Text className='mt-1 text-xs text-danger'>
							{error.message}
						</Text>
					)}
				</View>
			)}
		/>
	)
}
