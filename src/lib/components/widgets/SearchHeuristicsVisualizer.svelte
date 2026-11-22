<script lang="ts">
	import { SvelteSet, SvelteMap } from 'svelte/reactivity';
	import Maths from '#lib/components/ui/Maths.svelte';
	import { Compass, Play, Trash2, RotateCcw } from '@lucide/svelte';

	const cols = 18;
	const rows = 10;
	const startNode = { x: 2, y: 5 };
	const goalNode = { x: 15, y: 5 };

	let walls = $state<Set<string>>(new Set(['8,2', '8,3', '8,4', '8,5', '8,6', '8,7']));
	let explored = $state<Set<string>>(new Set());
	let frontier = $state<Set<string>>(new Set());
	let path = $state<Array<{ x: number; y: number }>>([]);

	let algorithm = $state<'bfs' | 'astar'>('astar');
	let isPlaying = $state(false);
	let animationInterval: ReturnType<typeof setInterval> | undefined;

	function heuristic(x: number, y: number): number {
		return Math.abs(x - goalNode.x) + Math.abs(y - goalNode.y);
	}

	function toggleWall(x: number, y: number) {
		if (isPlaying) return;
		if ((x === startNode.x && y === startNode.y) || (x === goalNode.x && y === goalNode.y)) return;
		const key = `${x},${y}`;
		const next = new SvelteSet(walls);
		if (next.has(key)) next.delete(key);
		else next.add(key);
		walls = next;
		resetSearch();
	}

	function clearWalls() {
		walls = new Set();
		resetSearch();
	}

	function resetSearch() {
		if (animationInterval) clearInterval(animationInterval);
		isPlaying = false;
		explored = new Set();
		frontier = new Set();
		path = [];
	}

	function runSearch() {
		resetSearch();
		isPlaying = true;

		const history: Array<{ explored: Set<string>; frontier: Set<string> }> = [];
		const cameFrom = new SvelteMap<string, string>();
		const openSet = [
			{ x: startNode.x, y: startNode.y, g: 0, f: heuristic(startNode.x, startNode.y) }
		];
		const localExplored = new SvelteSet<string>();
		const localFrontier = new SvelteSet<string>([`${startNode.x},${startNode.y}`]);
		let goalFound = false;

		while (openSet.length > 0) {
			if (algorithm === 'astar') {
				openSet.sort((a, b) => a.f - b.f);
			}
			const current = openSet.shift()!;
			const currentKey = `${current.x},${current.y}`;

			localFrontier.delete(currentKey);
			localExplored.add(currentKey);

			history.push({
				explored: new Set(localExplored),
				frontier: new Set(localFrontier)
			});

			if (current.x === goalNode.x && current.y === goalNode.y) {
				goalFound = true;
				break;
			}

			const neighbors = [
				{ x: current.x, y: current.y - 1 },
				{ x: current.x, y: current.y + 1 },
				{ x: current.x - 1, y: current.y },
				{ x: current.x + 1, y: current.y }
			];

			for (const n of neighbors) {
				const nKey = `${n.x},${n.y}`;
				if (
					n.x >= 0 &&
					n.x < cols &&
					n.y >= 0 &&
					n.y < rows &&
					!walls.has(nKey) &&
					!localExplored.has(nKey)
				) {
					const tentativeG = current.g + 1;
					const existing = openSet.find((item) => item.x === n.x && item.y === n.y);
					if (!existing) {
						cameFrom.set(nKey, currentKey);
						localFrontier.add(nKey);
						openSet.push({
							x: n.x,
							y: n.y,
							g: tentativeG,
							f: algorithm === 'astar' ? tentativeG + heuristic(n.x, n.y) : 0
						});
					}
				}
			}
		}

		const finalPath: Array<{ x: number; y: number }> = [];
		if (goalFound) {
			let curr = `${goalNode.x},${goalNode.y}`;
			while (curr !== `${startNode.x},${startNode.y}`) {
				const [cx, cy] = curr.split(',').map(Number);
				finalPath.unshift({ x: cx, y: cy });
				curr = cameFrom.get(curr)!;
			}
			finalPath.unshift(startNode);
		}

		let step = 0;
		animationInterval = setInterval(() => {
			if (step < history.length) {
				explored = history[step].explored;
				frontier = history[step].frontier;
				step++;
			} else {
				if (animationInterval) clearInterval(animationInterval);
				path = finalPath;
				isPlaying = false;
			}
		}, 25);
	}

	$effect(() => {
		return () => {
			if (animationInterval) clearInterval(animationInterval);
		};
	});
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex items-center space-x-2">
				<Compass class="h-4 w-4 text-indigo-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					Best-First Search (A*) vs. Uninformed BFS Simulator
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Click grid cells to toggle obstacles, then race uninformed Breadth-First Search against
				heuristic A* search.
			</p>
		</div>

		<div
			class="flex rounded-xl border border-neutral-200 bg-neutral-100 p-1 dark:border-neutral-800 dark:bg-neutral-950"
		>
			<button
				type="button"
				onclick={() => {
					algorithm = 'astar';
					resetSearch();
				}}
				class="rounded-lg px-3 py-1 text-xs font-semibold transition-colors {algorithm === 'astar'
					? 'bg-indigo-600 text-white shadow-xs'
					: 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'}"
			>
				A* Heuristic
			</button>
			<button
				type="button"
				onclick={() => {
					algorithm = 'bfs';
					resetSearch();
				}}
				class="rounded-lg px-3 py-1 text-xs font-semibold transition-colors {algorithm === 'bfs'
					? 'bg-amber-600 text-white shadow-xs'
					: 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'}"
			>
				BFS (Uniform)
			</button>
		</div>
	</div>

	<div class="mt-4 flex flex-wrap items-center justify-between gap-2">
		<div class="flex items-center space-x-2">
			<button
				type="button"
				onclick={runSearch}
				disabled={isPlaying}
				class="inline-flex items-center space-x-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-50"
			>
				<Play class="h-3.5 w-3.5" />
				<span>Run Search</span>
			</button>
			<button
				type="button"
				onclick={resetSearch}
				class="inline-flex items-center space-x-1 rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
			>
				<RotateCcw class="h-3.5 w-3.5" />
				<span>Reset</span>
			</button>
			<button
				type="button"
				onclick={clearWalls}
				class="inline-flex items-center space-x-1 rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
			>
				<Trash2 class="h-3.5 w-3.5" />
				<span>Clear Walls</span>
			</button>
		</div>

		<div class="flex items-center space-x-3 text-xs text-neutral-500 dark:text-neutral-400">
			<span>
				Explored: <strong class="font-mono text-neutral-900 dark:text-white">
					{explored.size}
				</strong>
			</span>
			<span>
				Path: <strong class="font-mono text-emerald-600 dark:text-emerald-400">
					{path.length}
				</strong>
			</span>
			<span class="hidden sm:inline">
				<Maths tex={algorithm === 'astar' ? 'f(n) = g(n) + h(n)' : 'f(n) = g(n)'} />
			</span>
		</div>
	</div>

	<div
		class="mt-4 overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-950 p-3 dark:border-neutral-800"
	>
		<div class="mx-auto grid w-fit gap-1" style="grid-template-columns: repeat({cols}, 22px);">
			{#each Array.from({ length: rows }, (_, y) => y) as y (y)}
				{#each Array.from({ length: cols }, (_, x) => x) as x (x)}
					{@const key = `${x},${y}`}
					{@const isStart = x === startNode.x && y === startNode.y}
					{@const isGoal = x === goalNode.x && y === goalNode.y}
					{@const isWall = walls.has(key)}
					{@const isPath = path.some((p) => p.x === x && p.y === y)}
					{@const isExplored = explored.has(key)}
					{@const isFrontier = frontier.has(key)}
					<button
						type="button"
						onclick={() => toggleWall(x, y)}
						aria-label={`Grid cell ${x},${y}`}
						class="h-5.5 w-5.5 rounded-[3px] transition-colors {isStart
							? 'bg-emerald-500'
							: isGoal
								? 'bg-rose-500'
								: isWall
									? 'bg-neutral-600'
									: isPath
										? 'bg-amber-400'
										: isFrontier
											? 'bg-sky-400'
											: isExplored
												? 'bg-indigo-500/40'
												: 'bg-neutral-900 hover:bg-neutral-800'}"
					></button>
				{/each}
			{/each}
		</div>
	</div>
</div>
