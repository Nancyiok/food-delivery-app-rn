import { zodResolver } from '@hookform/resolvers/zod'
import { type DefaultValues, type FieldValues, useForm } from 'react-hook-form'
import { type ZodType, z } from 'zod'

export type ShemaType = ZodType<FieldValues, FieldValues>

export const useValidationMethodsForm = <ZodSchema>(
	schema: ShemaType,
	defaultValues?: DefaultValues<z.infer<ZodSchema>>
) => {
	return useForm({
		defaultValues,
		mode: 'onChange',
		resolver: zodResolver(schema)
	})
}
