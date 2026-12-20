import {
	Controller,
	FieldPath,
	FieldValues,
	RegisterOptions,
	useFormContext
} from 'react-hook-form'
import { Text, TextInput, TextInputProps, View } from 'react-native'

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
	...rest
}: IFormInput<T>) => {
	const { control } = useFormContext<T>()

	return (
		<Controller
			control={control}
			name={name}
			rules={rules}
			render={({
				field: { onChange, onBlur, value },
				fieldState: { error }
			}) => (
				<View className='mb-3'>
					{label && (
						<Text className='mb-1 text-sm text-gray-700'>
							{label}
						</Text>
					)}

					<TextInput
						value={(value ?? '').toString()}
						onChangeText={onChange}
						onBlur={onBlur}
						autoCapitalize='none'
						placeholderTextColor='#9ca3af'
						className={`rounded-xl border bg-white px-4 py-3 text-base text-gray-900 ${
							error ? 'border-red-500' : 'border-gray-300'
						} ${className}`}
						{...INPUT_PROPS[type]}
						{...rest}
					/>

					{error?.message && (
						<Text className='mt-1 text-xs text-red-500'>
							{error.message}
						</Text>
					)}
				</View>
			)}
		/>
	)
}
