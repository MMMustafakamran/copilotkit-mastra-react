"use client"; // ADDED: a Next.js route that renders the chat must be a client component
// Doc: https://docs.copilotkit.ai/mastra/multimodal-attachments ("Quick start")
// Runs inside the quickstart <CopilotKit> provider (src/app/providers.tsx), the "working CopilotChat" the page starts from.
import { CopilotChat } from "@copilotkit/react-core/v2";

export default function Page() { // ADDED: route export around the doc's JSX
  return (
    <CopilotChat
      agentId="myAgent" // CHANGED: the doc's placeholder "my-agent" -> the quickstart agent
      attachments={{ enabled: true }}
    />
  );
}
