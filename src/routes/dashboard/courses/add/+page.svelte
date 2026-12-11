<script lang="ts">
	import { Button, Helper, Input, Label, Spinner } from 'flowbite-svelte';
	import type { PageProps } from './$types';
	import { superForm } from 'sveltekit-superforms';

	const { data }: PageProps = $props();

	const { form, errors, enhance, delayed, submitting } = superForm(data.addCourseForm);
</script>

<div class="mx-auto max-w-lg">
	<h1 class="text-2xl font-bold tracking-tight">Add a course</h1>
	<p class="mt-1 text-sm text-gray-500">You can add assignments to it right after.</p>

	<form method="post" class="card mt-6 space-y-5 p-6" use:enhance>
		<Label class="space-y-2">
			<span>Course title</span>
			<Input type="text" name="courseName" placeholder="MTH 102" required bind:value={$form.courseName} />
			{#if $errors.courseName}
				<Helper color="red">{$errors.courseName}</Helper>
			{/if}
		</Label>
		<Label class="space-y-2">
			<span>Professor name <span class="font-normal text-gray-400">(optional)</span></span>
			<Input type="text" name="professorName" placeholder="Prof. Monty" bind:value={$form.professorName} />
			{#if $errors.professorName}
				<Helper color="red">{$errors.professorName}</Helper>
			{/if}
		</Label>
		<Button class="w-full" type="submit" disabled={$submitting}>
			{#if $delayed}
				<Spinner class="me-3" size="4" />
			{/if}
			Add course
		</Button>
	</form>
</div>
