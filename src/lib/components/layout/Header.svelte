<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { getModule, getLesson } from '#lib/data/curriculum.js';
	import ThemeToggle from './ThemeToggle.svelte';
	import { Search, Menu, X, BookOpen, FlaskConical } from '@lucide/svelte';
	import { Kbd, Breadcrumb, type NavBreadcrumbItem } from 'yaxa-svelte';

	let {
		onOpenSearch,
		onToggleSidebar,
		isSidebarOpen = false
	}: {
		onOpenSearch: () => void;
		onToggleSidebar: () => void;
		isSidebarOpen?: boolean;
	} = $props();

	let path = $derived(page.url.pathname);
	let routeInfo = $derived.by(() => {
		const match = path.match(/^\/modules\/([^/]+)\/([^/]+)/);
		if (!match) return null;
		const moduleSlug = match[1];
		const lessonSlug = match[2];
		const mod = getModule(moduleSlug);
		const lesson = getLesson(moduleSlug, lessonSlug);
		return { mod, lesson };
	});

	let breadcrumbItems = $derived.by<NavBreadcrumbItem[]>(() => {
		if (!routeInfo?.mod || !routeInfo?.lesson) return [];
		return [
			{ label: `Module ${routeInfo.mod.number}`, href: '/#modules' },
			{ label: routeInfo.lesson.title }
		];
	});
</script>

<header
	class="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-neutral-200/80 bg-white/80 px-4 backdrop-blur-md transition-colors sm:px-6 dark:border-neutral-800/80 dark:bg-neutral-950/80"
>
	<div class="flex items-center space-x-3 sm:space-x-4">
		<!-- Mobile Sidebar Toggle -->
		<button
			type="button"
			onclick={onToggleSidebar}
			aria-label="Toggle navigation menu"
			aria-expanded={isSidebarOpen}
			class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 lg:hidden dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
		>
			{#if isSidebarOpen}
				<X class="h-4 w-4" />
			{:else}
				<Menu class="h-4 w-4" />
			{/if}
		</button>

		<!-- Logo -->
		<a href={resolve('/')} class="group flex items-center space-x-2.5">
			<div
				class="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-tr from-indigo-600 via-indigo-500 to-purple-500 text-white shadow-md shadow-indigo-500/20 transition-transform group-hover:scale-105"
			>
				<BookOpen class="h-5 w-5" />
			</div>
			<div class="hidden flex-col whitespace-nowrap sm:flex">
				<span class="text-sm font-bold tracking-tight text-neutral-900 dark:text-white">
					ML Frontier
				</span>
				<span class="text-[10px] font-medium text-neutral-500 dark:text-neutral-400">
					Foundations to Frontiers
				</span>
			</div>
		</a>

		<!-- Lesson Breadcrumbs (Desktop) -->
		{#if breadcrumbItems.length > 0}
			<div class="hidden items-center md:flex">
				<Breadcrumb
					items={breadcrumbItems}
					ui={{
						list: 'flex-nowrap whitespace-nowrap text-xs text-neutral-500 space-x-1.5 md:space-x-1.5',
						current:
							'block max-w-[180px] lg:max-w-[260px] truncate font-medium text-neutral-900 dark:text-neutral-100',
						link: 'font-medium text-neutral-600 hover:text-indigo-600 dark:text-neutral-400 dark:hover:text-indigo-400'
					}}
				/>
			</div>
		{/if}
	</div>

	<!-- Right Actions -->
	<div class="flex items-center space-x-2 sm:space-x-3">
		<a
			href={resolve('/labs')}
			aria-label="Interactive ML Labs"
			title="Interactive ML Labs"
			class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-xs font-semibold transition-colors sm:h-auto sm:w-auto sm:space-x-1.5 sm:px-3 sm:py-1.5 {path ===
			'/labs'
				? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-500/60 dark:bg-indigo-950/50 dark:text-indigo-300'
				: 'border-neutral-200 bg-neutral-50 text-neutral-600 hover:border-neutral-300 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:bg-neutral-800'}"
		>
			<FlaskConical class="h-3.5 w-3.5 text-indigo-500" />
			<span class="hidden sm:inline">Labs</span>
		</a>

		<!-- Search Button -->
		<button
			type="button"
			onclick={onOpenSearch}
			class="flex shrink-0 items-center space-x-2 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs whitespace-nowrap text-neutral-500 transition-colors hover:border-neutral-300 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:bg-neutral-800"
		>
			<Search class="h-3.5 w-3.5" />
			<span class="hidden sm:inline">Search curriculum...</span>
			<span class="sm:hidden">Search</span>
			<div class="hidden sm:flex">
				<Kbd combo={['meta', 'k']} size="xs" />
			</div>
		</button>

		<ThemeToggle />

		<a
			href="https://github.com/FuntionalFrost/ml-3"
			target="_blank"
			rel="noreferrer"
			aria-label="GitHub Repository"
			class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-neutral-300 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:text-white"
		>
			<svg class="h-4 w-4 fill-current" viewBox="0 0 24 24">
				<path
					fill-rule="evenodd"
					clip-rule="evenodd"
					d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
				/>
			</svg>
		</a>
	</div>
</header>
