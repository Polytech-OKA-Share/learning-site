import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },

  integrations: [
    starlight({
      title: '無料学習ノート',

      customCss: ['katex/dist/katex.min.css'],

      locales: {
        root: {
          label: '日本語',
          lang: 'ja',
        },
      },

      sidebar: [
        {
          label: 'TOP',
          link: '/',
        },
        {
          label: '数学',
          items: [
            {
              label: '数学の目次',
              link: '/mathematics/',
            },
            {
              label: '座標幾何学',
              items: [
                {
                  label: '座標幾何学の目次',
                  link: '/mathematics/coordinate-geometry/',
                },
                {
                  label: '初等代数学',
                  items: [
                    {
                      label: '二次方程式',
                      link: '/mathematics/quadratic-equations/',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: '物理学',
          link: '/physics/',
        },
        {
          label: '哲学',
          link: '/philosophy/',
        },
      ],
    }),
  ],
});
