/**
 * Group C pages (shared state, human-in-the-loop, WebMCP, agent capabilities) of
 * https://docs.copilotkit.ai/mastra (React). Spread into PAGES in pages.config.ts.
 * Showcase demos at /demos/<id>; snippet-only pages at their own routes (agents: frontend/src/mastra/harness-a*).
 */
export const PAGES_C = [
  {
    id: 'shared-state', name: 'Shared State', videoName: 'SharedState',
    docPath: 'shared-state', route: 'demos/shared-state-read-write',
    ideFile: 'frontend/src/app/demos/shared-state-read-write/page.tsx', startLine: 1, endLine: 97,
    extraTabs: [
      { filePath: 'frontend/src/mastra/agents/index.ts', startLine: 277, endLine: 308 },
      { filePath: 'frontend/src/mastra/tools/shared-state-read-write.ts', startLine: 1, endLine: 41 },
      { filePath: 'frontend/src/app/demos/shared-state-read-write/notes-card.tsx', startLine: 1, endLine: 94 },
    ],
    prompt: 'Remember that I like hiking and add it to your notes.',
  },
  {
    id: 'rendering-in-app', name: 'Shared State - Render agent state in your app', videoName: 'RenderingInApp',
    docPath: 'shared-state/rendering-in-app', route: 'shared-state/rendering-in-app',
    ideFile: 'frontend/src/app/shared-state/rendering-in-app/components/Canvas.tsx', startLine: 1, endLine: 50,
    extraTabs: [
      { filePath: 'frontend/src/app/shared-state/rendering-in-app/page.tsx', startLine: 1, endLine: 42 },
      { filePath: 'frontend/src/mastra/harness-a/stand-ins.ts', startLine: 23, endLine: 42 },
    ],
    prompt: 'Add a task called "Write the launch post".',
  },
  {
    id: 'state-streaming', name: 'Shared State - State Streaming', videoName: 'StateStreaming',
    docPath: 'shared-state/streaming', route: 'demos/shared-state-streaming',
    ideFile: 'frontend/src/app/demos/shared-state-streaming/page.tsx', startLine: 1, endLine: 43,
    extraTabs: [{ filePath: 'frontend/src/mastra/agents/index.ts', startLine: 559, endLine: 584 }],
    prompt: 'Write a four-line poem about the sea.',
  },
  {
    id: 'agent-readonly', name: 'Shared State - Agent Read-Only Context', videoName: 'AgentReadonly',
    docPath: 'shared-state/agent-readonly', route: 'demos/readonly-state-agent-context',
    ideFile: 'frontend/src/app/demos/readonly-state-agent-context/page.tsx', startLine: 1, endLine: 74,
    extraTabs: [{ filePath: 'frontend/src/mastra/harness-a/colleagues-agent.ts', startLine: 1, endLine: 22 }],
    prompt: 'What is my name and my timezone?',
  },
  {
    id: 'human-in-the-loop', name: 'Human-in-the-loop - HITL Overview', videoName: 'HumanInTheLoop',
    docPath: 'human-in-the-loop', route: 'demos/hitl-in-chat',
    ideFile: 'frontend/src/app/demos/hitl-in-chat/page.tsx', startLine: 1, endLine: 77,
    extraTabs: [{ filePath: 'frontend/src/mastra/tools/interrupt.ts', startLine: 1, endLine: 121 }],
    prompt: 'Book an intro call with the sales team.',
  },
  {
    id: 'use-interrupt', name: 'Human-in-the-loop - Pausing the Agent for Input', videoName: 'UseInterrupt',
    docPath: 'human-in-the-loop/useInterrupt', route: 'demos/gen-ui-interrupt',
    ideFile: 'frontend/src/app/demos/gen-ui-interrupt/page.tsx', startLine: 1, endLine: 79,
    extraTabs: [
      { filePath: 'frontend/src/mastra/tools/interrupt.ts', startLine: 1, endLine: 121 },
      { filePath: 'frontend/src/mastra/agents/index.ts', startLine: 805, endLine: 827 },
    ],
    prompt: 'Book an intro call with the sales team.',
  },
  {
    id: 'headless-interrupts', name: 'Human-in-the-loop - Headless Interrupts', videoName: 'HeadlessInterrupts',
    docPath: 'human-in-the-loop/headless', route: 'demos/interrupt-headless',
    ideFile: 'frontend/src/app/demos/interrupt-headless/page.tsx', startLine: 1, endLine: 223,
    prompt: 'Book an intro call with the sales team to discuss pricing.',
  },
  {
    id: 'governed-actions', name: 'Human-in-the-loop - Governed Action Approval UI', videoName: 'GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: 'human-in-the-loop/governed-actions',
    ideFile: 'frontend/src/app/human-in-the-loop/governed-actions/governed.tsx', startLine: 1, endLine: 173,
    extraTabs: [
      { filePath: 'frontend/src/app/human-in-the-loop/governed-actions/page.tsx', startLine: 1, endLine: 15 },
      { filePath: 'frontend/src/mastra/harness-a/stand-ins.ts', startLine: 44, endLine: 87 },
      { filePath: 'frontend/src/app/human-in-the-loop/governed-actions/hitl/page.tsx', startLine: 1, endLine: 14 },
    ],
    prompt: 'Send an email to alex@example.com saying the report is ready.',
  },
  {
    id: 'webmcp', name: 'WebMCP', videoName: 'WebMCP',
    docPath: 'webmcp', route: 'webmcp',
    ideFile: 'frontend/src/app/webmcp/OrderSearch.tsx', startLine: 1, endLine: 35,
    extraTabs: [
      { filePath: 'frontend/src/app/webmcp/page.tsx', startLine: 1, endLine: 20 },
      { filePath: 'frontend/src/app/webmcp/core-only/webmcp.ts', startLine: 1, endLine: 28 },
    ],
    prompt: 'Search my shipped orders.',
  },
  {
    id: 'threads-import', name: 'Add to Existing Threads', videoName: 'ThreadsImport',
    docPath: 'threads-import', route: 'threads-import',
    ideFile: 'frontend/src/app/threads-import/import.sh', startLine: 1, endLine: 26,
    extraTabs: [
      { filePath: 'frontend/src/app/threads-import/agent-map.json', startLine: 1, endLine: 3 },
      { filePath: 'frontend/src/app/threads-import/page.tsx', startLine: 1, endLine: 25 },
    ],
    // Run import.sh first (needs a few saved conversations + the Intelligence key); the take then opens the drawer.
    prompt: 'What did we talk about earlier?',
  },
  {
    id: 'background-tasks', name: 'Background Tasks', videoName: 'BackgroundTasks',
    docPath: 'background-tasks', route: 'background-tasks',
    ideFile: 'frontend/src/app/background-tasks/page.tsx', startLine: 1, endLine: 16,
    extraTabs: [
      { filePath: 'frontend/src/app/background-tasks/activity-card.tsx', startLine: 1, endLine: 23 },
      { filePath: 'frontend/src/mastra/harness-a/background-research.ts', startLine: 1, endLine: 23 },
      { filePath: 'frontend/src/mastra/harness-a/background-agents-agent.ts', startLine: 1, endLine: 18 },
      { filePath: 'frontend/src/app/api/copilotkit-background-tasks/[[...slug]]/route.ts', startLine: 1, endLine: 29 },
    ],
    prompt: 'Kick off deep research on the current landscape of AI agent frameworks.',
    timeouts: { replyStartMs: 120_000, replyStreamMs: 120_000 },
  },
  {
    id: 'subagents', name: 'Sub-agents', videoName: 'Subagents',
    docPath: 'multi-agent/subagents', route: 'demos/subagents',
    ideFile: 'frontend/src/mastra/tools/subagents.ts', startLine: 1, endLine: 213,
    extraTabs: [
      { filePath: 'frontend/src/mastra/agents/index.ts', startLine: 602, endLine: 637 },
      { filePath: 'frontend/src/app/demos/subagents/delegation-log.tsx', startLine: 1, endLine: 176 },
    ],
    prompt: 'Write a short paragraph about why the sky is blue.',
    timeouts: { replyStartMs: 180_000, replyStreamMs: 240_000 },
  },
];
