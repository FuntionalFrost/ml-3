import { defineSiteConfig } from 'yaxa-svelte/seo';

export const siteConfig = defineSiteConfig({
	name: 'ML Frontier',
	title: 'ML Frontier — Foundations to Frontier Machine Learning',
	description:
		'A modern, mathematically rigorous educational platform for machine learning, from statistical foundations to frontier generative AI and post-training alignment.',
	url: 'https://ml-frontier.dev',
	email: 'contact@ml-frontier.dev',
	project: {
		type: 'open-source',
		license: 'MIT',
		repositoryUrl: 'https://github.com/FuntionalFrost/ml-3',
		isAccessibleForFree: true,
		badge: 'MIT Open Source'
	},
	author: {
		name: 'ML Frontier Team',
		url: 'https://ml-frontier.dev',
		twitter: '@mlfrontier'
	},
	theme: {
		primaryColor: '#4f46e5',
		neutralColor: '#171717',
		defaultMode: 'system'
	},
	seo: {
		titleTemplate: '%s · ML Frontier',
		defaultOgImage: '/og-image.svg',
		twitterCard: 'summary_large_image',
		keywords: [
			'Machine Learning',
			'Deep Learning',
			'Mathematical Foundations',
			'Transformers',
			'Attention',
			'KV-Cache',
			'Reinforcement Learning',
			'DPO',
			'RLHF',
			'Svelte 5',
			'PyTorch'
		]
	},
	sitemap: {
		changefreq: 'weekly',
		priority: 0.8
	}
});
