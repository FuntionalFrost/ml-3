<script lang="ts">
	import { Zap } from '@lucide/svelte';

	const RESTING_VOLTAGE = -70;
	const SPIKE_PEAK = 40;

	let voltage = $state(RESTING_VOLTAGE);
	let threshold = $state(-55);
	let leakRate = $state(2.0);
	const inputStrength = 10;

	let isSpiking = $state(false);
	let spikeCount = $state(0);
	let history = $state<number[]>(Array(50).fill(RESTING_VOLTAGE));

	function tick() {
		if (isSpiking) {
			voltage = RESTING_VOLTAGE;
			isSpiking = false;
		} else if (voltage > RESTING_VOLTAGE) {
			voltage = Math.max(RESTING_VOLTAGE, voltage - leakRate);
		}
		history = [...history.slice(1), voltage];
	}

	function sendSpike() {
		if (isSpiking) return;
		voltage += inputStrength;
		if (voltage >= threshold) {
			voltage = SPIKE_PEAK;
			isSpiking = true;
			spikeCount++;
		} else {
			history = [...history.slice(1), voltage];
		}
	}

	$effect(() => {
		const id = setInterval(tick, 50);
		return () => clearInterval(id);
	});

	let points = $derived(history.map((v, i) => `${i * 10},${110 - (v + 70)}`).join(' '));
	let thresholdY = $derived(110 - (threshold + 70));
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<div class="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex items-center space-x-2">
				<Zap class="h-4 w-4 text-emerald-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					Neuromorphic Leaky Integrate-and-Fire (LIF) Spiking Neuron Simulator
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Inject discrete voltage pulses before exponential membrane leakage decays potential below
				firing threshold.
			</p>
		</div>
		<span
			class="w-fit rounded-full px-2.5 py-1 font-mono text-xs font-semibold {isSpiking
				? 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300'
				: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'}"
		>
			{voltage.toFixed(1)} mV &middot; {spikeCount} spikes
		</span>
	</div>

	<div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
		<div class="space-y-4 lg:col-span-4">
			<div
				class="space-y-4 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-950/60"
			>
				<button
					type="button"
					onclick={sendSpike}
					class="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-xs font-bold text-white shadow-xs transition-colors hover:bg-emerald-700 active:bg-emerald-800"
				>
					Inject Voltage Spike (+{inputStrength} mV)
				</button>

				<div>
					<label
						class="mb-1 flex justify-between text-xs font-bold text-neutral-600 dark:text-neutral-300"
						for="lif-leak"
					>
						<span>Leak Rate (Decay/tick)</span>
						<span class="font-mono">{leakRate.toFixed(1)}</span>
					</label>
					<input
						id="lif-leak"
						type="range"
						min="0"
						max="5"
						step="0.5"
						bind:value={leakRate}
						class="w-full accent-neutral-500"
					/>
				</div>

				<div>
					<label
						for="lif-threshold"
						class="mb-1 flex justify-between text-xs font-bold text-red-600 dark:text-red-400"
					>
						<span>Firing Threshold</span>
						<span class="font-mono">{threshold} mV</span>
					</label>
					<input
						id="lif-threshold"
						type="range"
						min="-65"
						max="-30"
						step="1"
						bind:value={threshold}
						class="w-full accent-red-500"
					/>
				</div>
			</div>

			<div
				class="rounded-xl border border-neutral-800 bg-neutral-950 p-4 font-mono text-xs text-neutral-200"
			>
				<div class="mb-2 text-[10px] font-bold tracking-wider text-emerald-400 uppercase">
					Event-Driven Telemetry
				</div>
				<div class="flex items-end justify-between">
					<div>
						<div class="text-[10px] text-neutral-400">Total Spikes</div>
						<div class="text-2xl font-bold text-white">{spikeCount}</div>
					</div>
					<div class="text-right">
						<div class="text-[10px] text-neutral-400">Idle Power</div>
						<div class="text-base font-bold text-emerald-400">~0.00 W</div>
					</div>
				</div>
			</div>
		</div>

		<div class="space-y-3 lg:col-span-8">
			<div
				class="relative h-64 overflow-hidden rounded-xl border-2 border-neutral-800 bg-neutral-950 shadow-inner"
			>
				<div
					class="absolute inset-0 opacity-25"
					style="background-size: 20px 20px; background-image: linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px);"
				></div>

				<svg
					width="100%"
					height="100%"
					viewBox="0 0 500 120"
					preserveAspectRatio="none"
					class="relative z-10"
				>
					<line
						x1="0"
						y1={thresholdY}
						x2="500"
						y2={thresholdY}
						stroke="#ef4444"
						stroke-width="1"
						stroke-dasharray="4 4"
						opacity="0.7"
					/>
					<polyline
						{points}
						fill="none"
						stroke={isSpiking ? '#ef4444' : '#34d399'}
						stroke-width="2.2"
						stroke-linejoin="round"
					/>
				</svg>

				<div
					class="pointer-events-none absolute top-2 right-3 z-20 font-mono text-[10px] text-red-400"
				>
					Threshold: {threshold} mV
				</div>
				<div
					class="pointer-events-none absolute inset-0 bg-red-500 transition-opacity duration-75 {isSpiking
						? 'opacity-20'
						: 'opacity-0'}"
				></div>
			</div>

			<p
				class="rounded-xl border border-blue-200 bg-blue-50/80 p-3 text-xs leading-relaxed text-blue-900 dark:border-blue-900/50 dark:bg-blue-950/30 dark:text-blue-200"
			>
				<strong>Spiking Neural Network Trade-off:</strong> Event-driven spikes consume near-zero idle
				power on neuromorphic chips (e.g., Intel Loihi), though non-differentiable spike events require
				surrogate gradients for backpropagation.
			</p>
		</div>
	</div>
</div>
