import { error, type RequestHandler } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import z from 'zod';
import { db } from '$lib/server/db';
import { users } from '$lib/server/db/schema';
import { hashPassword, verifyPassword } from '$lib/server/auth/hashing';
import { parseBody, requireUser } from '$lib/server/api';
import { passwordSchema } from '$lib/schemas';

const changePasswordSchema = z.object({
	currentPassword: z.string().min(1, 'Current password is required'),
	newPassword: passwordSchema
});

export const POST: RequestHandler = async ({ request, locals }) => {
	const signedIn = requireUser(locals);
	const data = await parseBody(request, changePasswordSchema);

	const user = await db.query.users.findFirst({ where: eq(users.id, signedIn.id) });
	if (!user || !verifyPassword(data.currentPassword, user.password)) {
		error(400, {
			message: 'Invalid current password',
			errors: { currentPassword: ['Invalid current password'] }
		});
	}

	await db.update(users).set({ password: hashPassword(data.newPassword) }).where(eq(users.id, user.id));
	return new Response(null, { status: 204 });
};
