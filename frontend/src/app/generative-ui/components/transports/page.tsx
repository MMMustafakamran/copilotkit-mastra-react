"use client"; // ADDED: the provider holds React components (Components page, step 3)
import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2"; // ADDED: imports
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";

// ADDED: page component and chat. "Tool transport": the page's provider line, on the runtime of its
// "app/api/copilotkit/route.ts" (generativeUI: true). The markdown transport is tested on the Markdown mode page.
export default function Page() {
  return (
    // CHANGED: runtimeUrl "/api/copilotkit" -> "/api/copilotkit-components-transports"
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components-transports" generativeUI={{ ui: standardUI }}>
      <CopilotChat />
    </CopilotKitProvider>
  );
}
