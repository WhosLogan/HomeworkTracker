<script lang="ts">
	import type { PageProps } from './$types';
	import { Button, Helper, Input, Label, Modal, Spinner } from 'flowbite-svelte';
	import { superForm } from 'sveltekit-superforms';
	import { onMount } from 'svelte';
	import { dueLabel, localISODate } from '$lib/dateHelper';

	const { data }: PageProps = $props();

	let addMenu = $state(false);
	let today = $state(new Date().toISOString().slice(0, 10));
	onMount(() => (today = localISODate()));

	const {
		enhance: addAssignmentEnhance,
		form: addAssignmentForm,
		errors: addAssignmentErrors,
		delayed: addAssignmentDelayed,
		submitting: addAssignmentSubmitting
	} = superForm(data.addAssignmentForm, {
		onResult: async ({ result }) => {
			if (result.type === 'success') addMenu = false;
		}
	});

	const { enhance: changeAssignmentEnhance, submitting: changeAssignmentSubmitting } =
		superForm(data.changeAssignmentForm);

	const open = $derived(data.assignments.filter((a) => a.status === 'Incomplete'));
	const done = $derived(data.assignments.filter((a) => a.status === 'Complete'));
	const tones = { red: 'bg-red-50 text-red-700', amber: 'bg-amber-50 text-amber-700', gray: 'bg-gray-100 text-gray-600' };
</script>

{#snippet row(assignment: (typeof data.assignments)[number])}
	{@const complete = assignment.status === 'Complete'}
	{@const label = dueLabel(assignment.dueDate, today)}
	<li class="flex items-center gap-4 px-5 py-4">
		<form action="?/toggleComplete" method="post" use:changeAssignmentEnhance>
			<input type="hidden" name="assignmentId" value={assignment.id} />
			<button type="submit" disabled={$changeAssignmentSubmitting}
							title={complete ? 'Mark incomplete' : 'Mark complete'}
							class="grid size-6 place-items-center rounded-md border-2 transition
							{complete ? 'border-primary-600 bg-primary-600 text-white' : 'border-gray-300 hover:border-primary-500'}">
				<span class="sr-only">{complete ? 'Mark incomplete' : 'Mark complete'}</span>
				{#if complete}
					<svg class="size-4" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
					</svg>
				{/if}
			</button>
		</form>
		<p class="min-w-0 flex-1 truncate text-sm font-medium {complete ? 'text-gray-400 line-through' : 'text-gray-900'}">
			{assignment.assignmentName}
		</p>
		{#if complete}
			<span class="pill bg-green-50 text-green-700">Complete</span>
		{:else}
			<span class="pill {tones[label.tone]}">{label.text}</span>
		{/if}
		<form action="?/removeAssignment" method="post" use:changeAssignmentEnhance>
			<input type="hidden" name="assignmentId" value={assignment.id} />
			<button type="submit" disabled={$changeAssignmentSubmitting} title="Remove"
							class="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600">
				<span class="sr-only">Remove</span>
				<svg class="size-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
				</svg>
			</button>
		</form>
	</li>
{/snippet}

<div class="flex flex-wrap items-end justify-between gap-4">
	<div>
		<p class="text-sm font-medium text-primary-700">Course</p>
		<h1 class="text-2xl font-bold tracking-tight">{data.course.name}</h1>
		{#if data.course.professorName}
			<p class="mt-1 text-sm text-gray-500">{data.course.professorName}</p>
		{/if}
	</div>
	<button onclick={() => (addMenu = true)}
					class="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-700">
		Add assignment
	</button>
</div>

{#if data.assignments.length > 0}
	<section class="card mt-8 overflow-hidden">
		<h2 class="border-b border-gray-100 px-5 py-3 text-sm font-semibold text-gray-700">To do ({open.length})</h2>
		{#if open.length > 0}
			<ul class="divide-y divide-gray-100">
				{#each open as assignment (assignment.id)}{@render row(assignment)}{/each}
			</ul>
		{:else}
			<p class="px-5 py-6 text-center text-sm text-gray-500">Nothing left to do in this course.</p>
		{/if}
	</section>
	{#if done.length > 0}
		<section class="card mt-6 overflow-hidden">
			<h2 class="border-b border-gray-100 px-5 py-3 text-sm font-semibold text-gray-700">Completed ({done.length})</h2>
			<ul class="divide-y divide-gray-100">
				{#each done as assignment (assignment.id)}{@render row(assignment)}{/each}
			</ul>
		</section>
	{/if}
{:else}
	<div class="card mt-8 flex flex-col items-center p-10 text-center">
		<h2 class="text-lg font-semibold">No assignments yet</h2>
		<p class="mt-2 text-sm text-gray-500">Add an assignment to get started.</p>
		<button onclick={() => (addMenu = true)}
						class="mt-5 rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700">
			Add assignment
		</button>
	</div>
{/if}

<Modal title="Add Assignment" bind:open={addMenu} size="sm">
	<form action="?/addAssignment" method="post" class="flex flex-col space-y-5" use:addAssignmentEnhance>
		<Label class="w-full space-y-2">
			<span>Assignment Name</span>
			<Input type="text" name="assignmentName" placeholder="Lab Report 6" required bind:value={$addAssignmentForm.assignmentName} />
			{#if $addAssignmentErrors.assignmentName}
				<Helper color="red">{$addAssignmentErrors.assignmentName}</Helper>
			{/if}
		</Label>
		<Label class="w-full space-y-2">
			<span>Due Date</span>
			<Input name="dueDate" required type="date" bind:value={$addAssignmentForm.dueDate} />
			{#if $addAssignmentErrors.dueDate}
				<Helper color="red">{$addAssignmentErrors.dueDate}</Helper>
			{/if}
		</Label>
		<Button type="submit" disabled={$addAssignmentSubmitting}>
			{#if $addAssignmentDelayed}
				<Spinner class="me-3" size="4" />
			{/if}
			Create Assignment
		</Button>
	</form>
</Modal>
