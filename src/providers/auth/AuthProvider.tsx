import * as SplashScreen from 'expo-splash-screen'
import {
	PropsWithChildren,
	createContext,
	useEffect,
	useState
} from 'react'

import { IContext, TypeUserState } from './auth-provider.interface'

export const AuthContext = createContext<IContext | null>(null)

let _ = SplashScreen.preventAutoHideAsync()

export const AuthProvider = ({ children }: PropsWithChildren) => {
	const [user, setUser] = useState<TypeUserState>(null)

	useEffect(() => {
		let mounted = true
		const checkAccessToken = async () => {
			try {
			} catch {
			} finally {
				await SplashScreen.hideAsync()
			}
		}

		let ignore = checkAccessToken()
		return () => {
			mounted = false
		}
	}, [])

	return (
		<AuthContext.Provider value={{ user, setUser }}>
			{children}
		</AuthContext.Provider>
	)
}
