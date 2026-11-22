export type DifficultyLevel = 'Foundational' | 'Intermediate' | 'Advanced' | 'Frontier';

export interface LessonMeta {
	slug: string;
	moduleSlug: string;
	title: string;
	description: string;
	order: number;
	estimatedMinutes: number;
	difficulty: DifficultyLevel;
	tags: string[];
	isFlagship?: boolean;
}

export interface ModuleMeta {
	slug: string;
	number: number;
	title: string;
	tagline: string;
	description: string;
	iconName: string;
	accentColor: string;
	lessons: LessonMeta[];
}

export interface TableOfContentsItem {
	id: string;
	text: string;
	level: number;
}
