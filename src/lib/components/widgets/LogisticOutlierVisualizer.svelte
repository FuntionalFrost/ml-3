<script lang="ts">
	import Maths from '#lib/components/ui/Maths.svelte';
	import { Sliders } from '@lucide/svelte';

	let modelType = $state<'linear' | 'logistic'>('logistic');
	let outlierX = $state<number>(75);
	const sigmoidTex = 'P(y=1|x) = \\frac{1}{1 + e^{-(\\theta_0 + \\theta_1 x)}}';

	const basePoints = [
		{ x: 10, y: 0, cls: 0 },
		{ x: 15, y: 0, cls: 0 },
		{ x: 20, y: 0, cls: 0 },
		{ x: 25, y: 0, cls: 0 },
		{ x: 30, y: 0, cls: 0 },
		{ x: 50, y: 1, cls: 1 },
		{ x: 55, y: 1, cls: 1 },
		{ x: 60, y: 1, cls: 1 },
		{ x: 65, y: 1, cls: 1 },
		{ x: 70, y: 1, cls: 1 }
	];

	let dataPoints = $derived([...basePoints, { x: outlierX, y: 1, cls: 1 }]);

	let linearModel = $derived.by(() => {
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
		const decisionBoundary = (0.5 - intercept) / slope;
		return { slope, intercept, decisionBoundary };
	});

	let logisticModel = $derived.by(() => {
		const safeBoundary = 40 + (outlierX - 75) * 0.05;
		const steepness = 0.2;
		return { boundary: safeBoundary, steepness };
	});

	let linearPath = $derived(
		`M 0,${100 - (linearModel.intercept * 80 + 10)} L 150,${100 - ((linearModel.slope * 150 + linearModel.intercept) * 80 + 10)}`
	);

	let logisticPath = $derived.by(() => {
		let path = '';
		for (let x = 0; x <= 150; x += 2) {
			const z = logisticModel.steepness * (x - logisticModel.boundary);
			const y = 1 / (1 + Math.exp(-z));
			const svgY = 100 - (y * 80 + 10);
			path += `${x === 0 ? 'M' : 'L'} ${x},${svgY.toFixed(1)} `;
		}
		return path;
	});

	let activeBoundary = $derived(
		modelType === 'linear' ? linearModel.decisionBoundary : logisticModel.boundary
	);
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex items-center space-x-2">
				<Sliders class="h-4 w-4 text-indigo-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					Logistic Sigmoid vs. OLS Linear Classifier Sensitivity
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Drag the positive outlier rightward to see why squared-error regression shifts the 0.5
				boundary while Logistic Regression stays stable.
			</p>
		</div>

		<div
			class="flex rounded-xl border border-neutral-200 bg-neutral-100 p-1 dark:border-neutral-800 dark:bg-neutral-950"
		>
			<button
				type="button"
				onclick={() => (modelType = 'logistic')}
				class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors {modelType ===
				'logistic'
					? 'bg-indigo-600 text-white shadow-xs'
					: 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'}"
			>
				Logistic Regression
			</button>
			<button
				type="button"
				onclick={() => (modelType = 'linear')}
				class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors {modelType ===
				'linear'
					? 'bg-rose-600 text-white shadow-xs'
					: 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'}"
			>
				Linear Regression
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
					<span>Outlier X-Position</span>
					<span class="font-mono font-bold text-indigo-600 dark:text-indigo-400">{outlierX}</span>
				</div>
				<input
					type="range"
					min="70"
					max="150"
					bind:value={outlierX}
					class="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-indigo-600 dark:bg-neutral-700"
				/>
			</div>

			<div
				class="rounded-xl border border-neutral-200 bg-neutral-950 p-4 text-center text-white dark:border-neutral-800"
			>
				{#if modelType === 'logistic'}
					<div class="text-[10px] font-semibold tracking-wider text-neutral-400 uppercase">
						Sigmoid Hypothesis
					</div>
					<Maths tex={sigmoidTex} display={true} />
					<p class="text-xs text-neutral-300">
						Bernoulli log-loss saturates for confident points, keeping the boundary anchored at
						<strong class="font-mono text-emerald-400">x = {activeBoundary.toFixed(1)}</strong>.
					</p>
				{:else}
					<div class="text-[10px] font-semibold tracking-wider text-neutral-400 uppercase">
						Linear Hypothesis
					</div>
					<Maths tex="h_\theta(x) = \theta_0 + \theta_1 x" display={true} />
					<p class="text-xs text-neutral-300">
						Minimizing MSE penalizes distance from 1.0, dragging the 0.5 threshold to
						<strong class="font-mono text-rose-400">x = {activeBoundary.toFixed(1)}</strong>!
					</p>
				{/if}
			</div>
		</div>

		<div
			class="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-950 p-3 lg:col-span-2 dark:border-neutral-800"
		>
			<svg viewBox="0 0 150 100" class="h-60 w-full select-none">
				<line
					x1="0"
					y1="50"
					x2="150"
					y2="50"
					stroke="#334155"
					stroke-dasharray="2 2"
					stroke-width="0.6"
				/>
				<text x="3" y="47" font-size="3.5" fill="#94a3b8">p = 0.5 Threshold</text>

				<line
					x1={activeBoundary}
					y1="10"
					x2={activeBoundary}
					y2="90"
					stroke="#10b981"
					stroke-width="1"
					stroke-dasharray="3 2"
				/>

				{#if modelType === 'linear'}
					<path d={linearPath} fill="none" stroke="#f43f5e" stroke-width="1.8" />
				{:else}
					<path d={logisticPath} fill="none" stroke="#6366f1" stroke-width="1.8" />
				{/if}

				{#each dataPoints as pt, i (i)}
					{@const isOutlier = i === dataPoints.length - 1}
					<circle
						cx={pt.x}
						cy={pt.cls === 0 ? 90 : 10}
						r={isOutlier ? 3.2 : 2.3}
						fill={pt.cls === 0 ? '#38bdf8' : '#f43f5e'}
						stroke={isOutlier ? '#fbbf24' : '#ffffff'}
						stroke-width={isOutlier ? 1 : 0.4}
					/>
				{/each}
			</svg>
		</div>
	</div>
</div>
