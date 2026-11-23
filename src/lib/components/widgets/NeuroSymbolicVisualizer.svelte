<script lang="ts">
	import { ShieldCheck } from '@lucide/svelte';

	let cameraNoise = $state(10);
	let lidarNoise = $state(5);

	let nnLightDetection = $derived.by(() => {
		const confidence = Math.max(0, 100 - cameraNoise * 1.2);
		return {
			symbol: cameraNoise > 75 ? 'RED' : 'GREEN',
			confidence: confidence.toFixed(1)
		};
	});

	let nnObstacleDetection = $derived.by(() => {
		const confidence = Math.max(0, 100 - lidarNoise * 1.5);
		return {
			symbol: lidarNoise > 60 ? 'OBSTACLE_DETECTED' : 'PATH_CLEAR',
			confidence: confidence.toFixed(1)
		};
	});

	let systemAction = $derived.by(() => {
		if (Number(nnLightDetection.confidence) < 50 || Number(nnObstacleDetection.confidence) < 50) {
			return {
				action: 'EMERGENCY_STOP',
				reason:
					'Epistemic confidence fell below 50%. Symbolic safety invariant overrides neural output.'
			};
		}
		if (nnObstacleDetection.symbol === 'OBSTACLE_DETECTED') {
			return {
				action: 'BRAKE',
				reason: 'Obstacle invariant overrides traffic light state.'
			};
		}
		if (nnLightDetection.symbol === 'RED') {
			return { action: 'BRAKE', reason: 'Symbolic rule enforces halt on RED signal.' };
		}
		if (nnLightDetection.symbol === 'GREEN' && nnObstacleDetection.symbol === 'PATH_CLEAR') {
			return {
				action: 'ACCELERATE',
				reason: 'All symbolic preconditions satisfied (GREEN & PATH_CLEAR).'
			};
		}
		return { action: 'MAINTAIN_SPEED', reason: 'Default safe fallback.' };
	});
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<div class="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex items-center space-x-2">
				<ShieldCheck class="h-4 w-4 text-teal-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					Neuro-Symbolic Safety Guardrail (System 1 + System 2) Simulator
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Inject sensor corruption into neural perception (System 1) and observe how deterministic
				symbolic rules (System 2) enforce verifiable invariants.
			</p>
		</div>
		<span
			class="w-fit rounded-full px-2.5 py-1 font-mono text-xs font-bold {systemAction.action ===
			'ACCELERATE'
				? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
				: 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300'}"
		>
			{systemAction.action}
		</span>
	</div>

	<div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
		<div class="space-y-4 lg:col-span-4">
			<div
				class="space-y-4 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-950/60"
			>
				<div>
					<label
						for="ns-camera-noise"
						class="mb-1 flex justify-between text-xs font-bold text-neutral-600 dark:text-neutral-300"
					>
						<span>Camera Fog (Noise)</span>
						<span class="font-mono">{cameraNoise}%</span>
					</label>
					<input
						id="ns-camera-noise"
						type="range"
						min="0"
						max="100"
						bind:value={cameraNoise}
						class="w-full accent-purple-500"
					/>
				</div>

				<div>
					<label
						for="ns-lidar-noise"
						class="mb-1 flex justify-between text-xs font-bold text-neutral-600 dark:text-neutral-300"
					>
						<span>LiDAR Rain (Noise)</span>
						<span class="font-mono">{lidarNoise}%</span>
					</label>
					<input
						id="ns-lidar-noise"
						type="range"
						min="0"
						max="100"
						bind:value={lidarNoise}
						class="w-full accent-purple-500"
					/>
				</div>
			</div>

			<div
				class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 text-xs leading-relaxed text-indigo-900 dark:border-indigo-900/50 dark:bg-indigo-950/30 dark:text-indigo-200"
			>
				<strong>Formal Verification Principle:</strong> Neural networks extract fuzzy symbols and confidence
				scores; the symbolic engine refuses unsafe actions whenever confidence drops below the threshold.
			</div>
		</div>

		<div class="space-y-4 lg:col-span-8">
			<div class="rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-white">
				<div class="mb-3 flex items-center justify-between">
					<span class="text-xs font-bold tracking-wider text-purple-400 uppercase">
						System 1 — Neural Perception Outputs
					</span>
				</div>
				<div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
					<div class="rounded-lg border border-neutral-800 bg-neutral-900 p-3">
						<div class="text-[10px] text-neutral-400 uppercase">Vision Classifier</div>
						<div
							class="mt-1 font-mono text-base font-bold {nnLightDetection.symbol === 'RED'
								? 'text-red-400'
								: 'text-emerald-400'}"
						>
							{nnLightDetection.symbol}
						</div>
						<div class="mt-2 h-1.5 w-full overflow-hidden rounded bg-neutral-800">
							<div
								class="h-full {Number(nnLightDetection.confidence) < 50
									? 'bg-red-500'
									: 'bg-purple-500'}"
								style="width: {nnLightDetection.confidence}%"
							></div>
						</div>
						<div class="mt-1 text-right font-mono text-[10px] text-neutral-400">
							{nnLightDetection.confidence}% confidence
						</div>
					</div>

					<div class="rounded-lg border border-neutral-800 bg-neutral-900 p-3">
						<div class="text-[10px] text-neutral-400 uppercase">LiDAR Detector</div>
						<div
							class="mt-1 font-mono text-base font-bold {nnObstacleDetection.symbol ===
							'OBSTACLE_DETECTED'
								? 'text-red-400'
								: 'text-emerald-400'}"
						>
							{nnObstacleDetection.symbol}
						</div>
						<div class="mt-2 h-1.5 w-full overflow-hidden rounded bg-neutral-800">
							<div
								class="h-full {Number(nnObstacleDetection.confidence) < 50
									? 'bg-red-500'
									: 'bg-purple-500'}"
								style="width: {nnObstacleDetection.confidence}%"
							></div>
						</div>
						<div class="mt-1 text-right font-mono text-[10px] text-neutral-400">
							{nnObstacleDetection.confidence}% confidence
						</div>
					</div>
				</div>
			</div>

			<div
				class="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-950/60"
			>
				<div
					class="mb-2 text-xs font-bold tracking-wider text-blue-600 uppercase dark:text-blue-400"
				>
					System 2 — Deterministic Symbolic Verifier
				</div>
				<div
					class="mb-3 rounded-lg border border-neutral-200 bg-white p-3 font-mono text-xs text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
				>
					<div>IF (Confidence &lt; 50%) THEN EMERGENCY_STOP</div>
					<div>ELSE IF (Obstacle == DETECTED) THEN BRAKE</div>
					<div>ELSE IF (Vision == RED) THEN BRAKE</div>
					<div>ELSE ACCELERATE</div>
				</div>
				<div
					class="flex flex-col justify-between gap-2 rounded-lg border p-3 sm:flex-row sm:items-center {systemAction.action ===
					'ACCELERATE'
						? 'border-emerald-400 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40'
						: 'border-red-400 bg-red-50 dark:border-red-800 dark:bg-red-950/40'}"
				>
					<span
						class="font-mono text-lg font-black {systemAction.action === 'ACCELERATE'
							? 'text-emerald-700 dark:text-emerald-300'
							: 'text-red-700 dark:text-red-300'}"
					>
						{systemAction.action}
					</span>
					<span class="text-xs text-neutral-700 italic dark:text-neutral-300">
						"{systemAction.reason}"
					</span>
				</div>
			</div>
		</div>
	</div>
</div>
