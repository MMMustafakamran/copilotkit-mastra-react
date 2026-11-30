"use client";

import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { backgroundTaskActivityRenderer } from "./activity-card";

export default function Page() {
  return (
    <CopilotKit
      runtimeUrl="/api/copilotkit-background-tasks" // CHANGED: doc "/api/copilotkit" -> this page's runtime
      agent="backgroundAgentsAgent"
      renderActivityMessages={[backgroundTaskActivityRenderer]}
    >
      <CopilotChat />
    </CopilotKit>
  );
}
