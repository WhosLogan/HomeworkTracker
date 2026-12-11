<script lang="ts">
	import { Label, Input, Button, Helper, Spinner } from 'flowbite-svelte';
	import { superForm } from 'sveltekit-superforms';
	import AuthCard from '$lib/components/AuthCard.svelte';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();

	const { form, enhance, errors, delayed, submitting } = superForm(data.loginForm);
</script>

<AuthCard title="Welcome back" subtitle="Sign in to see what's due.">
	<form class="space-y-4" method="post" use:enhance>
		<Label class="space-y-2">
			<span>Email</span>
			<Input type="email" name="email" placeholder="name@email.com" required bind:value={$form.email} />
			{#if $errors.email}
				<Helper color="red">{$errors.email}</Helper>
			{/if}
		</Label>
		<Label class="space-y-2">
			<span>Password</span>
			<Input type="password" name="password" placeholder="•••••" required bind:value={$form.password} />
			{#if $errors.password}
				<Helper color="red">{$errors.password}</Helper>
			{/if}
		</Label>
		<Button class="w-full" type="submit" disabled={$submitting}>
			{#if $delayed}
				<Spinner class="me-3" size="4" />
			{/if}
			Sign in
		</Button>
	</form>
	<p class="mt-6 text-center text-sm text-gray-500">
		Don't have an account?
		<a href="/register" class="font-semibold text-primary-700 hover:text-primary-600">Sign up</a>
	</p>
</AuthCard>
