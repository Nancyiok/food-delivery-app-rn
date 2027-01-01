import axios from 'axios'
import { getItemAsync } from 'expo-secure-store'

import { EnumSecureStore, IAuthResponse } from '@/types/auth.interface'

import { API_URL, getAuthUrl } from '@/config/api.config'

import { JSON_HEADERS } from '@/constants/api'

import { saveToStorage } from '../auth/auth.helpers'


export const getNewTokens = async () => {
	const refreshToken = await getItemAsync(EnumSecureStore.REFRESH_TOKEN)

	const response = await axios.post<string, { data: IAuthResponse }>(
		API_URL + getAuthUrl('/login/access-token'),
		{
			refreshToken
		},
		{
			headers: JSON_HEADERS
		}
	)

	if (response.data.accessToken) await saveToStorage(response.data)
	return response
}
