import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import baseLinks from './plugins/base-links.mjs';
import headingIds from './plugins/heading-ids.mjs';
import mathCompounds from './plugins/math-compounds.mjs';
import mermaid from './plugins/mermaid.mjs';
import sidebar, { slugs } from './sidebar.mjs';

// The name of the GitHub repository. The site is served at https://<owner>.github.io/<repository>/.
const repository = 'arithmetic-tensor-curve-notes';
const title = 'Notes on the Arithmetic Tensor Curve';
const base = `/${repository}`;
const image = `https://callitanything.github.io${base}/og.png`;

export default defineConfig({
  site: 'https://callitanything.github.io',
  base,
  // English pages were first published under /en/.
  redirects: Object.fromEntries(slugs.map((s) => [`/en/${s}`, `${base}/${s && `${s}/`}`])),
  markdown: {
    remarkPlugins: [remarkMath, headingIds, mathCompounds, mermaid, [baseLinks, { base }]],
    rehypePlugins: [rehypeKatex],
  },
  integrations: [
    starlight({
      title,
      expressiveCode: { frames: false },
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: image } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: title } },
      ],
      locales: { root: { label: 'English', lang: 'en' }, ja: { label: '日本語', lang: 'ja' } },
      customCss: ['katex/dist/katex.min.css', './src/styles/site.css'],
      components: { Footer: './src/components/Footer.astro', PageTitle: './src/components/PageTitle.astro' },
      social: [{ icon: 'github', label: 'GitHub', href: `https://github.com/callitanything/${repository}` }],
      sidebar,
    }),
  ],
});
