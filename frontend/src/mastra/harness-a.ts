// ADDED: Mastra agents for doc pages with no showcase demo (group A); keyed by the agent name each page uses.
import type { Agent } from "@mastra/core/agent";
import { backgroundAgentsAgent as backgroundTasksAgent } from "./harness-a/background-agents-agent";
import { colleaguesContactAgent } from "./harness-a/colleagues-agent";
import {
  threadsAgent,
  canvasAgent,
  governedInterruptAgent,
  governedHitlAgent,
} from "./harness-a/stand-ins";

export const harnessAgentsA: Record<string, Agent> = {
  // Doc agents, verbatim
  backgroundTasksAgent, // /background-tasks (runtime src/app/api/copilotkit-background-tasks)
  // chartAgent (frontend-tools page's agent snippet, same file as the tool-based page): registered in harness-b.ts
  colleaguesContactAgent, // shared-state/agent-readonly page's agent snippet
  // ADDED stand-ins (src/mastra/harness-a/stand-ins.ts)
  threadsAgent, // threads drawer, headless threads, threads import
  canvasAgent, // shared-state/rendering-in-app
  governedInterruptAgent, // human-in-the-loop/governed-actions (interrupt)
  governedHitlAgent, // human-in-the-loop/governed-actions (useHumanInTheLoop)
} as unknown as Record<string, Agent>;
