<script lang="ts">
	import { Zap } from '@lucide/svelte';

	let activeTab = $state<'dpo' | 'rlhf'>('dpo');
	let beta = $state(0.1);
	let logRatioChosen = $state(1.5);
	let logRatioRejected = $state(-0.8);

	// Implicit reward difference: beta * (log(pi(yw)/ref(yw)) - log(pi(yl)/ref(yl)))
	let implicitRewardDiff = $derived(beta * (logRatioChosen - logRatioRejected));

	// Sigmoid of implicit reward difference: P(yw > yl | x)
	let preferenceProb = $derived(1 / (1 + Math.exp(-implicitRewardDiff)));

	// DPO Loss = -log(sigmoid(implicitRewardDiff))
	let dpoLoss = $derived(-Math.log(Math.max(1e-7, preferenceProb)).toFixed(4));
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<!-- Tab Bar -->
	<div
		class="flex flex-col gap-3 border-b border-neutral-100 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-neutral-800"
	>
		<div>
			<div class="flex items-center space-x-2">
				<Zap class="h-4 w-4 text-teal-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					Architectural Paradigm: RLHF vs. Direct Preference Optimization
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Compare 4-model dynamic online PPO with 2-model closed-form offline DPO.
			</p>
		</div>

		<div class="flex rounded-xl bg-neutral-100 p-1 dark:bg-neutral-800">
			<button
				type="button"
				onclick={() => (activeTab = 'dpo')}
				class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-all {activeTab === 'dpo'
					? 'bg-white text-teal-600 shadow-sm dark:bg-neutral-900 dark:text-teal-400'
					: 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100'}"
			>
				DPO (2 Models)
			</button>
			<button
				type="button"
				onclick={() => (activeTab = 'rlhf')}
				class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-all {activeTab === 'rlhf'
					? 'bg-white text-indigo-600 shadow-sm dark:bg-neutral-900 dark:text-indigo-400'
					: 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100'}"
			>
				PPO / RLHF (4 Models)
			</button>
		</div>
	</div>

	<!-- Visual Architecture Pipeline -->
	{#if activeTab === 'dpo'}
		<div class="my-6 space-y-4">
			<div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
				<!-- Step 1 -->
				<div
					class="rounded-xl border border-teal-200 bg-teal-50/50 p-3.5 dark:border-teal-900/40 dark:bg-teal-950/20"
				>
					<div
						class="text-[10px] font-bold tracking-wider text-teal-600 uppercase dark:text-teal-400"
					>
						Phase 1
					</div>
					<div class="mt-1 text-xs font-bold text-neutral-900 dark:text-neutral-100">
						Offline Preference Dataset
					</div>
					<p class="mt-1 text-[11px] text-neutral-500">
						Static tuples: <code class="font-mono text-[10px] text-teal-600 dark:text-teal-400">
							(prompt x, winning y_w, losing y_l)
						</code>. No online environment sampling.
					</p>
				</div>

				<!-- Step 2 -->
				<div
					class="rounded-xl border border-teal-200 bg-teal-50/50 p-3.5 dark:border-teal-900/40 dark:bg-teal-950/20"
				>
					<div
						class="text-[10px] font-bold tracking-wider text-teal-600 uppercase dark:text-teal-400"
					>
						Phase 2
					</div>
					<div class="mt-1 text-xs font-bold text-neutral-900 dark:text-neutral-100">
						Dual Model Footprint
					</div>
					<p class="mt-1 text-[11px] text-neutral-500">
						Only 2 models in memory: Policy <span class="font-mono text-teal-600">π_θ</span>
						(trainable) and Reference <span class="font-mono text-neutral-400">π_ref</span> (frozen).
					</p>
				</div>

				<!-- Step 3 -->
				<div
					class="rounded-xl border border-teal-200 bg-teal-50/50 p-3.5 dark:border-teal-900/40 dark:bg-teal-950/20"
				>
					<div
						class="text-[10px] font-bold tracking-wider text-teal-600 uppercase dark:text-teal-400"
					>
						Phase 3
					</div>
					<div class="mt-1 text-xs font-bold text-neutral-900 dark:text-neutral-100">
						Direct Loss Computation
					</div>
					<p class="mt-1 text-[11px] text-neutral-500">
						Standard binary cross-entropy on log-likelihood ratios. Mathematically equivalent to
						Bradley-Terry reward optimization!
					</p>
				</div>
			</div>

			<!-- Dynamic Parameter Exploration -->
			<div
				class="mt-4 rounded-xl border border-neutral-100 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950/50"
			>
				<div class="mb-3 text-xs font-semibold text-neutral-900 dark:text-neutral-100">
					Interactive DPO Implicit Gradient Mechanics
				</div>

				<div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
					<div class="space-y-1">
						<div class="flex justify-between text-xs text-neutral-600 dark:text-neutral-400">
							<span>Regularization Beta (β)</span>
							<span class="font-mono font-bold text-teal-600 dark:text-teal-400">
								{beta.toFixed(2)}
							</span>
						</div>
						<input
							type="range"
							min="0.01"
							max="0.5"
							step="0.01"
							bind:value={beta}
							class="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-teal-600 dark:bg-neutral-700"
						/>
					</div>

					<div
						class="rounded-lg border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-900"
					>
						<div class="text-[10px] font-semibold text-neutral-400 uppercase">
							Preference Probability P(y_w &gt; y_l)
						</div>
						<div class="font-mono text-base font-bold text-teal-600 dark:text-teal-400">
							{(preferenceProb * 100).toFixed(1)}%
						</div>
					</div>

					<div
						class="rounded-lg border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-900"
					>
						<div class="text-[10px] font-semibold text-neutral-400 uppercase">DPO Loss</div>
						<div class="font-mono text-base font-bold text-neutral-900 dark:text-neutral-100">
							{dpoLoss}
						</div>
					</div>
				</div>
			</div>
		</div>
	{:else}
		<div class="my-6 space-y-4">
			<div class="grid grid-cols-1 gap-3 sm:grid-cols-4">
				<!-- Actor -->
				<div
					class="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3 dark:border-indigo-900/40 dark:bg-indigo-950/20"
				>
					<div class="text-[10px] font-bold text-indigo-600 uppercase dark:text-indigo-400">
						Model 1
					</div>
					<div class="text-xs font-bold text-neutral-900 dark:text-neutral-100">
						Actor Policy (π_θ)
					</div>
					<p class="mt-1 text-[11px] text-neutral-500">
						Generates completions online; optimized via PPO clip.
					</p>
				</div>
				<!-- Critic -->
				<div
					class="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3 dark:border-indigo-900/40 dark:bg-indigo-950/20"
				>
					<div class="text-[10px] font-bold text-indigo-600 uppercase dark:text-indigo-400">
						Model 2
					</div>
					<div class="text-xs font-bold text-neutral-900 dark:text-neutral-100">Critic (V_φ)</div>
					<p class="mt-1 text-[11px] text-neutral-500">
						Estimates token value baselines for variance reduction (GAE).
					</p>
				</div>
				<!-- Reward -->
				<div
					class="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3 dark:border-indigo-900/40 dark:bg-indigo-950/20"
				>
					<div class="text-[10px] font-bold text-indigo-600 uppercase dark:text-indigo-400">
						Model 3
					</div>
					<div class="text-xs font-bold text-neutral-900 dark:text-neutral-100">
						Reward Model (r_ψ)
					</div>
					<p class="mt-1 text-[11px] text-neutral-500">
						Scores rollouts; subject to reward hacking.
					</p>
				</div>
				<!-- Reference -->
				<div
					class="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3 dark:border-indigo-900/40 dark:bg-indigo-950/20"
				>
					<div class="text-[10px] font-bold text-indigo-600 uppercase dark:text-indigo-400">
						Model 4
					</div>
					<div class="text-xs font-bold text-neutral-900 dark:text-neutral-100">
						Reference (π_ref)
					</div>
					<p class="mt-1 text-[11px] text-neutral-500">
						Constrains KL divergence drift from SFT initialization.
					</p>
				</div>
			</div>

			<div
				class="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 text-xs text-amber-900 dark:border-amber-900/40 dark:bg-amber-950/20 dark:text-amber-200"
			>
				<strong>Engineering Bottleneck:</strong> RLHF requires hosting 4 models concurrently in GPU memory,
				managing complex distributed actor-critic communication loops, and tuning fragile policy-ratio
				clipping hyperparameters.
			</div>
		</div>
	{/if}
</div>
