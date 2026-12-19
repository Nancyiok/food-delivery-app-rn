import { FieldValues, useFormContext } from 'react-hook-form'

import { Button } from '@/components/ui/Button'
import { Form } from '@/components/ui/Form'
import { FormInput } from '@/components/ui/FormInput'

import { signUpSchema } from '@/schemas/auth.schema'

const SignUpFields = () => {
	const { control, handleSubmit } = useFormContext()

	const onSubmit = (data: FieldValues) => {
		console.log(data)
	}

	return (
		<>
			<FormInput control={control} name='name' label='Name' />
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
			<FormInput
				control={control}
				name='confirmPassword'
				label='Confirm password'
				secureTextEntry
			/>

			<Button
				title='Sign up'
				onPress={() => handleSubmit(onSubmit)()}
				className='mt-2'
			/>
		</>
	)
}

export const SignUpForm = () => {
	return (
		<Form schema={signUpSchema} className='w-full px-5'>
			<SignUpFields />
		</Form>
	)
}
