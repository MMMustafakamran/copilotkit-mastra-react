"use client"; // ADDED: the provider holds React components (Components page, step 3)
import { CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";

// ADDED: the page's app/providers.tsx is a bare JSX expression; it is wrapped in the Providers component of the
// Components page's step 3.
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    // CHANGED: runtimeUrl "/api/copilotkit" -> "/api/copilotkit-components"
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components" generativeUI={{ ui: standardUI, transport: "markdown" }}>
      {children}
    </CopilotKitProvider>
  );
}
