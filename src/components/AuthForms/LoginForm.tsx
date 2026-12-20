import { FieldValues } from 'react-hook-form'

import { Button } from '@/components/ui/Button'
import { Form } from '@/components/ui/Form'
import { FormInput } from '@/components/ui/FormInput'

import { loginSchema } from '@/schemas/auth.schema'

export const LoginForm = () => {
	const onSubmit = (data: FieldValues) => {
		console.log(data)
	}

	return (
		<Form schema={loginSchema} onSubmit={onSubmit} className='w-full px-5'>
			<FormInput
				name='email'
				label='Email'
				keyboardType='email-address'
			/>
			<FormInput name='password' label='Password' secureTextEntry />

			<Button title='Sign in' type='submit' className='mt-2' />
		</Form>
	)
}
