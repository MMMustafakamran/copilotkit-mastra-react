"use client"; // ADDED: a Next.js route that renders the chat must be a client component
// Doc: https://docs.copilotkit.ai/mastra/custom-look-and-feel/markdown ("Replace the renderer")
import { CopilotChat } from "@copilotkit/react-core/v2"; // CHANGED: import, as in the page's first snippet

const PlainText = ({ content }: { content: string }) => (
  <pre className="whitespace-pre-wrap">{content}</pre>
);

export default function Page() {
  return (
    <CopilotChat
      messageView={{ assistantMessage: { markdownRenderer: PlainText } }}
    />
  );
}
