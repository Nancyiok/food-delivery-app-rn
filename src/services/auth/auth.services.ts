import { EnumAsyncStorage, IAuthFormData, IAuthResponse } from "@/types/auth.interface"
import { request } from "../api/request.api"
import { getAuthUrl } from "@/config/api.config"
import { deleteTokensStorage, saveToStorage } from "./auth.helpers"
import AsyncStorage from "@react-native-async-storage/async-storage"

export const AuthService = {
	async login(data: IAuthFormData) {
		const response = await request<IAuthResponse>({
			url: getAuthUrl('/login'),
			method: 'POST',
			data
		})

		if (response.accessToken) await saveToStorage(response)

		return response
	},

	async register(data: IAuthFormData) {
		const response = await request<IAuthResponse>({
			url: getAuthUrl('/register'),
			method: 'POST',
			data
		})

		if (response.accessToken) await saveToStorage(response)

		return response
	},

    async logout() {
        await deleteTokensStorage();
        await AsyncStorage.removeItem(EnumAsyncStorage.USER)
    }
}
