<script lang="ts">
	import { Cpu } from '@lucide/svelte';

	let x1 = $state(1.0);
	let x2 = $state(0.5);
	let w1 = $state(0.8);
	let w2 = $state(-0.4);
	let bias = $state(0.0);
	let activation = $state<'sigmoid' | 'relu' | 'step'>('sigmoid');

	let z = $derived(x1 * w1 + x2 * w2 + bias);

	let y = $derived.by(() => {
		if (activation === 'relu') return Math.max(0, z);
		if (activation === 'step') return z >= 0 ? 1 : 0;
		return 1 / (1 + Math.exp(-z));
	});

	const getStrokeWidth = (weight: number) => Math.max(1.5, Math.abs(weight) * 4.5);
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<div class="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex items-center space-x-2">
				<Cpu class="h-4 w-4 text-indigo-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					Interactive Artificial Neuron (Perceptron &amp; Activation) Simulator
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Tune synaptic weights, inputs, bias, and non-linear activation functions to observe forward
				signal propagation.
			</p>
		</div>
		<span
			class="w-fit rounded-full bg-indigo-100 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
		>
			y = {y.toFixed(3)}
		</span>
	</div>

	<div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
		<div class="space-y-4 lg:col-span-4">
			<div
				class="space-y-4 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-950/60"
			>
				<div>
					<label
						class="mb-1 flex justify-between text-xs font-semibold text-neutral-600 dark:text-neutral-400"
						for="neuron-x1"
					>
						<span>Input 1 (x₁)</span>
						<span class="font-mono text-neutral-900 dark:text-neutral-100">{x1.toFixed(2)}</span>
					</label>
					<input
						id="neuron-x1"
						type="range"
						min="-2"
						max="2"
						step="0.1"
						bind:value={x1}
						class="w-full accent-neutral-500"
					/>
				</div>

				<div>
					<label
						class="mb-1 flex justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400"
						for="neuron-w1"
					>
						<span>Weight 1 (w₁)</span>
						<span class="font-mono">{w1.toFixed(2)}</span>
					</label>
					<input
						id="neuron-w1"
						type="range"
						min="-2"
						max="2"
						step="0.1"
						bind:value={w1}
						class="w-full accent-indigo-500"
					/>
				</div>

				<div class="border-t border-neutral-200 pt-3 dark:border-neutral-800">
					<label
						class="mb-1 flex justify-between text-xs font-semibold text-neutral-600 dark:text-neutral-400"
						for="neuron-x2"
					>
						<span>Input 2 (x₂)</span>
						<span class="font-mono text-neutral-900 dark:text-neutral-100">{x2.toFixed(2)}</span>
					</label>
					<input
						id="neuron-x2"
						type="range"
						min="-2"
						max="2"
						step="0.1"
						bind:value={x2}
						class="w-full accent-neutral-500"
					/>
				</div>

				<div>
					<label
						class="mb-1 flex justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400"
						for="neuron-w2"
					>
						<span>Weight 2 (w₂)</span>
						<span class="font-mono">{w2.toFixed(2)}</span>
					</label>
					<input
						id="neuron-w2"
						type="range"
						min="-2"
						max="2"
						step="0.1"
						bind:value={w2}
						class="w-full accent-indigo-500"
					/>
				</div>

				<div class="space-y-3 border-t border-neutral-200 pt-3 dark:border-neutral-800">
					<div>
						<label
							class="mb-1 flex justify-between text-xs font-semibold text-emerald-600 dark:text-emerald-400"
							for="neuron-bias"
						>
							<span>Bias (b)</span>
							<span class="font-mono">{bias.toFixed(2)}</span>
						</label>
						<input
							id="neuron-bias"
							type="range"
							min="-2"
							max="2"
							step="0.1"
							bind:value={bias}
							class="w-full accent-emerald-500"
						/>
					</div>

					<div>
						<label
							class="mb-1 block text-xs font-semibold text-neutral-600 dark:text-neutral-400"
							for="neuron-activation"
						>
							Activation Function
						</label>
						<select
							id="neuron-activation"
							bind:value={activation}
							class="w-full rounded-lg border border-neutral-300 bg-white px-2.5 py-2 text-xs font-medium text-neutral-800 outline-none focus:border-indigo-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
						>
							<option value="sigmoid">Sigmoid (Smooth 0 to 1)</option>
							<option value="relu">ReLU (Zero or Linear)</option>
							<option value="step">Step (Binary 0 or 1)</option>
						</select>
					</div>
				</div>
			</div>
		</div>

		<div class="space-y-4 lg:col-span-8">
			<div
				class="relative flex h-72 items-center justify-center overflow-hidden rounded-xl border border-dashed border-neutral-300 bg-neutral-50 p-4 dark:border-neutral-700 dark:bg-neutral-950/70"
			>
				<svg width="100%" height="100%" class="absolute inset-0 z-0" aria-hidden="true">
					<line
						x1="16%"
						y1="28%"
						x2="50%"
						y2="50%"
						stroke={w1 < 0 ? '#f87171' : '#818cf8'}
						stroke-width={getStrokeWidth(w1)}
					/>
					<line
						x1="16%"
						y1="72%"
						x2="50%"
						y2="50%"
						stroke={w2 < 0 ? '#f87171' : '#818cf8'}
						stroke-width={getStrokeWidth(w2)}
					/>
					<line
						x1="50%"
						y1="16%"
						x2="50%"
						y2="50%"
						stroke={bias < 0 ? '#f87171' : '#34d399'}
						stroke-width={getStrokeWidth(bias)}
						stroke-dasharray="4"
					/>
					<line x1="50%" y1="50%" x2="84%" y2="50%" stroke="#94a3b8" stroke-width="3.5" />
				</svg>

				<div
					class="relative z-10 flex h-full w-full items-center justify-between px-[8%] font-mono text-xs"
				>
					<div class="flex h-full flex-col justify-around py-6">
						<div
							class="flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-neutral-300 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900"
						>
							<span class="text-[10px] text-neutral-400">x₁</span>
							<span class="font-bold text-neutral-900 dark:text-neutral-100">{x1.toFixed(1)}</span>
						</div>
						<div
							class="flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-neutral-300 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900"
						>
							<span class="text-[10px] text-neutral-400">x₂</span>
							<span class="font-bold text-neutral-900 dark:text-neutral-100">{x2.toFixed(1)}</span>
						</div>
					</div>

					<div
						class="relative flex h-20 w-20 flex-col items-center justify-center rounded-full border-4 border-indigo-500 bg-neutral-900 text-white shadow-md"
					>
						<span class="text-[10px] text-indigo-300">Σ (Sum)</span>
						<span class="text-sm font-bold">{z.toFixed(2)}</span>
						<div
							class="absolute -top-9 rounded-full border border-emerald-400 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 shadow-xs dark:bg-neutral-900 dark:text-emerald-300"
						>
							b = {bias.toFixed(1)}
						</div>
					</div>

					<div
						class="flex h-16 w-20 flex-col items-center justify-center rounded-xl border-2 border-indigo-400 bg-indigo-50 shadow-xs dark:border-indigo-700 dark:bg-indigo-950/70"
					>
						<span class="text-[10px] text-indigo-500 dark:text-indigo-300">y = f(z)</span>
						<span class="text-base font-black text-indigo-700 dark:text-indigo-200">
							{y.toFixed(2)}
						</span>
					</div>
				</div>
			</div>

			<div
				class="space-y-1.5 rounded-xl border border-neutral-800 bg-neutral-950 p-4 font-mono text-xs text-neutral-200"
			>
				<div class="text-[10px] font-bold tracking-wider text-neutral-400 uppercase">
					Forward Execution Trace
				</div>
				<p>
					<span class="text-indigo-400">z</span> = ({x1.toFixed(2)} &times; {w1.toFixed(2)}) + ({x2.toFixed(
						2
					)}
					&times; {w2.toFixed(2)}) + <span class="text-emerald-400">{bias.toFixed(2)}</span> =
					<strong class="text-white">{z.toFixed(4)}</strong>
				</p>
				<p>
					<span class="text-purple-400">y</span> = {activation}(z) =
					<strong class="text-purple-300">{y.toFixed(4)}</strong>
				</p>
			</div>

			<p
				class="rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs leading-relaxed text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200"
			>
				<strong>Linear Separability Limit:</strong> A single neuron defines one linear hyperplane (w₁x₁
				+ w₂x₂ + b = 0), which cannot represent non-linearly separable functions like XOR—motivating multi-layer
				hidden representations.
			</p>
		</div>
	</div>
</div>
