// ADDED: Mastra agents for doc pages with no showcase demo (group B); keyed by the agent name each page uses.
import type { Agent } from "@mastra/core/agent";
import { chartAgent } from "./harness-b/chart-agent";
import { componentsAgent } from "./harness-b/components-agent";
import { dashboardAgent } from "./harness-b/dashboard-agent";

export const harnessAgentsB: Record<string, Agent> = {
  // generative-ui/tool-based: the page's own agent; the demo serves it once the main route maps
  // "gen-ui-tool-based" to "chartAgent" (demoAgentIdOverrides)
  chartAgent,
  // generative-ui/components/*: stand-in for the pages' TanStack BuiltInAgent (served by /api/copilotkit-components)
  componentsAgent,
  // generative-ui/a2ui/dynamic-schema (and a2ui/advanced): served by /api/copilotkit-declarative-gen-ui
  dashboardAgent,
};
