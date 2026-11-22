<script lang="ts">
	import { Layers } from '@lucide/svelte';
	import { SvelteSet } from 'svelte/reactivity';

	const originalTokens = [
		'The',
		'astronaut',
		'explored',
		'the',
		'dark',
		'surface',
		'of',
		'the',
		'moon'
	];

	let maskRatio = $state(30);
	let phase = $state<'input' | 'masked' | 'latent' | 'reconstructed'>('input');
	let isAnimating = $state(false);
	let latentVector = $state<string[]>([
		'0.42',
		'-0.71',
		'0.18',
		'0.93',
		'-0.34',
		'0.67',
		'-0.12',
		'0.55',
		'-0.88',
		'0.29',
		'0.14',
		'-0.61'
	]);

	let maskedIndices = $derived.by(() => {
		const indices = new SvelteSet<number>();
		if (maskRatio > 0) indices.add(1);
		if (maskRatio > 20) indices.add(4);
		if (maskRatio > 40) indices.add(8);
		if (maskRatio > 60) indices.add(2);
		if (maskRatio > 80) indices.add(5);
		return indices;
	});

	const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

	async function runForwardPass() {
		if (isAnimating) return;
		isAnimating = true;
		latentVector = Array.from({ length: 12 }, () => (Math.random() * 2 - 1).toFixed(2));
		phase = 'masked';
		await sleep(750);
		phase = 'latent';
		await sleep(950);
		phase = 'reconstructed';
		isAnimating = false;
	}
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<div class="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex items-center space-x-2">
				<Layers class="h-4 w-4 text-blue-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					Interactive Masked Autoencoder &amp; Latent Bottleneck Simulator
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Corrupt input tokens, compress visible structure through a dense latent bottleneck, and
				reconstruct masked semantics.
			</p>
		</div>
		<span
			class="w-fit rounded-full bg-blue-100 px-2.5 py-1 font-mono text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
		>
			Phase: {phase}
		</span>
	</div>

	<div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
		<div class="space-y-4 lg:col-span-4">
			<div
				class="space-y-4 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-950/60"
			>
				<div>
					<label
						class="mb-2 flex justify-between text-xs font-bold text-neutral-600 dark:text-neutral-300"
						for="ae-mask-ratio"
					>
						<span>Corruptive Mask Ratio</span>
						<span class="font-mono text-blue-600 dark:text-blue-400">{maskRatio}%</span>
					</label>
					<input
						id="ae-mask-ratio"
						type="range"
						min="10"
						max="90"
						step="10"
						bind:value={maskRatio}
						disabled={phase !== 'input'}
						class="w-full accent-blue-500"
					/>
				</div>

				<div class="flex flex-col gap-2 border-t border-neutral-200 pt-3 dark:border-neutral-800">
					<button
						type="button"
						onclick={runForwardPass}
						disabled={isAnimating || phase !== 'input'}
						class="w-full rounded-lg bg-blue-600 py-2.5 font-mono text-xs font-bold text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
					>
						RUN FORWARD PASS
					</button>
					<button
						type="button"
						onclick={() => (phase = 'input')}
						disabled={isAnimating || phase === 'input'}
						class="w-full rounded-lg border border-neutral-300 bg-white py-2 font-mono text-xs font-bold text-neutral-700 transition-colors hover:bg-neutral-100 disabled:opacity-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
					>
						RESET LAYERS
					</button>
				</div>
			</div>

			<div
				class="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 text-xs leading-relaxed text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950/60 dark:text-neutral-400"
			>
				<p class="mb-1 font-bold text-neutral-800 dark:text-neutral-200">
					Why Bottlenecks Prevent Identity Copying
				</p>
				<p>
					Masking forces the encoder to infer missing tokens ("astronaut", "dark", "moon") from
					surrounding context rather than memorizing an identity map.
				</p>
			</div>
		</div>

		<div class="space-y-3 lg:col-span-8">
			<div
				class="rounded-xl border p-4 transition-all {phase === 'input' || phase === 'masked'
					? 'border-blue-500/60 bg-blue-50/30 dark:bg-blue-950/20'
					: 'border-neutral-200 bg-neutral-50/50 opacity-60 dark:border-neutral-800 dark:bg-neutral-950/40'}"
			>
				<div class="mb-2.5 text-xs font-bold tracking-wider text-neutral-500 uppercase">
					1. Encoder Input (Corrupted Sequence)
				</div>
				<div class="flex flex-wrap gap-2">
					{#each originalTokens as token, i (`enc-${i}`)}
						{@const isMasked = phase !== 'input' && maskedIndices.has(i)}
						<span
							class="rounded-lg border px-3 py-1.5 font-mono text-xs {isMasked
								? 'border-dashed border-neutral-400 bg-neutral-200/70 text-neutral-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'
								: 'border-blue-300 bg-white font-bold text-blue-700 dark:border-blue-800 dark:bg-neutral-900 dark:text-blue-300'}"
						>
							{isMasked ? '[MASK]' : token}
						</span>
					{/each}
				</div>
			</div>

			<div
				class="rounded-xl border p-4 transition-all {phase === 'latent'
					? 'border-purple-500/60 bg-purple-50/30 dark:bg-purple-950/20'
					: 'border-neutral-200 bg-neutral-50/50 opacity-60 dark:border-neutral-800 dark:bg-neutral-950/40'}"
			>
				<div class="mb-2.5 text-xs font-bold tracking-wider text-neutral-500 uppercase">
					2. Latent Bottleneck Representation (z)
				</div>
				<div class="grid grid-cols-4 gap-2 sm:grid-cols-6">
					{#each latentVector as val, i (`lat-${i}`)}
						<div
							class="flex h-9 items-center justify-center rounded-lg border border-purple-200 bg-purple-50 font-mono text-xs font-bold text-purple-700 dark:border-purple-900/50 dark:bg-purple-950/40 dark:text-purple-300"
						>
							{phase === 'input' || phase === 'masked' ? '0.00' : val}
						</div>
					{/each}
				</div>
			</div>

			<div
				class="rounded-xl border p-4 transition-all {phase === 'reconstructed'
					? 'border-emerald-500/60 bg-emerald-50/30 dark:bg-emerald-950/20'
					: 'border-neutral-200 bg-neutral-50/50 opacity-60 dark:border-neutral-800 dark:bg-neutral-950/40'}"
			>
				<div class="mb-2.5 text-xs font-bold tracking-wider text-neutral-500 uppercase">
					3. Decoder Reconstruction
				</div>
				<div class="flex flex-wrap gap-2">
					{#each originalTokens as token, i (`dec-${i}`)}
						{@const wasMasked = maskedIndices.has(i)}
						<span
							class="rounded-lg border px-3 py-1.5 font-mono text-xs font-bold {wasMasked
								? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
								: 'border-neutral-200 bg-white text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400'}"
						>
							{wasMasked ? (phase === 'reconstructed' ? token : '???') : token}
						</span>
					{/each}
				</div>
			</div>
		</div>
	</div>
</div>
