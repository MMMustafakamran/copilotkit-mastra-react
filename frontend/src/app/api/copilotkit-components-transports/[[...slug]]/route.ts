// CHANGED: docs.copilotkit.ai/mastra/generative-ui/components/transports ("app/api/copilotkit/route.ts",
// `generativeUI: true`), served at /api/copilotkit-components-transports so the option stays on this page.
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2"; // ADDED: imports (the page shows the runtime constructor only)
import { getLocalAgent } from "@ag-ui/mastra"; // ADDED: Mastra bridge (the page shows no agent)
import { mastra } from "@/mastra"; // ADDED: see above

// ADDED: `agent` is never defined on the page; the componentsAgent stand-in (src/mastra/harness-b/components-agent.ts).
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
  generativeUI: true,
});

// ADDED: handler and exports (the page shows the runtime constructor only), as in the Components page's step 2
const handler = createCopilotRuntimeHandler({ runtime, basePath: "/api/copilotkit-components-transports" });

export const GET = handler;
export const POST = handler;
