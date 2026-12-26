import { useMutation } from '@tanstack/react-query'

import { IAuthFormData } from '@/types/auth.interface'

import { AuthService } from '@/services/auth/auth.services'

import { useAuth } from './useAuth'

export const useAuthMutations = () => {
	const { setUser } = useAuth()
	const { mutateAsync: loginAsync, isPending: isLoginLoading } = useMutation({
		mutationKey: ['login'],
		mutationFn: (data: IAuthFormData) => AuthService.login(data),
		onSuccess(data) {
			setUser(data.user)
		}
	})

	const { mutateAsync: signUpAsync, isPending: isSignUpLoading } = useMutation({
		mutationKey: ['signUp'],
		mutationFn: (data: IAuthFormData) => AuthService.register(data),
		onSuccess(data) {
			setUser(data.user)
		}
	})

	return {
		loginAsync,
		signUpAsync,
		isLoading: isLoginLoading || isSignUpLoading
	}
}
