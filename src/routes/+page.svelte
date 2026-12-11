<script lang="ts">
	import Logo from '$lib/components/Logo.svelte';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();

	const features = [
		{
			title: 'Organize by course',
			body: 'Add each class with its professor and keep every assignment where it belongs.',
			icon: 'M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25'
		},
		{
			title: 'See what is due',
			body: 'Your dashboard shows what is due today and tomorrow across every class at a glance.',
			icon: 'M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5'
		},
		{
			title: 'Check it off',
			body: 'Mark assignments complete as you finish them and watch your list shrink.',
			icon: 'M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'
		},
		{
			title: 'Reminders on your phone',
			body: 'The Android app syncs with your account and reminds you the evening before something is due.',
			icon: 'M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3'
		}
	];

	const preview = [
		{ name: 'Lab Report 6', course: 'BIO 120', due: 'Due today', tone: 'bg-red-50 text-red-700' },
		{ name: 'Problem Set 9', course: 'MTH 201', due: 'Due today', tone: 'bg-red-50 text-red-700' },
		{ name: 'Reading Response', course: 'WRT 150', due: 'Tomorrow', tone: 'bg-amber-50 text-amber-700' }
	];
</script>

<div class="min-h-screen bg-white">
	<header class="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
		<Logo />
		<nav class="flex items-center gap-3">
			{#if data.signedIn}
				<a href="/dashboard" class="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-700">
					Open dashboard
				</a>
			{:else}
				<a href="/login" class="rounded-lg px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100">Sign in</a>
				<a href="/register" class="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-700">
					Get started
				</a>
			{/if}
		</nav>
	</header>

	<section class="relative overflow-hidden">
		<div class="absolute inset-x-0 -top-40 -z-0 h-[36rem] bg-gradient-to-b from-primary-50 to-white"></div>
		<div class="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-12 lg:grid-cols-2 lg:pt-20">
			<div>
				<span class="pill bg-primary-100 text-primary-800">Now on Android</span>
				<h1 class="mt-5 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
					Never miss another <span class="text-primary-600">assignment.</span>
				</h1>
				<p class="mt-5 max-w-xl text-lg text-gray-600">
					HomeworkTracker keeps every class, assignment and due date in one place, on the web and
					on your phone, so you always know what to work on next.
				</p>
				<div class="mt-8 flex flex-wrap gap-3">
					<a href={data.signedIn ? '/dashboard' : '/register'}
						 class="rounded-lg bg-primary-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-700">
						{data.signedIn ? 'Go to dashboard' : 'Create a free account'}
					</a>
					<a href="#features" class="rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50">
						See how it works
					</a>
				</div>
			</div>

			<div class="card relative mx-auto w-full max-w-md p-6 shadow-xl shadow-primary-900/5">
				<div class="flex items-center justify-between">
					<h2 class="font-semibold text-gray-900">Due soon</h2>
					<span class="pill bg-red-100 text-red-700">3</span>
				</div>
				<ul class="mt-4 space-y-3">
					{#each preview as item}
						<li class="flex items-center gap-3 rounded-xl border border-gray-100 p-3">
							<span class="size-5 shrink-0 rounded-md border-2 border-gray-300"></span>
							<div class="min-w-0 flex-1">
								<p class="truncate text-sm font-medium text-gray-900">{item.name}</p>
								<p class="text-xs text-gray-500">{item.course}</p>
							</div>
							<span class="pill {item.tone}">{item.due}</span>
						</li>
					{/each}
				</ul>
				<p class="mt-4 text-center text-xs text-gray-400">Synced with the HomeworkTracker mobile app</p>
			</div>
		</div>
	</section>

	<section id="features" class="bg-gray-50 py-20">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="text-center text-3xl font-bold tracking-tight text-gray-900">Everything a busy semester needs</h2>
			<p class="mx-auto mt-3 max-w-2xl text-center text-gray-600">
				Simple on purpose. Add your classes once, then capture assignments the moment you hear about them.
			</p>
			<div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
				{#each features as feature}
					<div class="card p-6">
						<span class="grid size-10 place-items-center rounded-lg bg-primary-100 text-primary-700">
							<svg class="size-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" d={feature.icon} />
							</svg>
						</span>
						<h3 class="mt-4 font-semibold text-gray-900">{feature.title}</h3>
						<p class="mt-2 text-sm text-gray-600">{feature.body}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<section class="py-20">
		<div class="mx-auto flex max-w-4xl flex-col items-center rounded-3xl bg-primary-700 px-6 py-14 text-center text-white">
			<h2 class="text-3xl font-bold tracking-tight">Your homework, in your pocket</h2>
			<p class="mt-3 max-w-xl text-primary-100">
				Sign in to the HomeworkTracker Android app with the same account. Anything you add on your phone
				shows up here, and the other way around.
			</p>
			<a href={data.signedIn ? '/dashboard' : '/register'}
				 class="mt-8 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-primary-800 shadow-sm hover:bg-primary-50">
				{data.signedIn ? 'Go to dashboard' : 'Get started'}
			</a>
		</div>
	</section>

	<footer class="border-t border-gray-100 py-8">
		<div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
			<Logo size="sm" />
			<p class="text-sm text-gray-500">Built for students, by a student.</p>
		</div>
	</footer>
</div>
