<script lang="ts">
	import type { Component } from 'svelte';
	import { resolve } from '$app/paths';
	import { Sparkles, ArrowRight } from '@lucide/svelte';
	import ModelZooExplorer from '#lib/components/widgets/ModelZooExplorer.svelte';
	import LearningParadigmsVisualizer from '#lib/components/widgets/LearningParadigmsVisualizer.svelte';
	import KFoldValidationVisualizer from '#lib/components/widgets/KFoldValidationVisualizer.svelte';
	import BiasVarianceVisualizer from '#lib/components/widgets/BiasVarianceVisualizer.svelte';
	import StructuralRiskVisualizer from '#lib/components/widgets/StructuralRiskVisualizer.svelte';
	import BayesPopulationVisualizer from '#lib/components/widgets/BayesPopulationVisualizer.svelte';
	import RegressionOptimizerVisualizer from '#lib/components/widgets/RegressionOptimizerVisualizer.svelte';
	import LogisticOutlierVisualizer from '#lib/components/widgets/LogisticOutlierVisualizer.svelte';
	import ParametricVsKnnVisualizer from '#lib/components/widgets/ParametricVsKnnVisualizer.svelte';
	import AttentionHeatmapVisualizer from '#lib/components/widgets/AttentionHeatmapVisualizer.svelte';
	import GridWorldQLearningVisualizer from '#lib/components/widgets/GridWorldQLearningVisualizer.svelte';
	import RlhfDpoComparisonVisualizer from '#lib/components/widgets/RlhfDpoComparisonVisualizer.svelte';
	import SearchHeuristicsVisualizer from '#lib/components/widgets/SearchHeuristicsVisualizer.svelte';
	import ArtificialNeuronVisualizer from '#lib/components/widgets/ArtificialNeuronVisualizer.svelte';
	import ArchitectureComparisonVisualizer from '#lib/components/widgets/ArchitectureComparisonVisualizer.svelte';
	import ModelEfficiencyVisualizer from '#lib/components/widgets/ModelEfficiencyVisualizer.svelte';
	import AutoencoderBottleneckVisualizer from '#lib/components/widgets/AutoencoderBottleneckVisualizer.svelte';
	import NeuroSymbolicVisualizer from '#lib/components/widgets/NeuroSymbolicVisualizer.svelte';
	import SpikingNeuronLifVisualizer from '#lib/components/widgets/SpikingNeuronLifVisualizer.svelte';
	import KMeansClusteringVisualizer from '#lib/components/widgets/KMeansClusteringVisualizer.svelte';

	interface LabItem {
		id: string;
		title: string;
		moduleLabel: string;
		lessonHref: string;
		component: Component;
	}

	const labs: LabItem[] = [
		{
			id: 'bias-variance',
			title: 'Bias-Variance & L2 Ridge',
			moduleLabel: 'Module 2',
			lessonHref: '/modules/module-02-basics/bias-variance-tradeoff',
			component: BiasVarianceVisualizer
		},
		{
			id: 'attention-kv',
			title: 'Attention & KV-Cache',
			moduleLabel: 'Module 7',
			lessonHref: '/modules/module-07-frontier-deep-learning/self-attention-kv-cache',
			component: AttentionHeatmapVisualizer
		},
		{
			id: 'rlhf-dpo',
			title: 'RLHF (PPO) vs. DPO',
			moduleLabel: 'Module 9',
			lessonHref: '/modules/module-09-hybrid-approaches/post-training-rlhf-vs-dpo',
			component: RlhfDpoComparisonVisualizer
		},
		{
			id: 'q-learning',
			title: 'GridWorld Q-Learning',
			moduleLabel: 'Module 8',
			lessonHref: '/modules/module-08-reinforcement-learning/mdp-bellman-equations',
			component: GridWorldQLearningVisualizer
		},
		{
			id: 'search-heuristics',
			title: 'A* vs. BFS Search',
			moduleLabel: 'Module 9',
			lessonHref: '/modules/module-09-hybrid-approaches/formal-reasoning-lean-math-physics',
			component: SearchHeuristicsVisualizer
		},
		{
			id: 'bayes-fallacy',
			title: 'Bayes Base Rate Fallacy',
			moduleLabel: 'Module 3',
			lessonHref: '/modules/module-03-statistical-ml/probability-bayes-theorem',
			component: BayesPopulationVisualizer
		},
		{
			id: 'gradient-descent',
			title: 'Gradient Descent vs. OLS',
			moduleLabel: 'Module 3',
			lessonHref: '/modules/module-03-statistical-ml/probabilistic-interpretations',
			component: RegressionOptimizerVisualizer
		},
		{
			id: 'logistic-outlier',
			title: 'Logistic vs. Linear Outliers',
			moduleLabel: 'Module 3',
			lessonHref: '/modules/module-03-statistical-ml/probabilistic-interpretations',
			component: LogisticOutlierVisualizer
		},
		{
			id: 'parametric-knn',
			title: 'Parametric vs. k-NN',
			moduleLabel: 'Module 4',
			lessonHref: '/modules/module-04-supervised-learning/instance-based-knn',
			component: ParametricVsKnnVisualizer
		},
		{
			id: 'structural-risk',
			title: 'Structural Risk Bound',
			moduleLabel: 'Module 2',
			lessonHref: '/modules/module-02-basics/evaluation-metrics',
			component: StructuralRiskVisualizer
		},
		{
			id: 'kfold-cv',
			title: 'K-Fold Cross-Validation',
			moduleLabel: 'Module 1',
			lessonHref: '/modules/module-01-introduction/ml-engineering-lifecycle',
			component: KFoldValidationVisualizer
		},
		{
			id: 'learning-paradigms',
			title: 'Supervised vs. Unsupervised',
			moduleLabel: 'Module 1',
			lessonHref: '/modules/module-01-introduction/learning-paradigms',
			component: LearningParadigmsVisualizer
		},
		{
			id: 'model-zoo',
			title: 'Model Zoo Explorer',
			moduleLabel: 'Module 1',
			lessonHref: '/modules/module-01-introduction/ai-ml-dl-taxonomy',
			component: ModelZooExplorer
		},
		{
			id: 'artificial-neuron',
			title: 'Artificial Neuron & Activations',
			moduleLabel: 'Module 6',
			lessonHref: '/modules/module-06-deep-learning-fundamentals/mlp-automatic-differentiation',
			component: ArtificialNeuronVisualizer
		},
		{
			id: 'spiking-lif',
			title: 'Spiking LIF Neuron',
			moduleLabel: 'Module 6',
			lessonHref: '/modules/module-06-deep-learning-fundamentals/mlp-automatic-differentiation',
			component: SpikingNeuronLifVisualizer
		},
		{
			id: 'bert-gpt-mask',
			title: 'Encoder vs. Decoder Masks',
			moduleLabel: 'Module 6',
			lessonHref: '/modules/module-06-deep-learning-fundamentals/spatial-temporal-architectures',
			component: ArchitectureComparisonVisualizer
		},
		{
			id: 'efficiency-memory',
			title: 'Attention vs. Flash vs. Mamba',
			moduleLabel: 'Module 7',
			lessonHref: '/modules/module-07-frontier-deep-learning/peft-lora-quantization',
			component: ModelEfficiencyVisualizer
		},
		{
			id: 'masked-autoencoder',
			title: 'Masked Autoencoder Bottleneck',
			moduleLabel: 'Module 9',
			lessonHref: '/modules/module-09-hybrid-approaches/self-supervised-representations',
			component: AutoencoderBottleneckVisualizer
		},
		{
			id: 'neuro-symbolic',
			title: 'Neuro-Symbolic Safety Guardrail',
			moduleLabel: 'Module 9',
			lessonHref: '/modules/module-09-hybrid-approaches/formal-reasoning-lean-math-physics',
			component: NeuroSymbolicVisualizer
		},
		{
			id: 'kmeans-clustering',
			title: 'K-Means++ & Voronoi Geometry',
			moduleLabel: 'Module 5',
			lessonHref: '/modules/module-05-unsupervised-learning/clustering-algorithms',
			component: KMeansClusteringVisualizer
		}
	];

	let activeId = $state(labs[0].id);
	let activeLab = $derived(labs.find((l) => l.id === activeId) ?? labs[0]);
	let ActiveComponent = $derived(activeLab.component);
