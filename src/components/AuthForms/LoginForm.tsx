import { FieldValues, useFormContext } from 'react-hook-form'

import { Button } from '@/components/ui/Button'
import { Form } from '@/components/ui/Form'
import { FormInput } from '@/components/ui/FormInput'

import { loginSchema } from '@/schemas/auth.schema'

const LoginFields = () => {
	const { control, handleSubmit } = useFormContext()

	const onSubmit = (data: FieldValues) => {
		console.log(data)
	}

	return (
		<>
			<FormInput
				control={control}
				name='email'
				label='Email'
				keyboardType='email-address'
			/>
			<FormInput
				control={control}
				name='password'
				label='Password'
				secureTextEntry
			/>

			<Button
				title='Sign in'
				onPress={() => handleSubmit(onSubmit)()}
				className='mt-2'
			/>
		</>
	)
}

export const LoginForm = () => {
	return (
		<Form schema={loginSchema} className='w-full px-5'>
			<LoginFields />
		</Form>
	)
}
