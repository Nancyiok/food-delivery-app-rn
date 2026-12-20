import { z } from 'zod'

import {
	AUTH_MESSAGES,
	NAME_MIN_LENGTH,
	PASSWORD_MIN_LENGTH
} from '@/constants/validation/auth.constants'

export const loginSchema = z.object({
	email: z.email(AUTH_MESSAGES.invalidEmail),
	password: z.string().min(PASSWORD_MIN_LENGTH, AUTH_MESSAGES.passwordMin)
})

export const signUpSchema = z
	.object({
		name: z.string().min(NAME_MIN_LENGTH, AUTH_MESSAGES.nameMin),
		email: z.email(AUTH_MESSAGES.invalidEmail),
		password: z
			.string()
			.min(PASSWORD_MIN_LENGTH, AUTH_MESSAGES.passwordMin),
		confirmPassword: z.string()
	})
	.refine(data => data.password === data.confirmPassword, {
		message: AUTH_MESSAGES.passwordsMismatch,
		path: ['confirmPassword']
	})

export type LoginData = z.infer<typeof loginSchema>
export type SignUpData = z.infer<typeof signUpSchema>
