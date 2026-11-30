// CHANGED: docs.copilotkit.ai/mastra/generative-ui/components step 2, React tab ("app/api/copilotkit/[[...slug]]/route.ts"),
// verbatim, served at /api/copilotkit-components-tanstack. This is the page's own runtime: a TanStack BuiltInAgent,
// not a Mastra agent. Needs the page's step 1 packages (@tanstack/ai, @tanstack/ai-openai).
import { chat } from "@tanstack/ai";
import { openaiText } from "@tanstack/ai-openai";
import {
  BuiltInAgent,
  convertInputToTanStackAI,
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";

const agent = new BuiltInAgent({
  type: "tanstack",
  factory: ({ input, abortController }) => {
    const { messages, systemPrompts, tools } = convertInputToTanStackAI(input);
    return chat({
      adapter: openaiText("gpt-6-luna"),
      messages,
      systemPrompts: [
        "You are a helpful assistant. When a visual answer helps, render it with generative UI.",
        ...systemPrompts,
      ],
      tools,
      abortController,
    });
  },
});

const runtime = new CopilotRuntime({
  agents: { default: agent, "my-agent": agent }, // CHANGED: also under the quickstart agent id; the root layout's <CopilotKit agent="my-agent"> wraps these pages
  runner: new InMemoryAgentRunner(),
});

const handler = createCopilotRuntimeHandler({ runtime, basePath: "/api/copilotkit-components-tanstack" }); // CHANGED: basePath

export const GET = handler;
export const POST = handler;
