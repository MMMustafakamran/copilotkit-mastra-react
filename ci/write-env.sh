#!/usr/bin/env bash
# CI only: writes this repo's env files from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
set -eu
[ -n "${OPENAI_API_KEY:-}" ] || echo "::warning::secret OPENAI_API_KEY is not set; the doc agents will fail"
# backend/.env: the quickstart's Mastra server (`mastra dev` loads .env; the doc exports OPENAI_API_KEY).
printf 'OPENAI_API_KEY=%s\n' "$OPENAI_API_KEY" > backend/.env
# frontend/.env: the doc's frontend .env (CPK_INTELLIGENCE_API_KEY, MASTRA_BASE_URL) plus the key the
# embedded guide-page agents read.
printf 'OPENAI_API_KEY=%s\n' "$OPENAI_API_KEY" > frontend/.env
printf 'MASTRA_BASE_URL=http://127.0.0.1:8211\n' >> frontend/.env
# The MCP Apps page's own override: its default URL redirects; the /mcp URL (used elsewhere on the page) answers directly.
printf 'MCP_SERVER_URL=https://mcp.excalidraw.com/mcp\n' >> frontend/.env
# Threads pages (Intelligence): without it those pages show the doc's no-key behaviour.
if [ -n "${CPK_INTELLIGENCE_API_KEY:-}" ]; then printf 'CPK_INTELLIGENCE_API_KEY=%s\n' "$CPK_INTELLIGENCE_API_KEY" >> frontend/.env; fi
# Voice page transcription key (the doc's OPENAI_TRANSCRIPTION_API_KEY), same OpenAI key.
printf 'OPENAI_TRANSCRIPTION_API_KEY=%s\n' "$OPENAI_API_KEY" >> frontend/.env
