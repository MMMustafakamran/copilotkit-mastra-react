"use client"; // ADDED: the provider holds React components (Components page, step 3)
import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2"; // ADDED: imports
import { appUI } from "./app-ui"; // ADDED: import

// ADDED: page component and chat. The provider is the page's "Before and after" After line; the runtime is the
// page's "Runtime, after" (no A2UI option), i.e. the shared Components runtime.
export default function Page() {
  return (
    // CHANGED: runtimeUrl "/api/copilotkit" -> "/api/copilotkit-components"
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components" generativeUI={{ ui: appUI }}>
      <CopilotChat />
    </CopilotKitProvider>
  );
}
