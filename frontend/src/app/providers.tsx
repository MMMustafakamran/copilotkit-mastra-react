"use client";

import { CopilotKit } from "@copilotkit/react-core/v2";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    // CHANGED: runtimeUrl "/api/copilotkit" -> "/api/copilotkit-quickstart"; /api/copilotkit is the guide pages' runtime (src/app/api/copilotkit/route.ts) in this one app
    <CopilotKit runtimeUrl="/api/copilotkit-quickstart" agent="myAgent" useSingleEndpoint={false}>
      {children}
    </CopilotKit>
  );
}
