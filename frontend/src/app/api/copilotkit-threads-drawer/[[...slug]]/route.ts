// ADDED: runtime for the Threads Drawer page. The page's samples point at runtimeUrl="/api/copilotkit"
// and show no runtime; the page only says threads need CopilotKit Intelligence. This is the quickstart
// runtime (src/app/api/copilotkit-quickstart) with the same Intelligence options.
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { getLocalAgent } from "@ag-ui/mastra";
import { mastra } from "@/mastra";

// CHANGED: the page's <CopilotKitProvider> has no agentId, so the drawer and the chat resolve "default"
// (the page says so under "Which agent's threads the drawer shows"); the stand-in agent is served under that id.
const agent = getLocalAgent({
  mastra,
  agentId: "threadsAgent", // CHANGED: harness stand-in for the reader's agent (src/mastra/harness-a.ts)
  resourceId: "mastra-threads-drawer",
});
if (!agent) throw new Error("getLocalAgent returned null for threadsAgent");

const runtime = new CopilotRuntime({
  agents: {
    default: agent,
    "my-agent": agent, // CHANGED: also under the quickstart agent id; the root layout's <CopilotKit agent="my-agent"> wraps this page
  },
  intelligence: new CopilotKitIntelligence({
    apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
  }),
  // Threads are per-user. Without this, every visitor shares one history.
  identifyUser: (request) => ({
    id: request.headers.get("x-user-id") ?? "anonymous",
    name: request.headers.get("x-user-name") ?? "Anonymous",
  }),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-threads-drawer", // CHANGED: own path (doc: "/api/copilotkit")
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
