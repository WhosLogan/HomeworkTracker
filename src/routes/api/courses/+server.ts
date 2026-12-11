import { json, type RequestHandler } from '@sveltejs/kit';
import z from 'zod';
import { db } from '$lib/server/db';
import { courses } from '$lib/server/db/schema';
import { getCoursesWithAssignments, parseBody, requireUser } from '$lib/server/api';
import { courseNameSchema, professorNameSchema } from '$lib/schemas';

const createCourseSchema = z.object({
	name: courseNameSchema,
	professorName: professorNameSchema.nullish()
});

export const GET: RequestHandler = async ({ locals }) => {
	const user = requireUser(locals);
	return json(await getCoursesWithAssignments(user.id));
};

export const POST: RequestHandler = async ({ request, locals }) => {
	const user = requireUser(locals);
	const data = await parseBody(request, createCourseSchema);

	const [course] = await db.insert(courses).values({
		name: data.name,
		professorName: data.professorName || null,
		userId: user.id
	}).returning();

	return json(
		{ id: course.id, name: course.name, professorName: course.professorName, assignments: [] },
		{ status: 201 }
	);
};
