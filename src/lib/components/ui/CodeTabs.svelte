<script lang="ts">
	import { CodeBlock } from 'yaxa-svelte';

	interface Tab {
		label: string;
		language: string;
		code: string;
		filename?: string;
	}

	let {
		tabs = [],
		initialIndex = 0
	}: {
		tabs: Tab[];
		initialIndex?: number;
	} = $props();

	let activeOverride = $state<number | null>(null);
	let activeIndex = $derived(activeOverride ?? initialIndex);

	let currentTab = $derived(tabs[activeIndex] || tabs[0]);
</script>

<div
	class="my-6 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-900 shadow-sm dark:border-neutral-800"
>
	<!-- Tab Bar -->
	<div
		class="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800 bg-neutral-950/80 px-3 py-2 text-xs"
	>
		<div role="tablist" class="flex flex-wrap items-center gap-1">
			{#each tabs as tab, i (tab.label)}
				<button
					type="button"
					role="tab"
					aria-selected={activeIndex === i}
					onclick={() => (activeOverride = i)}
					class="relative shrink-0 rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors {activeIndex ===
					i
						? 'bg-neutral-800 text-indigo-300 shadow-inner'
						: 'text-neutral-400 hover:bg-neutral-900 hover:text-neutral-200'}"
				>
					{tab.label}
				</button>
			{/each}
		</div>

		{#if currentTab?.filename}
			<span class="truncate font-mono text-[11px] text-neutral-500">{currentTab.filename}</span>
		{/if}
	</div>

	<!-- Code Body -->
	{#if currentTab}
		<div class="p-0 [&_pre]:my-0! [&_pre]:rounded-none! [&_pre]:border-none!">
			<CodeBlock
				code={currentTab.code.trim()}
				language={currentTab.language}
				showLineNumbers={true}
				themeMode="dark"
			/>
		</div>
	{/if}
</div>
