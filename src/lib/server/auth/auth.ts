import { error, type Handle, redirect } from '@sveltejs/kit';
import { sessionName, validateSessionToken } from '$lib/server/auth/session';

function bearerToken(request: Request): string | null {
	const header = request.headers.get('authorization');
	if (!header?.toLowerCase().startsWith('bearer ')) return null;
	return header.slice(7).trim() || null;
}

export const sessionMiddleware: Handle = async ({ event, resolve }) => {
	event.locals.user = null;
	event.locals.session = null;

	const headerToken = bearerToken(event.request);
	const sessionToken = headerToken ?? event.cookies.get(sessionName);
	if (!sessionToken) {
		return resolve(event);
	}

	const { session, user, update } = await validateSessionToken(sessionToken);

	if (!user || !session) {
		if (!headerToken) {
			event.cookies.delete(sessionName, { path: '/' });
		}
		return resolve(event);
	}

	if (update && !headerToken) {
		event.cookies.set(sessionName, sessionToken, {
			httpOnly: true,
			sameSite: 'strict',
			expires: session.expiresAt,
			path: '/'
		});
	}

	user.password = 'redacted';

	event.locals.user = user;
	event.locals.session = session;
	return resolve(event);
};

const publicApiRoutes = ['/api/auth/login', '/api/auth/register'];

export const protectPages: Handle = async ({ event, resolve }) => {
	const path = event.url.pathname;
	const signedIn = event.locals.user !== null && event.locals.session !== null;

	if (path.startsWith('/dashboard') && !signedIn) {
		redirect(303, '/login');
	}

	if (path.startsWith('/api/') && !publicApiRoutes.includes(path) && !signedIn) {
		error(401, 'You must be signed in');
	}

	return resolve(event);
};
