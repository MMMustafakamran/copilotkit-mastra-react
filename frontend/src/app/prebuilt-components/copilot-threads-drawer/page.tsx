"use client"; // ADDED: a Next.js route that renders the chat must be a client component
// Doc: https://docs.copilotkit.ai/mastra/prebuilt-components/copilot-threads-drawer ("Set up the Threads Drawer"), app/page.tsx
import {
  CopilotKitProvider,
  CopilotChatConfigurationProvider,
  CopilotChat,
  CopilotThreadsDrawer,
} from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-threads-drawer"> {/* CHANGED: doc "/api/copilotkit" -> this page's Intelligence runtime */}
      <CopilotChatConfigurationProvider>
        <div style={{ display: "flex", height: "100dvh" }}>
          <CopilotThreadsDrawer />
          <CopilotChat />
        </div>
      </CopilotChatConfigurationProvider>
    </CopilotKitProvider>
  );
}
