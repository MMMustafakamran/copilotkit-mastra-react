// docs.copilotkit.ai/mastra/generative-ui/a2ui/dynamic-schema, "Agent setup" > "Mastra in the same process":
// the page's `tools` block ("src/mastra/agents/index.ts", "in the Agent options") verbatim. The page says the demo
// agent gives itself generate_a2ui this way; the showcase demo used a different custom tool, so this agent is
// built from the page and the Dynamic Schema runtime serves it.
import { Agent } from "@mastra/core/agent";
import { openai } from "@ai-sdk/openai";
import { getA2UITools } from "@ag-ui/mastra/a2ui";

// ADDED: the Agent around the page's options block. id, name and instructions are the page's own
// (its "Mastra in a separate process" example: `instructions: "Call generate_a2ui for dashboard requests."`).
export const dashboardAgent = new Agent({
  id: "declarative-gen-ui",
  name: "Dashboard",
  model: openai("gpt-6-luna"),
  instructions: "Call generate_a2ui for dashboard requests.",
  tools: {
    generate_a2ui: getA2UITools({
      model: openai("gpt-6-luna"),
      defaultCatalogId: "declarative-gen-ui-catalog",
      recovery: { maxAttempts: 3 },
    }),
  },
});
