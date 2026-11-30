#!/usr/bin/env bash
# HARNESS: starts the Mastra React harness on its harness ports (QA-RULES §4: never 3000/8000/4111).
#   8211 quickstart agent: backend/ (the doc's Mastra project, `npx mastra dev`; doc port 4111,
#        moved with mastra's own PORT variable). The frontend reaches it through MASTRA_BASE_URL.
#   3210 Next.js frontend (the guide pages' Mastra agents run inside it; Copilot Runtimes at /api/copilotkit*)
cd "$(dirname "$0")"
mkdir -p logs
(cd backend && PORT=8211 npx mastra dev > ../logs/backend-8211.log 2>&1) &
(cd frontend && npm run dev > ../logs/frontend-3210.log 2>&1) &
wait
