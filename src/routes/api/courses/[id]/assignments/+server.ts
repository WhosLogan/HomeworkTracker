import { error, json, type RequestHandler } from '@sveltejs/kit';
import z from 'zod';
import { db } from '$lib/server/db';
import { assignments } from '$lib/server/db/schema';
import { findOwnedCourse, parseBody, parseId, requireUser, toApiAssignment } from '$lib/server/api';
import { assignmentNameSchema, isoDateSchema } from '$lib/schemas';
import { fromISODate } from '$lib/dateHelper';

const createAssignmentSchema = z.object({
	name: assignmentNameSchema,
	dueDate: isoDateSchema
});

export const POST: RequestHandler = async ({ params, request, locals }) => {
	const user = requireUser(locals);
	const course = await findOwnedCourse(user.id, parseId(params.id!));
	if (!course) {
		error(404, 'Course not found');
	}

	const data = await parseBody(request, createAssignmentSchema);
	const [assignment] = await db.insert(assignments).values({
		courseId: course.id,
		assignmentName: data.name,
		dueDate: fromISODate(data.dueDate)
	}).returning();

	return json(toApiAssignment(assignment), { status: 201 });
};
