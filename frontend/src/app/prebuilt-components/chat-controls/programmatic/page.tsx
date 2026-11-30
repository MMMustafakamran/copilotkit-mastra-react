"use client"; // ADDED: a Next.js route that renders the chat must be a client component
// Doc: https://docs.copilotkit.ai/mastra/prebuilt-components/chat-controls ("Programmatically open or close the chat")
import { useCopilotChatConfiguration } from "@copilotkit/react-core/v2";
import { CopilotSidebar } from "@copilotkit/react-core/v2"; // CHANGED: import for the doc's <CopilotSidebar defaultOpen={false} /> line

function OpenChatButton() {
  const config = useCopilotChatConfiguration();

  // setModalOpen is only present when a provider in the tree owns modal state
  // (the prebuilt CopilotPopup / CopilotSidebar create it for you).
  if (!config?.setModalOpen) return null;

  return (
    <button onClick={() => config.setModalOpen(true)}>
      Ask the assistant
    </button>
  );
}

// CHANGED: the doc's toggle <button> JSX, wrapped in a component so it has a `config`
function ToggleChatButton() {
  const config = useCopilotChatConfiguration();
  if (!config?.setModalOpen) return null;
  return (
    <button onClick={() => config.setModalOpen(!config.isModalOpen)}>
      {config.isModalOpen ? "Close chat" : "Open chat"}
    </button>
  );
}

export default function Page() {
  // CHANGED: the doc doesn't say where the buttons go; placed beside the sidebar
  return (
    <main style={{ padding: 24 }}>
      <OpenChatButton />
      <ToggleChatButton />
      <CopilotSidebar defaultOpen={false} />
    </main>
  );
}
