// ADDED: runtime for the Background Tasks page. The page says to connect the agent as in the quickstart
// and shows no runtime of its own; this is the quickstart's [[...slug]] runtime shape, with the agent
// embedded in-process through getLocalAgent (as the Shared State page says local agents must be).
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { getLocalAgent } from "@ag-ui/mastra";
import { mastra } from "@/mastra";

// CHANGED: the doc's backgroundAgentsAgent is registered as `backgroundTasksAgent` (src/mastra/harness-a.ts),
// because the showcase already registers a different agent under `backgroundAgentsAgent`. Served under the
// key the page's frontend asks for (agent="backgroundAgentsAgent").
const agent = getLocalAgent({ mastra, agentId: "backgroundTasksAgent", resourceId: "mastra-background-tasks" });
if (!agent) throw new Error("getLocalAgent returned null for backgroundTasksAgent");

const runtime = new CopilotRuntime({
  agents: { backgroundAgentsAgent: agent },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-background-tasks",
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
