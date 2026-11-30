/**
 * One entry per tested doc page of https://docs.copilotkit.ai/mastra (React), in the order
 * the clips are numbered. docUrl, demoUrl and the filename are derived from project.config.ts.
 * The quickstart is defined here; the other pages live in pages-a.ts, pages-b.ts and pages-c.ts
 * (sidebar order: basics, generative UI, interactivity and agent capabilities).
 *
 * Showcase-demo pages are served at /demos/<demo id>; snippet-only pages at their own routes.
 *
 * Not registered: Intelligence, Backend and Deploy pages (out of scope), the standard-catalog
 * child component pages, and JSON Render / Hashbrown ("Not available for Mastra" on the page).
 */
import { definePages } from '../core/types';
import { PAGES_A } from './pages-a';
import { PAGES_B } from './pages-b';
import { PAGES_C } from './pages-c';

/** Registered but not recorded, with the reason printed on every run. */
export const SKIP_RECORDING: Record<string, string> = {};

export const PAGES = definePages([
  {
    id: 'quickstart', name: 'Quickstart', videoName: 'Quickstart',
    docPath: 'quickstart', route: '',
    ideFile: 'frontend/VERSIONS.md', startLine: 1, endLine: 11,
    extraTabs: [
      { filePath: 'backend/src/mastra/agents/index.ts', startLine: 1, endLine: 9 },
      { filePath: 'backend/src/mastra/index.ts', startLine: 1, endLine: 6 },
      { filePath: 'frontend/src/app/api/copilotkit-quickstart/[[...slug]]/route.ts', startLine: 1, endLine: 41 },
      { filePath: 'frontend/src/app/providers.tsx', startLine: 1, endLine: 12 },
      { filePath: 'frontend/src/app/layout.tsx', startLine: 1, endLine: 16 },
      { filePath: 'frontend/src/app/page.tsx', startLine: 1, endLine: 12 },
    ],
    prompt: 'What tools do you have access to?',
  },
  ...PAGES_A,
  ...PAGES_B,
  ...PAGES_C,
]);
