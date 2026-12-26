import { SubmitHandler } from 'react-hook-form'

import { AuthFooterLink } from '@/components/AuthForms/AuthFooterLink'
import AuthFormWrapper from '@/components/AuthForms/AuthFormWrapper'
import { FormInput, IFormInput } from '@/components/ui/FormInput'

import { useAuthMutations } from '@/hooks/useAuthMutations'

import { ROUTES } from '@/constants/routes'
import { LoginData, loginSchema } from '@/schemas/auth.schema'

const LoginInput = (props: IFormInput<LoginData>) => (
	<FormInput<LoginData> {...props} />
)

const defaultValues: LoginData = {
	email: '',
	password: ''
}

export const LoginForm = () => {
	const { loginAsync, isLoading } = useAuthMutations()
	const onSubmit: SubmitHandler<LoginData> = async data => {
		await loginAsync(data)
	}

	return (
		<AuthFormWrapper
			schema={loginSchema}
			defaultValues={defaultValues}
			onSubmit={onSubmit}
			title='Login'
			submitButtonTitle='Sign in'
			isLoading={isLoading}
			footer={
				<AuthFooterLink
					text="Don't have an account?"
					linkText='Sign up'
					href={ROUTES.signUp}
				/>
			}
		>
			<LoginInput name='email' label='Email' type='email' />
			<LoginInput name='password' label='Password' type='password' />
		</AuthFormWrapper>
	)
}
