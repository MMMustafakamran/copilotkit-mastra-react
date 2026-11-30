// CHANGED: the doc's app/api/copilotkit/[[...slug]]/route.ts, served at /api/copilotkit-quickstart (the guide pages own /api/copilotkit in this app)
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { MastraAgent } from "@ag-ui/mastra";
import { MastraClient } from "@mastra/client-js";

const mastraClient = new MastraClient({
  baseUrl: process.env.MASTRA_BASE_URL ?? "http://127.0.0.1:4111", // CHANGED: MASTRA_BASE_URL=http://127.0.0.1:8211 in .env (the doc's own override; never 4111)
});

const runtime = new CopilotRuntime({
  // A factory, so the agent list is fetched per request rather than at
  // module load — the route survives an agent server that is not up yet.
  agents: ({ request }) =>
    MastraAgent.getRemoteAgents({
      mastraClient,
      // Scopes Mastra's own memory to the same user identified below.
      resourceId: request.headers.get("x-user-id") ?? "anonymous",
    }),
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
  basePath: "/api/copilotkit-quickstart", // CHANGED: doc basePath "/api/copilotkit" (see the first line)
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
