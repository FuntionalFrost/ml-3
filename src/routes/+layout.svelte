<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.svg';
	import Header from '#lib/components/layout/Header.svelte';
	import Sidebar from '#lib/components/layout/Sidebar.svelte';
	import CommandPalette from '#lib/components/ui/CommandPalette.svelte';
	import { Seo, initYaxaState } from 'yaxa-svelte/seo';
	import { siteConfig } from '#lib/config/site.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	initYaxaState(() => siteConfig);

	let isSearchOpen = $state(false);
	let isSidebarOpen = $state(false);
	let resolvedOgImage = $derived(
		(page.data?.seo as { ogImage?: string } | undefined)?.ogImage || siteConfig.seo?.defaultOgImage
	);

	$effect(() => {
		if (typeof document !== 'undefined') {
			document.body.style.overflow = isSidebarOpen ? 'hidden' : '';
			return () => {
				document.body.style.overflow = '';
			};
		}
	});
</script>

<svelte:window
	onkeydown={(e) => {
		if (e.key === 'Escape' && isSidebarOpen) {
			isSidebarOpen = false;
		}
	}}
/>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Seo config={siteConfig} ogImage={resolvedOgImage} />

<div
	class="flex min-h-screen flex-col bg-neutral-50 text-neutral-900 transition-colors dark:bg-neutral-950 dark:text-neutral-100"
>
	<Header
		onOpenSearch={() => (isSearchOpen = true)}
		onToggleSidebar={() => (isSidebarOpen = !isSidebarOpen)}
		{isSidebarOpen}
	/>

	<!-- Mobile Sidebar Drawer -->
	{#if isSidebarOpen}
		<div class="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
			<div
				class="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm transition-opacity"
				onclick={() => (isSidebarOpen = false)}
				role="button"
				tabindex={-1}
				onkeydown={() => {}}
				aria-label="Close navigation overlay"
			></div>

			<div
				class="fixed inset-y-0 left-0 w-80 max-w-[85vw] border-r border-neutral-200 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-900"
			>
				<Sidebar onLinkClick={() => (isSidebarOpen = false)} />
			</div>
		</div>
	{/if}

	<div class="flex w-full flex-1">
		<!-- Desktop Fixed Sidebar -->
		<div
			class="sticky top-16 hidden h-[calc(100vh-4rem)] w-72 shrink-0 overflow-hidden border-r border-neutral-200/80 bg-white/50 backdrop-blur-sm lg:block dark:border-neutral-800/80 dark:bg-neutral-950/50"
		>
			<Sidebar />
		</div>

		<!-- Main Workspace Area -->
		<main class="min-w-0 flex-1">
			{@render children()}
		</main>
	</div>

	<!-- Command Palette Modal -->
	<CommandPalette bind:isOpen={isSearchOpen} />
</div>
