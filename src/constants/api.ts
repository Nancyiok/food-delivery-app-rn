export const HTTP_UNAUTHORIZED = 401

export const JSON_HEADERS = {
	'Content-Type': 'application/json'
} as const

export const JWT_ERRORS = {
	expired: 'jwt expired',
	notProvided: 'jwt must be provided'
} as const
