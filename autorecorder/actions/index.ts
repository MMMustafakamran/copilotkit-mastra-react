/**
 * Page id -> action. Pages not listed run the standard prompt-and-reply take.
 * Mastra + React. Only working pages are filmed; a take that fails is not delivered.
 */
import { type ActionContext, type PageActionHandler, type PageRecordConfig } from '../core/types';
import { runStandardAction } from '../core/actions';
import { type Page } from 'playwright';

import { waitForPageReady } from '../core/page-ready';
import {
  runA2uiDynamicAction,
  runAgentTriggerAction,
  runDocumentStreamAction,
  runGenuiAction,
  runHeadlessThreadsAction,
  runKeyboardSendAction,
  runOpenGenUiAction,
  runPromptOrError,
  runThreadsDrawerAction,
  runVoiceMicAction,
  SCRIPTED,
} from './mastra.actions';

/** Keys are page ids from `config/pages.config.ts`. Doctor flags any orphans. */
export const ACTION_MAP: Record<string, PageActionHandler> = {
  voice: runVoiceMicAction, // spoken through the fake mic (fakeMicWav)
  // generative UI pages (answer with a surface, maybe no assistant text)
  components: runKeyboardSendAction,
  'components-surfaces': runKeyboardSendAction,
  'components-catalogs': runKeyboardSendAction,
  'components-state-actions': runGenuiAction,
  'components-standard-catalog': runKeyboardSendAction,
  'components-theming': runKeyboardSendAction,
  'components-transports': runKeyboardSendAction,
  'components-markdown-mode': runKeyboardSendAction,
  'components-from-a2ui': runKeyboardSendAction,
  'a2ui-dynamic': runA2uiDynamicAction,
  'a2ui-advanced': runA2uiDynamicAction,
  'a2ui-fixed': runPromptOrError,
  a2ui: runPromptOrError,
  'a2ui-styling': runPromptOrError,
  'mcp-apps': runPromptOrError,
  'tool-based': runPromptOrError,
  'open-generative-ui': runOpenGenUiAction,
  'open-generative-ui-advanced': runOpenGenUiAction,
  'state-streaming': runDocumentStreamAction,
  'state-rendering': runDocumentStreamAction,
  // threads pages (they need a valid Intelligence key)
  'threads-drawer': runThreadsDrawerAction,
  'headless-threads': runHeadlessThreadsAction,
  'headless-ui': runKeyboardSendAction,
  'programmatic-control': runAgentTriggerAction,
  // The slot markers' copy badges are <button>s labelled "Input.SendButton", which the shared
  // chatSubmit selector (button:has-text("Send")) would match: send with the keyboard instead.
  slots: runKeyboardSendAction,
  // Scripted takes (multimodal attach) override the entries above.
  ...SCRIPTED,
};

export async function executePageAction(
  page: Page,
  config: PageRecordConfig,
  rootPath: string,
  ctx: ActionContext,
): Promise<void> {
  if (!config.docOnly) await waitForPageReady(page, { label: config.id });

  const handler = ACTION_MAP[config.id] ?? runStandardAction;
  await handler(page, config, rootPath, ctx);
}
