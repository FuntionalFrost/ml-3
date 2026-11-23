import type { ModuleMeta, LessonMeta } from '../types/curriculum.js';

export const CURRICULUM_MODULES: ModuleMeta[] = [
	{
		slug: 'module-01-introduction',
		number: 1,
		title: 'Introduction to Machine Learning',
		tagline: 'Foundations, Taxonomy & Paradigms',
		description:
			'Unpack the technical taxonomy of AI, ML, and Deep Learning, formalize learning paradigms, and study data governance.',
		iconName: 'Compass',
		accentColor: 'indigo',
		lessons: [
			{
				slug: 'ai-ml-dl-taxonomy',
				moduleSlug: 'module-01-introduction',
				title: 'AI vs. ML vs. DL Taxonomy & Inductive Bias',
				description:
					'No Free Lunch theorem, formal inductive bias, architectural priors (CNNs, Transformers, GNNs), and parametric vs. non-parametric hypothesis classes.',
				order: 1,
				estimatedMinutes: 35,
				difficulty: 'Foundational',
				tags: ['Taxonomy', 'Inductive Bias', 'No Free Lunch', 'Parametric Models']
			},
			{
				slug: 'learning-paradigms',
				moduleSlug: 'module-01-introduction',
				title: 'Problem Paradigms: Supervised to Hybrid',
				description:
					'Formal definitions of supervised, unsupervised, self-supervised, reinforcement, and hybrid regimes.',
				order: 2,
				estimatedMinutes: 25,
				difficulty: 'Foundational',
				tags: ['Supervised', 'Unsupervised', 'Reinforcement']
			},
			{
				slug: 'ml-engineering-lifecycle',
				moduleSlug: 'module-01-introduction',
				title: 'ML Lifecycle & Data Leakage',
				description:
					'Leakage vectors in preprocessing, temporal split integrity, and ethical considerations.',
				order: 3,
				estimatedMinutes: 25,
				difficulty: 'Foundational',
				tags: ['Data Leakage', 'Validation', 'Governance']
			}
		]
	},
	{
		slug: 'module-02-basics',
		number: 2,
		title: 'Machine Learning Basics',
		tagline: 'Preprocessing, Generalization & Metrics',
		description:
			'Master feature engineering, mathematical decomposition of generalization error, and evaluation curves.',
		iconName: 'Sliders',
		accentColor: 'sky',
		lessons: [
			{
				slug: 'feature-preprocessing',
				moduleSlug: 'module-02-basics',
				title: 'Preprocessing & Feature Engineering',
				description:
					'Standardization, MinMax scaling, robust statistics, imputation, and high-cardinality encodings.',
				order: 1,
				estimatedMinutes: 25,
				difficulty: 'Foundational',
				tags: ['Feature Scaling', 'Categorical Encoding', 'Imputation']
			},
			{
				slug: 'bias-variance-tradeoff',
				moduleSlug: 'module-02-basics',
				title: 'The Bias-Variance Tradeoff & Regularization',
				description:
					'Rigorous MSE decomposition derivation, under/overfitting kinematics, and L1 (Lasso) vs. L2 (Ridge) geometry.',
				order: 2,
				estimatedMinutes: 45,
				difficulty: 'Intermediate',
				tags: [
					'Bias-Variance',
					'L1/L2 Regularization',
					'Mathematical Proof',
					'Interactive Visualizer'
				],
				isFlagship: true
			},
			{
				slug: 'evaluation-metrics',
				moduleSlug: 'module-02-basics',
				title: 'Evaluation Metrics & Diagnostic Curves',
				description:
					'Confusion matrix mechanics, ROC-AUC integrals, Precision-Recall balance, Log-Loss, and calibration.',
				order: 3,
				estimatedMinutes: 30,
				difficulty: 'Intermediate',
				tags: ['ROC-AUC', 'Precision-Recall', 'Log-Loss', 'Calibration']
			}
		]
	},
	{
		slug: 'module-03-statistical-ml',
		number: 3,
		title: 'Statistical Machine Learning',
		tagline: 'Bayesian Inference & Likelihood',
		description:
			'Bridge frequentist and Bayesian views of parameter estimation, loss surfaces, and generative modeling.',
		iconName: 'Sigma',
		accentColor: 'emerald',
		lessons: [
			{
				slug: 'probability-bayes-theorem',
				moduleSlug: 'module-03-statistical-ml',
				title: "Probability Foundations & Bayes' Theorem",
				description:
					'Probability measures, joint/conditional spaces, Bayes theorem, conjugate priors, and Naive Bayes.',
				order: 1,
				estimatedMinutes: 30,
				difficulty: 'Intermediate',
				tags: ['Bayes Theorem', 'Conjugate Priors', 'Naive Bayes']
			},
			{
				slug: 'mle-vs-map-estimation',
				moduleSlug: 'module-03-statistical-ml',
				title: 'Parameter Estimation: MLE vs. MAP',
				description:
					'Likelihood maximization, log-likelihood concavity, score function, Fisher Information, and MAP estimation.',
				order: 2,
				estimatedMinutes: 35,
				difficulty: 'Intermediate',
				tags: ['MLE', 'MAP', 'Fisher Information']
			},
			{
				slug: 'probabilistic-interpretations',
				moduleSlug: 'module-03-statistical-ml',
				title: 'Probabilistic OLS & Logistic Regression',
				description:
					'Deriving OLS under Gaussian noise and Logistic Regression under Bernoulli likelihood.',
				order: 3,
				estimatedMinutes: 30,
				difficulty: 'Intermediate',
				tags: ['OLS', 'Logistic Regression', 'Maximum Likelihood']
			}
		]
	},
	{
		slug: 'module-04-supervised-learning',
		number: 4,
		title: 'Supervised Learning Techniques',
		tagline: 'Trees, Ensembles & Kernel Machines',
		description:
			'Examine non-linear decision boundaries, gradient boosted ensembles, and reproducing kernel Hilbert spaces.',
		iconName: 'GitBranch',
		accentColor: 'amber',
		lessons: [
			{
				slug: 'tree-ensembles-boosting',
				moduleSlug: 'module-04-supervised-learning',
				title: 'Tree Ensembles & Gradient Boosting',
				description:
					'CART splitting criteria, Bagging (Random Forest), and second-order gradient boosting (XGBoost, LightGBM, CatBoost).',
				order: 1,
				estimatedMinutes: 40,
				difficulty: 'Intermediate',
				tags: ['Decision Trees', 'Random Forests', 'XGBoost', 'LightGBM']
			},
			{
				slug: 'margin-classifiers-svm',
				moduleSlug: 'module-04-supervised-learning',
				title: 'Support Vector Machines & Kernel Methods',
				description:
					'Maximum margin hyperplanes, Karush-Kuhn-Tucker (KKT) conditions, dual formulations, and Mercer kernels.',
				order: 2,
				estimatedMinutes: 35,
				difficulty: 'Advanced',
				tags: ['SVM', 'KKT Conditions', 'Kernel Trick']
			},
			{
				slug: 'instance-based-knn',
				moduleSlug: 'module-04-supervised-learning',
				title: 'Instance-Based Learning & Metric Spaces',
				description:
					'k-NN asymptotic error bounds, Minkowski distances, KD-Trees, Ball-Trees, and dimensionality curse.',
				order: 3,
				estimatedMinutes: 25,
				difficulty: 'Foundational',
				tags: ['k-NN', 'Metric Spaces', 'Curse of Dimensionality']
			}
		]
	},
	{
		slug: 'module-05-unsupervised-learning',
		number: 5,
		title: 'Advanced Unsupervised Learning',
		tagline: 'Clustering, Manifolds & Density',
		description:
			'Discover latent representations through spectral geometry, non-linear manifold unrolling, and mixture models.',
		iconName: 'Layers',
		accentColor: 'violet',
		lessons: [
			{
				slug: 'clustering-algorithms',
				moduleSlug: 'module-05-unsupervised-learning',
				title: 'Clustering: K-Means++, Hierarchical & Density',
				description:
					'Voronoi tessellation, K-Means++ convergence proofs, Ward agglomeration, and DBSCAN/HDBSCAN.',
				order: 1,
				estimatedMinutes: 35,
				difficulty: 'Intermediate',
				tags: ['K-Means++', 'DBSCAN', 'HDBSCAN']
			},
			{
				slug: 'manifold-learning-projections',
				moduleSlug: 'module-05-unsupervised-learning',
				title: 'Manifolds & Projections: PCA, t-SNE, UMAP',
				description:
					'Spectral SVD decomposition in PCA, KL divergence optimization in t-SNE, and fuzzy simplicial sets in UMAP.',
				order: 2,
				estimatedMinutes: 40,
				difficulty: 'Advanced',
				tags: ['PCA', 't-SNE', 'UMAP', 'Spectral SVD']
			},
			{
				slug: 'density-estimation-anomaly',
				moduleSlug: 'module-05-unsupervised-learning',
				title: 'Density Estimation & Anomaly Detection',
				description:
					'Gaussian Mixture Models, Expectation-Maximization (EM), and Isolation Forests.',
				order: 3,
				estimatedMinutes: 30,
				difficulty: 'Advanced',
				tags: ['GMM', 'EM Algorithm', 'Isolation Forests']
			}
		]
	},
	{
		slug: 'module-06-deep-learning-fundamentals',
		number: 6,
		title: 'Deep Learning Fundamentals',
		tagline: 'Autodiff, Loss Surfaces & Backbones',
		description:
			'Understand vector-Jacobian products, non-convex optimization geometry, and canonical spatial/sequential networks.',
		iconName: 'Cpu',
		accentColor: 'rose',
		lessons: [
			{
				slug: 'mlp-automatic-differentiation',
				moduleSlug: 'module-06-deep-learning-fundamentals',
				title: 'MLPs & Reverse-Mode Autodiff',
				description:
					'Computational graphs, topological sorting, Vector-Jacobian Products (VJPs), and backprop derivation.',
				order: 1,
				estimatedMinutes: 35,
				difficulty: 'Intermediate',
				tags: ['MLP', 'Autodiff', 'Backpropagation', 'VJPs']
			},
			{
				slug: 'loss-landscapes-optimizers',
				moduleSlug: 'module-06-deep-learning-fundamentals',
				title: 'Loss Surfaces & Modern Optimizers',
				description:
					'SGD with momentum, RMSprop, AdamW (decoupled weight decay), and cosine warmup scheduling.',
				order: 2,
				estimatedMinutes: 35,
				difficulty: 'Advanced',
				tags: ['AdamW', 'Loss Landscapes', 'Weight Decay']
			},
			{
				slug: 'spatial-temporal-architectures',
				moduleSlug: 'module-06-deep-learning-fundamentals',
				title: 'Spatial & Temporal Architectures: CNNs to RNNs',
				description:
					'Convolution translation equivariance, ResNet identity mappings, ConvNeXt, and LSTM/GRU gating.',
				order: 3,
				estimatedMinutes: 35,
				difficulty: 'Intermediate',
				tags: ['ResNet', 'ConvNeXt', 'LSTM', 'GRU']
			}
		]
	},
	{
		slug: 'module-07-frontier-deep-learning',
		number: 7,
		title: 'Frontier Deep Learning & Generative AI',
		tagline: 'Transformers, KV-Cache & Flow Models',
		description:
			'Demystify state-of-the-art transformer mechanics, KV-cache dynamics, diffusion, and parameter-efficient tuning.',
		iconName: 'Sparkles',
		accentColor: 'purple',
		lessons: [
			{
				slug: 'self-attention-kv-cache',
				moduleSlug: 'module-07-frontier-deep-learning',
				title: 'Self-Attention & KV-Cache Dynamics',
				description:
					'Scaled Dot-Product attention, RoPE Givens rotations, FlashAttention memory kinematics, and inference KV-caching.',
				order: 1,
				estimatedMinutes: 50,
				difficulty: 'Frontier',
				tags: ['Transformers', 'KV-Cache', 'RoPE', 'Interactive Visualizer', 'Mathematical Proof'],
				isFlagship: true
			},
			{
				slug: 'llm-pretraining-scaling-laws',
				moduleSlug: 'module-07-frontier-deep-learning',
				title: 'LLM Pre-Training, Tokenization & Scaling Laws',
				description:
					'Byte-Pair Encoding (BPE), causal next-token prediction, context window extrapolation, Chinchilla compute-optimal scaling laws, and 3D parallelism.',
				order: 2,
				estimatedMinutes: 45,
				difficulty: 'Frontier',
				tags: ['Pre-Training', 'Tokenization', 'BPE', 'Scaling Laws', 'Context Window']
			},
			{
				slug: 'efficient-architectures-moe-mamba',
				moduleSlug: 'module-07-frontier-deep-learning',
				title: 'Efficient Architectures: MoE & State-Space Models',
				description:
					'Sparse Mixture of Experts (MoE routing, auxiliary loss) and Linear Attention / State-Space Models (Mamba).',
				order: 3,
				estimatedMinutes: 40,
				difficulty: 'Frontier',
				tags: ['MoE', 'Mamba', 'State-Space Models']
			},
			{
				slug: 'generative-diffusion-flow-matching',
				moduleSlug: 'module-07-frontier-deep-learning',
				title: 'Generative Models: Latent Diffusion & Flow Matching',
				description:
					'DDPM forward/reverse stochastic differential equations, classifier-free guidance, and Rectified Flow matching.',
				order: 4,
				estimatedMinutes: 45,
				difficulty: 'Frontier',
				tags: ['Diffusion', 'DDPM', 'Flow Matching']
			},
			{
				slug: 'peft-lora-quantization',
				moduleSlug: 'module-07-frontier-deep-learning',
				title: 'Model Adaptation: LoRA, QLoRA & Quantization',
				description:
					'Low-Rank Adaptation matrix factorization, NF4 numeric formats, AWQ activation preservation, and GGUF.',
				order: 5,
				estimatedMinutes: 35,
				difficulty: 'Frontier',
				tags: ['LoRA', 'QLoRA', 'Quantization', 'AWQ']
			}
		]
	},
	{
		slug: 'module-08-reinforcement-learning',
		number: 8,
		title: 'Reinforcement Learning',
		tagline: 'MDPs, Value Functions & Policy Gradients',
		description:
			'From formal Bellman equations to PPO clipped surrogates and modern test-time compute reinforcement learning.',
		iconName: 'Activity',
		accentColor: 'orange',
		lessons: [
			{
				slug: 'mdp-bellman-equations',
				moduleSlug: 'module-08-reinforcement-learning',
				title: 'Formal MDPs & Bellman Equations',
				description:
					'Markov Decision Processes, state-value V(s), action-value Q(s, a), Bellman expectation, and optimality operators.',
				order: 1,
				estimatedMinutes: 35,
				difficulty: 'Advanced',
				tags: ['MDP', 'Bellman Equation', 'Value Iteration']
			},
			{
				slug: 'dqn-ppo-sac',
				moduleSlug: 'module-08-reinforcement-learning',
				title: 'Deep Q-Networks, PPO & SAC',
				description:
					'DQN replay memory & target networks, PPO clipped surrogate objectives, and SAC maximum entropy exploration.',
				order: 2,
				estimatedMinutes: 45,
				difficulty: 'Advanced',
				tags: ['DQN', 'PPO', 'SAC', 'Policy Gradients']
			},
			{
				slug: 'frontier-rl-grpo-reasoning',
				moduleSlug: 'module-08-reinforcement-learning',
				title: 'Frontier RL: GRPO, Verifiable Rewards & Reasoning Models',
				description:
					'Test-time compute scaling, critic-free Group Relative Policy Optimization (GRPO), and RL with verifiable rewards (RLVR) for reasoning models.',
				order: 3,
				estimatedMinutes: 50,
				difficulty: 'Frontier',
				tags: ['GRPO', 'Reasoning Models', 'Verifiable Rewards', 'Post-Training', 'RLVR']
			}
		]
	},
	{
		slug: 'module-09-hybrid-approaches',
		number: 9,
		title: 'Hybrid & Multi-Paradigm Approaches',
		tagline: 'Self-Supervision, Post-Training & World Models',
		description:
			'Synthesize representation learning, alignment pipelines, latent world models, and active learning strategies.',
		iconName: 'Network',
		accentColor: 'teal',
		lessons: [
			{
				slug: 'self-supervised-representations',
				moduleSlug: 'module-09-hybrid-approaches',
				title: 'Representation Learning & Autoencoders (VAE, MAE, SimCLR)',
				description:
					'Manifold hypothesis, Denoising & Variational Autoencoders (ELBO derivation), Masked Autoencoders (MAE), InfoNCE contrastive learning, and linear probing.',
				order: 1,
				estimatedMinutes: 45,
				difficulty: 'Advanced',
				tags: ['Representation Learning', 'Autoencoders', 'VAE', 'MAE', 'SimCLR']
			},
			{
				slug: 'post-training-rlhf-vs-dpo',
				moduleSlug: 'module-09-hybrid-approaches',
				title: 'Post-Training Alignment: RLHF vs. DPO',
				description:
					'Full alignment lifecycle: SFT, Bradley-Terry reward modeling, PPO actor-critic loop, and Direct Preference Optimization.',
				order: 2,
				estimatedMinutes: 50,
				difficulty: 'Frontier',
				tags: ['RLHF', 'DPO', 'Preference Learning', 'Alignment', 'Interactive Visualizer'],
				isFlagship: true
			},
			{
				slug: 'world-models-latent-dynamics',
				moduleSlug: 'module-09-hybrid-approaches',
				title: 'World Models & Latent Dynamics',
				description:
					'Latent dynamics modeling (DreamerV3, MuZero) and intrinsic curiosity exploration in model-based RL.',
				order: 3,
				estimatedMinutes: 40,
				difficulty: 'Frontier',
				tags: ['World Models', 'DreamerV3', 'MuZero']
			},
			{
				slug: 'active-learning-uncertainty',
				moduleSlug: 'module-09-hybrid-approaches',
				title: 'Active Learning & Uncertainty Estimation',
				description:
					'Entropy sampling, Bayesian Neural Networks, Monte Carlo Dropout, and clustering for optimal annotation budgets.',
				order: 4,
				estimatedMinutes: 30,
				difficulty: 'Advanced',
				tags: ['Active Learning', 'Uncertainty', 'Bayesian NN']
			},
			{
				slug: 'formal-reasoning-lean-math-physics',
				moduleSlug: 'module-09-hybrid-approaches',
				title: 'Formal Reasoning: Lean 4, Math & Physics Problem Solving',
				description:
					'Neuro-symbolic theorem proving with Lean 4 tactics and MCTS, autoformalization, Process Reward Models, and Physics-Informed Neural Networks (PINNs).',
				order: 5,
				estimatedMinutes: 50,
				difficulty: 'Frontier',
				tags: ['Lean 4', 'Theorem Proving', 'Math Reasoning', 'Physics', 'PINNs', 'MCTS']
			}
		]
	}
];

