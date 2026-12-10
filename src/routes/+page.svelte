<script lang="ts">
	import { resolve } from '$app/paths';
	import { CURRICULUM_MODULES, getCurriculumStats } from '#lib/data/curriculum.js';
	import {
		BookOpen,
		Sparkles,
		ArrowRight,
		Compass,
		Sliders,
		Sigma,
		GitBranch,
		Layers,
		Cpu,
		Activity,
		Network,
		Clock
	} from '@lucide/svelte';

	const stats = getCurriculumStats();

	const iconMap: Record<string, typeof Compass> = {
		Compass,
		Sliders,
		Sigma,
		GitBranch,
		Layers,
		Cpu,
		Sparkles,
		Activity,
		Network
	};
</script>

<div class="space-y-16 py-8 sm:py-12">
	<!-- Hero Section -->
	<section class="mx-auto max-w-5xl px-4 text-center sm:px-6">
		<div
			class="inline-flex items-center space-x-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-sm dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300"
		>
			<Sparkles class="h-3.5 w-3.5" />
			<span>Graduate-Level Machine Learning Curriculum</span>
		</div>

		<h1
			class="mt-6 text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-6xl dark:text-white"
		>
			From Mathematical Proofs to <br />
			<span
				class="bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
			>
				Frontier AI Architectures
			</span>
		</h1>

		<p
			class="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300"
		>
			A responsive, mathematically rigorous platform covering {stats.totalModules} modules—from statistical
			foundations and probabilistic programming to NLP, Vision–Language models, FlashAttention/RoPE, post-training
			alignment, and scientific ML.
		</p>

		<!-- Call to Action Buttons -->
		<div class="mt-8 flex flex-wrap items-center justify-center gap-3">
			<a
				href={resolve('/modules/[moduleSlug]/[lessonSlug]', {
					moduleSlug: 'module-01-introduction',
					lessonSlug: 'ai-ml-dl-taxonomy'
				})}
				class="inline-flex items-center space-x-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-700 hover:shadow-indigo-600/35"
			>
				<span>Start from Module 1</span>
				<ArrowRight class="h-4 w-4" />
			</a>

			<a
				href="#flagships"
				class="inline-flex items-center space-x-2 rounded-xl border border-neutral-300 bg-white px-5 py-3 text-sm font-semibold text-neutral-800 transition-colors hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
			>
				<Sparkles class="h-4 w-4 text-amber-500" />
				<span>Explore Flagship Lessons</span>
			</a>
		</div>

		<!-- Quick Metric Stats -->
		<div
			class="mt-12 grid grid-cols-2 gap-4 border-y border-neutral-200 py-6 sm:grid-cols-4 dark:border-neutral-800"
		>
			<div>
				<div class="font-mono text-3xl font-extrabold text-neutral-900 dark:text-white">
					{stats.totalModules}
				</div>
				<div class="text-xs font-medium text-neutral-500">Core Modules</div>
			</div>
			<div>
				<div class="font-mono text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
					{stats.totalLessons}
				</div>
				<div class="text-xs font-medium text-neutral-500">Deep Technical Lessons</div>
			</div>
			<div>
				<div class="font-mono text-3xl font-extrabold text-purple-600 dark:text-purple-400">
					{stats.totalSimulators}
				</div>
				<div class="text-xs font-medium text-neutral-500">Interactive Simulators</div>
			</div>
			<div>
				<div class="font-mono text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
					{stats.totalHours}+
				</div>
				<div class="text-xs font-medium text-neutral-500">Hours of Study</div>
			</div>
		</div>
	</section>

	<!-- Flagship Showcase Section -->
	<section id="flagships" class="mx-auto max-w-6xl px-4 sm:px-6">
		<div class="mb-6 flex items-center justify-between">
			<div>
				<div
					class="flex items-center space-x-2 text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400"
				>
					<Sparkles class="h-4 w-4" />
					<span>Interactive Prototypes</span>
				</div>
				<h2 class="mt-1 text-2xl font-bold text-neutral-900 dark:text-white">
					Flagship Interactive Lessons
				</h2>
			</div>
		</div>

		<div class="grid grid-cols-1 gap-6 md:grid-cols-3">
			<!-- Flagship 1 -->
			<a
				href={resolve('/modules/[moduleSlug]/[lessonSlug]', {
					moduleSlug: 'module-02-basics',
					lessonSlug: 'bias-variance-tradeoff'
				})}
				class="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition-all hover:border-indigo-400 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-indigo-600"
			>
				<div>
					<div class="flex items-center justify-between">
						<span
							class="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300"
						>
							Module 2
						</span>
						<span class="flex items-center space-x-1 text-xs text-neutral-400">
							<Clock class="h-3 w-3" />
							<span>45 min</span>
						</span>
					</div>

					<h3
						class="mt-4 text-lg font-bold text-neutral-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400"
					>
						Bias-Variance Tradeoff & Regularization
					</h3>
					<p class="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
						Full mathematical proof of the MSE decomposition, L1 vs. L2 geometric penalty contours,
						and an interactive 2D polynomial decision boundary canvas.
					</p>
				</div>

				<div
					class="mt-6 flex items-center space-x-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400"
				>
					<span>Launch Simulator & Proof</span>
					<ArrowRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
				</div>
			</a>

			<!-- Flagship 2 -->
			<a
				href={resolve('/modules/[moduleSlug]/[lessonSlug]', {
					moduleSlug: 'module-07-frontier-deep-learning',
					lessonSlug: 'self-attention-kv-cache'
				})}
				class="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition-all hover:border-purple-400 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-purple-600"
			>
				<div>
					<div class="flex items-center justify-between">
						<span
							class="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-semibold text-purple-700 dark:bg-purple-950/60 dark:text-purple-300"
						>
							Module 7
						</span>
						<span class="flex items-center space-x-1 text-xs text-neutral-400">
							<Clock class="h-3 w-3" />
							<span>50 min</span>
						</span>
					</div>

					<h3
						class="mt-4 text-lg font-bold text-neutral-900 group-hover:text-purple-600 dark:text-white dark:group-hover:text-purple-400"
					>
						Self-Attention & KV-Cache Dynamics
					</h3>
					<p class="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
						Scaled dot-product variance preservation derivation, 2D Givens rotations in RoPE, and
						interactive KV-cache memory calculation for MHA and GQA.
					</p>
				</div>

				<div
					class="mt-6 flex items-center space-x-2 text-xs font-semibold text-purple-600 dark:text-purple-400"
				>
					<span>Explore KV-Cache Kinematics</span>
					<ArrowRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
				</div>
			</a>

			<!-- Flagship 3 -->
			<a
				href={resolve('/modules/[moduleSlug]/[lessonSlug]', {
					moduleSlug: 'module-09-hybrid-approaches',
					lessonSlug: 'post-training-rlhf-vs-dpo'
				})}
				class="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition-all hover:border-teal-400 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-teal-600"
			>
				<div>
					<div class="flex items-center justify-between">
						<span
							class="rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-semibold text-teal-700 dark:bg-teal-950/60 dark:text-teal-300"
						>
							Module 9
						</span>
						<span class="flex items-center space-x-1 text-xs text-neutral-400">
							<Clock class="h-3 w-3" />
							<span>50 min</span>
						</span>
					</div>

					<h3
						class="mt-4 text-lg font-bold text-neutral-900 group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400"
					>
						RLHF vs. Direct Preference Optimization (DPO)
					</h3>
					<p class="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
						Bradley-Terry pairwise modeling, PPO's 4-model actor-critic loop, and the closed-form
						implicit reward substitution canceling the partition function Z(x).
					</p>
				</div>

				<div
					class="mt-6 flex items-center space-x-2 text-xs font-semibold text-teal-600 dark:text-teal-400"
				>
					<span>Compare Alignment Architectures</span>
					<ArrowRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
				</div>
			</a>
		</div>
	</section>

	<!-- Curriculum Roadmap Grid -->
	<section id="modules" class="mx-auto max-w-6xl px-4 sm:px-6">
		<div class="mb-6">
			<h2 class="text-2xl font-bold text-neutral-900 dark:text-white">Curriculum Roadmap</h2>
			<p class="mt-1 text-sm text-neutral-500">
				Browse all {stats.totalModules} structured modules covering mathematical foundations to frontier
				generative architectures.
			</p>
		</div>

		<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each CURRICULUM_MODULES as mod (mod.slug)}
				{@const IconComp = iconMap[mod.iconName] || BookOpen}
				<div
					class="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition-all hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700"
				>
					<div>
						<div class="flex items-center space-x-3">
							<span
								class="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
							>
								<IconComp class="h-5 w-5" />
							</span>
							<div>
								<div
									class="text-[10px] font-bold tracking-wider text-indigo-600 uppercase dark:text-indigo-400"
								>
									Module {mod.number}
								</div>
								<h3 class="text-sm font-bold text-neutral-900 dark:text-white">
									{mod.title}
								</h3>
							</div>
						</div>

						<p class="mt-3 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
							{mod.description}
						</p>

						<!-- Lesson List Links -->
						<div class="mt-4 space-y-1.5 border-t border-neutral-100 pt-3 dark:border-neutral-800">
							{#each mod.lessons as lesson (lesson.slug)}
								<a
									href={resolve('/modules/[moduleSlug]/[lessonSlug]', {
										moduleSlug: mod.slug,
										lessonSlug: lesson.slug
									})}
									class="flex items-center justify-between rounded-lg px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 hover:text-indigo-600 dark:text-neutral-300 dark:hover:bg-neutral-800/80 dark:hover:text-indigo-400"
								>
									<span class="truncate">{lesson.title}</span>
									{#if lesson.isFlagship}
										<Sparkles class="h-3 w-3 shrink-0 text-amber-500" />
									{/if}
								</a>
							{/each}
						</div>
					</div>

					<div
						class="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3 text-xs text-neutral-400 dark:border-neutral-800"
					>
						<span>{mod.lessons.length} lessons</span>
						<a
							href={resolve('/modules/[moduleSlug]/[lessonSlug]', {
								moduleSlug: mod.slug,
								lessonSlug: mod.lessons[0].slug
							})}
							class="flex items-center space-x-1 font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
						>
							<span>Start</span>
							<ArrowRight class="h-3 w-3" />
						</a>
					</div>
				</div>
			{/each}
		</div>
	</section>
</div>
