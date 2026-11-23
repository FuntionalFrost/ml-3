<script lang="ts">
	import Maths from '#lib/components/ui/Maths.svelte';
	import { RotateCw, Play, Pause, SkipForward } from '@lucide/svelte';

	let kValue = $state<number>(5);
	let currentFold = $state<number>(0);
	let isAnimating = $state<boolean>(false);
	let intervalId: ReturnType<typeof setInterval> | undefined;

	let folds = $derived(Array.from({ length: kValue }, (_, i) => i));

	let foldErrors = $derived.by(() => {
		return folds.map((i) => {
			const baseError = 12.0;
			const noise = Math.sin((i + 1) * kValue * 13) * 3;
			return Math.max(0, baseError + noise);
		});
	});

	let averageError = $derived(foldErrors.reduce((sum, err) => sum + err, 0) / kValue);

	function nextFold() {
		currentFold = (currentFold + 1) % kValue;
	}

	function toggleAnimation() {
		if (isAnimating) {
			if (intervalId) clearInterval(intervalId);
			isAnimating = false;
		} else {
			isAnimating = true;
			intervalId = setInterval(nextFold, 1100);
		}
	}

	function handleKChange() {
		currentFold = 0;
	}

	$effect(() => {
		return () => {
			if (intervalId) clearInterval(intervalId);
		};
	});
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex items-center space-x-2">
				<RotateCw class="h-4 w-4 text-indigo-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					K-Fold Cross-Validation Simulator
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Rotate validation splits so every data partition serves as the held-out test fold once.
			</p>
		</div>

		<div class="flex items-center space-x-2">
			<button
				type="button"
				onclick={toggleAnimation}
				class="inline-flex items-center space-x-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition-colors {isAnimating
					? 'bg-amber-500 hover:bg-amber-600'
					: 'bg-indigo-600 hover:bg-indigo-700'}"
			>
				{#if isAnimating}
					<Pause class="h-3.5 w-3.5" />
					<span>Pause</span>
				{:else}
					<Play class="h-3.5 w-3.5" />
					<span>Auto-Play</span>
				{/if}
			</button>
			<button
				type="button"
				onclick={nextFold}
				disabled={isAnimating}
				class="inline-flex items-center space-x-1 rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700"
			>
				<SkipForward class="h-3.5 w-3.5" />
				<span>Step</span>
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
					<span>Number of Folds (K)</span>
					<span class="font-mono font-bold text-indigo-600 dark:text-indigo-400">{kValue}</span>
				</div>
				<input
					type="range"
					min="2"
					max="10"
					bind:value={kValue}
					oninput={handleKChange}
					class="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-indigo-600 dark:bg-neutral-700"
				/>
			</div>

			<div
				class="rounded-xl border border-neutral-200 bg-neutral-950 p-4 text-center text-white dark:border-neutral-800"
			>
				<div class="text-[10px] font-semibold tracking-wider text-neutral-400 uppercase">
					CV Error Estimate
				</div>
				<Maths tex={'CV_{K} = \\frac{1}{K} \\sum_{i=1}^{K} \\mathrm{Err}_i'} display={true} />
				<div class="mt-2 rounded-lg bg-white/5 px-3 py-2 text-xs">
					Mean Error (<Maths tex={`K=${kValue}`} />):
					<strong class="ml-1 font-mono text-emerald-400">{averageError.toFixed(2)}</strong>
				</div>
			</div>
		</div>

		<div
			class="flex flex-col justify-between rounded-xl border border-neutral-100 bg-neutral-50 p-4 lg:col-span-2 dark:border-neutral-800 dark:bg-neutral-950/60"
		>
			<div>
				<div
					class="mb-3 flex items-center justify-between text-xs font-semibold text-neutral-700 dark:text-neutral-300"
				>
					<span>Iteration {currentFold + 1} of {kValue}</span>
					<div class="flex items-center space-x-4 text-[11px] font-normal">
						<span class="flex items-center space-x-1.5">
							<span class="inline-block h-2.5 w-2.5 rounded-xs bg-emerald-500"></span>
							<span>Train ({kValue - 1}/{kValue})</span>
						</span>
						<span class="flex items-center space-x-1.5">
							<span class="inline-block h-2.5 w-2.5 rounded-xs bg-amber-500"></span>
							<span>Validation (1/{kValue})</span>
						</span>
					</div>
				</div>

				<div class="grid gap-1.5" style="grid-template-columns: repeat({kValue}, minmax(0, 1fr));">
					{#each folds as fold (fold)}
						{@const isTest = fold === currentFold}
						<div
							class="flex flex-col items-center justify-center rounded-lg py-6 transition-all duration-300 {isTest
								? 'scale-[1.03] bg-amber-500 text-white shadow-md shadow-amber-500/25'
								: 'bg-emerald-500/80 text-white opacity-85 dark:bg-emerald-600/80'}"
						>
							<span class="text-xs font-bold">F{fold + 1}</span>
							<span class="mt-0.5 text-[10px] uppercase opacity-90">
								{isTest ? 'Val' : 'Train'}
							</span>
							{#if isTest}
								<span
									class="mt-2 rounded bg-neutral-950/70 px-1.5 py-0.5 font-mono text-[10px] font-bold"
								>
									{foldErrors[fold].toFixed(1)}
								</span>
							{/if}
						</div>
					{/each}
				</div>
			</div>

			<p
				class="mt-4 rounded-lg border border-neutral-200 bg-white p-3 text-xs leading-relaxed text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
			>
				In iteration <strong>{currentFold + 1}</strong>, all normalization statistics and model
				weights are fitted strictly on the green training folds, then evaluated on held-out Fold {currentFold +
					1} (validation error:
				<strong class="font-mono text-amber-600 dark:text-amber-400">
					{foldErrors[currentFold].toFixed(2)}
				</strong>).
			</p>
		</div>
	</div>
</div>
