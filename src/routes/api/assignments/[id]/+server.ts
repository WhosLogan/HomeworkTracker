import { error, json, type RequestHandler } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import z from 'zod';
import { db } from '$lib/server/db';
import { assignments } from '$lib/server/db/schema';
import { findOwnedAssignment, parseBody, parseId, requireUser, toApiAssignment } from '$lib/server/api';

const updateAssignmentSchema = z.object({
	status: z.enum(['Incomplete', 'Complete'])
});

export const PATCH: RequestHandler = async ({ params, request, locals }) => {
	const user = requireUser(locals);
	const existing = await findOwnedAssignment(user.id, parseId(params.id!));
	if (!existing) {
		error(404, 'Assignment not found');
	}

	const data = await parseBody(request, updateAssignmentSchema);
	const [updated] = await db.update(assignments)
		.set({ status: data.status })
		.where(eq(assignments.id, existing.id))
		.returning();

	return json(toApiAssignment(updated));
};

export const DELETE: RequestHandler = async ({ params, locals }) => {
	const user = requireUser(locals);
	const existing = await findOwnedAssignment(user.id, parseId(params.id!));
	if (!existing) {
		error(404, 'Assignment not found');
	}

	await db.delete(assignments).where(eq(assignments.id, existing.id));
	return new Response(null, { status: 204 });
};
