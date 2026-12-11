<script lang="ts">
	let { size = 'md', light = false }: { size?: 'sm' | 'md' | 'lg'; light?: boolean } = $props();
	const box = { sm: 'size-7', md: 'size-8', lg: 'size-10' }[size];
	const text = { sm: 'text-base', md: 'text-lg', lg: 'text-xl' }[size];
</script>

<span class="flex items-center gap-2">
	<span class="{box} grid place-items-center rounded-lg bg-primary-600 text-white shadow-sm">
		<svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
				 stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
			<path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />
			<path d="m9 10 2 2 4-4" />
		</svg>
	</span>
	<span class="{text} font-bold tracking-tight {light ? 'text-white' : 'text-gray-900'}">
		Homework<span class="text-primary-600 {light ? 'text-primary-200' : ''}">Tracker</span>
	</span>
</span>
