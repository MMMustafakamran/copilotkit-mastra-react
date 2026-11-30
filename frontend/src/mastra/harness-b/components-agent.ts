// ADDED: the Components and surfaces pages give no Mastra agent. Their step 2 builds a TanStack BuiltInAgent; this
// stand-in is the smallest Mastra agent with the same system prompt, for a reader who already runs Mastra
// ("Already have CopilotKit running? Do step 3 only"). No tools, no extra prompt: the page shows no Mastra code
// that passes the run's tools and context entries (the render_ui guide) to the model.
import { Agent } from "@mastra/core/agent";
import { openai } from "@ai-sdk/openai";

export const componentsAgent = new Agent({
  id: "components-agent",
  name: "Components Agent",
  model: openai("gpt-6-luna"),
  instructions:
    "You are a helpful assistant. When a visual answer helps, render it with generative UI.",
});
