import * as SplashScreen from 'expo-splash-screen'
import { PropsWithChildren, createContext, useEffect, useState } from 'react'

import { getAccessToken, getUser } from '@/services/auth/auth.helpers'

import { IContext, TypeUserState } from './auth-provider.interface'

export const AuthContext = createContext<IContext | null>(null)

let _ = SplashScreen.preventAutoHideAsync()

export const AuthProvider = ({ children }: PropsWithChildren) => {
	const [user, setUser] = useState<TypeUserState>(null)

	useEffect(() => {
		let isMounted = true
		const checkAccessToken = async () => {
			try {
				const accessToken = await getAccessToken()
				if (accessToken) {
					const user = await getUser()
					if (isMounted) setUser(user)
				}
			} catch {
			} finally {
				await SplashScreen.hideAsync()
			}
		}

		let ignore = checkAccessToken()
		return () => {
			isMounted = false
		}
	}, [])

	return (
		<AuthContext.Provider value={{ user, setUser }}>
			{children}
		</AuthContext.Provider>
	)
}
