<script lang="ts">
	import { GitCompare } from '@lucide/svelte';

	const tokens = ['Generative', 'AI', 'models', 'predict', 'the', 'next', 'token'];
	let modelType = $state<'bert' | 'gpt'>('gpt');
	let activeTokenIndex = $state(3);

	let isAllowed = $derived.by(() => {
		const matrix = Array.from({ length: tokens.length }, () => Array(tokens.length).fill(false));
		for (let q = 0; q < tokens.length; q++) {
			for (let k = 0; k < tokens.length; k++) {
				matrix[q][k] = modelType === 'bert' ? true : k <= q;
			}
		}
		return matrix;
	});
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<div class="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex items-center space-x-2">
				<GitCompare class="h-4 w-4 text-purple-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					Encoder vs. Decoder Attention Mask Blueprint (BERT vs. GPT)
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Compare bidirectional self-attention (encoder comprehension) against causal triangular
				masking (autoregressive generation).
			</p>
		</div>

		<span
			class="w-fit rounded-full px-2.5 py-1 font-mono text-xs font-semibold {modelType === 'bert'
				? 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
				: 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300'}"
		>
			{modelType === 'bert' ? 'Bidirectional (Encoder)' : 'Causal Mask (Decoder)'}
		</span>
	</div>

	<div class="mb-5 grid grid-cols-1 gap-3 md:grid-cols-2">
		<div
			class="rounded-xl border border-neutral-200 bg-neutral-50/70 p-3.5 text-xs dark:border-neutral-800 dark:bg-neutral-950/60"
		>
			<div class="mb-1 font-bold text-blue-600 uppercase dark:text-blue-400">
				BERT (Encoder-Only)
			</div>
			<p class="text-neutral-600 dark:text-neutral-400">
				Every token attends left and right simultaneously across all layers, maximizing
				representation context for classification and retrieval.
			</p>
		</div>
		<div
			class="rounded-xl border border-neutral-200 bg-neutral-50/70 p-3.5 text-xs dark:border-neutral-800 dark:bg-neutral-950/60"
		>
			<div class="mb-1 font-bold text-purple-600 uppercase dark:text-purple-400">
				GPT (Decoder-Only)
			</div>
			<p class="text-neutral-600 dark:text-neutral-400">
				Future keys (k &gt; q) are masked with &minus;&infin; pre-softmax so predictions condition strictly
				on past prefix context.
			</p>
		</div>
	</div>

	<div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
		<div class="space-y-4 lg:col-span-4">
			<div
				class="space-y-4 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-950/60"
			>
				<div>
					<span
						class="mb-2 block text-[11px] font-bold tracking-wider text-neutral-500 uppercase"
					>
						Architecture Mode
					</span>
					<div
						class="grid grid-cols-2 gap-1.5 rounded-lg border border-neutral-200 bg-white p-1 dark:border-neutral-800 dark:bg-neutral-900"
					>
						<button
							type="button"
							onclick={() => (modelType = 'bert')}
							class="rounded-md py-2 font-mono text-xs font-bold transition-colors {modelType ===
							'bert'
								? 'bg-blue-600 text-white shadow-xs'
								: 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'}"
						>
							BERT
						</button>
						<button
							type="button"
							onclick={() => (modelType = 'gpt')}
							class="rounded-md py-2 font-mono text-xs font-bold transition-colors {modelType ===
							'gpt'
								? 'bg-purple-600 text-white shadow-xs'
								: 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'}"
						>
							GPT
						</button>
					</div>
				</div>

				<div>
					<label
						class="mb-1.5 block text-[11px] font-bold tracking-wider text-neutral-500 uppercase"
						for="arch-active-token"
					>
						Query Token Position (q)
					</label>
					<select
						id="arch-active-token"
						bind:value={activeTokenIndex}
						class="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 font-mono text-xs font-semibold text-neutral-800 outline-none focus:border-purple-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
					>
						{#each tokens as token, i (`select-${i}-${token}`)}
							<option value={i}>[{i}] "{token}"</option>
						{/each}
					</select>
				</div>
			</div>
		</div>

		<div
			class="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 lg:col-span-8 dark:border-neutral-800 dark:bg-neutral-950/60"
		>
			<div class="mb-3 text-xs font-bold tracking-wider text-neutral-500 uppercase">
				Attention Visibility for Query [{activeTokenIndex}] "{tokens[activeTokenIndex]}"
			</div>

			<div class="flex flex-wrap gap-2.5">
				{#each tokens as token, k (`token-${k}-${token}`)}
					{@const visible = isAllowed[activeTokenIndex][k]}
					<div
						class="min-w-24 rounded-xl border px-3 py-3 text-center font-mono text-xs transition-all {visible
							? modelType === 'bert'
								? 'border-blue-400 bg-blue-50 font-bold text-blue-700 dark:border-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
								: 'border-purple-400 bg-purple-50 font-bold text-purple-700 dark:border-purple-700 dark:bg-purple-950/50 dark:text-purple-300'
							: 'border-neutral-200 bg-neutral-100 text-neutral-400 line-through opacity-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-600'}"
					>
						<div>"{token}"</div>
						<span class="mt-1.5 block font-sans text-[10px] font-black tracking-wider uppercase">
							{visible ? 'PASS' : 'MASKED (-∞)'}
						</span>
					</div>
				{/each}
			</div>
		</div>
	</div>
</div>
