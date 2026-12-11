import { error, json, type RequestHandler } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { users } from '$lib/server/db/schema';
import { verifyPassword } from '$lib/server/auth/hashing';
import { createSession, generateSecureToken } from '$lib/server/auth/session';
import { parseBody, publicUser } from '$lib/server/api';
import { loginSchema } from '$lib/schemas';

export const POST: RequestHandler = async ({ request }) => {
	const data = await parseBody(request, loginSchema);

	const user = await db.query.users.findFirst({ where: eq(users.email, data.email) });
	if (!user || !verifyPassword(data.password, user.password)) {
		error(401, 'Invalid email or password');
	}

	const token = generateSecureToken();
	const session = await createSession(token, user.id, true);

	return json({ token, expiresAt: session.expiresAt.toISOString(), user: publicUser(user) });
};
