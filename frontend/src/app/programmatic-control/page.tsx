"use client"; // ADDED: the doc never shows where <AgentTrigger> is mounted; this route renders it
// Doc: https://docs.copilotkit.ai/mastra/programmatic-control ("Sending a message from code").
// Runs inside the quickstart <CopilotKit> provider (src/app/providers.tsx).
import { useAgent } from "@copilotkit/react-core/v2";
import { AgentTrigger } from "../agent-trigger";

// ADDED: the doc says "render the last message, for example agent.messages.at(-1)?.content"
function LastMessage({ agentId }: { agentId: string }) {
  const { agent } = useAgent({ agentId });
  const last = agent.messages.at(-1);
  return <p data-testid="last-message">{typeof last?.content === "string" ? last.content : ""}</p>;
}

export default function Page() {
  return (
    <main style={{ padding: 24 }}>
      <AgentTrigger agentId="my-agent" /> {/* CHANGED: agentId = the quickstart agent (its id, FINDINGS.md #29) */}
      <LastMessage agentId="my-agent" />
    </main>
  );
}
