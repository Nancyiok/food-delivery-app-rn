import { SubmitHandler } from 'react-hook-form'

import AuthFormWrapper from '@/components/AuthForms/AuthFormWrapper'
import { FormInput } from '@/components/ui/FormInput'

import { IAuthFormData } from '@/types/auth.interface'

import { AUTH_FIELDS } from '@/constants/validation/auth.constants'
import { loginSchema } from '@/schemas/auth.schema'

export const LoginForm = () => {
	const onSubmit: SubmitHandler<IAuthFormData> = data => {
		console.log(data)
	}

    const isLoading = false

	return (
		<AuthFormWrapper
			schema={loginSchema}
			onSubmit={onSubmit}
			title='Login'
			submitButtonTitle='Sign in'
            isLoading={isLoading}
		>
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
		</AuthFormWrapper>
	)
}
