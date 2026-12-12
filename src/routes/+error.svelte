<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { Compass, FlaskConical, Home } from '@lucide/svelte';
</script>

<div
	class="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 text-center"
>
	<div
		class="mb-4 inline-flex items-center space-x-2 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1 text-xs font-semibold text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300"
	>
		<span>Error {page.status}</span>
	</div>

	<h1 class="text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl dark:text-white">
		{page.status === 404 ? 'Lesson or Route Not Found' : 'Something Went Wrong'}
	</h1>

	<p class="mt-3 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
		{page.status === 404
			? 'The requested module, lesson, or route does not exist in the curriculum.'
			: page.error?.message || 'An unexpected error occurred while rendering this page.'}
	</p>

	<div class="mt-8 flex flex-wrap items-center justify-center gap-3">
		<a
			href={resolve('/')}
			class="inline-flex items-center space-x-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
		>
			<Home class="h-4 w-4" />
			<span>Curriculum Home</span>
		</a>
		<a
			href={resolve('/labs')}
			class="inline-flex items-center space-x-2 rounded-xl border border-neutral-200 bg-white px-5 py-2.5 text-xs font-semibold text-neutral-700 transition-colors hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
		>
			<FlaskConical class="h-4 w-4 text-indigo-500" />
			<span>Interactive Labs</span>
		</a>
		<a
			href={resolve('/modules/[moduleSlug]/[lessonSlug]', {
				moduleSlug: 'module-01-introduction',
				lessonSlug: 'ai-ml-dl-taxonomy'
			})}
			class="inline-flex items-center space-x-2 rounded-xl border border-neutral-200 bg-white px-5 py-2.5 text-xs font-semibold text-neutral-700 transition-colors hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
		>
			<Compass class="h-4 w-4 text-emerald-500" />
			<span>Start Module 1</span>
		</a>
	</div>
</div>
