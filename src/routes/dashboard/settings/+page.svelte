<script lang="ts">
	import { Button, Helper, Input, Label, Toast } from 'flowbite-svelte';
	import { superForm } from 'sveltekit-superforms';
	import { CheckCircleSolid } from 'flowbite-svelte-icons';
	import { enhance } from '$app/forms';

	const { data } = $props();

	const {
		form: changePasswordForm,
		enhance: changePasswordEnhance,
		errors: changePasswordErrors,
		message: changePasswordMessage
	} = superForm(data.changePasswordForm, { resetForm: true });
</script>

<div class="fixed bottom-4 right-4 z-50">
	{#if $changePasswordMessage}
		<Toast color="green">
			<svelte:fragment slot="icon">
				<CheckCircleSolid class="h-5 w-5" />
				<span class="sr-only">Check icon</span>
			</svelte:fragment>
			{$changePasswordMessage}
		</Toast>
	{/if}
</div>

<h1 class="text-2xl font-bold tracking-tight">Settings</h1>
<p class="mt-1 text-sm text-gray-500">Manage your password and courses.</p>

<div class="mt-8 grid gap-6 lg:grid-cols-2">
	<section class="card p-6">
		<h2 class="font-semibold">Change password</h2>
		<form class="mt-5 space-y-4" method="post" action="?/changePassword" use:changePasswordEnhance>
			<Label class="space-y-2">
				<span>Current password</span>
				<Input name="currentPassword" placeholder="•••••" type="password" bind:value={$changePasswordForm.currentPassword} />
				{#if $changePasswordErrors.currentPassword}
					<Helper color="red">{$changePasswordErrors.currentPassword}</Helper>
				{/if}
			</Label>
			<Label class="space-y-2">
				<span>New password</span>
				<Input name="newPassword" placeholder="•••••" type="password" bind:value={$changePasswordForm.newPassword} />
				{#if $changePasswordErrors.newPassword}
					<Helper color="red">{$changePasswordErrors.newPassword}</Helper>
				{/if}
			</Label>
			<Label class="space-y-2">
				<span>Confirm new password</span>
				<Input name="confirmPassword" placeholder="•••••" type="password" bind:value={$changePasswordForm.confirmPassword} />
				{#if $changePasswordErrors.confirmPassword}
					<Helper color="red">{$changePasswordErrors.confirmPassword}</Helper>
				{/if}
			</Label>
			<Button type="submit">Change password</Button>
		</form>
	</section>

	<section class="card overflow-hidden">
		<h2 class="px-6 pt-6 font-semibold">Courses</h2>
		{#if data.courses.length > 0}
			<ul class="mt-4 divide-y divide-gray-100 border-t border-gray-100">
				{#each data.courses as course (course.id)}
					<li class="flex items-center justify-between gap-4 px-6 py-3">
						<div class="min-w-0">
							<p class="truncate text-sm font-medium">{course.name}</p>
							{#if course.professorName}
								<p class="text-xs text-gray-500">{course.professorName}</p>
							{/if}
						</div>
						<form action="?/deleteCourse" method="post"
									use:enhance={({ cancel }) => {
										if (!confirm(`Delete ${course.name} and all of its assignments?`)) cancel();
									}}>
							<input type="hidden" name="courseId" value={course.id} />
							<button type="submit" class="rounded-lg px-3 py-1.5 text-sm font-semibold text-red-600 hover:bg-red-50">Delete</button>
						</form>
					</li>
				{/each}
			</ul>
		{:else}
			<p class="px-6 pb-6 pt-2 text-sm text-gray-500">You haven't added any courses yet.</p>
		{/if}
	</section>
</div>
