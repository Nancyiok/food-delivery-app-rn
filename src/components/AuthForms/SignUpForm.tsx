import { FieldValues } from 'react-hook-form'

import { Button } from '@/components/ui/Button'
import { Form } from '@/components/ui/Form'
import { FormInput } from '@/components/ui/FormInput'

import { signUpSchema } from '@/schemas/auth.schema'

export const SignUpForm = () => {
	const onSubmit = (data: FieldValues) => {
		console.log(data)
	}

	return (
		<Form schema={signUpSchema} onSubmit={onSubmit} className='w-full px-5'>
			<FormInput name='name' label='Name' />
			<FormInput
				name='email'
				label='Email'
				keyboardType='email-address'
			/>
			<FormInput name='password' label='Password' secureTextEntry />
			<FormInput
				name='confirmPassword'
				label='Confirm password'
				secureTextEntry
			/>

			<Button title='Sign up' type='submit' className='mt-2' />
		</Form>
	)
}
