// Doc: https://docs.copilotkit.ai/mastra/background-tasks, "Add the tool to your agent"
// (src/mastra/agents/index.ts on the page). Verbatim. Registered as `backgroundTasksAgent`
// (src/mastra/harness-a.ts) because the showcase's own `backgroundAgentsAgent` differs from the doc.
import { Agent } from "@mastra/core/agent";
import { openai } from "@ai-sdk/openai";
import { runDeepResearchTool } from "./background-research"; // CHANGED: doc "@/mastra/tools/background-research" -> the doc's verbatim copy

export const backgroundAgentsAgent = new Agent({
  id: "background-tasks", // CHANGED: doc id "background-agents" is already taken by the showcase agent in this one Mastra instance
  name: "Background Agents Agent",
  tools: { runDeepResearchTool },
  model: openai("gpt-6-luna"),
  instructions:
    "You are a research assistant that dispatches long-running work to the " +
    "background. When the user asks you to research a topic, call the " +
    "run_deep_research tool ONCE, then send a short message saying the work " +
    "is running in the background.",
});
