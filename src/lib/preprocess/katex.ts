import katex from 'katex';
import type { Plugin } from 'vite';

/**
 * Escapes curly braces in HTML strings so Svelte 5 does not treat them
 * as JavaScript template interpolation expressions.
 */
export function escapeSvelteBraces(html: string): string {
	return html.replace(/[{}]/g, (ch) => (ch === '{' ? '{"{"}' : '{"}"}'));
}

/**
 * Custom Svelte preprocessor that parses display math ($$...$$) and inline math ($...$)
 * in .svx and .md files, converts them to KaTeX HTML, and escapes curly braces.
 */
export function katexMarkdownPreprocess() {
	return {
		markup({ content, filename }: { content: string; filename?: string }) {
			if (!filename || (!filename.endsWith('.svx') && !filename.endsWith('.md'))) {
				return { code: content };
			}

			const codeBlocks: string[] = [];

			// Protect YAML frontmatter
			let protectedContent = content.replace(/^---\r?\n[\s\S]*?\r?\n---/, (match) => {
				const placeholder = `__CODE_BLOCK_${codeBlocks.length}__`;
				codeBlocks.push(match);
				return placeholder;
			});

			// Protect <script> and <style> blocks
			protectedContent = protectedContent.replace(
				/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>)/g,
				(match) => {
					const placeholder = `__CODE_BLOCK_${codeBlocks.length}__`;
					codeBlocks.push(match);
					return placeholder;
				}
			);

			// Protect fenced code blocks ``` ... ```
			protectedContent = protectedContent.replace(/(```[\s\S]*?```)/g, (match) => {
				const placeholder = `__CODE_BLOCK_${codeBlocks.length}__`;
				codeBlocks.push(match);
				return placeholder;
			});

			// Protect inline code ` ... `
			protectedContent = protectedContent.replace(/(`[^`\n]+?`)/g, (match) => {
				const placeholder = `__CODE_BLOCK_${codeBlocks.length}__`;
				codeBlocks.push(match);
				return placeholder;
			});

			// Protect Svelte component opening/closing tags <Callout ...> or <Component ... />
			protectedContent = protectedContent.replace(
				/(<[A-Z][a-zA-Z0-9]*[^>]*>|<\/[A-Z][a-zA-Z0-9]*>)/g,
				(match) => {
					const placeholder = `__CODE_BLOCK_${codeBlocks.length}__`;
					codeBlocks.push(match);
					return placeholder;
				}
			);

			// Render display math $$ ... $$
			protectedContent = protectedContent.replace(/\$\$([\s\S]+?)\$\$/g, (_, math) => {
				try {
					const html = katex.renderToString(math.trim(), {
						displayMode: true,
						throwOnError: false,
						output: 'html'
					});
					return escapeSvelteBraces(html);
				} catch (e: unknown) {
					const msg = e instanceof Error ? e.message : String(e);
					return `<pre class="katex-error">${msg}</pre>`;
				}
			});

			// Render inline math $ ... $
			protectedContent = protectedContent.replace(/(?<!\\)\$([^$\n]+?)\$/g, (_, math) => {
				try {
					const html = katex.renderToString(math.trim(), {
						displayMode: false,
						throwOnError: false,
						output: 'html'
					});
					return escapeSvelteBraces(html);
				} catch (e: unknown) {
					const msg = e instanceof Error ? e.message : String(e);
					return `<code class="katex-error">${msg}</code>`;
				}
			});

			// Restore code blocks and protected tags
			const restored = protectedContent.replace(/__CODE_BLOCK_(\d+)__/g, (_, id) => {
				return codeBlocks[parseInt(id, 10)];
			});

			return { code: restored };
		}
	};
}

/**
 * Vite pre-plugin that renders KaTeX math in .svx/.md files before mdsvex@1.0+
 * parses Markdown underscores/asterisks.
 */
export function katexVitePlugin(): Plugin {
	const preprocessor = katexMarkdownPreprocess();
	return {
		name: 'katex-markdown-pre',
		enforce: 'pre',
		transform(code: string, id: string) {
			const cleanId = id.split('?')[0];
			if (!cleanId.endsWith('.svx') && !cleanId.endsWith('.md')) {
				return null;
			}
			const result = preprocessor.markup({ content: code, filename: cleanId });
			return { code: result.code, map: null };
		}
	};
}
