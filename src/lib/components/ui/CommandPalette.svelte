<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { getAllLessons, getModule } from '../../data/curriculum.js';
	import type { LessonMeta } from '../../types/curriculum.js';
	import { Search, Sparkles, BookOpen, ArrowRight, CornerDownLeft } from '@lucide/svelte';
	import { Kbd } from 'yaxa-svelte';

	let { isOpen = $bindable(false) }: { isOpen?: boolean } = $props();

	let query = $state('');
	let selectedIndex = $state(0);
	let inputRef: HTMLInputElement | null = $state(null);
	let listRef: HTMLDivElement | null = $state(null);

	const allLessons = getAllLessons();

	let filteredLessons = $derived.by(() => {
		const q = query.trim().toLowerCase();
		if (!q) return allLessons.slice(0, 8);
		return allLessons
			.filter((l) => {
				const titleMatch = l.title.toLowerCase().includes(q);
				const descMatch = l.description.toLowerCase().includes(q);
				const tagMatch = l.tags.some((t) => t.toLowerCase().includes(q));
				const moduleMeta = getModule(l.moduleSlug);
				const moduleMatch = moduleMeta?.title.toLowerCase().includes(q);
				return titleMatch || descMatch || tagMatch || moduleMatch;
			})
			.slice(0, 10);
	});

	$effect(() => {
		if (isOpen) {
			query = '';
			selectedIndex = 0;
			setTimeout(() => inputRef?.focus(), 50);
		}
	});

	$effect(() => {
		// Reset selected index if results change
		if (selectedIndex >= filteredLessons.length) {
			selectedIndex = 0;
		}
	});

	$effect(() => {
		if (!isOpen || !listRef) return;
		const activeBtn = listRef.querySelectorAll<HTMLButtonElement>('button')[selectedIndex];
		activeBtn?.scrollIntoView({ block: 'nearest' });
	});

	function handleKeyDown(e: KeyboardEvent) {
		if (!isOpen) {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
				e.preventDefault();
				isOpen = true;
			}
			return;
		}

		if (e.key === 'Escape') {
			e.preventDefault();
			isOpen = false;
		} else if (e.key === 'ArrowDown') {
			e.preventDefault();
			selectedIndex = (selectedIndex + 1) % Math.max(1, filteredLessons.length);
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			selectedIndex =
				(selectedIndex - 1 + filteredLessons.length) % Math.max(1, filteredLessons.length);
		} else if (e.key === 'Enter') {
			e.preventDefault();
			const selected = filteredLessons[selectedIndex];
			if (selected) {
				navigateToLesson(selected);
			}
		}
	}

	function navigateToLesson(lesson: LessonMeta) {
		isOpen = false;
		goto(
			resolve('/modules/[moduleSlug]/[lessonSlug]', {
				moduleSlug: lesson.moduleSlug,
				lessonSlug: lesson.slug
			})
		);
	}
</script>

<svelte:window onkeydown={handleKeyDown} />

