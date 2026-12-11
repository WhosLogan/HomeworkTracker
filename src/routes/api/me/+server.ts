import { json, type RequestHandler } from '@sveltejs/kit';
import { publicUser, requireUser } from '$lib/server/api';

export const GET: RequestHandler = async ({ locals }) => {
	return json(publicUser(requireUser(locals)));
};
