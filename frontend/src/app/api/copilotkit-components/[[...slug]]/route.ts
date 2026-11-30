// CHANGED: docs.copilotkit.ai/mastra/generative-ui/components step 2 ("app/api/copilotkit/[[...slug]]/route.ts"),
// served at /api/copilotkit-components so the catalogs of the Components pages never reach the other routes.
// Shared by every Components and surfaces page (catalogs, surfaces, state and actions, standard catalog, theming,
// markdown mode, adopt from A2UI). The page's own TanStack version is kept verbatim at /api/copilotkit-components-tanstack.
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { getLocalAgent } from "@ag-ui/mastra"; // ADDED: Mastra bridge (the page only shows BuiltInAgent)
import { mastra } from "@/mastra"; // ADDED: see above

// ADDED: the page builds `agent` with a TanStack BuiltInAgent and gives no Mastra version; this is the
// componentsAgent stand-in (src/mastra/harness-b/components-agent.ts), same prompt.
const agent = getLocalAgent({
  mastra,
  agentId: "componentsAgent",
  resourceId: "mastra-components",
});
if (!agent) {
  throw new Error("getLocalAgent returned null for componentsAgent");
}

const runtime = new CopilotRuntime({
  agents: { default: agent, "my-agent": agent }, // CHANGED: also under the quickstart agent id; the root layout's <CopilotKit agent="my-agent"> wraps these pages
  runner: new InMemoryAgentRunner(),
});

const handler = createCopilotRuntimeHandler({ runtime, basePath: "/api/copilotkit-components" }); // CHANGED: basePath

export const GET = handler;
export const POST = handler;
