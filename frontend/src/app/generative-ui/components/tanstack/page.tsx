"use client";
// ADDED: the same step 3 provider and chat as /generative-ui/components, pointed at the page's own verbatim
// TanStack runtime (/api/copilotkit-components-tanstack), to compare the page as printed with the Mastra setup.
import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";
import "@copilotkit/react-core/v2/styles.css";

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components-tanstack" generativeUI={{ ui: standardUI }}>
      <CopilotChat />
    </CopilotKitProvider>
  );
}
