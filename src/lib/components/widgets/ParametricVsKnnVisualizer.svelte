<script lang="ts">
	import Maths from '#lib/components/ui/Maths.svelte';
	import { GitBranch } from '@lucide/svelte';

	let modelType = $state<'parametric' | 'non-parametric'>('parametric');
	let dataSize = $state<number>(15);

	let dataPoints = $derived.by(() => {
		return Array.from({ length: dataSize }, (_, i) => {
			const x = (i / dataSize) * 100;
			const noise = Math.sin(x * 47) * 10;
			const y = 50 + 30 * Math.sin(x / 15) + noise;
			return { x, y: Math.max(5, Math.min(95, y)) };
		});
	});

	let linearRegressionLine = $derived.by(() => {
		const n = dataPoints.length;
		let sumX = 0,
			sumY = 0,
			sumXY = 0,
			sumXX = 0;
		for (const p of dataPoints) {
			sumX += p.x;
			sumY += p.y;
			sumXY += p.x * p.y;
			sumXX += p.x * p.x;
		}
		const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
		const intercept = (sumY - slope * sumX) / n;
		return { y1: intercept, y2: slope * 100 + intercept };
	});

	let knnPath = $derived.by(() => {
		if (dataPoints.length === 0) return '';
		const k = Math.min(3, dataPoints.length);
		let path = '';
		for (let x = 0; x <= 100; x += 2) {
			const nearest = [...dataPoints]
				.sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))
				.slice(0, k);
			const avgY = nearest.reduce((sum, pt) => sum + pt.y, 0) / k;
			path += `${x === 0 ? 'M' : 'L'} ${x},${avgY.toFixed(1)} `;
		}
		return path;
	});
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex items-center space-x-2">
				<GitBranch class="h-4 w-4 text-indigo-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					Parametric (Linear) vs. Non-Parametric (k-NN) Hypothesis Spaces
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Compare fixed-parameter bias against adaptive local neighbor averaging as sample size N
				grows.
			</p>
		</div>

		<div
			class="flex rounded-xl border border-neutral-200 bg-neutral-100 p-1 dark:border-neutral-800 dark:bg-neutral-950"
		>
			<button
				type="button"
				onclick={() => (modelType = 'parametric')}
				class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors {modelType ===
				'parametric'
					? 'bg-indigo-600 text-white shadow-xs'
					: 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'}"
			>
				Parametric (Linear)
			</button>
			<button
				type="button"
				onclick={() => (modelType = 'non-parametric')}
				class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors {modelType ===
				'non-parametric'
					? 'bg-emerald-600 text-white shadow-xs'
					: 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'}"
			>
				Non-Parametric (k-NN, K=3)
			</button>
		</div>
	</div>

	<div class="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
		<div class="space-y-4">
			<div
				class="rounded-xl border border-neutral-100 bg-neutral-50 p-3.5 dark:border-neutral-800 dark:bg-neutral-950/60"
			>
				<div
					class="mb-2 flex justify-between text-xs font-medium text-neutral-700 dark:text-neutral-300"
				>
					<span>Training Samples (N)</span>
					<span class="font-mono font-bold text-indigo-600 dark:text-indigo-400">{dataSize}</span>
				</div>
				<input
					type="range"
					min="5"
					max="50"
					bind:value={dataSize}
					class="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-indigo-600 dark:bg-neutral-700"
				/>
			</div>

			<div
				class="rounded-xl border border-neutral-200 bg-neutral-950 p-4 text-xs leading-relaxed text-neutral-300 dark:border-neutral-800"
			>
				{#if modelType === 'parametric'}
					<div class="mb-1 text-[11px] font-bold text-indigo-400 uppercase">
						Fixed Capacity (2 Parameters)
					</div>
					<p>
						Assumes a global linear form <Maths tex="\theta_0 + \theta_1 x" />. Adding more data
						barely alters its shape—high bias, low variance.
					</p>
				{:else}
					<div class="mb-1 text-[11px] font-bold text-emerald-400 uppercase">
						Dynamic Capacity (O(N) Memory)
					</div>
					<p>
						Retains all <strong class="font-mono text-white">{dataSize}</strong> points and averages
						the <Maths tex="K=3" /> nearest neighbors locally—adapts freely to non-linear waves.
					</p>
				{/if}
			</div>
		</div>

		<div
			class="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-950 p-3 lg:col-span-2 dark:border-neutral-800"
		>
			<svg viewBox="0 0 100 100" class="h-60 w-full select-none" preserveAspectRatio="none">
				<defs>
					<pattern id="knn-grid" width="10" height="10" patternUnits="userSpaceOnUse">
						<path d="M 10 0 L 0 0 0 10" fill="none" stroke="#1e293b" stroke-width="0.4" />
					</pattern>
				</defs>
				<rect width="100" height="100" fill="url(#knn-grid)" />

				{#if modelType === 'parametric'}
					<line
						x1="0"
						y1={100 - linearRegressionLine.y1}
						x2="100"
						y2={100 - linearRegressionLine.y2}
						stroke="#6366f1"
						stroke-width="1.8"
					/>
				{:else}
					<path
						d={knnPath.replace(
							/([ML]) ([\d.]+),([\d.]+)/g,
							(_, cmd, x, y) => `${cmd} ${x},${100 - Number(y)}`
						)}
						fill="none"
						stroke="#10b981"
						stroke-width="1.8"
					/>
				{/if}

				{#each dataPoints as pt, i (i)}
					<circle
						cx={pt.x}
						cy={100 - pt.y}
						r="1.8"
						fill="#f43f5e"
						stroke="#ffffff"
						stroke-width="0.4"
					/>
				{/each}
			</svg>
		</div>
	</div>
</div>
