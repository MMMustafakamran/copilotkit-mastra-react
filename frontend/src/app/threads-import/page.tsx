"use client";
// ADDED: the Threads Import page has no frontend code; it says "Open the Threads Drawer, select an
// imported Mastra conversation, and confirm that its history appears in the chat". This route is the
// Threads Drawer page's own app/page.tsx sample, on the same runtime, to check the conversations
// that import.sh (the page's Terminal steps) copied into Intelligence.
import {
  CopilotKitProvider,
  CopilotChatConfigurationProvider,
  CopilotChat,
  CopilotThreadsDrawer,
} from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-threads-drawer"> {/* CHANGED: the drawer page's Intelligence runtime */}
      <CopilotChatConfigurationProvider>
        <div style={{ display: "flex", height: "100dvh" }}>
          <CopilotThreadsDrawer />
          <CopilotChat />
        </div>
      </CopilotChatConfigurationProvider>
    </CopilotKitProvider>
  );
}
