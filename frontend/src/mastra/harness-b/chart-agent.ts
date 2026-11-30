// From docs.copilotkit.ai/mastra/generative-ui/tool-based ("src/mastra/agents/chart-agent.ts", both snippets of that file).
// CHANGED: kept under src/mastra/harness-b/ (the showcase owns src/mastra/agents/); SYSTEM_PROMPT is placed above the
// agent because the agent reads it at module load (the page prints the agent first and the prompt in a later step).
import { Agent } from "@mastra/core/agent";
import { openai } from "@ai-sdk/openai";

const SYSTEM_PROMPT = `You are a data visualization assistant.

When the user asks for a chart, call the frontend \`render_bar_chart\` tool
with a concise title and a \`data\` array of \`{label, value}\` items.

Keep chat responses brief and let the chart do the talking.`;

// `render_bar_chart` is intentionally NOT declared here. It is a
// frontend-only tool registered via `useComponent`, and the adapter
// forwards it as a client tool on every run.
export const chartAgent = new Agent({
  id: "chart-agent",
  name: "Chart Agent",
  model: openai("gpt-6-luna"),
  instructions: SYSTEM_PROMPT,
});
