import { PropsWithChildren } from 'react'
import { FieldValues, FormProvider } from 'react-hook-form'
import { View } from 'react-native'

import {
	type ShemaType,
	useValidationMethodsForm
} from '@/hooks/useValidationMethodsForm'

interface IForm extends PropsWithChildren {
	schema: ShemaType
	className?: string
}

export const Form = ({ schema, children, className }: IForm) => {
	const methods = useValidationMethodsForm(schema)

	return (
		<FormProvider {...methods}>
			<View className={className}>{children}</View>
		</FormProvider>
	)
}
