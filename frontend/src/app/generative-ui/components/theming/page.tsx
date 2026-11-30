"use client"; // ADDED: the provider holds React components (Components page, step 3)
import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2"; // ADDED: imports
import { standardUI } from "@copilotkit/react-core/v2/generative-ui"; // ADDED: import

// ADDED: page component and chat (the page shows the provider only)
export default function Page() {
  return (
    <CopilotKitProvider
      runtimeUrl="/api/copilotkit-components" // CHANGED: "/api/copilotkit" -> the Mastra runtime of these pages
      generativeUI={{
        ui: standardUI,
        theme: {
          "--a2ui-color-accent": "#d97706",
          "--a2ui-font-family": "Inter, sans-serif",
          "--a2ui-radius-md": "10px",
        },
      }}
    >
      <CopilotChat />
    </CopilotKitProvider>
  );
}
