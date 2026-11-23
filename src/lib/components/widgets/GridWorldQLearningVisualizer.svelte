<script lang="ts">
	import Maths from '#lib/components/ui/Maths.svelte';
	import { Activity, Play, Zap, RotateCcw } from '@lucide/svelte';

	const cols = 5;
	const rows = 4;
	const startState = { x: 0, y: 0 };
	const goalState = { x: 4, y: 3 };
	const pits = [
		{ x: 2, y: 1 },
		{ x: 2, y: 2 },
		{ x: 3, y: 2 }
	];

	let alpha = $state(0.1);
	let gamma = $state(0.9);
	let epsilon = $state(0.2);

	let agent = $state({ ...startState });
	let isTraining = $state(false);
	let episodeCount = $state(0);

	type Actions = 'up' | 'down' | 'left' | 'right';

	function initQTable(): Record<string, Record<Actions, number>> {
		const table: Record<string, Record<Actions, number>> = {};
		for (let y = 0; y < rows; y++) {
			for (let x = 0; x < cols; x++) {
				table[`${x},${y}`] = { up: 0, down: 0, left: 0, right: 0 };
			}
		}
		return table;
	}

	let qTable = $state<Record<string, Record<Actions, number>>>(initQTable());

	function getReward(x: number, y: number): number {
		if (x === goalState.x && y === goalState.y) return 100;
		if (pits.some((p) => p.x === x && p.y === y)) return -100;
		return -1;
	}

	function isTerminal(x: number, y: number): boolean {
		return (x === goalState.x && y === goalState.y) || pits.some((p) => p.x === x && p.y === y);
	}

	function getBestAction(x: number, y: number): Actions {
		const actions = qTable[`${x},${y}`];
		let best: Actions = 'up';
		let maxVal = -Infinity;
		for (const [action, value] of Object.entries(actions)) {
			if (value > maxVal) {
				maxVal = value;
				best = action as Actions;
			}
		}
		return best;
	}

	function chooseAction(x: number, y: number): Actions {
		if (Math.random() < epsilon) {
			const actions: Actions[] = ['up', 'down', 'left', 'right'];
			return actions[Math.floor(Math.random() * actions.length)];
		}
		return getBestAction(x, y);
	}

	function stepEnv(x: number, y: number, action: Actions) {
		let nx = x;
		let ny = y;
		if (action === 'up') ny = Math.max(0, y - 1);
		if (action === 'down') ny = Math.min(rows - 1, y + 1);
		if (action === 'left') nx = Math.max(0, x - 1);
		if (action === 'right') nx = Math.min(cols - 1, x + 1);
		return { nx, ny, reward: getReward(nx, ny), terminal: isTerminal(nx, ny) };
	}

	async function runEpisode(animated = true) {
		agent = { ...startState };
		let terminal = false;
		let steps = 0;

		while (!terminal && steps < 150) {
			steps++;
			const action = chooseAction(agent.x, agent.y);
			const { nx, ny, reward, terminal: done } = stepEnv(agent.x, agent.y, action);

			const stateKey = `${agent.x},${agent.y}`;
			const nextStateKey = `${nx},${ny}`;

			const currentQ = qTable[stateKey][action];
			const maxNextQ = done ? 0 : Math.max(...Object.values(qTable[nextStateKey]));

			qTable[stateKey][action] = currentQ + alpha * (reward + gamma * maxNextQ - currentQ);
			agent = { x: nx, y: ny };
			terminal = done;

			if (animated) {
				await new Promise((r) => setTimeout(r, 45));
			}
		}
		episodeCount++;
	}

	async function trainFast(episodes: number) {
		if (isTraining) return;
		isTraining = true;
		for (let i = 0; i < episodes; i++) {
			await runEpisode(false);
			if (i % 15 === 0) await new Promise((r) => setTimeout(r, 0));
		}
		agent = { ...startState };
		isTraining = false;
	}

	function resetEnvironment() {
		if (isTraining) return;
		qTable = initQTable();
		agent = { ...startState };
		episodeCount = 0;
	}

	function getMaxQ(x: number, y: number): number {
		return Math.max(...Object.values(qTable[`${x},${y}`]));
	}

	const arrowMap: Record<Actions, string> = {
		up: '↑',
		down: '↓',
		left: '←',
		right: '→'
	};
</script>

<div
	class="my-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
