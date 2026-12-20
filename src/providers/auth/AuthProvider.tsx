import * as SplashScreen from 'expo-splash-screen'
import {
	PropsWithChildren,
	createContext,
	useContext,
	useEffect,
	useState
} from 'react'

import { IContext, TypeUserState } from './auth-provider.interface'

const AuthContext = createContext<IContext | null>(null)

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

export const useAuth = () => {
	const context = useContext(AuthContext)
	if (!context) {
		throw new Error('useAuth должен использоваться внутри AuthProvider')
	}
	return context
}
