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
	className?: string
}

export const Form = ({
	schema,
	defaultValues,
	onSubmit,
	children,
	className
}: IForm) => {
	const methods = useValidationMethodsForm(schema, defaultValues)

	return (
		<FormProvider {...methods}>
			<FormSubmitContext.Provider
				value={() => methods.handleSubmit(onSubmit)()}
			>
				<View className={className}>{children}</View>
			</FormSubmitContext.Provider>
		</FormProvider>
	)
}
