<script lang="ts">
	import katex from 'katex';

	let { tex, display = false }: { tex: string; display?: boolean } = $props();

	let html = $derived(
		katex.renderToString(tex, {
			displayMode: display,
			throwOnError: false
		})
	);
</script>

{#if display}
	<div class="my-3 overflow-x-auto text-center">
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html html}
	</div>
{:else}
	<span class="inline-block">
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html html}
	</span>
{/if}
