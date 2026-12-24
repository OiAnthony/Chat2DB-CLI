import { defineConfig } from '@fumadocs/factory';
import { source } from './lib/source';

export default defineConfig({
  // the pages of your docs
  source,
  // what the agent can edit, relative to the root of the repository
  include: ['docs-site/content/docs', 'docs-site/components', 'docs-site/public'],
  // commands that have to pass
  checks: ['pnpm run types:check'],
});
