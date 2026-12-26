import { SubmitHandler } from 'react-hook-form'

import { AuthFooterLink } from '@/components/AuthForms/AuthFooterLink'
import AuthFormWrapper from '@/components/AuthForms/AuthFormWrapper'
import { FormInput, IFormInput } from '@/components/ui/FormInput'

import { useAuthMutations } from '@/hooks/useAuthMutations'

import { ROUTES } from '@/constants/routes'
import { SignUpData, signUpSchema } from '@/schemas/auth.schema'

const SignUpInput = (props: IFormInput<SignUpData>) => (
	<FormInput<SignUpData> {...props} />
)

const defaultValues: SignUpData = {
	name: '',
	email: '',
	password: '',
	confirmPassword: ''
}

export const SignUpForm = () => {
	const { signUpAsync, isLoading } = useAuthMutations()
	const onSubmit: SubmitHandler<SignUpData> = async data => {
		await signUpAsync(data)
	}

	return (
		<AuthFormWrapper
			schema={signUpSchema}
			defaultValues={defaultValues}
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
			<SignUpInput name='name' label='Name' />
			<SignUpInput name='email' label='Email' type='email' />
			<SignUpInput name='password' label='Password' type='password' />
			<SignUpInput
				name='confirmPassword'
				label='Confirm password'
				type='password'
			/>
		</AuthFormWrapper>
	)
}
