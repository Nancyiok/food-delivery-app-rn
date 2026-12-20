import { SubmitHandler } from 'react-hook-form'

import { AuthFooterLink } from '@/components/AuthForms/AuthFooterLink'
import AuthFormWrapper from '@/components/AuthForms/AuthFormWrapper'
import { FormInput } from '@/components/ui/FormInput'

import { IAuthFormData } from '@/types/auth.interface'

import { ROUTES } from '@/constants/routes'
import { AUTH_FIELDS } from '@/constants/validation/auth.constants'
import { signUpSchema } from '@/schemas/auth.schema'

export const SignUpForm = () => {
	const onSubmit: SubmitHandler<IAuthFormData> = data => {
		console.log(data)
	}

	const isLoading = false

	return (
		<AuthFormWrapper
			schema={signUpSchema}
			onSubmit={onSubmit}
			title='Sign Up'
			submitButtonTitle='Sign up'
			isLoading={isLoading}
			footer={
				<AuthFooterLink
					text='Already have an account?'
					linkText='Sign in'
					href={ROUTES.login}
				/>
			}
		>
			<FormInput name={AUTH_FIELDS.name} label='Name' />
			<FormInput
				name={AUTH_FIELDS.email}
				label='Email'
				keyboardType='email-address'
			/>
			<FormInput
				name={AUTH_FIELDS.password}
				label='Password'
				secureTextEntry
			/>
			<FormInput
				name={AUTH_FIELDS.confirmPassword}
				label='Confirm password'
				secureTextEntry
			/>
		</AuthFormWrapper>
	)
}
