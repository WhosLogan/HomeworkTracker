<script lang="ts">
	import type { LayoutProps } from './$types';
	import { page } from '$app/state';
	import Logo from '$lib/components/Logo.svelte';

	const { children, data }: LayoutProps = $props();

	let mobileMenu = $state(false);

	const links = [
		{
			href: '/dashboard',
			name: 'Dashboard',
			icon: 'm2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25'
		},
		{
			href: '/dashboard/courses/add',
			name: 'Add Course',
			icon: 'M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'
		},
		{
			href: '/dashboard/settings',
			name: 'Settings',
			icon: 'M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z'
		}
	];

	const current = $derived(page.url.pathname);
	const initials = $derived(`${data.user?.firstName?.[0] ?? ''}${data.user?.lastName?.[0] ?? ''}`);

	$effect(() => {
		current;
		mobileMenu = false;
	});
</script>

{#snippet sidebar()}
	<div class="flex h-full flex-col gap-y-6 overflow-y-auto border-r border-gray-200 bg-white px-5 py-5">
		<a href="/" class="px-1"><Logo /></a>
		<nav class="flex flex-1 flex-col gap-y-6">
			<ul class="space-y-1">
				{#each links as link}
					{@const active = current === link.href}
					<li>
						<a href={link.href}
							 class="flex items-center gap-x-3 rounded-lg px-3 py-2 text-sm font-semibold
							 {active ? 'bg-primary-50 text-primary-700' : 'text-gray-700 hover:bg-gray-50'}">
							<svg class="size-5 shrink-0 {active ? 'text-primary-600' : 'text-gray-400'}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" d={link.icon} />
							</svg>
							{link.name}
						</a>
					</li>
				{/each}
			</ul>

			<div>
				<p class="px-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
					{data.courses.length > 0 ? 'Your courses' : 'No courses yet'}
				</p>
				<ul class="mt-2 space-y-1">
					{#each data.courses as course}
						{@const active = current.startsWith(`/dashboard/courses/${course.id}`)}
						{@const open = course.assignments.filter((a) => a.status === 'Incomplete').length}
						<li>
							<a href="/dashboard/courses/{course.id}"
								 class="flex items-center gap-x-3 rounded-lg px-3 py-2 text-sm font-medium
								 {active ? 'bg-primary-50 text-primary-700' : 'text-gray-700 hover:bg-gray-50'}">
								<span class="grid size-6 shrink-0 place-items-center rounded-md text-[0.7rem] font-bold
									{active ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600'}">{course.name[0]}</span>
								<span class="flex-1 truncate">{course.name}</span>
								{#if open > 0}
									<span class="pill bg-gray-100 text-gray-600">{open}</span>
								{/if}
							</a>
						</li>
					{/each}
				</ul>
			</div>
		</nav>

		<div class="flex items-center gap-3 border-t border-gray-100 pt-4">
			<span class="grid size-9 place-items-center rounded-full bg-primary-100 text-sm font-bold text-primary-700">{initials}</span>
			<div class="min-w-0 flex-1">
				<p class="truncate text-sm font-semibold text-gray-900">{data.user?.firstName} {data.user?.lastName}</p>
				<p class="truncate text-xs text-gray-500">{data.user?.email}</p>
			</div>
			<a href="/logout" data-sveltekit-preload-data="false" title="Sign out"
				 class="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700">
				<span class="sr-only">Sign out</span>
				<svg class="size-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
				</svg>
			</a>
		</div>
	</div>
{/snippet}

{#if mobileMenu}
	<div class="relative z-50 lg:hidden" role="dialog" aria-modal="true">
		<button class="fixed inset-0 bg-gray-900/50" aria-label="Close menu" onclick={() => (mobileMenu = false)}></button>
		<div class="fixed inset-y-0 left-0 w-72">
			{@render sidebar()}
		</div>
	</div>
{/if}

<div class="hidden lg:fixed lg:inset-y-0 lg:z-40 lg:flex lg:w-72 lg:flex-col">
	{@render sidebar()}
</div>

<div class="lg:pl-72">
	<div class="sticky top-0 z-30 flex h-14 items-center gap-x-4 border-b border-gray-200 bg-white/90 px-4 backdrop-blur lg:hidden">
		<button type="button" class="-m-2 p-2 text-gray-700" onclick={() => (mobileMenu = true)}>
			<span class="sr-only">Open menu</span>
			<svg class="size-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
				<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
			</svg>
		</button>
		<Logo size="sm" />
	</div>

	<main class="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
		{@render children()}
	</main>
</div>
