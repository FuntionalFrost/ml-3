import { error } from '@sveltejs/kit';
import { getLesson, getModule, getAdjacentLessons, getAllLessons } from '#lib/data/curriculum.js';
import { siteConfig } from '#lib/config/site.js';
import { generateArticleSchema, generateBreadcrumbSchema } from 'yaxa-svelte/seo';
import type { LessonMeta } from '#lib/types/curriculum.js';
import type { EntryGenerator, PageLoad } from './$types';

const contentModules = import.meta.glob('/src/content/modules/*/*.svx');

export const entries: EntryGenerator = () => {
	return getAllLessons().map((l: LessonMeta) => ({
		moduleSlug: l.moduleSlug,
		lessonSlug: l.slug
	}));
};

export const load: PageLoad = async ({ params }) => {
	const { moduleSlug, lessonSlug } = params;
	const lessonMeta = getLesson(moduleSlug, lessonSlug);
	const moduleMeta = getModule(moduleSlug);

	if (!lessonMeta || !moduleMeta) {
		throw error(404, 'Lesson not found in curriculum');
	}

	const contentPath = `/src/content/modules/${moduleSlug}/${lessonSlug}.svx`;
	const loader = contentModules[contentPath];

	if (!loader) {
		throw error(404, `Lesson content file not found: ${contentPath}`);
	}

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const mod = (await loader()) as any;
	const adjacent = getAdjacentLessons(moduleSlug, lessonSlug);

	const lessonUrl = `${siteConfig.url}/modules/${moduleSlug}/${lessonSlug}`;

	return {
		moduleSlug,
		lessonSlug,
		lesson: lessonMeta,
		module: moduleMeta,
		prev: adjacent.prev,
		next: adjacent.next,
		component: mod.default,
		title: `${lessonMeta.title} — Module ${moduleMeta.number}`,
		description: lessonMeta.description,
		seo: {
			title: `${lessonMeta.title} — Module ${moduleMeta.number}`,
			description: lessonMeta.description,
			keywords: lessonMeta.tags,
			schema: [
				generateArticleSchema(siteConfig, {
					title: lessonMeta.title,
					description: lessonMeta.description,
					url: lessonUrl,
					datePublished: '2026-01-01',
					authorName: siteConfig.author?.name || 'ML Frontier Team'
				}),
				generateBreadcrumbSchema(siteConfig, [
					{ name: 'Home', url: siteConfig.url },
					{
						name: `Module ${moduleMeta.number}: ${moduleMeta.title}`,
						url: `${siteConfig.url}/modules/${moduleSlug}/${lessonSlug}`
					},
					{ name: lessonMeta.title, url: lessonUrl }
				])
			]
		}
	};
};
