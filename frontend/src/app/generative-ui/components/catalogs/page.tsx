"use client"; // ADDED: the provider holds React components (Components page, step 3)
import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2"; // ADDED: imports
import { shopUI } from "./catalog"; // ADDED: import of the page's app/catalog.tsx

// ADDED: page component and chat (the page shows the provider line only; the chat is the Components page's step 3)
export default function Page() {
  return (
    // CHANGED: runtimeUrl "/api/copilotkit" -> "/api/copilotkit-components"
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components" generativeUI={{ ui: shopUI }}>
      <CopilotChat />
    </CopilotKitProvider>
  );
}
