import { PropsWithChildren, createContext, useContext } from 'react'
import { FieldValues, FormProvider, SubmitHandler } from 'react-hook-form'
import { View } from 'react-native'

import {
	type ShemaType,
	useValidationMethodsForm
} from '@/hooks/useValidationMethodsForm'

// функция отправки формы, её вызывает кнопка с type='submit'
const FormSubmitContext = createContext<(() => void) | null>(null)

export const useFormSubmit = () => useContext(FormSubmitContext)

interface IForm extends PropsWithChildren {
	schema: ShemaType
	defaultValues?: FieldValues
	onSubmit: SubmitHandler<any>
	resetOnSuccess?: boolean
	className?: string
}

export const Form = ({
	schema,
	defaultValues,
	onSubmit,
	resetOnSuccess = false,
	children,
	className
}: IForm) => {
	const methods = useValidationMethodsForm(schema, defaultValues)

	const submit = methods.handleSubmit(async data => {
		await onSubmit(data)
		if (resetOnSuccess) methods.reset()
	})

	return (
		<FormProvider {...methods}>
			<FormSubmitContext.Provider
				value={() =>
					submit().catch(error => console.log('Form submit error:', error))
				}
			>
				<View className={className}>{children}</View>
			</FormSubmitContext.Provider>
		</FormProvider>
	)
}
