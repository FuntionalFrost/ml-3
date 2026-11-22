import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { katexMarkdownPreprocess, escapeSvelteBraces } from '../src/lib/preprocess/katex';

describe('KaTeX Markdown Preprocessor', () => {
	const pre = katexMarkdownPreprocess();

	it('escapes curly braces for Svelte 5 templates', () => {
		expect(escapeSvelteBraces('<span>{a}</span>')).toBe('<span>{"{"}a{"}"}</span>');
	});

	it('renders display and inline math without leaving raw underscores', () => {
		const input = `
## Section
$$\\hat{\\theta}_{\\text{MLE}} = \\arg\\max_\\theta \\sum_{i=1}^N \\log P(x_i \\mid \\theta)$$

Inline $r_{\\text{accuracy}}(q, o) + \\lambda_{\\text{format}}$ end.
`;
		const { code } = pre.markup({ content: input, filename: 'lesson.svx' });
		expect(code).toContain('class="katex"');
		expect(code).not.toContain('katex-error');
		expect(code).not.toContain('<em>');
	});

	it('protects YAML frontmatter, <script> blocks, and fenced code blocks', () => {
		const input = `---
title: "$100 Test"
---

<script>
  const price = "$50 and $60";
</script>

\`\`\`bash
echo "$HOME"
\`\`\`

Math: $x^2 + y^2 = z^2$
`;
		const { code } = pre.markup({ content: input, filename: 'lesson.svx' });
		expect(code).toContain('title: "$100 Test"');
		expect(code).toContain('const price = "$50 and $60";');
		expect(code).toContain('echo "$HOME"');
		expect(code).toContain('class="katex"');
	});

	it('compiles all 31 lesson .svx files without KaTeX parse errors', () => {
		const baseDir = path.resolve('src/content/modules');
		for (const modDir of fs.readdirSync(baseDir)) {
			const modPath = path.join(baseDir, modDir);
			for (const file of fs.readdirSync(modPath)) {
				if (!file.endsWith('.svx')) continue;
				const full = path.join(modPath, file);
				const content = fs.readFileSync(full, 'utf8');
				const { code } = pre.markup({ content, filename: full });
				expect(code, `KaTeX error in ${file}`).not.toContain('katex-error');
				expect(code, `KaTeX #cc0000 parse error in ${file}`).not.toContain('#cc0000');
			}
		}
	});
});
