<script lang="ts">
	import { CURRICULUM_MODULES, getCurriculumStats } from '../../data/curriculum.js';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { ChevronRight, Sparkles, BookOpen, Layers, FlaskConical, X } from '@lucide/svelte';

	const stats = getCurriculumStats();

	let {
		onLinkClick
	}: {
		onLinkClick?: () => void;
	} = $props();

	// Track which modules are expanded
	let currentPath = $derived(page.url.pathname);
	let openModules = $state<Record<string, boolean>>({});

	// Initialize open module based on current URL path
	$effect(() => {
		for (const mod of CURRICULUM_MODULES) {
			if (currentPath.includes(mod.slug)) {
				openModules[mod.slug] = true;
			}
		}
	});

	function toggleModule(slug: string) {
		openModules[slug] = !openModules[slug];
	}
</script>

<aside class="flex h-full flex-col">
	<div class="p-4 pb-2">
		<div class="flex items-center justify-between">
			<div
				class="flex items-center space-x-2 text-xs font-semibold tracking-wider text-neutral-500 uppercase dark:text-neutral-400"
			>
				<Layers class="h-3.5 w-3.5" />
				<span>Curriculum Syllabus</span>
			</div>
			<div class="flex items-center space-x-2">
				<span
					class="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400"
				>
					{CURRICULUM_MODULES.length} Modules
				</span>
				{#if onLinkClick}
					<button
						type="button"
						onclick={onLinkClick}
						aria-label="Close navigation menu"
						class="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 transition-colors hover:bg-neutral-100 lg:hidden dark:border-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-800"
					>
						<X class="h-3.5 w-3.5" />
					</button>
				{/if}
			</div>
		</div>
	</div>

	<nav class="flex-1 space-y-1 overflow-y-auto px-3 py-2 text-sm">
		<a
			href={resolve('/labs')}
			onclick={onLinkClick}
			class="mb-2 flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition-colors {currentPath ===
			'/labs'
				? 'border-indigo-500/40 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
				: 'border-neutral-200/80 bg-neutral-50/80 text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-300 dark:hover:bg-neutral-800'}"
		>
			<span class="flex items-center space-x-2">
				<FlaskConical class="h-3.5 w-3.5 text-indigo-500" />
				<span>Interactive ML Labs</span>
			</span>
			<span
				class="rounded-full bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-bold text-indigo-600 dark:text-indigo-400"
			>
				{stats.totalSimulators}
			</span>
		</a>

		{#each CURRICULUM_MODULES as mod (mod.slug)}
			{@const isOpen = openModules[mod.slug] ?? false}
			{@const isModuleActive = currentPath.includes(mod.slug)}

			<div
				class="rounded-xl transition-colors {isModuleActive
					? 'bg-neutral-100/70 dark:bg-neutral-900/60'
					: ''}"
			>
				<!-- Module Accordion Header -->
				<button
					type="button"
					onclick={() => toggleModule(mod.slug)}
					aria-expanded={isOpen}
					class="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition-colors hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50"
				>
					<div class="flex min-w-0 items-center space-x-2">
						<span
							class="flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-bold {isModuleActive
								? 'bg-indigo-600 text-white'
								: 'bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'}"
						>
							{mod.number}
						</span>
						<span class="truncate text-neutral-900 dark:text-neutral-100">
							{mod.title}
						</span>
					</div>

					<ChevronRight
						class="h-3.5 w-3.5 shrink-0 text-neutral-400 transition-transform duration-200 {isOpen
							? 'rotate-90'
							: ''}"
					/>
				</button>

				<!-- Module Lessons List -->
				{#if isOpen}
					<div class="space-y-0.5 pt-0.5 pr-2 pb-2 pl-7">
						{#each mod.lessons as lesson (lesson.slug)}
							{@const lessonPath = resolve('/modules/[moduleSlug]/[lessonSlug]', {
								moduleSlug: mod.slug,
								lessonSlug: lesson.slug
							})}
							{@const isActive = currentPath === `/modules/${mod.slug}/${lesson.slug}`}

							<a
								href={lessonPath}
								onclick={onLinkClick}
								class="group flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors {isActive
									? 'bg-indigo-600 font-semibold text-white shadow-sm'
									: 'text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800/60 dark:hover:text-neutral-200'}"
							>
								<div class="flex min-w-0 items-center space-x-2">
									{#if lesson.isFlagship}
										<Sparkles
											class="h-3 w-3 shrink-0 {isActive ? 'text-amber-200' : 'text-amber-500'}"
										/>
									{:else}
										<BookOpen
											class="h-3 w-3 shrink-0 {isActive ? 'text-indigo-200' : 'text-neutral-400'}"
										/>
									{/if}
									<span class="truncate">{lesson.title}</span>
								</div>

								<span
									class="ml-2 shrink-0 text-[10px] {isActive
										? 'text-indigo-100'
										: 'text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-300'}"
								>
									{lesson.estimatedMinutes}m
								</span>
							</a>
						{/each}
					</div>
				{/if}
			</div>
		{/each}
	</nav>
</aside>
