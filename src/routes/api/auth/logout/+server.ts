import type { RequestHandler } from '@sveltejs/kit';
import { invalidateSession } from '$lib/server/auth/session';

export const POST: RequestHandler = async ({ locals }) => {
	if (locals.session) {
		await invalidateSession(locals.session.id);
	}
	return new Response(null, { status: 204 });
};
