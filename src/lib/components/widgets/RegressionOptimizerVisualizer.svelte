<script lang="ts">
	import Maths from '#lib/components/ui/Maths.svelte';
	import { TrendingDown, Zap, RotateCcw } from '@lucide/svelte';

	const optimalW = 5;
	const startW = 1;

	let currentW = $state(startW);
	let learningRate = $state(0.15);
	let history = $state([{ w: startW, loss: calculateLoss(startW) }]);

	function calculateLoss(w: number): number {
		return Math.pow(w - optimalW, 2) + 10;
	}

	function calculateGradient(w: number): number {
		return 2 * (w - optimalW);
	}

	function stepGradientDescent() {
		const grad = calculateGradient(currentW);
		const nextW = currentW - learningRate * grad;
		currentW = nextW;
		history = [...history, { w: currentW, loss: calculateLoss(currentW) }];
	}

	function solveClosedForm() {
		currentW = optimalW;
		history = [...history, { w: currentW, loss: calculateLoss(currentW) }];
	}

	function reset() {
		currentW = startW;
		history = [{ w: startW, loss: calculateLoss(startW) }];
	}

	let parabolaPath = $derived.by(() => {
		let path = '';
		for (let w = 0; w <= 10; w += 0.2) {
			const loss = calculateLoss(w);
			const x = w * 10;
			const y = 100 - (loss / 40) * 100;
			path += `${w === 0 ? 'M' : 'L'} ${x.toFixed(1)},${y.toFixed(1)} `;
		}
		return path;
	});

	let status = $derived.by(() => {
		if (learningRate > 0.95) {
			return {
				text: 'Diverging! Learning rate exceeds stability bound (α > 1/L).',
				cls: 'text-rose-600 bg-rose-500/10 dark:text-rose-400'
			};
		}
		if (learningRate > 0.6) {
			return {
				text: 'Overshooting across the convex valley.',
				cls: 'text-amber-600 bg-amber-500/10 dark:text-amber-400'
			};
		}
		if (learningRate < 0.05) {
			return {
				text: 'Very slow convergence.',
				cls: 'text-sky-600 bg-sky-500/10 dark:text-sky-400'
			};
		}
		return {
			text: 'Healthy convergence rate.',
			cls: 'text-emerald-600 bg-emerald-500/10 dark:text-emerald-400'
		};
	});
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex items-center space-x-2">
				<TrendingDown class="h-4 w-4 text-indigo-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					Closed-Form Analytical vs. Iterative Gradient Descent
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Compare instant analytical minimization against iterative gradient steps across varying
				learning rates.
			</p>
		</div>

		<span class="w-fit rounded-full px-2.5 py-1 text-xs font-semibold {status.cls}">
			{status.text}
		</span>
	</div>

	<div class="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
		<div class="space-y-3">
			<div
				class="rounded-xl border border-neutral-100 bg-neutral-50 p-3.5 dark:border-neutral-800 dark:bg-neutral-950/60"
			>
				<div
					class="mb-2 flex justify-between text-xs font-medium text-neutral-700 dark:text-neutral-300"
				>
					<span>Learning Rate (α)</span>
					<span class="font-mono font-bold text-indigo-600 dark:text-indigo-400">
						{learningRate.toFixed(2)}
					</span>
				</div>
				<input
					type="range"
					min="0.01"
					max="1.05"
					step="0.01"
					bind:value={learningRate}
					class="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-indigo-600 dark:bg-neutral-700"
				/>
			</div>

			<div class="flex flex-col gap-2">
				<button
					type="button"
					onclick={stepGradientDescent}
					class="inline-flex items-center justify-center space-x-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
				>
					<TrendingDown class="h-3.5 w-3.5" />
					<span>Take 1 Gradient Step (Step {history.length - 1})</span>
				</button>
				<button
					type="button"
					onclick={solveClosedForm}
					class="inline-flex items-center justify-center space-x-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
				>
					<Zap class="h-3.5 w-3.5" />
					<span>Solve Analytically (Closed-Form)</span>
				</button>
				<button
					type="button"
					onclick={reset}
					class="inline-flex items-center justify-center space-x-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
				>
					<RotateCcw class="h-3.5 w-3.5" />
					<span>Reset Trajectory</span>
				</button>
			</div>

			<div
				class="rounded-xl border border-neutral-200 bg-neutral-950 p-3.5 text-center text-white dark:border-neutral-800"
			>
				<Maths tex={'w_{t+1} = w_t - \\alpha \\nabla J(w_t)'} display={true} />
				<div class="mt-2 flex justify-around text-xs text-neutral-300">
					<span>w = <strong class="font-mono text-indigo-400">{currentW.toFixed(2)}</strong></span>
					<span>
						J(w) = <strong class="font-mono text-emerald-400">
							{calculateLoss(currentW).toFixed(2)}
						</strong>
					</span>
				</div>
			</div>
		</div>

		<div
			class="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-950 p-3 lg:col-span-2 dark:border-neutral-800"
		>
			<svg viewBox="0 0 100 100" class="h-64 w-full select-none" preserveAspectRatio="none">
				<defs>
					<pattern id="gd-grid" width="10" height="10" patternUnits="userSpaceOnUse">
						<path d="M 10 0 L 0 0 0 10" fill="none" stroke="#1e293b" stroke-width="0.4" />
					</pattern>
				</defs>
				<rect width="100" height="100" fill="url(#gd-grid)" />

				<!-- Loss Parabola -->
				<path d={parabolaPath} fill="none" stroke="#6366f1" stroke-width="1.5" />

				<!-- Global Minimum -->
				<circle cx={optimalW * 10} cy={100 - (10 / 40) * 100} r="2.2" fill="#10b981" />

				<!-- Trajectory Path -->
				{#if history.length > 1}
					<polyline
						fill="none"
						stroke="#f59e0b"
						stroke-width="1"
						stroke-dasharray="2 1"
						points={history.map((h) => `${h.w * 10},${100 - (h.loss / 40) * 100}`).join(' ')}
					/>
				{/if}

				<!-- Past Points -->
				{#each history.slice(0, -1) as pt, i (i)}
					<circle
						cx={pt.w * 10}
						cy={100 - (pt.loss / 40) * 100}
						r="1.4"
						fill="#f59e0b"
						opacity="0.7"
					/>
				{/each}

				<!-- Active Weight -->
				<circle
					cx={Math.max(0, Math.min(100, currentW * 10))}
					cy={Math.max(0, Math.min(100, 100 - (calculateLoss(currentW) / 40) * 100))}
					r="2.6"
					fill="#f43f5e"
					stroke="#ffffff"
					stroke-width="0.7"
				/>
			</svg>
			<div class="mt-2 flex justify-center gap-4 text-[11px] text-neutral-400">
				<span class="flex items-center space-x-1.5">
					<span class="h-2 w-2 rounded-full bg-rose-500"></span><span>Current Weight</span>
				</span>
				<span class="flex items-center space-x-1.5">
					<span class="h-2 w-2 rounded-full bg-amber-500"></span><span>Step History</span>
				</span>
				<span class="flex items-center space-x-1.5">
					<span class="h-2 w-2 rounded-full bg-emerald-500"></span><span>
						Global Minimum (w* = 5)
					</span>
				</span>
			</div>
		</div>
	</div>
</div>
