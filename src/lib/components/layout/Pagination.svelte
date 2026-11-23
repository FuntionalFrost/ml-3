<script lang="ts">
	import { resolve } from '$app/paths';
	import type { LessonMeta } from '../../types/curriculum.js';
	import { getModule } from '../../data/curriculum.js';
	import { ArrowLeft, ArrowRight } from '@lucide/svelte';

	let {
		prev,
		next
	}: {
		prev?: LessonMeta;
		next?: LessonMeta;
	} = $props();

	let prevMod = $derived(prev ? getModule(prev.moduleSlug) : undefined);
	let nextMod = $derived(next ? getModule(next.moduleSlug) : undefined);
</script>

<nav
	class="mt-12 flex flex-col gap-4 border-t border-neutral-200 pt-8 sm:flex-row sm:items-center sm:justify-between dark:border-neutral-800"
>
	{#if prev}
		<a
			href={resolve('/modules/[moduleSlug]/[lessonSlug]', {
				moduleSlug: prev.moduleSlug,
				lessonSlug: prev.slug
			})}
			class="group flex flex-1 items-center space-x-3 rounded-xl border border-neutral-200 bg-white p-4 transition-all hover:border-indigo-300 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-indigo-800"
		>
			<div
				class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-600 transition-colors group-hover:bg-indigo-50 group-hover:text-indigo-600 dark:bg-neutral-800 dark:text-neutral-400 dark:group-hover:bg-indigo-950/60 dark:group-hover:text-indigo-400"
			>
				<ArrowLeft class="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
			</div>
			<div class="min-w-0">
				<div class="text-[11px] font-medium tracking-wider text-neutral-400 uppercase">
					Previous • {prevMod ? `Module ${prevMod.number}` : ''}
				</div>
				<div
					class="truncate text-sm font-semibold text-neutral-900 group-hover:text-indigo-600 dark:text-neutral-100 dark:group-hover:text-indigo-400"
				>
					{prev.title}
				</div>
			</div>
		</a>
	{:else}
		<div class="hidden flex-1 sm:block"></div>
	{/if}

	{#if next}
		<a
			href={resolve('/modules/[moduleSlug]/[lessonSlug]', {
				moduleSlug: next.moduleSlug,
				lessonSlug: next.slug
			})}
			class="group flex flex-1 items-center justify-end space-x-3 rounded-xl border border-neutral-200 bg-white p-4 text-right transition-all hover:border-indigo-300 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-indigo-800"
		>
			<div class="min-w-0">
				<div class="text-[11px] font-medium tracking-wider text-neutral-400 uppercase">
					Next • {nextMod ? `Module ${nextMod.number}` : ''}
				</div>
				<div
					class="truncate text-sm font-semibold text-neutral-900 group-hover:text-indigo-600 dark:text-neutral-100 dark:group-hover:text-indigo-400"
				>
					{next.title}
				</div>
			</div>
			<div
				class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-600 transition-colors group-hover:bg-indigo-50 group-hover:text-indigo-600 dark:bg-neutral-800 dark:text-neutral-400 dark:group-hover:bg-indigo-950/60 dark:group-hover:text-indigo-400"
			>
				<ArrowRight class="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
			</div>
		</a>
	{:else}
		<div class="hidden flex-1 sm:block"></div>
	{/if}
</nav>
