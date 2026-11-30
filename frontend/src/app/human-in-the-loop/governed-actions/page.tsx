"use client";
// ADDED: the page never shows where <GovernedActionApproval /> is mounted or which agent runs; it is
// mounted beside a chat on this page's runtime (src/app/api/copilotkit-governed-actions), whose agent is a
// Mastra stand-in for the page's LangGraph-only agent.py (src/mastra/harness-a/stand-ins.ts).
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { GovernedActionApproval } from "./governed";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-governed-actions" agent="governed-interrupt"> {/* CHANGED: own runtime + agent id */}
      <GovernedActionApproval />
      <CopilotChat agentId="governed-interrupt" />
    </CopilotKit>
  );
}
