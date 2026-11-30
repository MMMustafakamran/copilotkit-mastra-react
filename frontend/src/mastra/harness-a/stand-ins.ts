// ADDED: stand-in Mastra agents for group-A doc pages that never give their agent. Each is the smallest
// agent the page needs to run at all; none of this code is on a doc page.
import { Agent } from "@mastra/core/agent";
import { createTool } from "@mastra/core/tools";
import { Memory } from "@mastra/memory";
import { LibSQLStore } from "@mastra/libsql";
import { z } from "zod";
import { openai } from "@/mastra/_header_forwarding";
import { WORKING_MEMORY_DB_URL } from "@/mastra/agents";

// ADDED: the reader's own agent behind the Threads Drawer, Headless Threads and Threads Import pages.
// File-backed memory so its conversations persist (Threads Import reads them from mastra-memory.db).
export const threadsAgent = new Agent({
  id: "threadsAgent",
  name: "Threads Agent",
  model: openai("gpt-6-luna"),
  instructions: "You are a helpful assistant. Keep replies short.",
  memory: new Memory({
    storage: new LibSQLStore({ id: "threads-agent-memory", url: WORKING_MEMORY_DB_URL }),
  }),
});

// ADDED: agent behind "Render agent state in your app". Working memory holds the page's CanvasState.
export const CanvasAgentState = z.object({
  title: z.string().optional(),
  items: z
    .array(z.object({ id: z.string(), label: z.string(), done: z.boolean() }))
    .optional(),
});
export const canvasAgent = new Agent({
  id: "canvasAgent",
  name: "Canvas Agent",
  model: openai("gpt-6-luna"),
  instructions:
    "You manage a project task list kept in working memory as { title, items: [{ id, label, done }] }. " +
    "When the user asks to add, change or complete a task, update working memory with the FULL new list " +
    "(keep existing items, give new items a short id). When asked which tasks are done, read working memory.",
  memory: new Memory({
    storage: new LibSQLStore({ id: "canvas-agent-memory", url: WORKING_MEMORY_DB_URL }),
    options: { workingMemory: { enabled: true, schema: CanvasAgentState } },
  }),
});

// ADDED: Governed Actions, interrupt path. The page gives this agent only in LangGraph Python (agent.py);
// this is the same send_email tool written the Mastra way the useInterrupt page shows (suspend()).
const sendEmailTool = createTool({
  id: "send_email",
  description: "Send an email. The user must approve it first.",
  inputSchema: z.object({ to: z.string(), subject: z.string(), body: z.string() }),
  suspendSchema: z.object({ action: z.record(z.unknown()) }),
  resumeSchema: z.object({
    approved: z.boolean().optional(),
    actionId: z.string().optional(),
    reference: z.string().optional(),
  }),
  execute: async (inputData, executionContext) => {
    const { suspend, resumeData } = executionContext?.agent ?? {};
    const args = { to: inputData.to, subject: inputData.subject, body: inputData.body };
    const action = {
      id: Buffer.from(JSON.stringify(args)).toString("base64").slice(0, 16),
      summary: `Send an email to ${inputData.to}`,
      tool: "send_email",
      reference: "policy:outbound-email",
      verdict: "require_approval",
      arguments: args,
    };
    if (resumeData) {
      if (resumeData.approved && resumeData.actionId === action.id && resumeData.reference === action.reference) {
        return `Email sent to ${inputData.to}.`;
      }
      return "The user did not approve this action. The email was not sent.";
    }
    return suspend?.({ action });
  },
});
export const governedInterruptAgent = new Agent({
  id: "governedInterruptAgent",
  name: "Governed Actions (interrupt)",
  tools: { send_email: sendEmailTool },
  model: openai("gpt-6-luna"),
  instructions:
    "You send emails for the user. When asked to send an email, call send_email once with to, subject and body " +
    "(make up a short subject and body if not given). Then report the tool result in one sentence.",
  memory: new Memory({
    storage: new LibSQLStore({ id: "governed-interrupt-memory", url: WORKING_MEMORY_DB_URL }),
  }),
});

// ADDED: Governed Actions, useHumanInTheLoop path. No backend tool: approve_governed_action is a frontend
// tool the adapter forwards; the prompt tells the model to ask for approval before any email.
export const governedHitlAgent = new Agent({
  id: "governedHitlAgent",
  name: "Governed Actions (HITL)",
  model: openai("gpt-6-luna"),
  instructions:
    "You send emails for the user. Before sending, ALWAYS call approve_governed_action with " +
    "{ id, summary, tool: 'send_email', reference: 'policy:outbound-email', verdict: 'require_approval', " +
    "arguments: { to, subject, body } }. If the result says approved, say the email was sent; otherwise say it was not sent.",
  memory: new Memory({
    storage: new LibSQLStore({ id: "governed-hitl-memory", url: WORKING_MEMORY_DB_URL }),
  }),
});
