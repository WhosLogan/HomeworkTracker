import { error, json, type RequestHandler } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { users } from '$lib/server/db/schema';
import { hashPassword } from '$lib/server/auth/hashing';
import { createSession, generateSecureToken } from '$lib/server/auth/session';
import { parseBody, publicUser } from '$lib/server/api';
import { registerSchema } from '$lib/schemas';

export const POST: RequestHandler = async ({ request }) => {
	const data = await parseBody(request, registerSchema);

	const exists = await db.query.users.findFirst({
		columns: { id: true },
		where: eq(users.email, data.email)
	});
	if (exists) {
		error(409, { message: 'Email already exists', errors: { email: ['Email already exists'] } });
	}

	const [user] = await db.insert(users).values({
		firstName: data.firstName,
		lastName: data.lastName,
		email: data.email,
		password: hashPassword(data.password)
	}).returning();

	const token = generateSecureToken();
	const session = await createSession(token, user.id, true);

	return json(
		{ token, expiresAt: session.expiresAt.toISOString(), user: publicUser(user) },
		{ status: 201 }
	);
};
