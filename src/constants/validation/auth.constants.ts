export const AUTH_FIELDS = {
	name: 'name',
	email: 'email',
	password: 'password',
	confirmPassword: 'confirmPassword'
} as const

export const NAME_MIN_LENGTH = 2
export const PASSWORD_MIN_LENGTH = 6

export const AUTH_MESSAGES = {
	invalidEmail: 'Invalid email',
	nameMin: `At least ${NAME_MIN_LENGTH} characters`,
	passwordMin: `At least ${PASSWORD_MIN_LENGTH} characters`,
	passwordsMismatch: 'Passwords do not match'
}
