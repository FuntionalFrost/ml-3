<script lang="ts">
	import { HardDrive } from '@lucide/svelte';

	let seqLen = $state(2048);
	let numLayers = $state(32);
	let numHeads = $state(32);
	let numKvHeads = $state(8); // GQA
	let headDim = $state(128);
	let batchSize = $state(4);
	let precision = $state<'fp16' | 'fp8'>('fp16');

	let bytesPerParam = $derived(precision === 'fp16' ? 2 : 1);

	// Standard MHA KV Cache Memory
	let mhaBytes = $derived.by(() => {
		// 2 (for K and V) * numLayers * numHeads * headDim * seqLen * batchSize * bytesPerParam
		return 2 * numLayers * numHeads * headDim * seqLen * batchSize * bytesPerParam;
	});

	// GQA KV Cache Memory
	let gqaBytes = $derived.by(() => {
		return 2 * numLayers * numKvHeads * headDim * seqLen * batchSize * bytesPerParam;
	});

	// Savings
	let savingsMultiplier = $derived((mhaBytes / Math.max(1, gqaBytes)).toFixed(1));

	function formatBytes(b: number): string {
		if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB';
		if (b < 1024 * 1024 * 1024) return (b / (1024 * 1024)).toFixed(2) + ' MB';
		return (b / (1024 * 1024 * 1024)).toFixed(2) + ' GB';
	}
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex items-center space-x-2">
				<HardDrive class="h-4 w-4 text-purple-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					Interactive KV-Cache Kinematics & Memory Calculator
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Simulate autoregressive inference state allocations across MHA and Grouped-Query Attention
				(GQA).
			</p>
		</div>

		<div class="flex items-center space-x-2">
			<span
				class="rounded-full bg-purple-100 px-2.5 py-1 text-xs font-semibold text-purple-700 dark:bg-purple-950/60 dark:text-purple-300"
			>
				{savingsMultiplier}x GQA Memory Reduction
			</span>
		</div>
	</div>

	<!-- Memory Cards Display -->
	<div class="my-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
		<!-- Standard MHA -->
		<div
			class="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-950/60"
		>
			<div class="flex items-center justify-between">
				<span class="text-xs font-semibold text-neutral-500">Multi-Head Attention (MHA)</span>
				<span class="text-[11px] text-neutral-400">{numHeads} KV Heads</span>
			</div>
			<div class="mt-2 font-mono text-2xl font-extrabold text-neutral-900 dark:text-neutral-100">
				{formatBytes(mhaBytes)}
			</div>
			<p class="mt-1 text-xs text-neutral-500">
				Linear growth per prompt token. Requires dedicated high-bandwidth VRAM.
			</p>
		</div>

		<!-- Grouped-Query Attention (GQA) -->
		<div
			class="rounded-xl border border-purple-200 bg-purple-50/60 p-4 dark:border-purple-900/40 dark:bg-purple-950/20"
		>
			<div class="flex items-center justify-between">
				<span class="text-xs font-semibold text-purple-700 dark:text-purple-300">
					Grouped-Query Attention (GQA)
				</span>
				<span class="text-[11px] text-purple-600/70 dark:text-purple-400/70">
					{numKvHeads} KV Heads ({numHeads / numKvHeads} Q per KV)
				</span>
			</div>
			<div class="mt-2 font-mono text-2xl font-extrabold text-purple-600 dark:text-purple-400">
				{formatBytes(gqaBytes)}
			</div>
			<p class="mt-1 text-xs text-purple-900/70 dark:text-purple-300/70">
				Standard in Llama 3 / Mistral / DeepSeek architectures for long-context scalability.
			</p>
		</div>
	</div>

	<!-- Interactive Sliders Grid -->
	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
		<!-- Context Length -->
		<div class="space-y-1.5">
			<div class="flex justify-between text-xs font-medium text-neutral-700 dark:text-neutral-300">
				<span>Context Window (Tokens)</span>
				<span class="font-mono font-bold text-purple-600 dark:text-purple-400">{seqLen}</span>
			</div>
			<input
				type="range"
				min="512"
				max="32768"
				step="512"
				bind:value={seqLen}
				class="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-purple-600 dark:bg-neutral-700"
			/>
		</div>

		<!-- Batch Size -->
		<div class="space-y-1.5">
			<div class="flex justify-between text-xs font-medium text-neutral-700 dark:text-neutral-300">
				<span>Concurrent Batch Size</span>
				<span class="font-mono font-bold text-purple-600 dark:text-purple-400">{batchSize}</span>
			</div>
			<input
				type="range"
				min="1"
				max="32"
				step="1"
				bind:value={batchSize}
				class="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-purple-600 dark:bg-neutral-700"
			/>
		</div>

		<!-- Precision -->
		<div class="space-y-1.5">
			<div class="flex justify-between text-xs font-medium text-neutral-700 dark:text-neutral-300">
				<span>Cache Numerical Precision</span>
				<span class="font-mono font-bold text-purple-600 uppercase dark:text-purple-400">
					{precision}
				</span>
			</div>
			<div class="flex gap-2">
				<button
					type="button"
					onclick={() => (precision = 'fp16')}
					class="flex-1 rounded-lg border py-1 text-xs font-semibold transition-colors {precision ===
					'fp16'
						? 'border-purple-600 bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300'
						: 'border-neutral-200 text-neutral-600 dark:border-neutral-700 dark:text-neutral-400'}"
				>
					FP16 (2 Bytes)
				</button>
				<button
					type="button"
					onclick={() => (precision = 'fp8')}
					class="flex-1 rounded-lg border py-1 text-xs font-semibold transition-colors {precision ===
					'fp8'
						? 'border-purple-600 bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300'
						: 'border-neutral-200 text-neutral-600 dark:border-neutral-700 dark:text-neutral-400'}"
				>
					FP8 (1 Byte)
				</button>
			</div>
		</div>
	</div>
</div>
