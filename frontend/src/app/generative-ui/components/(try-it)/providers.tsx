"use client";
import { CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";
import "@copilotkit/react-core/v2/styles.css";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    // CHANGED: runtimeUrl "/api/copilotkit" -> "/api/copilotkit-components" (the Mastra runtime of these pages; /api/copilotkit is the showcase's)
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components" generativeUI={{ ui: standardUI }}>
      {children}
    </CopilotKitProvider>
  );
}
