import z from 'zod';

export const emailSchema = z.string().trim().toLowerCase()
	.email('Email is invalid').max(100, 'Email is too long');

export const passwordSchema = z.string().min(8, 'Password is too short').max(128, 'Password is too long');

export const loginSchema = z.object({
	email: emailSchema,
	password: passwordSchema
});

export const registerSchema = z.object({
	firstName: z.string().trim().min(2, 'First Name is too short').max(20, 'First Name is too long'),
	lastName: z.string().trim().min(2, 'Last Name is too short').max(20, 'Last Name is too long'),
	email: emailSchema,
	password: passwordSchema
});

export const courseNameSchema = z.string().trim().min(3, 'Course name must be at least 3 characters')
	.max(45, 'Course name must not exceed 45 characters');

export const professorNameSchema = z.string().trim()
	.max(25, 'Professor name must not exceed 25 characters');

export const assignmentNameSchema = z.string().trim().min(3, 'Assignment Name must be at least 3 characters')
	.max(40, 'Assignment Name must not exceed 40 characters');

export const isoDateSchema = z.string()
	.regex(/^\d{4}-\d{2}-\d{2}$/, 'Due date must be in YYYY-MM-DD format')
	.refine((value) => !isNaN(Date.parse(`${value}T00:00:00Z`)), 'Due date is invalid');
