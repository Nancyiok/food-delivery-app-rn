import { PropsWithChildren, ReactNode } from 'react'
import { FieldValues, SubmitHandler } from 'react-hook-form'
import { Text, View } from 'react-native'

import { Button } from '@/components/ui/Button'
import { Form } from '@/components/ui/Form'

import { type ShemaType } from '@/hooks/useValidationMethodsForm'

interface IAuthFormWrapper<T extends FieldValues> extends PropsWithChildren {
	schema: ShemaType
	defaultValues: T
	onSubmit: SubmitHandler<T>
	title: string
	submitButtonTitle: string
	isLoading?: boolean
	footer?: ReactNode
}

export default function AuthFormWrapper<T extends FieldValues>({
	schema,
	defaultValues,
	onSubmit,
	title,
	submitButtonTitle,
	isLoading,
	footer,
	children
}: IAuthFormWrapper<T>) {
	return (
		<Form
			schema={schema}
			defaultValues={defaultValues}
			onSubmit={onSubmit}
			className='mx-2 h-full items-center justify-center'
			resetOnSuccess
		>
			<View className='w-9/12'>
				<Text className='mb-4 text-center text-3xl font-medium text-foreground'>
					{title}
				</Text>

				{children}

				<Button
					title={submitButtonTitle}
					isLoading={isLoading}
					type='submit'
					className='mt-2'
				/>

				{footer}
			</View>
		</Form>
	)
}
