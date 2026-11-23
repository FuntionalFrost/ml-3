<script lang="ts">
	import { Compass, Search, CheckCircle2, AlertTriangle } from '@lucide/svelte';

	interface ZooModel {
		name: string;
		isParametric: boolean;
		desc: string;
		pros: string;
		cons: string;
	}

	interface ZooTask {
		name: string;
		models: ZooModel[];
	}

	interface ZooParadigm {
		paradigm: string;
		badgeClass: string;
		desc: string;
		tasks: ZooTask[];
	}

	const taxonomy: ZooParadigm[] = [
		{
			paradigm: 'Classical AI & Search',
			badgeClass: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
			desc: 'Navigating state spaces and adversarial game trees using logic and heuristics.',
			tasks: [
				{
					name: 'Pathfinding & Search',
					models: [
						{
							name: 'Breadth-First Search',
							isParametric: false,
							desc: 'Explores the state space uniformly level by level.',
							pros: 'Guaranteed shortest path on unweighted graphs.',
							cons: 'High memory requirement for deep trees.'
						},
						{
							name: 'A* Search',
							isParametric: false,
							desc: 'Uses an admissible heuristic h(n) to guide search toward the goal.',
							pros: 'Optimal and dramatically fewer expanded states.',
							cons: 'Relies on heuristic quality.'
						}
					]
				},
				{
					name: 'Adversarial Search',
					models: [
						{
							name: 'Minimax + Alpha-Beta',
							isParametric: false,
							desc: 'Evaluates future game trees while pruning provably suboptimal branches.',
							pros: 'Exact optimal move in zero-sum games.',
							cons: 'Exponential branching factor without evaluation approximations.'
						}
					]
				}
			]
		},
		{
			paradigm: 'Supervised Learning',
			badgeClass: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
			desc: 'Learning mappings from labeled input-output pairs.',
			tasks: [
				{
					name: 'Regression & Classification',
					models: [
						{
							name: 'Linear / Ridge / Lasso',
							isParametric: true,
							desc: 'Fits linear hyperplanes with optional L1/L2 complexity penalties.',
							pros: 'Closed-form or convex optimization, highly interpretable.',
							cons: 'Underfits non-linear manifolds without feature maps.'
						},
						{
							name: 'Logistic Regression',
							isParametric: true,
							desc: 'Maps linear logits through the sigmoid function for calibrated probabilities.',
							pros: 'Fast, convex, robust to distant outliers.',
							cons: 'Assumes linear decision boundary.'
						},
						{
							name: 'K-Nearest Neighbors',
							isParametric: false,
							desc: 'Predicts via majority vote or mean of the K closest training samples.',
							pros: 'Zero training phase, naturally non-linear.',
							cons: 'O(N) inference cost and sensitive to curse of dimensionality.'
						},
						{
							name: 'Support Vector Machines',
							isParametric: true,
							desc: 'Maximizes the geometric margin between classes via kernel tricks.',
							pros: 'Strong generalization in high-dimensional spaces.',
							cons: 'Scales poorly beyond ~100k samples.'
						},
						{
							name: 'Random Forest / XGBoost',
							isParametric: false,
							desc: 'Ensembles of decision trees via bagging or gradient boosting.',
							pros: 'Dominates tabular benchmarks, handles missing values.',
							cons: 'Cannot extrapolate smoothly outside training ranges.'
						}
					]
				},
				{
					name: 'Deep Neural Networks',
					models: [
						{
							name: 'Multi-Layer Perceptron',
							isParametric: true,
							desc: 'Dense compositional layers trained via reverse-mode autodiff.',
							pros: 'Universal function approximator.',
							cons: 'Weak structural inductive bias on grids/sequences.'
						},
						{
							name: 'Convolutional Nets (CNN)',
							isParametric: true,
							desc: 'Sliding local filters encoding translation equivariance.',
							pros: 'Parameter-efficient for spatial/visual data.',
							cons: 'Limited global receptive field without depth.'
						},
						{
							name: 'Transformers',
							isParametric: true,
							desc: 'Scaled dot-product self-attention with positional embeddings (RoPE).',
							pros: 'Parallelizable training, state-of-the-art for language & multimodal.',
							cons: 'Quadratic attention cost / linear KV-cache memory growth.'
						}
					]
				}
			]
		},
		{
			paradigm: 'Unsupervised Learning',
			badgeClass: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
			desc: 'Discovering latent manifolds, clusters, and densities from unlabeled data.',
			tasks: [
				{
					name: 'Clustering & Manifolds',
					models: [
						{
							name: 'K-Means++',
							isParametric: true,
							desc: 'Partitions points into K Voronoi cells around centroids.',
							pros: 'Fast, simple, scales to large datasets.',
							cons: 'Assumes spherical clusters and fixed K.'
						},
						{
							name: 'DBSCAN / HDBSCAN',
							isParametric: false,
							desc: 'Density-based clustering that isolates noise and arbitrary shapes.',
							pros: 'No need to specify K; handles non-convex shapes.',
							cons: 'Sensitive to distance metric in high dimensions.'
						},
						{
							name: 'PCA / VAE',
							isParametric: true,
							desc: 'Projects data onto orthogonal variance axes or continuous Gaussian latents.',
							pros: 'Compact compression and smooth interpolation.',
							cons: 'PCA is strictly linear; VAEs can blur sharp details.'
						}
					]
				}
			]
		},
		{
			paradigm: 'Reinforcement Learning',
			badgeClass: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
			desc: 'Sequential decision-making maximizing cumulative discounted rewards.',
			tasks: [
				{
					name: 'Value & Policy Methods',
					models: [
						{
							name: 'Q-Learning / DQN',
							isParametric: false,
							desc: 'Learns state-action value Q(s, a) via Bellman optimality updates.',
							pros: 'Off-policy sample efficiency with replay buffers.',
							cons: 'Discrete action spaces; requires target stabilization.'
						},
						{
							name: 'PPO / GRPO',
							isParametric: true,
							desc: 'Clipped policy gradient methods (GRPO drops the critic for group baselines).',
							pros: 'Stable LLM post-training and reasoning optimization.',
							cons: 'Requires careful KL regularization to prevent drift.'
						}
					]
				}
			]
		}
	];

	let selectedParadigm = $state<string>('All');
	let paramFilter = $state<'all' | 'parametric' | 'non-parametric'>('all');
	let searchQuery = $state('');
	let selectedModel = $state<ZooModel | null>(taxonomy[1].tasks[1].models[2]); // Default: Transformers

	let filteredTaxonomy = $derived.by(() => {
		const q = searchQuery.trim().toLowerCase();
		return taxonomy
			.filter((p) => selectedParadigm === 'All' || p.paradigm === selectedParadigm)
			.map((p) => ({
				...p,
				tasks: p.tasks
					.map((t) => ({
						...t,
						models: t.models.filter((m) => {
							const matchesParam =
								paramFilter === 'all' ||
								(paramFilter === 'parametric' && m.isParametric) ||
								(paramFilter === 'non-parametric' && !m.isParametric);
							const matchesQuery =
								!q || m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q);
							return matchesParam && matchesQuery;
						})
					}))
					.filter((t) => t.models.length > 0)
			}))
			.filter((p) => p.tasks.length > 0);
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
					Interactive Model Zoo &amp; Taxonomy Explorer
				</h3>
			</div>
			<p class="text-xs text-neutral-500 dark:text-neutral-400">
				Filter algorithms by learning paradigm and parametric assumptions to inspect trade-offs.
			</p>
		</div>

		<div class="relative w-full sm:w-56">
			<Search class="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-neutral-400" />
			<input
				type="text"
				bind:value={searchQuery}
				placeholder="Filter models..."
				class="w-full rounded-lg border border-neutral-200 bg-neutral-50 py-1.5 pr-3 pl-8 text-xs text-neutral-900 placeholder-neutral-400 focus:border-indigo-500 focus:outline-none dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
			/>
		</div>
	</div>

	<!-- Filters -->
	<div class="my-4 flex flex-wrap items-center justify-between gap-2">
		<div class="flex flex-wrap gap-1.5">
			{#each ['All', ...taxonomy.map((t) => t.paradigm)] as p (p)}
				<button
					type="button"
					onclick={() => (selectedParadigm = p)}
					class="rounded-lg px-2.5 py-1 text-xs font-medium transition-colors {selectedParadigm ===
					p
						? 'bg-indigo-600 text-white'
						: 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700'}"
				>
					{p}
				</button>
			{/each}
		</div>

		<div class="flex gap-1 rounded-lg border border-neutral-200 p-0.5 dark:border-neutral-700">
			{#each [['all', 'All'], ['parametric', 'Parametric'], ['non-parametric', 'Non-Parametric']] as [val, label] (val)}
				<button
					type="button"
					onclick={() => (paramFilter = val as 'all' | 'parametric' | 'non-parametric')}
					class="rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors {paramFilter ===
					val
						? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
						: 'text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200'}"
				>
					{label}
				</button>
			{/each}
		</div>
	</div>

	<!-- Grid + Detail Inspector -->
	<div class="grid grid-cols-1 gap-4 lg:grid-cols-3">
		<div class="space-y-4 lg:col-span-2">
			{#each filteredTaxonomy as group (group.paradigm)}
				<div
					class="rounded-xl border border-neutral-100 bg-neutral-50/70 p-3.5 dark:border-neutral-800 dark:bg-neutral-950/50"
				>
					<div class="mb-2.5 flex items-center justify-between">
						<span class="rounded-full px-2.5 py-0.5 text-[11px] font-semibold {group.badgeClass}">
							{group.paradigm}
						</span>
						<span class="text-[11px] text-neutral-400">{group.desc}</span>
					</div>

					<div class="flex flex-wrap gap-2">
						{#each group.tasks as task (task.name)}
							{#each task.models as model (model.name)}
								<button
									type="button"
									onclick={() => (selectedModel = model)}
									class="flex items-center space-x-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all {selectedModel?.name ===
									model.name
										? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-xs dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-200'
										: 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700'}"
								>
									<span>{model.name}</span>
									<span
										class="rounded px-1 py-0.5 text-[9px] font-semibold uppercase {model.isParametric
											? 'bg-sky-500/10 text-sky-600 dark:text-sky-400'
											: 'bg-amber-500/10 text-amber-600 dark:text-amber-400'}"
									>
										{model.isParametric ? 'Param' : 'Non-P'}
									</span>
								</button>
							{/each}
						{/each}
					</div>
				</div>
			{/each}
		</div>

		<!-- Detail Panel -->
		<div
			class="rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950"
		>
			{#if selectedModel}
				<div
					class="flex items-center justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800"
				>
					<h4 class="text-sm font-bold text-neutral-900 dark:text-white">{selectedModel.name}</h4>
					<span
						class="rounded-full px-2 py-0.5 text-[10px] font-semibold {selectedModel.isParametric
							? 'bg-sky-500/10 text-sky-600 dark:text-sky-400'
							: 'bg-amber-500/10 text-amber-600 dark:text-amber-400'}"
					>
						{selectedModel.isParametric ? 'Parametric' : 'Non-Parametric'}
					</span>
				</div>
				<p class="mt-3 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
					{selectedModel.desc}
				</p>
				<div class="mt-4 space-y-2.5">
					<div
						class="flex items-start space-x-2 rounded-lg bg-emerald-500/10 p-2.5 text-xs text-emerald-800 dark:text-emerald-300"
					>
						<CheckCircle2 class="mt-0.5 h-3.5 w-3.5 shrink-0" />
						<div><strong class="font-semibold">Strength:</strong> {selectedModel.pros}</div>
					</div>
					<div
						class="flex items-start space-x-2 rounded-lg bg-amber-500/10 p-2.5 text-xs text-amber-800 dark:text-amber-300"
					>
						<AlertTriangle class="mt-0.5 h-3.5 w-3.5 shrink-0" />
						<div><strong class="font-semibold">Limitation:</strong> {selectedModel.cons}</div>
					</div>
				</div>
			{:else}
				<p class="text-xs text-neutral-400">Select a model to inspect its inductive assumptions.</p>
			{/if}
		</div>
	</div>
</div>
