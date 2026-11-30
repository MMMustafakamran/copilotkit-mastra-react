#!/usr/bin/env bash
# Doc: https://docs.copilotkit.ai/mastra/threads-import, the Terminal steps in page order.
# Run from frontend/ after a few conversations on /prebuilt-components/copilot-threads-drawer
# (they are saved by threadsAgent's file-backed memory, frontend/mastra-memory.db).
# CPK_INTELLIGENCE_API_KEY and INTELLIGENCE_API_URL come from the environment (never written here).
# agent-map.json is the doc's file with the harness ids: CHANGED: {"support": "support-agent"} -> {"threadsAgent": "default"}
set -euo pipefail
cd "$(dirname "$0")/../../.." # CHANGED: run from frontend/

# Configure the source
export MASTRA_IMPORT_SOURCE_ID="my-mastra-app"
export MASTRA_IMPORT_AGENT_ID="threadsAgent"              # CHANGED: doc "support" -> the harness agent
export MASTRA_IMPORT_RESOURCE_ID="mastra-threads-drawer"  # CHANGED: doc "customer-123" -> the drawer route's resourceId
export MASTRA_IMPORT_END_USER_ID="anonymous"              # CHANGED: doc "user-123" -> what the drawer runtime's identifyUser returns

# Database tab
export MASTRA_IMPORT_BACKEND="database"
export MASTRA_IMPORT_MEMORY_URL="file:$(pwd)/mastra-memory.db" # CHANGED: doc "file:/absolute/path/mastra.db"

# Run a dry run
npx copilotkit@latest import --source mastra --dry-run

# Import the conversations (INTELLIGENCE_API_URL / CPK_INTELLIGENCE_API_KEY already exported by the caller)
npx copilotkit@latest import \
  --source mastra \
  --agent-map ./src/app/threads-import/agent-map.json # CHANGED: path of the doc's ./agent-map.json
