<script lang="ts">
	import Maths from '#lib/components/ui/Maths.svelte';
	import { Scale } from '@lucide/svelte';

	let currentComplexity = $state<number>(20);

	const points = Array.from({ length: 101 }, (_, x) => x);
	const getTrainError = (x: number) => 80 * Math.exp(-0.04 * x) + 5;
	const getPenalty = (x: number) => 0.008 * Math.pow(x, 2);
	const getTestError = (x: number) => getTrainError(x) + getPenalty(x);

	const optimalComplexity = points.reduce(
		(best, x) => (getTestError(x) < getTestError(best) ? x : best),
		0
	);

	let trainCurvePath = $derived(
		points.map((x, i) => `${i === 0 ? 'M' : 'L'} ${x},${100 - getTrainError(x)}`).join(' ')
	);
	let testCurvePath = $derived(
		points.map((x, i) => `${i === 0 ? 'M' : 'L'} ${x},${100 - getTestError(x)}`).join(' ')
	);

	let currentTrain = $derived(getTrainError(currentComplexity));
	let currentTest = $derived(getTestError(currentComplexity));
	let generalizationGap = $derived(currentTest - currentTrain);

	let regime = $derived.by(() => {
		if (currentComplexity < optimalComplexity - 10) {
			return {
				text: 'Underfitting: Both empirical & test errors are high.',
				badge: 'text-rose-600 bg-rose-500/10 dark:text-rose-400'
			};
		}
		if (currentComplexity > optimalComplexity + 10) {
			return {
				text: 'Overfitting: Training error drops, but test error rises.',
				badge: 'text-amber-600 bg-amber-500/10 dark:text-amber-400'
			};
		}
		return {
			text: 'Optimal Capacity: Structural Risk is minimized.',
			badge: 'text-emerald-600 bg-emerald-500/10 dark:text-emerald-400'
		};
	});
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex items-center space-x-2">
				<Scale class="h-4 w-4 text-indigo-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					Structural Risk Minimization Simulator
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Balance empirical training error against hypothesis complexity penalty to minimize expected
				test risk.
			</p>
		</div>

		<span class="w-fit rounded-full px-2.5 py-1 text-xs font-semibold {regime.badge}">
			{regime.text}
		</span>
	</div>

	<div class="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
		<div class="space-y-4">
			<div
				class="rounded-xl border border-neutral-100 bg-neutral-50 p-3.5 dark:border-neutral-800 dark:bg-neutral-950/60"
			>
				<div
					class="mb-2 flex justify-between text-xs font-medium text-neutral-700 dark:text-neutral-300"
				>
					<span>Hypothesis Capacity (|H|)</span>
					<span class="font-mono font-bold text-indigo-600 dark:text-indigo-400">
						{currentComplexity}
					</span>
				</div>
				<input
					type="range"
					min="0"
					max="100"
					bind:value={currentComplexity}
					class="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-indigo-600 dark:bg-neutral-700"
				/>
			</div>

			<div class="grid grid-cols-3 gap-2">
				<div
					class="rounded-xl border border-neutral-100 bg-neutral-50 p-2.5 text-center dark:border-neutral-800 dark:bg-neutral-950/60"
				>
					<div class="text-[10px] font-semibold text-neutral-400 uppercase">Train Err</div>
					<div class="mt-0.5 font-mono text-sm font-bold text-sky-600 dark:text-sky-400">
						{currentTrain.toFixed(1)}
					</div>
				</div>
				<div
					class="rounded-xl border border-neutral-100 bg-neutral-50 p-2.5 text-center dark:border-neutral-800 dark:bg-neutral-950/60"
				>
					<div class="text-[10px] font-semibold text-neutral-400 uppercase">Test Err</div>
					<div class="mt-0.5 font-mono text-sm font-bold text-rose-600 dark:text-rose-400">
						{currentTest.toFixed(1)}
					</div>
				</div>
				<div
					class="rounded-xl border border-neutral-100 bg-neutral-50 p-2.5 text-center dark:border-neutral-800 dark:bg-neutral-950/60"
				>
					<div class="text-[10px] font-semibold text-neutral-400 uppercase">Gen Gap</div>
					<div class="mt-0.5 font-mono text-sm font-bold text-amber-600 dark:text-amber-400">
						{generalizationGap.toFixed(1)}
					</div>
				</div>
			</div>

			<div
				class="rounded-xl border border-neutral-200 bg-neutral-950 p-3.5 text-center text-white dark:border-neutral-800"
			>
				<div class="text-[10px] font-semibold tracking-wider text-neutral-400 uppercase">
					Vapnik Structural Risk Bound
				</div>
				<Maths tex={'R(f) \\le R_{\\text{emp}}(f) + \\Omega(|\\mathcal{H}|)'} display={true} />
			</div>
		</div>

		<div
			class="relative overflow-hidden rounded-xl border border-neutral-200 bg-neutral-950 p-3 lg:col-span-2 dark:border-neutral-800"
		>
			<svg viewBox="0 0 100 100" class="h-60 w-full select-none" preserveAspectRatio="none">
				<defs>
					<pattern id="srm-grid" width="10" height="10" patternUnits="userSpaceOnUse">
						<path d="M 10 0 L 0 0 0 10" fill="none" stroke="#1e293b" stroke-width="0.4" />
					</pattern>
				</defs>
				<rect width="100" height="100" fill="url(#srm-grid)" />

				<!-- Optimal complexity line -->
				<line
					x1={optimalComplexity}
					y1="0"
					x2={optimalComplexity}
					y2="100"
					stroke="#10b981"
					stroke-width="0.6"
					stroke-dasharray="2 2"
				/>

				<!-- Curves -->
				<path d={trainCurvePath} fill="none" stroke="#38bdf8" stroke-width="1.6" />
				<path d={testCurvePath} fill="none" stroke="#f43f5e" stroke-width="1.8" />

				<!-- Current capacity vertical marker -->
				<line
					x1={currentComplexity}
					y1="0"
					x2={currentComplexity}
					y2="100"
					stroke="#94a3b8"
					stroke-width="0.6"
					stroke-dasharray="1.5 1.5"
				/>

				<!-- Generalization gap line -->
				<line
					x1={currentComplexity}
					y1={100 - currentTrain}
					x2={currentComplexity}
					y2={100 - currentTest}
					stroke="#f59e0b"
					stroke-width="1.5"
				/>

				<circle
					cx={currentComplexity}
					cy={100 - currentTrain}
					r="2.2"
					fill="#38bdf8"
					stroke="#ffffff"
					stroke-width="0.5"
				/>
				<circle
					cx={currentComplexity}
					cy={100 - currentTest}
					r="2.2"
					fill="#f43f5e"
					stroke="#ffffff"
					stroke-width="0.5"
				/>
			</svg>

			<div class="mt-2 flex flex-wrap justify-center gap-4 text-[11px] text-neutral-300">
				<span class="flex items-center space-x-1.5">
					<span class="inline-block h-2 w-4 rounded-full bg-sky-400"></span>
					<span>Empirical Train Error</span>
				</span>
				<span class="flex items-center space-x-1.5">
					<span class="inline-block h-2 w-4 rounded-full bg-rose-500"></span>
					<span>Expected Test Error</span>
				</span>
				<span class="flex items-center space-x-1.5">
					<span class="inline-block h-2 w-4 rounded-full bg-emerald-500"></span>
					<span>Optimal Capacity ({optimalComplexity})</span>
				</span>
			</div>
		</div>
	</div>
</div>
