<script lang="ts">
	import { RefreshCw, Activity } from '@lucide/svelte';

	// Interactive states using Svelte 5 Runes
	let degree = $state(3);
	let noiseLevel = $state(0.25);
	let lambda = $state(0);
	let sampleCount = $state(20);
	let seed = $state(42);

	// Ground truth function: f(x) = sin(pi * x)
	function groundTruth(x: number): number {
		return Math.sin(Math.PI * x);
	}

	// Pseudo-random number generator for reproducible sampling
	function pseudoRandom(s: number) {
		const x = Math.sin(s) * 10000;
		return x - Math.floor(x);
	}

	// Generate sample points
	let samples = $derived.by(() => {
		const pts: { x: number; y: number }[] = [];
		for (let i = 0; i < sampleCount; i++) {
			const x = (i / (sampleCount - 1)) * 2 - 1; // from -1 to 1
			const noise = (pseudoRandom(seed + i * 13) - 0.5) * 2 * noiseLevel;
			pts.push({ x, y: groundTruth(x) + noise });
		}
		return pts;
	});

	// Solve polynomial regression via normal equations: (X^T * X + lambda * I) * w = X^T * y
	function solveNormalEquations(
		pts: { x: number; y: number }[],
		deg: number,
		regLambda: number
	): number[] {
		const p = deg + 1;
		const XTX: number[][] = Array.from({ length: p }, () => Array(p).fill(0));
		const XTy: number[] = Array(p).fill(0);

		for (const pt of pts) {
			const powers: number[] = [1];
			for (let d = 1; d <= deg; d++) {
				powers.push(powers[d - 1] * pt.x);
			}

			for (let i = 0; i < p; i++) {
				for (let j = 0; j < p; j++) {
					XTX[i][j] += powers[i] * powers[j];
				}
				XTy[i] += powers[i] * pt.y;
			}
		}

		// L2 Regularization (leave bias/intercept i=0 unpenalized, add jitter for numerical stability)
		XTX[0][0] += 1e-5;
		for (let i = 1; i < p; i++) {
			XTX[i][i] += 1e-5 + regLambda;
		}

		// Gaussian elimination with partial pivoting
		const M = XTX.map((row, i) => [...row, XTy[i]]);
		for (let col = 0; col < p; col++) {
			let maxRow = col;
			for (let row = col + 1; row < p; row++) {
				if (Math.abs(M[row][col]) > Math.abs(M[maxRow][col])) maxRow = row;
			}
			[M[col], M[maxRow]] = [M[maxRow], M[col]];

			const pivot = M[col][col];
			if (Math.abs(pivot) < 1e-12) continue;

			for (let j = col; j <= p; j++) {
				M[col][j] /= pivot;
			}

			for (let row = 0; row < p; row++) {
				if (row !== col) {
					const factor = M[row][col];
					for (let j = col; j <= p; j++) {
						M[row][j] -= factor * M[col][j];
					}
				}
			}
		}

		return M.map((row) => row[p]);
	}

	// Calculate weights reactively
	let weights = $derived(solveNormalEquations(samples, degree, lambda));

	// Evaluate fitted polynomial at x
	function evalPoly(x: number, w: number[]): number {
		let y = 0;
		let px = 1;
		for (let i = 0; i < w.length; i++) {
			y += w[i] * px;
			px *= x;
		}
		return y;
	}

	// Compute empirical Train MSE
	let trainMse = $derived.by(() => {
		let total = 0;
		for (const pt of samples) {
			const pred = evalPoly(pt.x, weights);
			total += (pt.y - pred) ** 2;
		}
		return (total / samples.length).toFixed(4);
	});

	// Compute empirical Test MSE on 100 dense points
	let testMse = $derived.by(() => {
		let total = 0;
		const nTest = 100;
		for (let i = 0; i < nTest; i++) {
			const x = (i / (nTest - 1)) * 2 - 1;
			const yTrue = groundTruth(x);
			const pred = evalPoly(x, weights);
			// Clipped to avoid infinite display
			const diff = Math.min(Math.abs(yTrue - pred), 10);
			total += diff ** 2;
		}
		return (total / nTest).toFixed(4);
	});

	// Qualitative regime
	let regime = $derived.by(() => {
		if (degree <= 2)
			return { text: 'Underfitting (High Bias)', color: 'text-amber-500 bg-amber-500/10' };
		if (degree >= 8)
			return { text: 'Overfitting (High Variance)', color: 'text-rose-500 bg-rose-500/10' };
		return { text: 'Optimal Generalization', color: 'text-emerald-500 bg-emerald-500/10' };
	});

	// SVG coordinate mapping
	const svgWidth = 560;
	const svgHeight = 280;
	const padX = 40;
	const padY = 30;

	function toSvgX(x: number): number {
		return padX + ((x + 1) / 2) * (svgWidth - 2 * padX);
	}
	function toSvgY(y: number): number {
		// y from -1.5 to 1.5
		const clamped = Math.max(-1.5, Math.min(1.5, y));
		return svgHeight - padY - ((clamped + 1.5) / 3) * (svgHeight - 2 * padY);
	}

	// Generate SVG path points for ground truth
	let truthPath = $derived.by(() => {
		let d = '';
		for (let i = 0; i <= 100; i++) {
			const x = (i / 100) * 2 - 1;
			const y = groundTruth(x);
			d += `${i === 0 ? 'M' : 'L'} ${toSvgX(x).toFixed(1)} ${toSvgY(y).toFixed(1)} `;
		}
		return d;
	});

	// Generate SVG path points for fitted model
	let fitPath = $derived.by(() => {
		let d = '';
		for (let i = 0; i <= 120; i++) {
			const x = (i / 120) * 2 - 1;
			const y = evalPoly(x, weights);
			d += `${i === 0 ? 'M' : 'L'} ${toSvgX(x).toFixed(1)} ${toSvgY(y).toFixed(1)} `;
		}
		return d;
	});
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<!-- Header -->
	<div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex items-center space-x-2">
				<Activity class="h-4 w-4 text-indigo-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					Interactive 2D Bias-Variance Simulator
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Slide degree to transition from high-bias underfitting to high-variance oscillatory
				overfitting.
			</p>
		</div>

		<div class="flex items-center space-x-2">
			<span class="rounded-full px-2.5 py-1 text-xs font-semibold {regime.color}">
				{regime.text}
			</span>
			<button
				type="button"
				onclick={() => (seed = Math.floor(Math.random() * 10000))}
				class="inline-flex h-7 items-center space-x-1 rounded-lg border border-neutral-200 px-2 text-xs text-neutral-600 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
			>
				<RefreshCw class="h-3 w-3" />
				<span>Resample</span>
			</button>
		</div>
	</div>

	<!-- SVG Canvas -->
	<div
		class="relative my-4 overflow-hidden rounded-xl border border-neutral-100 bg-neutral-950 p-2 dark:border-neutral-800/80"
	>
		<svg viewBox="0 0 {svgWidth} {svgHeight}" class="h-auto w-full select-none">
			<!-- Grid lines -->
			<line
				x1={padX}
				y1={toSvgY(0)}
				x2={svgWidth - padX}
				y2={toSvgY(0)}
				stroke="#374151"
				stroke-dasharray="4 4"
				stroke-width="1"
			/>
			<line
				x1={toSvgX(0)}
				y1={padY}
				x2={toSvgX(0)}
				y2={svgHeight - padY}
				stroke="#374151"
				stroke-dasharray="4 4"
				stroke-width="1"
			/>

			<!-- Ground Truth (Green dashed) -->
			<path d={truthPath} fill="none" stroke="#10b981" stroke-width="2.5" stroke-dasharray="6 4" />

			<!-- Fitted Model (Indigo/Purple solid) -->
			<path d={fitPath} fill="none" stroke="#6366f1" stroke-width="3" />

			<!-- Data Points -->
			{#each samples as pt, i (i)}
				<circle
					cx={toSvgX(pt.x)}
					cy={toSvgY(pt.y)}
					r="4.5"
					fill="#f43f5e"
					stroke="#ffffff"
					stroke-width="1.5"
				/>
			{/each}
		</svg>

		<!-- Legend overlay -->
		<div
			class="absolute bottom-3 left-4 flex flex-wrap gap-4 rounded-lg border border-neutral-800 bg-neutral-900/90 px-3 py-1.5 text-[11px] text-neutral-300 backdrop-blur-sm"
		>
			<div class="flex items-center space-x-1.5">
				<span class="inline-block h-2 w-4 rounded-full bg-emerald-500"></span>
				<span>True f(x) = sin(πx)</span>
			</div>
			<div class="flex items-center space-x-1.5">
				<span class="inline-block h-2 w-4 rounded-full bg-indigo-500"></span>
				<span>Polynomial Fit (deg = {degree})</span>
			</div>
			<div class="flex items-center space-x-1.5">
				<span class="inline-block h-2.5 w-2.5 rounded-full bg-rose-500"></span>
				<span>Noisy Train Samples</span>
			</div>
		</div>
	</div>

	<!-- Controls & Metrics Grid -->
	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
		<!-- Degree Slider -->
		<div class="space-y-1.5">
			<div class="flex justify-between text-xs font-medium text-neutral-700 dark:text-neutral-300">
				<span>Polynomial Degree</span>
				<span class="font-mono font-bold text-indigo-600 dark:text-indigo-400">{degree}</span>
			</div>
			<input
				type="range"
				min="1"
				max="12"
				bind:value={degree}
				class="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-indigo-600 dark:bg-neutral-700"
			/>
		</div>

		<!-- L2 Regularization Slider -->
		<div class="space-y-1.5">
			<div class="flex justify-between text-xs font-medium text-neutral-700 dark:text-neutral-300">
				<span>L2 Ridge (λ)</span>
				<span class="font-mono font-bold text-indigo-600 dark:text-indigo-400">
					{lambda.toFixed(2)}
				</span>
			</div>
			<input
				type="range"
				min="0"
				max="2"
				step="0.05"
				bind:value={lambda}
				class="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-indigo-600 dark:bg-neutral-700"
			/>
		</div>

		<!-- Noise Slider -->
		<div class="space-y-1.5">
			<div class="flex justify-between text-xs font-medium text-neutral-700 dark:text-neutral-300">
				<span>Noise Variance (σ)</span>
				<span class="font-mono font-bold text-indigo-600 dark:text-indigo-400">
					{noiseLevel.toFixed(2)}
				</span>
			</div>
			<input
				type="range"
				min="0.05"
				max="0.5"
				step="0.05"
				bind:value={noiseLevel}
				class="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-indigo-600 dark:bg-neutral-700"
			/>
		</div>

		<!-- Train MSE Metric -->
		<div
			class="flex items-center justify-between rounded-xl border border-neutral-100 bg-neutral-50 px-3.5 py-2 dark:border-neutral-800 dark:bg-neutral-800/50"
		>
			<div>
				<div class="text-[10px] font-semibold tracking-wider text-neutral-400 uppercase">
					Train MSE
				</div>
				<div class="font-mono text-sm font-bold text-neutral-900 dark:text-neutral-100">
					{trainMse}
				</div>
			</div>
			<span class="text-[11px] text-neutral-400">Fits data</span>
		</div>

		<!-- Test MSE Metric -->
		<div
			class="flex items-center justify-between rounded-xl border border-neutral-100 bg-neutral-50 px-3.5 py-2 dark:border-neutral-800 dark:bg-neutral-800/50"
		>
			<div>
				<div class="text-[10px] font-semibold tracking-wider text-neutral-400 uppercase">
					Test MSE
				</div>
				<div
					class="font-mono text-sm font-bold {Number(testMse) > 1
						? 'text-rose-500'
						: 'text-emerald-500'}"
				>
					{testMse}
				</div>
			</div>
			<span class="text-[11px] text-neutral-400">Generalizes</span>
		</div>
	</div>
</div>
