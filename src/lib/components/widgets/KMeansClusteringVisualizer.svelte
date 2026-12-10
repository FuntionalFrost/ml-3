<script lang="ts">
	import { Layers, Play, RotateCcw, StepForward } from '@lucide/svelte';

	interface Point {
		x: number;
		y: number;
	}

	type DatasetKind = 'blobs' | 'rings';
	type InitKind = 'kmeans++' | 'random';

	const PALETTE = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#06b6d4'];

	let datasetKind = $state<DatasetKind>('blobs');
	let initKind = $state<InitKind>('kmeans++');
	let kCount = $state(3);
	let seed = $state(42);
	let iteration = $state(0);
	let converged = $state(false);

	function makeRng(s: number) {
		let state = s >>> 0 || 1;
		return () => {
			state = (state * 1664525 + 1013904223) >>> 0;
			return state / 4294967296;
		};
	}

	function generatePoints(kind: DatasetKind, s: number): Point[] {
		const rng = makeRng(s);
		const pts: Point[] = [];
		const gaussian = () => {
			const u1 = Math.max(1e-6, rng());
			const u2 = rng();
			return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
		};

		if (kind === 'blobs') {
			const centers = [
				{ x: 25, y: 28 },
				{ x: 75, y: 30 },
				{ x: 50, y: 74 },
				{ x: 24, y: 74 }
			];
			for (let i = 0; i < 84; i++) {
				const c = centers[i % centers.length];
				pts.push({
					x: Math.min(94, Math.max(6, c.x + gaussian() * 7.2)),
					y: Math.min(94, Math.max(6, c.y + gaussian() * 7.2))
				});
			}
		} else {
			for (let i = 0; i < 36; i++) {
				const angle = (i / 36) * Math.PI * 2 + rng() * 0.15;
				const r = 13 + gaussian() * 1.8;
				pts.push({ x: 50 + r * Math.cos(angle), y: 50 + r * Math.sin(angle) });
			}
			for (let i = 0; i < 54; i++) {
				const angle = (i / 54) * Math.PI * 2 + rng() * 0.12;
				const r = 34 + gaussian() * 2.3;
				pts.push({ x: 50 + r * Math.cos(angle), y: 50 + r * Math.sin(angle) });
			}
		}
		return pts;
	}

	function initCentroids(pts: Point[], k: number, mode: InitKind, s: number): Point[] {
		const rng = makeRng(s + 97);
		if (mode === 'random') {
			const chosen: Point[] = [];
			const start = Math.floor(rng() * pts.length);
			for (let i = 0; i < k; i++) {
				const p = pts[(start + i * 3) % pts.length];
				chosen.push({ x: p.x, y: p.y });
			}
			return chosen;
		}

		const centroids: Point[] = [{ ...pts[Math.floor(rng() * pts.length)] }];
		for (let c = 1; c < k; c++) {
			const dists = pts.map((p) => {
				let minD = Infinity;
				for (const mu of centroids) {
					const d = (p.x - mu.x) ** 2 + (p.y - mu.y) ** 2;
					if (d < minD) minD = d;
				}
				return minD;
			});
			const total = dists.reduce((a, b) => a + b, 0) || 1;
			let target = rng() * total;
			let picked = pts[0];
			for (let i = 0; i < pts.length; i++) {
				target -= dists[i];
				if (target <= 0) {
					picked = pts[i];
					break;
				}
			}
			centroids.push({ ...picked });
		}
		return centroids;
	}

	let points = $derived(generatePoints(datasetKind, seed));
	let centroids = $state<Point[]>([]);

	$effect(() => {
		centroids = initCentroids(points, kCount, initKind, seed);
		iteration = 0;
		converged = false;
	});

	let assignments = $derived.by(() => {
		if (centroids.length === 0) return points.map(() => 0);
		return points.map((p) => {
			let bestIdx = 0;
			let bestDist = Infinity;
			for (let j = 0; j < centroids.length; j++) {
				const d = (p.x - centroids[j].x) ** 2 + (p.y - centroids[j].y) ** 2;
				if (d < bestDist) {
					bestDist = d;
					bestIdx = j;
				}
			}
			return bestIdx;
		});
	});

	let inertia = $derived.by(() => {
		if (centroids.length === 0) return 0;
		let sum = 0;
		for (let i = 0; i < points.length; i++) {
			const c = centroids[assignments[i]];
			if (!c) continue;
			sum += (points[i].x - c.x) ** 2 + (points[i].y - c.y) ** 2;
		}
		return sum;
	});

	function stepLloyd(): boolean {
		const next = centroids.map((c, j) => {
			let sx = 0;
			let sy = 0;
			let count = 0;
			for (let i = 0; i < points.length; i++) {
				if (assignments[i] === j) {
					sx += points[i].x;
					sy += points[i].y;
					count++;
				}
			}
			return count > 0 ? { x: sx / count, y: sy / count } : { ...c };
		});

		const moved = next.some(
			(c, j) => Math.hypot(c.x - centroids[j].x, c.y - centroids[j].y) > 0.05
		);
		centroids = next;
		iteration += 1;
		if (!moved) converged = true;
		return moved;
	}

	function runToConvergence() {
		for (let step = 0; step < 25; step++) {
			if (!stepLloyd()) break;
		}
		converged = true;
	}

	function resetInit() {
		centroids = initCentroids(points, kCount, initKind, seed);
		iteration = 0;
		converged = false;
	}
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<div class="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex items-center space-x-2">
				<Layers class="h-4 w-4 text-violet-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					Interactive K-Means++ &amp; Voronoi Geometry Simulator
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Compare K-Means++ seeding against random starts on blobs, or inspect why spherical Voronoi
				cells fail on concentric rings.
			</p>
		</div>

		<span
			class="w-fit rounded-full px-2.5 py-1 font-mono text-xs font-semibold {converged
				? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
				: 'bg-violet-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300'}"
		>
			Iter {iteration} · J = {inertia.toFixed(0)}
		</span>
	</div>

	<div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
		<div class="space-y-4 lg:col-span-5">
			<div
				class="space-y-4 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-950/60"
			>
				<div>
					<span
						class="mb-1.5 block text-[11px] font-bold tracking-wider text-neutral-500 uppercase"
					>
						Dataset Geometry
					</span>
					<div class="grid grid-cols-2 gap-1.5">
						<button
							type="button"
							onclick={() => (datasetKind = 'blobs')}
							class="rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors {datasetKind ===
							'blobs'
								? 'border-violet-500 bg-violet-600 text-white'
								: 'border-neutral-200 bg-white text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300'}"
						>
							Gaussian Blobs
						</button>
						<button
							type="button"
							onclick={() => (datasetKind = 'rings')}
							class="rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors {datasetKind ===
							'rings'
								? 'border-violet-500 bg-violet-600 text-white'
								: 'border-neutral-200 bg-white text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300'}"
						>
							Concentric Rings
						</button>
					</div>
				</div>

				<div>
					<span
						class="mb-1.5 block text-[11px] font-bold tracking-wider text-neutral-500 uppercase"
					>
						Initialization Strategy
					</span>
					<div class="grid grid-cols-2 gap-1.5">
						<button
							type="button"
							onclick={() => (initKind = 'kmeans++')}
							class="rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors {initKind ===
							'kmeans++'
								? 'border-indigo-500 bg-indigo-600 text-white'
								: 'border-neutral-200 bg-white text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300'}"
						>
							K-Means++ (D²)
						</button>
						<button
							type="button"
							onclick={() => (initKind = 'random')}
							class="rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors {initKind ===
							'random'
								? 'border-indigo-500 bg-indigo-600 text-white'
								: 'border-neutral-200 bg-white text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300'}"
						>
							Clustered / Random
						</button>
					</div>
				</div>

				<div>
					<label
						class="mb-1 flex justify-between text-xs font-semibold text-neutral-600 dark:text-neutral-400"
						for="kmeans-k-slider"
					>
						<span>Clusters (K)</span>
						<span class="font-mono text-neutral-900 dark:text-neutral-100">{kCount}</span>
					</label>
					<input
						id="kmeans-k-slider"
						type="range"
						min="2"
						max="5"
						step="1"
						bind:value={kCount}
						class="w-full accent-violet-600"
					/>
				</div>

				<div class="flex flex-wrap gap-2 pt-1">
					<button
						type="button"
						onclick={stepLloyd}
						class="inline-flex flex-1 items-center justify-center space-x-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
					>
						<StepForward class="h-3.5 w-3.5" />
						<span>Step Lloyd</span>
					</button>
					<button
						type="button"
						onclick={runToConvergence}
						class="inline-flex flex-1 items-center justify-center space-x-1.5 rounded-lg bg-violet-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-700"
					>
						<Play class="h-3.5 w-3.5" />
						<span>Converge</span>
					</button>
					<button
						type="button"
						onclick={() => {
							seed = (seed + 137) % 10000;
							resetInit();
						}}
						aria-label="Resample dataset and centroids"
						title="Resample dataset"
						class="inline-flex items-center justify-center rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold text-neutral-600 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
					>
						<RotateCcw class="h-3.5 w-3.5" />
					</button>
				</div>
			</div>

			{#if datasetKind === 'rings'}
				<p
					class="rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200"
				>
					<strong>Failure Mode:</strong> Euclidean centroids slice concentric rings into linear Voronoi
					wedges regardless of $K$ or initialization—motivating density-based clustering (DBSCAN/HDBSCAN).
				</p>
			{/if}
		</div>

		<div
			class="rounded-xl border border-neutral-200 bg-neutral-50/70 p-3 lg:col-span-7 dark:border-neutral-800 dark:bg-neutral-950/60"
		>
			<svg viewBox="0 0 100 100" class="mx-auto h-64 w-full max-w-[340px] select-none sm:h-72">
				{#each points as pt, i (`pt-${i}`)}
					{@const cIdx = assignments[i]}
					{@const mu = centroids[cIdx]}
					{#if mu}
						<line
							x1={pt.x}
							y1={pt.y}
							x2={mu.x}
							y2={mu.y}
							stroke={PALETTE[cIdx % PALETTE.length]}
							stroke-width="0.25"
							stroke-opacity="0.28"
						/>
					{/if}
					<circle
						cx={pt.x}
						cy={pt.y}
						r="1.35"
						fill={PALETTE[cIdx % PALETTE.length]}
						fill-opacity="0.88"
					/>
				{/each}

				{#each centroids as mu, j (`mu-${j}`)}
					<circle
						cx={mu.x}
						cy={mu.y}
						r="3.1"
						fill={PALETTE[j % PALETTE.length]}
						stroke="#ffffff"
						stroke-width="0.9"
					/>
					<circle cx={mu.x} cy={mu.y} r="1.1" fill="#ffffff" />
				{/each}
			</svg>
		</div>
	</div>
</div>
