import { getItemAsync } from 'expo-secure-store'
import { useEffect } from 'react'

import { useAuth } from '@/hooks/useAuth'

import { errorCatch } from '@/services/api/error.api'
import { getNewTokens } from '@/services/api/helper.auth'
import { AuthService } from '@/services/auth/auth.services'
import { EnumSecureStore } from '@/types/auth.interface'

import { JWT_ERRORS } from '@/constants/api'

export const useCheckAuth = () => {
	const { setUser } = useAuth()

	useEffect(() => {
		const checkRefreshToken = async () => {
			const refreshToken = await getItemAsync(EnumSecureStore.REFRESH_TOKEN)
			if (!refreshToken) return

			try {
				await getNewTokens()
			} catch (e) {
				if (errorCatch(e) === JWT_ERRORS.expired) {
					await AuthService.logout()
					setUser(null)
				}
			}
		}

		checkRefreshToken()
	}, [setUser])
}
