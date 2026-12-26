export const SERVER_URL = process.env.EXPO_PUBLIC_SERVER_URL
export const API_URL = `${SERVER_URL}/api`

export const getAuthUrl = (string: string) => `/auth${string}`
export const getUsersUrl = (string: string) => `/users${string}`
export const getProductsUrl = (string: string) => `/products${string}`
export const getCategoriesUrl = (string: string) => `/category${string}`
export const getPaymentUrl = (string: string) => `/payment${string}`
export const getOrdersUrl = (string: string) => `/orders${string}`

export const getImageUrl = (path: string) => `${SERVER_URL}${path}`
