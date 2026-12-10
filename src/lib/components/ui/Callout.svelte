<script lang="ts">
	import type { Snippet } from 'svelte';
	import { BookOpen, Lightbulb, AlertTriangle, Terminal, ChevronDown } from '@lucide/svelte';

	type CalloutType = 'proof' | 'intuition' | 'pitfall' | 'walkthrough';

	let {
		type = 'intuition',
		title,
		collapsible = false,
		defaultOpen = true,
		children
	}: {
		type?: CalloutType;
		title?: string;
		collapsible?: boolean;
		defaultOpen?: boolean;
		children?: Snippet;
	} = $props();

	let isOpen = $state(true);

	$effect(() => {
		if (collapsible) {
			isOpen = defaultOpen;
		}
	});

	const configs: Record<
		CalloutType,
		{
			label: string;
			border: string;
			bg: string;
			text: string;
			icon: typeof BookOpen;
			badgeBg: string;
		}
	> = {
		proof: {
			label: 'Mathematical Derivation',
			border: 'border-indigo-500/30 dark:border-indigo-500/40',
			bg: 'bg-indigo-50/60 dark:bg-indigo-950/20',
			text: 'text-indigo-950 dark:text-indigo-100',
			icon: BookOpen,
			badgeBg: 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300'
		},
		intuition: {
			label: 'Core Intuition',
			border: 'border-amber-500/30 dark:border-amber-500/40',
			bg: 'bg-amber-50/60 dark:bg-amber-950/20',
			text: 'text-amber-950 dark:text-amber-100',
			icon: Lightbulb,
			badgeBg: 'bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300'
		},
		pitfall: {
			label: 'Common Pitfall & Numerical Risk',
			border: 'border-rose-500/30 dark:border-rose-500/40',
			bg: 'bg-rose-50/60 dark:bg-rose-950/20',
			text: 'text-rose-950 dark:text-rose-100',
			icon: AlertTriangle,
			badgeBg: 'bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300'
		},
		walkthrough: {
			label: 'Implementation Details',
			border: 'border-teal-500/30 dark:border-teal-500/40',
			bg: 'bg-teal-50/60 dark:bg-teal-950/20',
			text: 'text-teal-950 dark:text-teal-100',
			icon: Terminal,
			badgeBg: 'bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-300'
		}
	};

	let cfg = $derived(configs[type] || configs.intuition);
	let IconComponent = $derived(cfg.icon);
</script>

<aside
	class="my-6 overflow-hidden rounded-xl border {cfg.border} {cfg.bg} transition-all duration-200"
>
	{#if collapsible}
		<button
			type="button"
			aria-expanded={isOpen}
			class="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-black/5 dark:hover:bg-white/5"
			onclick={() => (isOpen = !isOpen)}
		>
			<div class="flex items-center space-x-2.5">
				<span class="inline-flex rounded-lg p-1.5 {cfg.badgeBg}">
					<IconComponent class="h-4 w-4" />
				</span>
				<div class="flex items-center space-x-2">
					<span class="text-xs font-semibold tracking-wider uppercase {cfg.text}">
						{title || cfg.label}
					</span>
				</div>
			</div>

			<ChevronDown
				class="h-4 w-4 text-neutral-500 transition-transform duration-200 {isOpen
					? 'rotate-180'
					: ''}"
			/>
		</button>
	{:else}
		<div class="flex items-center justify-between px-4 py-3">
			<div class="flex items-center space-x-2.5">
				<span class="inline-flex rounded-lg p-1.5 {cfg.badgeBg}">
					<IconComponent class="h-4 w-4" />
				</span>
				<div class="flex items-center space-x-2">
					<span class="text-xs font-semibold tracking-wider uppercase {cfg.text}">
						{title || cfg.label}
					</span>
				</div>
			</div>
		</div>
	{/if}

	{#if isOpen}
		<div
			class="border-t border-neutral-200/50 px-4 py-3 text-sm leading-relaxed dark:border-neutral-800/60 {cfg.text}"
		>
			{#if children}
				{@render children()}
			{/if}
		</div>
	{/if}
</aside>
