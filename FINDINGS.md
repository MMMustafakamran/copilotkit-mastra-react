# Findings: CopilotKit docs, Mastra + React

Open doc defects for https://docs.copilotkit.ai/mastra (React pages), found by following each page verbatim in this harness. Statuses are not yet confirmed by a probe run (`"probed": false` in `assignment.json`).

Stack: `@copilotkit/react-core` 1.90.2, `@copilotkit/runtime` 1.90.2, `@ag-ui/mastra` 2.1.0, `@ag-ui/client` / `@ag-ui/core` 1.0.2 (the quickstart's pin), Next.js 15.5, React 19 · quickstart agent server: `mastra` 1.40.2, `@mastra/core` 1.86.0, `@ai-sdk/openai` 4.0 · embedded guide agents: `@mastra/core` 1.68.0 · Node 22 (CI), npm 11 · Microsoft Windows 11 Pro · docs snapshot 2026-11-30. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers

### [Components and surfaces](https://docs.copilotkit.ai/mastra/generative-ui/components)

**#1** The page's runtime step builds a TanStack built-in agent, not a Mastra agent, and never shows how a Mastra agent gets the catalog guide.
- **Doc:** "The agent is a built-in agent in factory mode: you call the model yourself with TanStack AI." For an existing app: "Your agent must pass the run's tools and context to its model, as in step 2. For a LangGraph Python agent, add `CopilotKitMiddleware`."
- **Result:** nothing is said for Mastra, so a Mastra model gets `render_ui` without the guide and catalog, and no component renders (the page's TanStack runtime is kept verbatim at `/api/copilotkit-components-tanstack`).

### [Surfaces](https://docs.copilotkit.ai/mastra/generative-ui/components/surfaces)

**#2** Surfaces depend on the Components setup: the agent must read the mounted targets and the catalog from the run's context, which no Mastra page shows how to pass.
- **Doc:** "The agent reads it in each run that starts while the target is mounted".
- **Result:** the target keeps its fallback. The page also imports `shopUI` from `./catalog` (only on the Catalogs page) and uses `Product` / `ProductRow` without defining them.

### [Catalogs](https://docs.copilotkit.ai/mastra/generative-ui/components/catalogs)

**#3** The catalog code is complete, but it only reaches the model through the run's context, and the Mastra guide never shows how.
- **Doc:** "The agent gets the descriptions and the schemas."
- **Result:** a Mastra agent doesn't get them, so the product grid and cards don't render.

### [State and actions](https://docs.copilotkit.ai/mastra/generative-ui/components/state-and-actions)

**#4** Two different `shopUI` catalogs are printed under the same file name, and `CartActions` / `CartState` use a `Cart` type the page never defines.
- **Doc:** "function CartActions({ cart }: { cart: Cart })".
- **Result:** beyond that guesswork, the components only render once the Mastra agent gets the catalog context (#1), so the add-to-cart flow can't be reached.

### [Standard catalog](https://docs.copilotkit.ai/mastra/generative-ui/components/standard-catalog)

**#5** The standard components are only known to the agent through the run's context, which the Mastra guide never covers.
- **Doc:** "`standardUI` is a catalog of 69 ready-made components that the agent already knows how to use".
- **Result:** tables, charts and the overridden Card don't render on a Mastra agent. `productSchema` / `ProductCard` in "Add your own components" are undefined.

### [Transports](https://docs.copilotkit.ai/mastra/generative-ui/components/transports)

**#6** The tool transport needs the agent to use the run's tools and context entries; the page names only the built-in agent and LangGraph Python.
- **Doc:** "Your agent must use the tools and the context entries of the run. The built-in agent does this. For a LangGraph Python agent, add `CopilotKitMiddleware`."
- **Result:** with `generativeUI: true` a Mastra model still gets `render_ui` without its guide and doesn't render the UI. The runtime snippet's `agent` is never defined.

### [Markdown mode](https://docs.copilotkit.ai/mastra/generative-ui/components/markdown-mode)

**#7** The agent has to put the run's context entries into its system prompt, and no Mastra code shows how.
- **Doc:** "Any other agent needs one thing: put the run's context entries into its system prompt."
- **Result:** the Mastra model never writes `a2ui` blocks; only plain text comes back.

### [Adopt from A2UI](https://docs.copilotkit.ai/mastra/generative-ui/components/from-a2ui)

**#8** The "After" catalog registers `Airport` and `Arrow` components the page never defines, and the guide still has to reach a Mastra model (#1).
- **Doc:** "components: { Airport: { component: Airport, ... }, Arrow: { component: Arrow, ... } }".
- **Result:** stand-ins are needed to compile, and the migrated catalog doesn't render on Mastra.

### [Dynamic Schema A2UI](https://docs.copilotkit.ai/mastra/generative-ui/a2ui/dynamic-schema)

**#9** Following the page's in-process Mastra setup (`getA2UITools` with `generate_a2ui`), the generated dashboard doesn't render: the A2UI renderer rejects the generated layout.
- **Doc:** "Ask the agent for a dashboard. For example, send `Show me my sales dashboard for this quarter`. The dashboard renders in the chat with the components from your catalog."
- **Result:** an A2UI validation error on a generated `Row` instead of the dashboard (to be confirmed by probe on this harness).

### [Governed Action Approval UI](https://docs.copilotkit.ai/mastra/human-in-the-loop/governed-actions)

**#10** The interrupt-based approval gives its agent only in LangGraph Python, and its frontend reads the action where Mastra doesn't put it.
- **Doc:** "In a LangGraph Python agent, the tool calls `interrupt()` with the action and checks the resume value" (`agent.py`, `from langgraph.types import interrupt`).
- **Result:** a Mastra reader has to write the suspend tool by guesswork. The card looks for `interrupt?.metadata?.action ?? parseInterruptValue(event.value)?.action`, while on Mastra the `suspend()` value arrives under `suspendPayload` (HITL pages), so the approval card renders nothing.

### [Background Tasks](https://docs.copilotkit.ai/mastra/background-tasks)

**#11** The page needs a background worker to run the dispatched research, and never shows how to run one or read the result back.
- **Doc:** "In a single-process app with no such worker the task is never executed within the run".
- **Result:** the activity card appears and stays on "Working…"; the research result never arrives, in that turn or a later one.

### [Sub-agents](https://docs.copilotkit.ai/mastra/multi-agent/subagents)

**#12** Built as documented (in-process, as the page advises), the delegation log stays empty while the supervisor delegates.
- **Doc:** "Confirm the three tool cards complete and the log receives state."
- **Result:** the tool cards run but the log receives no state (to be confirmed by probe on this harness).

## Minor notes

- **#13** Quickstart: the runtime needs `CPK_INTELLIGENCE_API_KEY`; the page says how to drop the Intelligence options instead.
- **#14** Frontend Tools: the agent snippet (`chart-agent.ts`, `render_bar_chart`) belongs to a different example than the frontend snippet (`change_background`); `SYSTEM_PROMPT` is shown after its first use.
- **#15** Components as Tools: `chart-agent.ts` prints the agent before `SYSTEM_PROMPT`; in one file the const has to come first.
- **#16** State Rendering / Shared State: the `app/page.tsx` example imports `@/mastra/agents/language-agent` and uses `languageAgent`, which the page never defines.
- **#17** Theming: the page's dark-mode `<head>` script causes a Next.js hydration warning.
- **#18** Open, close, and feedback: `analytics.track` is never defined; the toggle snippet is bare JSX with no place given.
- **#19** Headless Threads: `server.ts` uses `agent` and `verifyAppSession` without defining them; `ThreadSidebar` is used without an import.
- **#20** Threads Drawer: the samples use `/api/copilotkit` with no runtime shown and no agent id, so they resolve `default`.
- **#21** Render agent state in your app: the page gives the frontend only; no Mastra agent or working-memory schema for `{ title, items }`.
- **#22** WebMCP: `searchOrders` is never defined; `webmcp.ts` imports `@copilotkit/core` with no install step.
- **#23** MCP Apps: the main snippet uses `https://mcp.excalidraw.com`, the Intelligence snippet `.../mcp`; the harness sets the doc's `MCP_SERVER_URL` override to the `/mcp` URL.
- **#24** Open Generative UI: the advanced `page.tsx` snippet stops after `</CopilotKit>` and runs into `sandbox-functions.ts`.
- **#25** Slots / Headless UI: some snippet file titles don't match the files the code lives in (`slot-overrides.tsx`, `message-assistant.tsx`).
- **#26** Programmatic Control: the page never shows where `<AgentTrigger agentId>` is mounted; its interrupt section is titled for LangGraph on the Mastra page.
- **#28** Sub-agents: the separate-server option pins `@ag-ui/mastra@1.1.1` and a CORS origin on port 3000.
- **#29** Quickstart: the provider's `agent="myAgent"` (the page's callout: "The runtime and the provider's `agent` prop use that key") crashes the app with today's `@ag-ui/mastra`: `useAgent: Agent 'myAgent' not found after runtime sync (runtimeUrl=/api/copilotkit-quickstart). Known agents: [my-agent]` (harness runtime path). `getRemoteAgents` keys agents by what the Mastra server's `/api/agents` returns, which is the agent's `id` (`mastra` 1.40.2, `@mastra/core` 1.86); renaming the prop to `my-agent` fixes it.
- **#30** Standard catalog / generative UI: "`Map` needs one package ... Without it, the map shows a list of the places", but with `@copilotkit/react-core` 1.90 any page that imports the generative UI module fails to compile without `maplibre-gl`: `Module not found: Can't resolve 'maplibre-gl'` (`dist/v2/generative-ui.mjs`). Installed in the harness.
