"use client"; // ADDED: the provider holds React components (Components page, step 3)
import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2"; // ADDED: imports
import { appUI } from "./app-ui"; // ADDED: import

// ADDED: page component and chat. The provider is the page's "Use it as it is" line with `appUI` (the standard
// catalog plus the page's Card override) in place of `standardUI`.
export default function Page() {
  return (
    // CHANGED: runtimeUrl "/api/copilotkit" -> "/api/copilotkit-components"
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components" generativeUI={{ ui: appUI }}>
      <CopilotChat />
    </CopilotKitProvider>
  );
}
