import type { PageLoad } from './$types';

export const prerender = true;

export const load: PageLoad = () => {
	return {
		title: 'Interactive ML Labs',
		description:
			'Hands-on interactive machine learning simulators: Bias-Variance, Attention KV-Cache, RLHF vs. DPO, Q-Learning, A* Search, Bayes Inference, K-Fold CV, and more.'
	};
};
