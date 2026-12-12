<script lang="ts">
	import Maths from '#lib/components/ui/Maths.svelte';
	import { Sigma } from '@lucide/svelte';

	let prevalence = $state(1); // P(D) %
	let sensitivity = $state(90); // P(+|D) %
	let falsePosRate = $state(5); // P(+|~D) %

	let p_D = $derived(prevalence / 100);
	let p_notD = $derived(1 - p_D);
	let p_Pos_given_D = $derived(sensitivity / 100);
	let p_Pos_given_notD = $derived(falsePosRate / 100);

	let p_Pos = $derived(p_Pos_given_D * p_D + p_Pos_given_notD * p_notD);
	let posterior = $derived(p_Pos > 0 ? (p_Pos_given_D * p_D) / p_Pos : 0);

	let population = $derived.by(() => {
		const total = 1000;
		const TP = Math.round(total * p_D * p_Pos_given_D);
		const FN = Math.round(total * p_D * (1 - p_Pos_given_D));
		const FP = Math.round(total * p_notD * p_Pos_given_notD);
		const TN = Math.max(0, total - TP - FN - FP);

		const arr: ('TP' | 'FP' | 'FN' | 'TN')[] = [];
		for (let i = 0; i < TP; i++) arr.push('TP');
		for (let i = 0; i < FP; i++) arr.push('FP');
		for (let i = 0; i < FN; i++) arr.push('FN');
		for (let i = 0; i < TN; i++) arr.push('TN');

		return { arr, TP, FP, FN, TN };
	});
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex items-center space-x-2">
				<Sigma class="h-4 w-4 text-indigo-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					Bayes' Theorem &amp; Base Rate Fallacy Simulator (N = 1,000)
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Adjust prior prevalence and likelihoods to see how posterior probability updates across
				1,000 individuals.
			</p>
		</div>

		<div
			class="rounded-xl bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400"
		>
			Posterior P(D | +): <span class="font-mono text-sm font-bold">
				{(posterior * 100).toFixed(1)}%
			</span>
		</div>
	</div>

	<div class="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
		<div class="space-y-3">
			<div
				class="rounded-xl border border-neutral-100 bg-neutral-50 p-3.5 dark:border-neutral-800 dark:bg-neutral-950/60"
			>
				<div
					class="mb-1.5 flex justify-between text-xs font-medium text-neutral-700 dark:text-neutral-300"
				>
					<span>Prior Prevalence P(D)</span>
					<span class="font-mono font-bold text-indigo-600 dark:text-indigo-400">
						{prevalence}%
					</span>
				</div>
				<input
					type="range"
					min="0.5"
					max="50"
					step="0.5"
					bind:value={prevalence}
					class="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-indigo-600 dark:bg-neutral-700"
				/>
			</div>

			<div
				class="rounded-xl border border-neutral-100 bg-neutral-50 p-3.5 dark:border-neutral-800 dark:bg-neutral-950/60"
			>
				<div
					class="mb-1.5 flex justify-between text-xs font-medium text-neutral-700 dark:text-neutral-300"
				>
					<span>Sensitivity P(+ | D)</span>
					<span class="font-mono font-bold text-emerald-600 dark:text-emerald-400">
						{sensitivity}%
					</span>
				</div>
				<input
					type="range"
					min="50"
					max="100"
					step="1"
					bind:value={sensitivity}
					class="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-emerald-600 dark:bg-neutral-700"
				/>
			</div>

			<div
				class="rounded-xl border border-neutral-100 bg-neutral-50 p-3.5 dark:border-neutral-800 dark:bg-neutral-950/60"
			>
				<div
					class="mb-1.5 flex justify-between text-xs font-medium text-neutral-700 dark:text-neutral-300"
				>
					<span>False Positive Rate P(+ | ~D)</span>
					<span class="font-mono font-bold text-amber-600 dark:text-amber-400">
						{falsePosRate}%
					</span>
				</div>
				<input
					type="range"
					min="0"
					max="30"
					step="0.5"
					bind:value={falsePosRate}
					class="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-amber-600 dark:bg-neutral-700"
				/>
			</div>

			<div
				class="rounded-xl border border-neutral-200 bg-neutral-950 p-3 text-center text-white dark:border-neutral-800"
			>
				<Maths
					tex={`P(D|+) = \\frac{${p_Pos_given_D.toFixed(2)} \\cdot ${p_D.toFixed(3)}}{${p_Pos.toFixed(3)}} = ${(posterior * 100).toFixed(1)}\\%`}
					display={true}
				/>
			</div>
		</div>

		<div
			class="flex flex-col justify-between rounded-xl border border-neutral-100 bg-neutral-50 p-4 lg:col-span-2 dark:border-neutral-800 dark:bg-neutral-950/60"
		>
			<div class="mb-3 grid grid-cols-2 gap-2 text-[11px] sm:grid-cols-4">
				<div
					class="flex items-center space-x-1.5 rounded-lg bg-rose-500/10 px-2.5 py-1.5 text-rose-700 dark:text-rose-300"
				>
					<span class="h-2.5 w-2.5 rounded-xs bg-rose-500"></span>
					<span>TP: <strong>{population.TP}</strong></span>
				</div>
				<div
					class="flex items-center space-x-1.5 rounded-lg bg-amber-500/10 px-2.5 py-1.5 text-amber-700 dark:text-amber-300"
				>
					<span class="h-2.5 w-2.5 rounded-xs bg-amber-500"></span>
					<span>FP: <strong>{population.FP}</strong></span>
				</div>
				<div
					class="flex items-center space-x-1.5 rounded-lg bg-sky-500/10 px-2.5 py-1.5 text-sky-700 dark:text-sky-300"
				>
					<span class="h-2.5 w-2.5 rounded-xs bg-sky-500"></span>
					<span>FN: <strong>{population.FN}</strong></span>
				</div>
				<div
					class="flex items-center space-x-1.5 rounded-lg bg-neutral-500/10 px-2.5 py-1.5 text-neutral-600 dark:text-neutral-300"
				>
					<span class="h-2.5 w-2.5 rounded-xs bg-neutral-400 dark:bg-neutral-600"></span>
					<span>TN: <strong>{population.TN}</strong></span>
				</div>
			</div>

			<div
				class="grid grid-cols-20 gap-0.5 rounded-lg border border-neutral-200 bg-white p-2 sm:grid-cols-40 dark:border-neutral-800 dark:bg-neutral-900"
			>
				{#each population.arr as status, i (i)}
					<div
						class="aspect-square rounded-[1px] {status === 'TP'
							? 'bg-rose-500'
							: status === 'FP'
								? 'bg-amber-500'
								: status === 'FN'
									? 'bg-sky-500'
									: 'bg-neutral-200 dark:bg-neutral-800'}"
					></div>
				{/each}
			</div>

			<p class="mt-3 text-xs text-neutral-600 dark:text-neutral-300">
				Out of <strong>{population.TP + population.FP}</strong> positive test results, only
				<strong class="text-rose-600 dark:text-rose-400">{population.TP}</strong> are true positives
				while
				<strong class="text-amber-600 dark:text-amber-400">{population.FP}</strong> are false alarms—demonstrating
				why low base rates dominate posterior precision.
			</p>
		</div>
	</div>
</div>
