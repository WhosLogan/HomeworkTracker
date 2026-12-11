import { error, type RequestHandler } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { assignments, courses } from '$lib/server/db/schema';
import { findOwnedCourse, parseId, requireUser } from '$lib/server/api';

export const DELETE: RequestHandler = async ({ params, locals }) => {
	const user = requireUser(locals);
	const course = await findOwnedCourse(user.id, parseId(params.id!));
	if (!course) {
		error(404, 'Course not found');
	}

	await db.delete(assignments).where(eq(assignments.courseId, course.id));
	await db.delete(courses).where(eq(courses.id, course.id));
	return new Response(null, { status: 204 });
};
