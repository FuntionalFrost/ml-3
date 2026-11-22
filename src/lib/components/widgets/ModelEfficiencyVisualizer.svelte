<script lang="ts">
	import { Gauge } from '@lucide/svelte';

	let sequenceLength = $state(2048);
	let architecture = $state<'standard' | 'flash' | 'mamba'>('standard');

	let memoryFootprint = $derived.by(() => {
		if (architecture === 'standard') {
			return ((Math.pow(sequenceLength, 2) * 4) / 1024 / 1024).toFixed(2);
		}
		if (architecture === 'flash') {
			return ((sequenceLength * 4 * 2) / 1024 / 1024).toFixed(4);
		}
		return '0.05';
	});
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<div class="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex items-center space-x-2">
				<Gauge class="h-4 w-4 text-amber-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					Hardware Efficiency &amp; Memory Scaling Simulator
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Compare HBM attention matrix materialization O(N²), tiled SRAM FlashAttention O(N), and
				State-Space O(1) memory footprints.
			</p>
		</div>

		<span
			class="w-fit rounded-full bg-amber-100 px-2.5 py-1 font-mono text-xs font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
		>
			{memoryFootprint} MB
		</span>
	</div>

	<div class="mb-5 grid grid-cols-1 gap-3 md:grid-cols-3">
		<div
			class="rounded-xl border border-neutral-200 bg-neutral-50/70 p-3 text-xs dark:border-neutral-800 dark:bg-neutral-950/60"
		>
			<div class="mb-1 font-bold text-red-600 uppercase dark:text-red-400">
				Standard Attention
			</div>
			<p class="text-neutral-600 dark:text-neutral-400">
				Materializes the full N &times; N attention score grid in GPU High-Bandwidth Memory (HBM).
			</p>
		</div>
		<div
			class="rounded-xl border border-neutral-200 bg-neutral-50/70 p-3 text-xs dark:border-neutral-800 dark:bg-neutral-950/60"
		>
			<div class="mb-1 font-bold text-amber-600 uppercase dark:text-amber-400">
				FlashAttention (IO-Aware)
			</div>
			<p class="text-neutral-600 dark:text-neutral-400">
				Fuses QKV matmul + online softmax inside fast on-chip SRAM tiles without storing N &times; N.
			</p>
		</div>
		<div
			class="rounded-xl border border-neutral-200 bg-neutral-50/70 p-3 text-xs dark:border-neutral-800 dark:bg-neutral-950/60"
		>
			<div class="mb-1 font-bold text-emerald-600 uppercase dark:text-emerald-400">
				State-Space (Mamba)
			</div>
			<p class="text-neutral-600 dark:text-neutral-400">
				Compresses sequence history into a fixed-size recurrent state via selective scan.
			</p>
		</div>
	</div>

	<div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
		<div
			class="space-y-5 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 lg:col-span-4 dark:border-neutral-800 dark:bg-neutral-950/60"
		>
			<div>
				<label
					class="mb-2 flex justify-between text-xs font-bold text-neutral-600 dark:text-neutral-300"
					for="eff-seq-len"
				>
					<span>Context Sequence (N)</span>
					<span class="font-mono text-amber-600 dark:text-amber-400">{sequenceLength} tokens</span>
				</label>
				<input
					id="eff-seq-len"
					type="range"
					min="512"
					max="16384"
					step="512"
					bind:value={sequenceLength}
					class="w-full accent-amber-500"
				/>
			</div>

			<div class="flex flex-col gap-2 border-t border-neutral-200 pt-3 dark:border-neutral-800">
				<span class="text-[11px] font-bold tracking-wider text-neutral-500 uppercase">
					Execution Kernel
				</span>
				<button
					type="button"
					onclick={() => (architecture = 'standard')}
					class="w-full rounded-lg border px-3 py-2.5 text-left font-mono text-xs font-bold transition-colors {architecture ===
					'standard'
						? 'border-red-500 bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300'
						: 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400'}"
				>
					Standard Attention O(N²)
				</button>
				<button
					type="button"
					onclick={() => (architecture = 'flash')}
					class="w-full rounded-lg border px-3 py-2.5 text-left font-mono text-xs font-bold transition-colors {architecture ===
					'flash'
						? 'border-amber-500 bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
						: 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400'}"
				>
					FlashAttention O(N) IO
				</button>
				<button
					type="button"
					onclick={() => (architecture = 'mamba')}
					class="w-full rounded-lg border px-3 py-2.5 text-left font-mono text-xs font-bold transition-colors {architecture ===
					'mamba'
						? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
						: 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400'}"
				>
					Mamba State Space O(1)
				</button>
			</div>
		</div>

		<div
			class="flex items-center justify-center rounded-xl border border-neutral-200 bg-neutral-950 p-6 font-mono text-sm lg:col-span-8 dark:border-neutral-800"
		>
			<div class="w-full max-w-md space-y-4 text-center">
				<p class="text-[11px] font-bold tracking-widest text-neutral-400 uppercase">
					Allocated Intermediate Attention Cache
				</p>
				<p class="text-5xl font-black tracking-tight text-white">
					{memoryFootprint}
					<span class="text-xl font-normal text-neutral-400">MB</span>
				</p>
				<div
					class="border-t border-neutral-800 pt-3 text-left text-xs leading-relaxed text-neutral-400"
				>
					{#if architecture === 'standard'}
						&gt; Quadratic HBM buffer growth forces memory-bound stalls across global GPU memory
						buses as N scales.
					{:else if architecture === 'flash'}
						&gt; Tiled SRAM execution avoids materializing the quadratic score matrix in HBM.
					{:else}
						&gt; Constant recurrent hidden-state footprint enables O(1) per-step autoregressive
						decoding regardless of context length.
					{/if}
				</div>
			</div>
		</div>
	</div>
</div>
