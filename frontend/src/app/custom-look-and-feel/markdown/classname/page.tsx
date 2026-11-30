"use client"; // ADDED: a Next.js route that renders the chat must be a client component
// Doc: https://docs.copilotkit.ai/mastra/custom-look-and-feel/markdown ("Restyle the whole markdown block")
import { CopilotChat } from "@copilotkit/react-core/v2"; // CHANGED: import, as in the page's first snippet

export default function Page() {
  return (
    <CopilotChat
      messageView={{
        assistantMessage: { markdownRenderer: "text-sm leading-7" },
      }}
    />
  );
}
