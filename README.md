# Mastra-React: CopilotKit docs QA (Mastra, React)

QA harness for https://docs.copilotkit.ai/mastra (React). Every reachable doc page has a route in a real Next.js app with the doc's snippets pasted **verbatim**; every page that works as documented gets a clip of a reader following it. Defects are listed in [FINDINGS.md](FINDINGS.md). The only allowed edits are marked `CHANGED:`, `ADDED:` or `HARNESS`.

## Layout

```
backend/        the quickstart's Mastra project (src/mastra/agents/index.ts, src/mastra/index.ts), `mastra dev` on 8211
frontend/       Next.js app (3210): the docs' demo app (src/app/demos/<demo id>/, the pages' Code tabs) with Mastra
                embedded (src/mastra/), one route per snippet-only page, Copilot Runtimes at /api/copilotkit*;
                the quickstart's app files are src/app/layout.tsx, providers.tsx, page.tsx, api/copilotkit-quickstart/
autorecorder/   clip recorder (config/pages*.ts, actions/); films only ✅ pages
doc-snapshot/   docs snapshot used by the drift check
assignment.json per-page status, findings and clip links
start-all.sh    starts every server on the harness ports (never 3000 / 8000 / 4111)
```

Mastra runs in two shapes, as the docs use them: the quickstart talks to a separate `mastra dev` server through `MastraAgent.getRemoteAgents` (`MASTRA_BASE_URL`), and the guide pages run their agents inside the Next.js app through `getLocalAgents` (the Shared State, State Rendering and Background Tasks pages require it).

## Run

1. `backend/.env`: `OPENAI_API_KEY=...`; `frontend/.env`: `OPENAI_API_KEY`, `CPK_INTELLIGENCE_API_KEY`, `MASTRA_BASE_URL=http://127.0.0.1:8211`, `MCP_SERVER_URL` (see `.env.example`).
2. `cd backend && npm install`, `cd frontend && npm install`, then `bash start-all.sh`.
3. Open http://localhost:3210 (quickstart) or http://localhost:3210/<route> (routes in `autorecorder/config/pages*.ts`).
