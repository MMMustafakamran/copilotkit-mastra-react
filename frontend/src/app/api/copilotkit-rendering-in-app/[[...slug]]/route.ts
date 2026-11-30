// ADDED: runtime for the "Render agent state in your app" page. The page gives the frontend only;
// its agent (served as "default", since Canvas calls useAgent() with no agentId) is a stand-in with a
// working-memory schema for the canvas state, embedded through getLocalAgent as the Shared State page says.
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { getLocalAgent } from "@ag-ui/mastra";
import { mastra } from "@/mastra";

const agent = getLocalAgent({
  mastra,
  agentId: "canvasAgent", // ADDED: stand-in agent (src/mastra/harness-a.ts)
  resourceId: "mastra-rendering-in-app",
});
if (!agent) throw new Error("getLocalAgent returned null for canvasAgent");

const runtime = new CopilotRuntime({
  agents: {
    default: agent,
    "my-agent": agent, // CHANGED: also under the quickstart agent id; the root layout's <CopilotKit agent="my-agent"> wraps this page
  },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-rendering-in-app",
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
