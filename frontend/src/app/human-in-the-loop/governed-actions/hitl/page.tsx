"use client";
// ADDED: the page's useHumanInTheLoop variant ("Tool-call approval"), mounted beside a chat on this
// page's runtime; the agent is a stand-in that is told to ask approve_governed_action first.
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { GovernedActionTool } from "../governed";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-governed-actions" agent="governed-hitl"> {/* CHANGED: own runtime + agent id */}
      <GovernedActionTool />
      <CopilotChat agentId="governed-hitl" />
    </CopilotKit>
  );
}
