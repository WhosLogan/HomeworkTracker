<script lang="ts">
	import { Label, Input, Button, Helper, Spinner } from 'flowbite-svelte';
	import { superForm } from 'sveltekit-superforms';
	import AuthCard from '$lib/components/AuthCard.svelte';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();

	const { form, enhance, errors, submitting, delayed } = superForm(data.registerForm);
</script>

<AuthCard title="Create your account" subtitle="It takes less than a minute.">
	<form class="space-y-4" method="post" use:enhance>
		<div class="grid gap-4 sm:grid-cols-2">
			<Label class="space-y-2">
				<span>First name</span>
				<Input type="text" name="firstName" placeholder="John" required bind:value={$form.firstName} />
				{#if $errors.firstName}
					<Helper color="red">{$errors.firstName}</Helper>
				{/if}
			</Label>
			<Label class="space-y-2">
				<span>Last name</span>
				<Input type="text" name="lastName" placeholder="Doe" required bind:value={$form.lastName} />
				{#if $errors.lastName}
					<Helper color="red">{$errors.lastName}</Helper>
				{/if}
			</Label>
		</div>
		<Label class="space-y-2">
			<span>Email</span>
			<Input type="email" name="email" placeholder="name@email.com" required bind:value={$form.email} />
			{#if $errors.email}
				<Helper color="red">{$errors.email}</Helper>
			{/if}
		</Label>
		<Label class="space-y-2">
			<span>Password</span>
			<Input type="password" name="password" placeholder="At least 8 characters" required bind:value={$form.password} />
			{#if $errors.password}
				<Helper color="red">{$errors.password}</Helper>
			{/if}
		</Label>
		<Button class="w-full" type="submit" disabled={$submitting}>
			{#if $delayed}
				<Spinner class="me-3" size="4" />
			{/if}
			Create account
		</Button>
	</form>
	<p class="mt-6 text-center text-sm text-gray-500">
		Already have an account?
		<a href="/login" class="font-semibold text-primary-700 hover:text-primary-600">Sign in</a>
	</p>
</AuthCard>
