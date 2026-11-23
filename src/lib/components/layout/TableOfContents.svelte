<script lang="ts">
	import type { TableOfContentsItem } from '../../types/curriculum.js';
	import { List } from '@lucide/svelte';

	let { headings = [] }: { headings?: TableOfContentsItem[] } = $props();

	let activeId = $state<string>('');

	$effect(() => {
		if (typeof window === 'undefined') return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						activeId = entry.target.id;
						break;
					}
				}
			},
			{ rootMargin: '-80px 0px -60% 0px' }
		);

		const observedElements: Element[] = [];
		for (const h of headings) {
			const el = document.getElementById(h.id);
			if (el) {
				observer.observe(el);
				observedElements.push(el);
			}
		}

		return () => {
			for (const el of observedElements) {
				observer.unobserve(el);
			}
		};
	});

	function scrollToHeading(e: MouseEvent, id: string) {
		e.preventDefault();
		const el = document.getElementById(id);
		if (el) {
			const yOffset = -90;
			const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
			window.scrollTo({ top: y, behavior: 'smooth' });
			history.pushState(null, '', `#${id}`);
		}
	}
</script>

{#if headings.length > 0}
	<aside class="space-y-3">
		<div
			class="flex items-center space-x-2 text-xs font-semibold tracking-wider text-neutral-500 uppercase dark:text-neutral-400"
		>
			<List class="h-3.5 w-3.5" />
			<span>On this page</span>
		</div>

		<nav class="space-y-1 text-xs">
			{#each headings as h (h.id)}
				<a
					href="#{h.id}"
					onclick={(e) => scrollToHeading(e, h.id)}
					class="block py-1 transition-colors {h.level === 3 ? 'pl-4' : 'pl-0'} {activeId === h.id
						? 'font-medium text-indigo-600 dark:text-indigo-400'
						: 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'}"
				>
					{h.text}
				</a>
			{/each}
		</nav>
	</aside>
{/if}
