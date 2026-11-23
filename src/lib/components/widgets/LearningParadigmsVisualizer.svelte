<script lang="ts">
	import { Layers } from '@lucide/svelte';

	let mode = $state<'supervised' | 'unsupervised'>('supervised');

	const dataPoints = [
		{ x: 15, y: 25, label: 'A' },
		{ x: 25, y: 15, label: 'A' },
		{ x: 20, y: 35, label: 'A' },
		{ x: 35, y: 25, label: 'A' },
		{ x: 10, y: 40, label: 'A' },
		{ x: 30, y: 45, label: 'A' },
		{ x: 65, y: 70, label: 'B' },
		{ x: 75, y: 60, label: 'B' },
		{ x: 85, y: 80, label: 'B' },
		{ x: 60, y: 85, label: 'B' },
		{ x: 70, y: 90, label: 'B' },
		{ x: 80, y: 75, label: 'B' }
	];

	const centroids = [
		{ x: 22, y: 30 },
		{ x: 72, y: 76 }
	];

	function getPointColor(label: string): string {
		if (mode === 'unsupervised') return '#94a3b8';
		return label === 'A' ? '#f43f5e' : '#3b82f6';
	}
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex items-center space-x-2">
				<Layers class="h-4 w-4 text-indigo-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					Supervised vs. Unsupervised Paradigm Visualizer
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Toggle between labeled classification boundaries and unlabeled centroid clustering.
			</p>
		</div>

		<div
			class="flex rounded-xl border border-neutral-200 bg-neutral-100 p-1 dark:border-neutral-800 dark:bg-neutral-950"
		>
			<button
				type="button"
				onclick={() => (mode = 'supervised')}
				class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors {mode === 'supervised'
					? 'bg-indigo-600 text-white shadow-xs'
					: 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'}"
			>
				Supervised
			</button>
			<button
				type="button"
				onclick={() => (mode = 'unsupervised')}
				class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors {mode ===
				'unsupervised'
					? 'bg-indigo-600 text-white shadow-xs'
					: 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'}"
			>
				Unsupervised
			</button>
		</div>
	</div>

	<div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
		<div
			class="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-950 p-3 dark:border-neutral-800"
		>
			<svg viewBox="0 0 100 100" class="mx-auto h-64 w-full max-w-[280px] select-none">
				<defs>
					<pattern id="paradigm-grid" width="10" height="10" patternUnits="userSpaceOnUse">
						<path d="M 10 0 L 0 0 0 10" fill="none" stroke="#1e293b" stroke-width="0.5" />
					</pattern>
				</defs>
				<rect width="100" height="100" fill="url(#paradigm-grid)" />

				{#if mode === 'supervised'}
					<line
						x1="0"
						y1="100"
						x2="100"
						y2="0"
						stroke="#10b981"
						stroke-width="1.5"
						stroke-dasharray="4"
					/>
					<text
						x="8"
						y="88"
						fill="#10b981"
						font-size="4"
						font-weight="bold"
						transform="rotate(-45, 8, 88)"
					>
						Decision Boundary
					</text>
				{:else}
					{#each dataPoints as point, i (i)}
						{@const nearest = point.x < 50 ? centroids[0] : centroids[1]}
						<line
							x1={point.x}
							y1={point.y}
							x2={nearest.x}
							y2={nearest.y}
							stroke="#475569"
							stroke-width="0.6"
							stroke-dasharray="1.5 1.5"
						/>
					{/each}

					{#each centroids as c, i (i)}
						<circle cx={c.x} cy={c.y} r="3.2" fill="#f59e0b" stroke="#ffffff" stroke-width="0.8" />
					{/each}
				{/if}

				{#each dataPoints as point, i (i)}
					<circle
						cx={point.x}
						cy={point.y}
						r="2.6"
						fill={getPointColor(point.label)}
						stroke="#ffffff"
						stroke-width="0.5"
					/>
				{/each}
			</svg>
		</div>

		<div
			class="flex flex-col justify-center rounded-xl border border-neutral-100 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950/60"
		>
			{#if mode === 'supervised'}
				<span
					class="mb-2 inline-flex w-fit rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400"
				>
					Classification (Labeled Data)
				</span>
				<p class="text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
					Every sample arrives with an explicit ground-truth label $y_i$ (red vs. blue). The learner
					optimizes parameters $\theta$ to partition the feature space with a <strong>
						decision boundary
					</strong>
					minimizing empirical classification loss.
				</p>
			{:else}
				<span
					class="mb-2 inline-flex w-fit rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-600 dark:text-amber-400"
				>
					Clustering (Unlabeled Data)
				</span>
				<p class="text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
					Only raw feature vectors $x_i$ are observed (neutral slate). Algorithms like <strong>
						K-Means
					</strong>
					discover intrinsic structure by iteratively assigning samples to nearest centroids (amber) and
					minimizing intra-cluster variance.
				</p>
			{/if}
		</div>
	</div>
</div>