{#if isOpen}
	<div
		class="fixed inset-0 z-50 flex items-start justify-center p-4 pt-4 sm:pt-24"
		role="dialog"
		aria-modal="true"
	>
		<!-- Backdrop -->
		<div
			class="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm transition-opacity"
			onclick={() => (isOpen = false)}
			role="button"
			tabindex={-1}
			onkeydown={() => {}}
			aria-label="Close search overlay"
		></div>

		<!-- Dialog Container -->
		<div
			class="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl transition-all dark:border-neutral-800 dark:bg-neutral-900"
		>
			<!-- Search Bar -->
			<div class="flex items-center border-b border-neutral-200 px-4 dark:border-neutral-800">
				<Search class="h-5 w-5 text-neutral-400" />
				<input
					bind:this={inputRef}
					bind:value={query}
					type="text"
					placeholder="Search modules, mathematical derivations, algorithms, or techniques..."
					class="w-full bg-transparent px-3 py-4 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none dark:text-neutral-100"
				/>
				<Kbd value="esc" size="xs" />
			</div>

			<!-- Results List -->
			<div class="max-h-[52dvh] overflow-y-auto p-2 sm:max-h-[60vh]">
				{#if filteredLessons.length === 0}
					<div class="px-6 py-12 text-center">
						<BookOpen class="mx-auto h-8 w-8 text-neutral-400" />
						<p class="mt-2 text-sm font-medium text-neutral-600 dark:text-neutral-400">
							No lessons found for "{query}"
						</p>
						<p class="text-xs text-neutral-400 dark:text-neutral-500">
							Try searching for terms like "attention", "bias-variance", "DPO", "clustering", or
							"loss".
						</p>
					</div>
				{:else}
					<div bind:this={listRef} class="space-y-1">
						{#each filteredLessons as lesson, i (lesson.moduleSlug + '/' + lesson.slug)}
							{@const mod = getModule(lesson.moduleSlug)}
							<button
								type="button"
								onclick={() => navigateToLesson(lesson)}
								onmouseenter={() => (selectedIndex = i)}
								class="flex w-full items-start justify-between rounded-xl px-3.5 py-3 text-left transition-colors {selectedIndex ===
								i
									? 'bg-indigo-50 text-indigo-950 dark:bg-indigo-950/40 dark:text-indigo-100'
									: 'text-neutral-700 hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-800/50'}"
							>
								<div class="flex items-start space-x-3">
									<div class="mt-0.5 shrink-0">
										{#if lesson.isFlagship}
											<span
												class="inline-flex rounded-lg bg-amber-100 p-1.5 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
											>
												<Sparkles class="h-4 w-4" />
											</span>
										{:else}
											<span
												class="inline-flex rounded-lg bg-neutral-100 p-1.5 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400"
											>
												<BookOpen class="h-4 w-4" />
											</span>
										{/if}
									</div>

									<div class="space-y-1">
										<div class="flex items-center space-x-2">
											<span class="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
												Module {mod?.number}:
											</span>
											<span class="text-sm font-semibold">{lesson.title}</span>
											{#if lesson.isFlagship}
												<span
													class="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/50 dark:text-amber-300"
												>
													Flagship
												</span>
											{/if}
										</div>
										<p class="line-clamp-1 text-xs text-neutral-500 dark:text-neutral-400">
											{lesson.description}
										</p>
										<div class="flex flex-wrap gap-1 pt-0.5">
											{#each lesson.tags as tag (tag)}
												<span
													class="rounded bg-neutral-100 px-1.5 py-0.5 text-[10px] text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400"
												>
													{tag}
												</span>
											{/each}
										</div>
									</div>
								</div>

								<div class="hidden shrink-0 items-center space-x-2 sm:flex">
									<span class="text-[11px] text-neutral-400">{lesson.estimatedMinutes} min</span>
									{#if selectedIndex === i}
										<CornerDownLeft class="h-3.5 w-3.5 text-indigo-500" />
									{:else}
										<ArrowRight class="h-3.5 w-3.5 text-neutral-400 opacity-0" />
									{/if}
								</div>
							</button>
						{/each}
					</div>
				{/if}
			</div>

			<!-- Footer -->
			<div
				class="flex items-center justify-between border-t border-neutral-200 bg-neutral-50 px-4 py-2.5 text-xs text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-400"
			>
				<div class="hidden items-center space-x-3 sm:flex">
					<span class="flex items-center space-x-1">
						<Kbd value="↑" size="xs" />
						<Kbd value="↓" size="xs" />
						<span>to navigate</span>
					</span>
					<span class="flex items-center space-x-1">
						<Kbd value="↵" size="xs" />
						<span>to select</span>
					</span>
					<span class="flex items-center space-x-1">
						<Kbd value="esc" size="xs" />
						<span>to close</span>
					</span>
				</div>
				<div>
					<span>{allLessons.length} lessons across 9 modules</span>
				</div>
			</div>
		</div>
	</div>
{/if}