export function getCurriculum(): ModuleMeta[] {
	return CURRICULUM_MODULES;
}

export function getAllLessons(): LessonMeta[] {
	return CURRICULUM_MODULES.flatMap((m) => m.lessons);
}

export function getModule(moduleSlug: string): ModuleMeta | undefined {
	return CURRICULUM_MODULES.find((m) => m.slug === moduleSlug);
}

export function getLesson(moduleSlug: string, lessonSlug: string): LessonMeta | undefined {
	const mod = getModule(moduleSlug);
	return mod?.lessons.find((l) => l.slug === lessonSlug);
}

export function getAdjacentLessons(
	moduleSlug: string,
	lessonSlug: string
): { prev?: LessonMeta; next?: LessonMeta } {
	const all = getAllLessons();
	const index = all.findIndex((l) => l.moduleSlug === moduleSlug && l.slug === lessonSlug);
	if (index === -1) return {};
	return {
		prev: index > 0 ? all[index - 1] : undefined,
		next: index < all.length - 1 ? all[index + 1] : undefined
	};
}

const widgetModules = import.meta.glob('/src/lib/components/widgets/*.svelte');

export function getCurriculumStats() {
	const modules = CURRICULUM_MODULES;
	const lessons = getAllLessons();
	const totalMinutes = lessons.reduce((acc, l) => acc + l.estimatedMinutes, 0);
	const flagshipCount = lessons.filter((l) => l.isFlagship).length;
	const totalSimulators = Object.keys(widgetModules).length;
	return {
		totalModules: modules.length,
		totalLessons: lessons.length,
		totalHours: Math.round(totalMinutes / 60),
		flagshipCount,
		totalSimulators
	};
}
