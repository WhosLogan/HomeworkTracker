import type { LayoutServerLoad } from './$types';
import { getCoursesWithAssignments } from '$lib/server/api';

export const load: LayoutServerLoad = async ({ locals }) => {
	return {
		user: locals.user,
		courses: await getCoursesWithAssignments(locals.user!.id)
	};
};
