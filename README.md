# ML-3: Interactive Machine Learning & Frontier AI Curriculum

An interactive, static-rendered machine learning textbook and simulation laboratory built with **SvelteKit**, **Svelte 5**, **Tailwind CSS v4**, **mdsvex**, and **KaTeX**.

Live Site: <https://ml-3.pages.dev>
Repository: <https://github.com/FuntionalFrost/ml-3>

## Highlights

- **9 Curriculum Modules & 37 Lessons**: Structured progression from mathematical foundations, statistical learning (including Probabilistic Programming), and classical supervised/unsupervised methods to deep learning, NLP, Vision/Multimodal, Tool Calling, MoE/Mamba, Diffusion/Flow Matching, RL/GRPO, and formal/scientific ML (Lean 4, PINNs, Dimensional Analysis, Symbolic Regression).
- **20 Interactive Simulators & `/labs` Gallery**: Embedded visualizations and a dedicated `/labs` route for exploring concepts hands-on (bias–variance & Ridge regularization, SVMs, K-Means++, gradient descent/optimizers, attention, backprop/autodiff, RL, and more).
- **LaTeX Math & Code Experiences**: Build-time KaTeX math preprocessing via a custom `enforce: 'pre'` Vite plugin, paired with `yaxa-svelte` `<CodeBlock>`, `<CodeTabs>`, and `<CodeDiff>` components.
- **Static Deployment Ready**: Prerendered to static HTML/CSS/JS via `@sveltejs/adapter-static`.

## Tech Stack

- **Framework**: [SvelteKit 3](https://svelte.dev/docs/kit) & [Svelte 5](https://svelte.dev/) (Runes)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite` + `@tailwindcss/typography`) & [`yaxa-svelte`](https://github.com/)
- **Content & Math**: [`mdsvex`](https://mdsvex.pngwn.io/) (`1.0.1`) & [`katex`](https://katex.org/)
- **Icons**: [`@lucide/svelte`](https://lucide.dev/)
- **Testing & Quality**: [Vitest](https://vitest.dev/), `svelte-check`, ESLint, Prettier

## Getting Started

### Prerequisites

- **Node.js** (LTS)
- **pnpm**

### Install & Run Locally

```sh
pnpm install
pnpm dev
```

Open `http://localhost:5173` in your browser (or run `pnpm dev -- --open`).

## Scripts

| Command        | Description                                                               |
| -------------- | ------------------------------------------------------------------------- |
| `pnpm dev`     | Start the Vite development server                                         |
| `pnpm build`   | Build and prerender the static site into `build/`                         |
| `pnpm preview` | Preview the production build locally                                      |
| `pnpm test`    | Run Vitest unit tests (`tests/curriculum.test.ts`, `tests/katex.test.ts`) |
| `pnpm check`   | Run `svelte-kit sync` and `svelte-check` TypeScript/Svelte diagnostics    |
| `pnpm lint`    | Check formatting with Prettier and lint with ESLint                       |
| `pnpm format`  | Format files with Prettier                                                |

## Project Structure

```text
ml-3/
├── src/
│   ├── content/modules/        # 9 module directories containing 37 .svx lessons
│   ├── lib/
│   │   ├── components/
│   │   │   ├── layout/         # Header, Sidebar, TOC, navigation chrome
│   │   │   ├── mdsvex/         # Callout, CodeTabs, CodeDiff, lesson primitives
│   │   │   └── widgets/        # 20 interactive Svelte 5 simulator widgets
│   │   └── data/
│   │       └── curriculum.ts   # Module/lesson metadata and dynamic curriculum/simulator stats
│   └── routes/
│       ├── +page.svelte        # Landing page with curriculum overview & live stats
│       ├── labs/               # /labs interactive simulator gallery
│       └── modules/            # Lesson routes
├── static/                     # Static assets (e.g., og-image.svg)
├── tests/                      # Vitest tests for curriculum integrity & KaTeX preprocessing
└── vite.config.ts              # Vite + mdsvex + custom KaTeX pre-processor configuration
```

## License

Released under the [MIT License](./LICENSE).
