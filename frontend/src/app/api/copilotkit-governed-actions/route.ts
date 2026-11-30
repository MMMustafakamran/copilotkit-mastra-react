// ADDED: runtime for the Governed Actions page (the page shows none). Same shape as the showcase's
// per-demo runtimes: in-process Mastra agents through getLocalAgent, single-route handler.
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { getLocalAgent } from "@ag-ui/mastra";
import type { NextRequest } from "next/server";
import { mastra } from "@/mastra";
import { withForwardedHeaders } from "@/mastra/_header_forwarding";

const interruptAgent = getLocalAgent({ mastra, agentId: "governedInterruptAgent", resourceId: "mastra-governed-interrupt" });
const hitlAgent = getLocalAgent({ mastra, agentId: "governedHitlAgent", resourceId: "mastra-governed-hitl" });
if (!interruptAgent || !hitlAgent) throw new Error("governed-actions stand-in agents missing from the Mastra config");

const runtime = new CopilotRuntime({
  agents: { "governed-interrupt": interruptAgent, "governed-hitl": hitlAgent },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-governed-actions",
  mode: "single-route",
});

export const POST = (req: NextRequest) => withForwardedHeaders(req, () => handler(req));
