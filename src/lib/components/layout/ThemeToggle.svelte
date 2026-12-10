<script lang="ts">
	import { Sun, Moon } from '@lucide/svelte';

	let isDark = $state(false);

	$effect(() => {
		if (typeof window !== 'undefined') {
			const stored = localStorage.getItem('theme');
			if (
				stored === 'dark' ||
				(!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)
			) {
				isDark = true;
				document.documentElement.classList.add('dark');
				document.documentElement.style.colorScheme = 'dark';
			} else {
				isDark = false;
				document.documentElement.classList.remove('dark');
				document.documentElement.style.colorScheme = 'light';
			}
		}
	});

	function toggleTheme() {
		isDark = !isDark;
		if (isDark) {
			document.documentElement.classList.add('dark');
			document.documentElement.style.colorScheme = 'dark';
			localStorage.setItem('theme', 'dark');
		} else {
			document.documentElement.classList.remove('dark');
			document.documentElement.style.colorScheme = 'light';
			localStorage.setItem('theme', 'light');
		}
	}
</script>

<button
	type="button"
	onclick={toggleTheme}
	aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
	title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
	class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-neutral-300 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:text-white"
>
	{#if isDark}
		<Sun class="h-4 w-4" />
	{:else}
		<Moon class="h-4 w-4" />
	{/if}
</button>
