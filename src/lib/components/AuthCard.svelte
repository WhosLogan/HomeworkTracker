<script lang="ts">
	import type { Snippet } from 'svelte';
	import Logo from '$lib/components/Logo.svelte';

	let { title, subtitle, children }: { title: string; subtitle: string; children: Snippet } = $props();
</script>

<div class="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-primary-50 to-gray-50 px-4 py-12">
	<a href="/" class="mb-8"><Logo size="lg" /></a>
	<div class="card w-full max-w-md p-8 shadow-lg shadow-primary-900/5">
		<h1 class="text-xl font-bold tracking-tight text-gray-900">{title}</h1>
		<p class="mt-1 text-sm text-gray-500">{subtitle}</p>
		<div class="mt-6">
			{@render children()}
		</div>
	</div>
</div>
