"use client"; // ADDED: a Next.js route that renders the chat must be a client component
// Doc: https://docs.copilotkit.ai/mastra/shared-state/rendering-in-app (app/page.tsx + components/Canvas.tsx)
import { CopilotKit, CopilotSidebar, useAgent } from "@copilotkit/react-core/v2";
import { Canvas } from "./components/Canvas"; // CHANGED: path (doc: "../components/Canvas")

// ADDED: the doc's toggleItem handler ("Writing back from the main view") is never wired to any UI;
// one button per item calls it, so "mark an item done with toggleItem" can be tried.
function ToggleButtons() {
  const { agent } = useAgent();
  function toggleItem(id: string) {
    agent.setState({
      ...agent.state,
      items: (agent.state?.items ?? []).map((it: { id: string; done: boolean }) =>
        it.id === id ? { ...it, done: !it.done } : it,
      ),
    });
  }
  const items = ((agent.state?.items ?? []) as { id: string; label: string; done: boolean }[]);
  return (
    <div>
      {items.map((it) => (
        <button key={it.id} onClick={() => toggleItem(it.id)}>
          {it.done ? "Undo" : "Done"}: {it.label}
        </button>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-rendering-in-app"> {/* CHANGED: doc "/api/copilotkit" -> this page's runtime */}
      <div className="app-shell">
        {/* Your app UI, driven by agent.state */}
        <Canvas />
        <ToggleButtons />
        {/* Chat is just another consumer of the same agent */}
        <CopilotSidebar />
      </div>
    </CopilotKit>
  );
}
