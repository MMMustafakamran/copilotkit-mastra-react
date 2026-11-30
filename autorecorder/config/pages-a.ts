/**
 * Group A pages (prebuilt components, look and feel, multimodal, voice, reasoning, threads,
 * frontend tools) of https://docs.copilotkit.ai/mastra (React). Spread into PAGES in pages.config.ts.
 * Pages with a showcase demo run on /demos/<id>; the others on their own routes under frontend/src/app/.
 * Mastra agents of the routes without a showcase demo: frontend/src/mastra/harness-a.ts.
 */
export const PAGES_A = [
  {
    id: 'prebuilt-chat', name: 'Prebuilt Components - CopilotChat', videoName: 'PrebuiltChat',
    docPath: 'prebuilt-components/chat', route: 'demos/agentic-chat',
    ideFile: 'frontend/src/app/demos/agentic-chat/page.tsx', startLine: 1, endLine: 24,
    prompt: 'Tell me a short joke about developers.',
  },
  {
    id: 'prebuilt-sidebar', name: 'Prebuilt Components - CopilotSidebar', videoName: 'PrebuiltSidebar',
    docPath: 'prebuilt-components/sidebar', route: 'demos/prebuilt-sidebar',
    ideFile: 'frontend/src/app/demos/prebuilt-sidebar/page.tsx', startLine: 1, endLine: 20,
    prompt: 'Say hi!',
  },
  {
    id: 'prebuilt-popup', name: 'Prebuilt Components - CopilotPopup', videoName: 'PrebuiltPopup',
    docPath: 'prebuilt-components/popup', route: 'demos/prebuilt-popup',
    ideFile: 'frontend/src/app/demos/prebuilt-popup/page.tsx', startLine: 1, endLine: 24,
    prompt: 'Say hi from the popup!',
  },
  {
    id: 'chat-controls', name: 'Prebuilt Components - Open, close, and feedback', videoName: 'ChatControls',
    docPath: 'prebuilt-components/chat-controls', route: 'prebuilt-components/chat-controls/feedback',
    ideFile: 'frontend/src/app/prebuilt-components/chat-controls/feedback/page.tsx', startLine: 1, endLine: 33,
    extraTabs: [
      { filePath: 'frontend/src/app/prebuilt-components/chat-controls/open-state/page.tsx', startLine: 1, endLine: 20 },
      { filePath: 'frontend/src/app/prebuilt-components/chat-controls/programmatic/page.tsx', startLine: 1, endLine: 40 },
    ],
    prompt: 'Give me a link to the React docs and a short heading.',
  },
  {
    id: 'programmatic-control', name: 'Programmatic Control', videoName: 'ProgrammaticControl',
    docPath: 'programmatic-control', route: 'programmatic-control',
    ideFile: 'frontend/src/app/agent-trigger.tsx', startLine: 1, endLine: 38,
    extraTabs: [
      { filePath: 'frontend/src/app/programmatic-control/page.tsx', startLine: 1, endLine: 21 },
      { filePath: 'frontend/src/app/demos/interrupt-headless/page.tsx', startLine: 17, endLine: 98 },
    ],
    // No chat composer on this page: the take clicks "Run agent" (the doc's own message is sent).
    prompt: 'Summarize the latest sales data',
  },
  {
    id: 'css', name: 'Custom Look and Feel - CSS Customization', videoName: 'CSS',
    docPath: 'custom-look-and-feel/css', route: 'demos/chat-customization-css',
    ideFile: 'frontend/src/app/demos/chat-customization-css/page.tsx', startLine: 1, endLine: 30,
    extraTabs: [{ filePath: 'frontend/src/app/demos/chat-customization-css/theme.css', startLine: 1, endLine: 60 }],
    prompt: 'Hi! In one sentence, what can you do?',
  },
  {
    id: 'slots', name: 'Custom Look and Feel - Slots', videoName: 'Slots',
    docPath: 'custom-look-and-feel/slots', route: 'demos/chat-slots',
    ideFile: 'frontend/src/app/demos/chat-slots/page.tsx', startLine: 1, endLine: 112,
    extraTabs: [{ filePath: 'frontend/src/app/demos/chat-slots/slot-overrides.snippet.tsx', startLine: 14, endLine: 45 }],
    prompt: 'Write a two-line poem about AI.',
  },
  {
    id: 'markdown', name: 'Custom Look and Feel - Markdown Rendering', videoName: 'Markdown',
    docPath: 'custom-look-and-feel/markdown', route: 'custom-look-and-feel/markdown/tags',
    ideFile: 'frontend/src/app/custom-look-and-feel/markdown/tags/page.tsx', startLine: 1, endLine: 39,
    extraTabs: [
      { filePath: 'frontend/src/app/custom-look-and-feel/markdown/classname/page.tsx', startLine: 1, endLine: 13 },
      { filePath: 'frontend/src/app/custom-look-and-feel/markdown/replace/page.tsx', startLine: 1, endLine: 15 },
    ],
    prompt: 'Reply with a markdown h2 heading and a link to https://react.dev',
  },
  {
    id: 'headless-ui', name: 'Custom Look and Feel - Headless UI', videoName: 'HeadlessUI',
    docPath: 'custom-look-and-feel/headless-ui', route: 'demos/headless-complete',
    ideFile: 'frontend/src/app/demos/headless-complete/chat/message-list.tsx', startLine: 1, endLine: 97,
    extraTabs: [
      { filePath: 'frontend/src/app/demos/headless-complete/page.tsx', startLine: 1, endLine: 49 },
      { filePath: 'frontend/src/app/demos/headless-simple/chat.tsx', startLine: 1, endLine: 117 },
    ],
    prompt: 'What is the weather in Tokyo?',
  },
  {
    id: 'reasoning-messages', name: 'Custom Look and Feel - Reasoning Messages', videoName: 'ReasoningMessages',
    docPath: 'custom-look-and-feel/reasoning-messages', route: 'demos/reasoning-custom',
    ideFile: 'frontend/src/app/demos/reasoning-custom/page.tsx', startLine: 1, endLine: 52,
    extraTabs: [
      { filePath: 'frontend/src/app/demos/reasoning-custom/reasoning-block.tsx', startLine: 1, endLine: 46 },
      { filePath: 'frontend/src/app/demos/reasoning-default/page.tsx', startLine: 1, endLine: 37 },
    ],
    prompt: 'What is 17 times 23? Think step by step.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'multimodal', name: 'Multimodal Attachments', videoName: 'Multimodal',
    docPath: 'multimodal-attachments', route: 'multimodal-attachments',
    ideFile: 'frontend/src/app/multimodal-attachments/page.tsx', startLine: 1, endLine: 13,
    prompt: 'What kinds of files can you read?',
  },
  {
    id: 'voice', name: 'Voice', videoName: 'Voice',
    docPath: 'voice', route: 'demos/voice',
    ideFile: 'frontend/src/app/demos/voice/page.tsx', startLine: 1, endLine: 26,
    extraTabs: [
      { filePath: 'frontend/src/app/api/copilotkit-voice/[[...slug]]/route.ts', startLine: 1, endLine: 73 },
      { filePath: 'frontend/src/app/demos/voice/sample-audio-button.tsx', startLine: 1, endLine: 44 },
    ],
    // Spoken through the mic, not typed: assets/voice-prompt.wav is the take's fake mic.
    prompt: 'What is the weather in Tokyo?',
    fakeMicWav: 'assets/voice-prompt.wav',
    timeouts: { replyStartMs: 120_000, replyStreamMs: 90_000 },
  },
  {
    id: 'reasoning', name: 'Reasoning', videoName: 'Reasoning',
    docPath: 'generative-ui/reasoning', route: 'demos/reasoning-default',
    ideFile: 'frontend/src/app/demos/reasoning-default/page.tsx', startLine: 1, endLine: 37,
    extraTabs: [{ filePath: 'frontend/src/app/demos/reasoning-custom/page.tsx', startLine: 1, endLine: 52 }],
    prompt: 'What is 17 times 23? Think step by step.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'threads-drawer', name: 'Threads Drawer', videoName: 'ThreadsDrawer',
    docPath: 'prebuilt-components/copilot-threads-drawer', route: 'prebuilt-components/copilot-threads-drawer',
    ideFile: 'frontend/src/app/prebuilt-components/copilot-threads-drawer/page.tsx', startLine: 1, endLine: 22,
    extraTabs: [{ filePath: 'frontend/src/app/api/copilotkit-threads-drawer/[[...slug]]/route.ts', startLine: 1, endLine: 44 }],
    prompt: 'Say hi in five words.',
  },
  {
    id: 'headless-threads', name: 'Headless Threads', videoName: 'HeadlessThreads',
    docPath: 'headless-threads', route: 'headless-threads',
    ideFile: 'frontend/src/app/api/copilotkit-headless-threads/[[...slug]]/route.ts', startLine: 1, endLine: 50,
    extraTabs: [
      { filePath: 'frontend/src/app/headless-threads/ThreadSidebar.tsx', startLine: 1, endLine: 38 },
      { filePath: 'frontend/src/app/headless-threads/App.tsx', startLine: 1, endLine: 17 },
      { filePath: 'frontend/src/app/headless-threads/page.tsx', startLine: 1, endLine: 14 },
    ],
    prompt: 'Say hi in five words.',
  },
  {
    id: 'frontend-tools', name: 'Frontend Tools', videoName: 'FrontendTools',
    docPath: 'frontend-tools', route: 'demos/frontend-tools',
    ideFile: 'frontend/src/app/demos/frontend-tools/page.tsx', startLine: 1, endLine: 50,
    extraTabs: [{ filePath: 'frontend/src/mastra/harness-b/chart-agent.ts', startLine: 1, endLine: 22 }],
    prompt: 'Change the background to a blue gradient.',
  },
];
