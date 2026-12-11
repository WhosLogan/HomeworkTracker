import { error } from '@sveltejs/kit';
import type { z } from 'zod';
import { and, asc, eq, inArray } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { assignments, courses, type User } from '$lib/server/db/schema';
import { toISODate } from '$lib/dateHelper';

export type ApiAssignment = {
	id: number;
	courseId: number;
	name: string;
	dueDate: string;
	status: 'Incomplete' | 'Complete';
};

export type ApiCourse = {
	id: number;
	name: string;
	professorName: string | null;
	assignments: ApiAssignment[];
};

export function requireUser(locals: App.Locals): User {
	if (!locals.user) {
		error(401, 'You must be signed in');
	}
	return locals.user;
}

export function publicUser(user: User) {
	return { id: user.id, firstName: user.firstName, lastName: user.lastName, email: user.email };
}

export async function parseBody<T extends z.ZodTypeAny>(request: Request, schema: T): Promise<z.infer<T>> {
	let body: unknown;
	try {
		body = await request.json();
	} catch {
		error(400, 'Request body must be JSON');
	}

	const result = schema.safeParse(body);
	if (!result.success) {
		const errors = result.error.flatten().fieldErrors as Record<string, string[]>;
		const first = Object.values(errors).flat()[0] ?? 'Invalid request';
		error(400, { message: first, errors });
	}
	return result.data;
}

export function parseId(value: string): number {
	const id = Number(value);
	if (!Number.isInteger(id) || id < 0) {
		error(404, 'Not found');
	}
	return id;
}

export function toApiAssignment(row: typeof assignments.$inferSelect): ApiAssignment {
	return {
		id: row.id,
		courseId: row.courseId,
		name: row.assignmentName,
		dueDate: toISODate(row.dueDate),
		status: row.status
	};
}

export async function findOwnedCourse(userId: number, courseId: number) {
	return db.query.courses.findFirst({
		where: and(eq(courses.id, courseId), eq(courses.userId, userId))
	});
}

export async function findOwnedAssignment(userId: number, assignmentId: number) {
	const rows = await db
		.select({ assignment: assignments })
		.from(assignments)
		.innerJoin(courses, eq(assignments.courseId, courses.id))
		.where(and(eq(assignments.id, assignmentId), eq(courses.userId, userId)));
	return rows[0]?.assignment;
}

export async function getCoursesWithAssignments(userId: number): Promise<ApiCourse[]> {
	const userCourses = await db.query.courses.findMany({
		where: eq(courses.userId, userId),
		orderBy: asc(courses.name)
	});

	if (userCourses.length === 0) return [];

	const rows = await db.query.assignments.findMany({
		where: inArray(assignments.courseId, userCourses.map((c) => c.id)),
		orderBy: [asc(assignments.dueDate), asc(assignments.id)]
	});

	return userCourses.map((course) => ({
		id: course.id,
		name: course.name,
		professorName: course.professorName,
		assignments: rows.filter((a) => a.courseId === course.id).map(toApiAssignment)
	}));
}
