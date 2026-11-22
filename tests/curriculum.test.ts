import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
	CURRICULUM_MODULES,
	getAllLessons,
	getModule,
	getLesson,
	getAdjacentLessons,
	getCurriculumStats
} from '../src/lib/data/curriculum';

describe('Curriculum Data Integrity', () => {
	it('contains 9 modules and 31 lessons', () => {
		const stats = getCurriculumStats();
		expect(stats.totalModules).toBe(9);
		expect(stats.totalLessons).toBe(31);
		expect(CURRICULUM_MODULES).toHaveLength(9);
		expect(getAllLessons()).toHaveLength(31);
	});

	it('has a matching .svx file on disk for every registered lesson', () => {
		for (const lesson of getAllLessons()) {
			const filePath = path.resolve(
				'src/content/modules',
				lesson.moduleSlug,
				`${lesson.slug}.svx`
			);
			expect(fs.existsSync(filePath), `Missing .svx file: ${filePath}`).toBe(true);
		}
	});

	it('has unique lesson slugs within each module and valid lookup helpers', () => {
		for (const mod of CURRICULUM_MODULES) {
			expect(getModule(mod.slug)?.title).toBe(mod.title);
			const slugs = new Set(mod.lessons.map((l) => l.slug));
			expect(slugs.size).toBe(mod.lessons.length);

			for (const lesson of mod.lessons) {
				expect(getLesson(mod.slug, lesson.slug)?.title).toBe(lesson.title);
			}
		}
	});

	it('resolves adjacent prev/next pagination cleanly across module boundaries', () => {
		const first = getAdjacentLessons('module-01-introduction', 'ai-ml-dl-taxonomy');
		expect(first.prev).toBeUndefined();
		expect(first.next?.slug).toBe('learning-paradigms');

		const all = getAllLessons();
		const lastLesson = all[all.length - 1];
		const last = getAdjacentLessons(lastLesson.moduleSlug, lastLesson.slug);
		expect(last.prev).toBeDefined();
		expect(last.next).toBeUndefined();
	});
});
