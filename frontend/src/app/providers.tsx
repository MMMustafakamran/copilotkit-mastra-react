"use client";

import { CopilotKit } from "@copilotkit/react-core/v2";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    // CHANGED: runtimeUrl "/api/copilotkit" -> "/api/copilotkit-quickstart"; /api/copilotkit is the guide pages' runtime (src/app/api/copilotkit/route.ts) in this one app
    // CHANGED: agent "myAgent" -> "my-agent": getRemoteAgents registers the agent's id, so the doc's key crashes with "Agent 'myAgent' not found ... Known agents: [my-agent]" (FINDINGS.md #29)
    <CopilotKit runtimeUrl="/api/copilotkit-quickstart" agent="my-agent" useSingleEndpoint={false}>
      {children}
    </CopilotKit>
  );
}