>
	<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex items-center space-x-2">
				<Activity class="h-4 w-4 text-indigo-500" />
				<h3 class="text-sm font-bold text-neutral-900 dark:text-neutral-100">
					GridWorld Tabular Q-Learning Simulator
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Train an agent via Bellman optimality updates to navigate around hazards (+100 goal, -100
				pit, -1 step).
			</p>
		</div>

		<div class="flex items-center space-x-2">
			<span
				class="rounded-full bg-indigo-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400"
			>
				Episodes: {episodeCount}
			</span>
		</div>
	</div>

	<div class="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
		<div class="space-y-3">
			<div
				class="rounded-xl border border-neutral-100 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-950/60"
			>
				<div
					class="mb-1 flex justify-between text-xs font-medium text-neutral-700 dark:text-neutral-300"
				>
					<span>Learning Rate (α)</span>
					<span class="font-mono font-bold text-indigo-600 dark:text-indigo-400">
						{alpha.toFixed(2)}
					</span>
				</div>
				<input
					type="range"
					min="0.05"
					max="0.9"
					step="0.05"
					bind:value={alpha}
					class="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-indigo-600 dark:bg-neutral-700"
				/>
			</div>

			<div
				class="rounded-xl border border-neutral-100 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-950/60"
			>
				<div
					class="mb-1 flex justify-between text-xs font-medium text-neutral-700 dark:text-neutral-300"
				>
					<span>Discount Factor (γ)</span>
					<span class="font-mono font-bold text-emerald-600 dark:text-emerald-400">
						{gamma.toFixed(2)}
					</span>
				</div>
				<input
					type="range"
					min="0.1"
					max="0.99"
					step="0.01"
					bind:value={gamma}
					class="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-emerald-600 dark:bg-neutral-700"
				/>
			</div>

			<div
				class="rounded-xl border border-neutral-100 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-950/60"
			>
				<div
					class="mb-1 flex justify-between text-xs font-medium text-neutral-700 dark:text-neutral-300"
				>
					<span>Exploration Rate (ε)</span>
					<span class="font-mono font-bold text-amber-600 dark:text-amber-400">
						{epsilon.toFixed(2)}
					</span>
				</div>
				<input
					type="range"
					min="0"
					max="0.9"
					step="0.05"
					bind:value={epsilon}
					class="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-amber-600 dark:bg-neutral-700"
				/>
			</div>

			<div class="flex flex-wrap gap-2">
				<button
					type="button"
					disabled={isTraining}
					onclick={() => runEpisode(true)}
					class="inline-flex flex-1 items-center justify-center space-x-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-50"
				>
					<Play class="h-3.5 w-3.5" />
					<span>1 Episode</span>
				</button>
				<button
					type="button"
					disabled={isTraining}
					onclick={() => trainFast(100)}
					class="inline-flex flex-1 items-center justify-center space-x-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-50"
				>
					<Zap class="h-3.5 w-3.5" />
					<span>Train 100x</span>
				</button>
				<button
					type="button"
					disabled={isTraining}
					onclick={resetEnvironment}
					aria-label="Reset Q-Table"
					class="inline-flex items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-2 text-xs text-neutral-700 hover:bg-neutral-100 disabled:opacity-50 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
				>
					<RotateCcw class="h-3.5 w-3.5" />
				</button>
			</div>

			<div
				class="rounded-xl border border-neutral-200 bg-neutral-950 p-2.5 text-center text-xs text-white dark:border-neutral-800"
			>
				<Maths
					tex={"Q(s,a) \\leftarrow Q(s,a) + \\alpha [r + \\gamma \\max_{a'} Q(s',a') - Q(s,a)]"}
				/>
			</div>
		</div>

		<div
			class="flex flex-col justify-center rounded-xl border border-neutral-200 bg-neutral-950 p-4 lg:col-span-2 dark:border-neutral-800"
		>
			<div class="mx-auto grid w-full max-w-md grid-cols-5 gap-2">
				{#each Array.from({ length: rows }, (_, y) => y) as y (y)}
					{#each Array.from({ length: cols }, (_, x) => x) as x (x)}
						{@const isAgent = agent.x === x && agent.y === y}
						{@const isGoal = goalState.x === x && goalState.y === y}
						{@const isPit = pits.some((p) => p.x === x && p.y === y)}
						{@const maxQ = getMaxQ(x, y)}
						{@const bestDir = getBestAction(x, y)}
						<div
							class="relative flex aspect-square flex-col items-center justify-center rounded-lg border text-xs transition-all {isGoal
								? 'border-emerald-500 bg-emerald-500/20 text-emerald-300'
								: isPit
									? 'border-rose-500 bg-rose-500/20 text-rose-300'
									: isAgent
										? 'border-indigo-400 bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
										: 'border-neutral-800 bg-neutral-900 text-neutral-300'}"
						>
							{#if isAgent}
								<span class="text-sm font-bold">Agent</span>
							{:else if isGoal}
								<span class="font-bold">Goal</span>
								<span class="font-mono text-[10px]">+100</span>
							{:else if isPit}
								<span class="font-bold">Pit</span>
								<span class="font-mono text-[10px]">-100</span>
							{:else}
								<span class="text-base font-bold text-indigo-400">{arrowMap[bestDir]}</span>
								<span class="font-mono text-[10px] text-neutral-400">{maxQ.toFixed(1)}</span>
							{/if}
						</div>
					{/each}
				{/each}
			</div>
		</div>
	</div>
</div>
