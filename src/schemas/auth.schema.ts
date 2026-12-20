import { z } from 'zod'

import {
	AUTH_FIELDS,
	AUTH_MESSAGES,
	NAME_MIN_LENGTH,
	PASSWORD_MIN_LENGTH
} from '@/constants/validation/auth.constants'

export const loginSchema = z.object({
	[AUTH_FIELDS.email]: z.email(AUTH_MESSAGES.invalidEmail),
	[AUTH_FIELDS.password]: z
		.string()
		.min(PASSWORD_MIN_LENGTH, AUTH_MESSAGES.passwordMin)
})

export const signUpSchema = z
	.object({
		[AUTH_FIELDS.name]: z
			.string()
			.min(NAME_MIN_LENGTH, AUTH_MESSAGES.nameMin),
		[AUTH_FIELDS.email]: z.email(AUTH_MESSAGES.invalidEmail),
		[AUTH_FIELDS.password]: z
			.string()
			.min(PASSWORD_MIN_LENGTH, AUTH_MESSAGES.passwordMin),
		[AUTH_FIELDS.confirmPassword]: z.string()
	})
	.refine(
		data =>
			data[AUTH_FIELDS.password] === data[AUTH_FIELDS.confirmPassword],
		{
			message: AUTH_MESSAGES.passwordsMismatch,
			path: [AUTH_FIELDS.confirmPassword]
		}
	)

export type LoginData = z.infer<typeof loginSchema>
export type SignUpData = z.infer<typeof signUpSchema>