</script>

<div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
	<div
		class="mb-6 flex flex-col gap-3 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-neutral-800"
	>
		<div>
			<div
				class="mb-2 inline-flex items-center space-x-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/60 dark:text-indigo-300"
			>
				<Sparkles class="h-3.5 w-3.5" />
				<span>{labs.length} Interactive Simulators</span>
			</div>
			<h1 class="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
				Interactive ML Labs
			</h1>
			<p class="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400">
				Experiment directly with mathematical models, optimization trajectories, and search
				algorithms.
			</p>
		</div>

		<a
			href={resolve('/modules/[moduleSlug]/[lessonSlug]', {
				moduleSlug: activeLab.lessonHref.split('/')[2],
				lessonSlug: activeLab.lessonHref.split('/')[3]
			})}
			class="inline-flex w-fit items-center space-x-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
		>
			<span>Read {activeLab.moduleLabel} Lesson</span>
			<ArrowRight class="h-3.5 w-3.5" />
		</a>
	</div>

	<!-- Mobile Simulator Dropdown -->
	<div class="mb-4 sm:hidden">
		<label
			for="mobile-lab-select"
			class="mb-1.5 block text-[11px] font-bold tracking-wider text-neutral-500 uppercase"
		>
			Select Simulator
		</label>
		<select
			id="mobile-lab-select"
			bind:value={activeId}
			class="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-xs font-semibold text-neutral-900 outline-none focus:border-indigo-500 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100"
		>
			{#each labs as lab (lab.id)}
				<option value={lab.id}>{lab.title} ({lab.moduleLabel})</option>
			{/each}
		</select>
	</div>

	<!-- Simulator Selector Grid (Tablet/Desktop) -->
	<div class="mb-4 hidden flex-wrap gap-2 sm:flex">
		{#each labs as lab (lab.id)}
			<button
				type="button"
				onclick={() => (activeId = lab.id)}
				class="rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all {activeId ===
				lab.id
					? 'border-indigo-500 bg-indigo-600 text-white shadow-sm'
					: 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700'}"
			>
				{lab.title}
			</button>
		{/each}
	</div>

	<!-- Active Simulator -->
	<ActiveComponent />
</div>
