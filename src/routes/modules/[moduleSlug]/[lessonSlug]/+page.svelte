<script lang="ts">
	import type { PageProps } from './$types';
	import Pagination from '#lib/components/layout/Pagination.svelte';
	import TableOfContents from '#lib/components/layout/TableOfContents.svelte';
	import type { TableOfContentsItem } from '#lib/types/curriculum.js';
	import { Sparkles, Clock, Layers, List, ChevronDown } from '@lucide/svelte';

	let { data }: PageProps = $props();

	let headings = $state<TableOfContentsItem[]>([]);

	// Extract headings on mount and whenever route params change
	$effect(() => {
		const currentSlug = data.lessonSlug;
		if (typeof window === 'undefined' || !currentSlug) return;

		setTimeout(() => {
			const article = document.querySelector('article');
			if (!article) return;
			const headingElements = article.querySelectorAll(':scope > h2, :scope > h3');
			const items: TableOfContentsItem[] = [];

			headingElements.forEach((el, index) => {
				if (!el.id) {
					el.id = `heading-${index}-${el.textContent?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || ''}`;
				}
				items.push({
					id: el.id,
					text: el.textContent || '',
					level: el.tagName === 'H2' ? 2 : 3
				});
			});

			headings = items;
		}, 100);
	});
</script>

<div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
	<div class="flex flex-col lg:flex-row lg:gap-12">
		<!-- Main Content Area -->
		<div class="min-w-0 flex-1">
			<!-- Lesson Header Meta -->
			<div class="mb-8 border-b border-neutral-200 pb-8 dark:border-neutral-800">
				<div class="mb-3 flex flex-wrap items-center gap-2">
					<span
						class="inline-flex items-center space-x-1.5 rounded-full border border-indigo-200/50 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-900/50 dark:bg-indigo-950/60 dark:text-indigo-300"
					>
						<Layers class="h-3.5 w-3.5" />
						<span>Module {data.module.number}: {data.module.title}</span>
					</span>

					<span
						class="inline-flex items-center rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400"
					>
						{data.lesson.difficulty}
					</span>

					{#if data.lesson.isFlagship}
						<span
							class="inline-flex items-center space-x-1 rounded-full border border-amber-200/50 bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/60 dark:text-amber-300"
						>
							<Sparkles class="h-3.5 w-3.5" />
							<span>Flagship In-Depth Lesson</span>
						</span>
					{/if}

					<span class="ml-auto inline-flex items-center space-x-1 text-xs text-neutral-500">
						<Clock class="h-3.5 w-3.5" />
						<span>{data.lesson.estimatedMinutes} min read</span>
					</span>
				</div>

				<h1
					class="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl dark:text-white"
				>
					{data.lesson.title}
				</h1>

				<p class="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
					{data.lesson.description}
				</p>

				<!-- Tag Badges -->
				<div class="mt-4 flex flex-wrap gap-1.5">
					{#each data.lesson.tags as tag (tag)}
						<span
							class="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-xs text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
						>
							#{tag}
						</span>
					{/each}
				</div>
			</div>

			<!-- Mobile / Tablet Collapsible Table of Contents -->
			{#if headings.length > 0}
				<details
					class="mb-6 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-xs xl:hidden dark:border-neutral-800 dark:bg-neutral-900"
				>
					<summary
						class="flex cursor-pointer list-none items-center justify-between font-semibold tracking-wider text-neutral-600 uppercase dark:text-neutral-300"
					>
						<span class="flex items-center space-x-2">
							<List class="h-3.5 w-3.5 text-indigo-500" />
							<span>On this page ({headings.length})</span>
						</span>
						<ChevronDown class="h-4 w-4 text-neutral-400" />
					</summary>
					<nav class="mt-3 space-y-1.5 border-t border-neutral-100 pt-3 dark:border-neutral-800">
						{#each headings as h (h.id)}
							<a
								href="#{h.id}"
								class="block py-1 text-neutral-600 hover:text-indigo-600 dark:text-neutral-400 dark:hover:text-indigo-400 {h.level ===
								3
									? 'pl-4'
									: ''}"
							>
								{h.text}
							</a>
						{/each}
					</nav>
				</details>
			{/if}

			<!-- Render MDSveX Content -->
			<article
				class="prose max-w-none prose-neutral dark:prose-invert prose-headings:scroll-mt-24 prose-headings:font-bold prose-headings:tracking-tight prose-a:text-indigo-600 dark:prose-a:text-indigo-400 prose-img:rounded-xl"
			>
				{#if data.component}
					{@const Content = data.component}
					<Content />
				{/if}
			</article>

			<!-- Bottom Lesson Pagination -->
			<Pagination prev={data.prev} next={data.next} />
		</div>

		<!-- Right-Hand Desktop Table of Contents -->
		<div class="hidden w-64 shrink-0 xl:block">
			<div
				class="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto border-l border-neutral-200/80 pl-4 dark:border-neutral-800/80"
			>
				<TableOfContents {headings} />
			</div>
		</div>
	</div>
</div>
