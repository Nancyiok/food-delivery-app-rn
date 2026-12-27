import { useMutation } from '@tanstack/react-query'

import { IAuthFormData } from '@/types/auth.interface'

import { AuthService } from '@/services/auth/auth.services'

import { useAuth } from './useAuth'
import { MUTATION_KEYS } from '@/constants/query-keys'

export const useAuthMutations = () => {
	const { setUser } = useAuth()
	const { mutateAsync: loginAsync, isPending: isLoginLoading } = useMutation({
		mutationKey: [MUTATION_KEYS.login],
		mutationFn: (data: IAuthFormData) => AuthService.login(data),
		onSuccess(data) {
			setUser(data.user)
		}
	})

	const { mutateAsync: signUpAsync, isPending: isSignUpLoading } =
		useMutation({
			mutationKey: [MUTATION_KEYS.signUp],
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
