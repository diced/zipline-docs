import { defineConfig } from 'fumadocs-mdx/config';
import { remarkSteps } from 'fumadocs-core/mdx-plugins';
import { variablesTextmateGrammar } from '@/lib/textmate/zipline-vars';
import { caddyTextmateGrammar } from '@/lib/textmate/caddyfile';

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkSteps],
    rehypeCodeOptions: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      langs: [variablesTextmateGrammar, caddyTextmateGrammar],
      inline: 'tailing-curly-colon',
    },
  },
});
