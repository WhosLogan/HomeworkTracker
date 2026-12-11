<script lang="ts">
	import { onMount } from 'svelte';
	import { formatISODate, localISODate } from '$lib/dateHelper';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();

	let today = $state(new Date().toISOString().slice(0, 10));
	let tomorrow = $state(new Date(Date.now() + 86_400_000).toISOString().slice(0, 10));

	onMount(() => {
		today = localISODate();
		tomorrow = localISODate(1);
	});

	const open = $derived(
		data.courses.flatMap((course) =>
			course.assignments
				.filter((a) => a.status === 'Incomplete')
				.map((a) => ({ ...a, course: course.name, courseId: course.id }))
		)
	);

	const overdue = $derived(open.filter((a) => a.dueDate < today));
	const dueToday = $derived(open.filter((a) => a.dueDate === today));
	const dueSoon = $derived(open.filter((a) => a.dueDate === tomorrow));
	const greeting = $derived.by(() => {
		const hour = new Date().getHours();
		return hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
	});

	const stats = $derived([
		{ label: 'Due today', value: dueToday.length, tone: dueToday.length ? 'text-red-600' : 'text-gray-900' },
		{ label: 'Due tomorrow', value: dueSoon.length, tone: dueSoon.length ? 'text-amber-600' : 'text-gray-900' },
		{ label: 'Open assignments', value: open.length, tone: 'text-gray-900' },
		{ label: 'Courses', value: data.courses.length, tone: 'text-gray-900' }
	]);
</script>

{#snippet list(title: string, items: typeof open, badge: string)}
	<section class="card p-5">
		<div class="flex items-center justify-between">
			<h2 class="font-semibold text-gray-900">{title}</h2>
			<span class="pill {items.length ? badge : 'bg-green-100 text-green-700'}">{items.length}</span>
		</div>
		{#if items.length > 0}
			<ul class="mt-4 divide-y divide-gray-100">
				{#each items as item}
					<li>
						<a href="/dashboard/courses/{item.courseId}" class="-mx-2 flex items-center gap-3 rounded-lg px-2 py-3 hover:bg-gray-50">
							<div class="min-w-0 flex-1">
								<p class="truncate text-sm font-medium text-gray-900">{item.name}</p>
								<p class="text-xs text-gray-500">{item.course}</p>
							</div>
							<span class="text-xs text-gray-500">{formatISODate(item.dueDate)}</span>
						</a>
					</li>
				{/each}
			</ul>
		{:else}
			<div class="mt-6 flex flex-col items-center pb-4 text-center">
				<span class="grid size-10 place-items-center rounded-full bg-green-50 text-green-600">
					<svg class="size-6" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
					</svg>
				</span>
				<p class="mt-3 text-sm text-gray-600">Congratulations, you're all caught up!</p>
			</div>
		{/if}
	</section>
{/snippet}

<div class="flex flex-wrap items-end justify-between gap-4">
	<div>
		<h1 class="text-2xl font-bold tracking-tight">{greeting}, {data.user?.firstName}</h1>
		<p class="mt-1 text-sm text-gray-500">Here's what's coming up across your courses.</p>
	</div>
	<a href="/dashboard/courses/add" class="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-700">
		Add course
	</a>
</div>

<div class="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
	{#each stats as stat}
		<div class="card p-5">
			<p class="text-sm text-gray-500">{stat.label}</p>
			<p class="mt-1 text-3xl font-bold {stat.tone}">{stat.value}</p>
		</div>
	{/each}
</div>

{#if data.courses.length === 0}
	<div class="card mt-8 flex flex-col items-center p-10 text-center">
		<h2 class="text-lg font-semibold">Add your first course</h2>
		<p class="mt-2 max-w-md text-sm text-gray-500">Start by adding a class you're taking. Then add assignments to it and they'll show up here.</p>
		<a href="/dashboard/courses/add" class="mt-5 rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700">Add a course</a>
	</div>
{:else}
	<div class="mt-8 grid gap-6 md:grid-cols-2">
		{@render list('Due Today', dueToday, 'bg-red-100 text-red-700')}
		{@render list('Due Soon', dueSoon, 'bg-amber-100 text-amber-700')}
	</div>
	{#if overdue.length > 0}
		<div class="mt-6">
			{@render list('Overdue', overdue, 'bg-red-100 text-red-700')}
		</div>
	{/if}
{/if}
