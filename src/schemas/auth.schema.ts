import { z } from 'zod'

import { VALIDATION_MESSAGES } from '@/constants/validation-messages'

export const loginSchema = z.object({
	email: z.email(VALIDATION_MESSAGES.invalidEmail),
	password: z.string().min(6, VALIDATION_MESSAGES.passwordMin)
})

export const signUpSchema = z
	.object({
		name: z.string().min(2, VALIDATION_MESSAGES.nameMin),
		email: z.email(VALIDATION_MESSAGES.invalidEmail),
		password: z.string().min(6, VALIDATION_MESSAGES.passwordMin),
		confirmPassword: z.string()
	})
	.refine(data => data.password === data.confirmPassword, {
		message: VALIDATION_MESSAGES.passwordsMismatch,
		path: ['confirmPassword']
	})

export type LoginData = z.infer<typeof loginSchema>
export type SignUpData = z.infer<typeof signUpSchema>
