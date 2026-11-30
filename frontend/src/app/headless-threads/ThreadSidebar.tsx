"use client"; // ADDED: useThreads is a hook; the file must be a client component to render at all
import { useThreads } from "@copilotkit/react-core/v2";

function ThreadSidebar({
  onSelectThread,
}: {
  onSelectThread: (threadId: string) => void;
}) {
  const {
    threads,
    isLoading,
    renameThread,
    archiveThread,
    deleteThread,
  } = useThreads({ agentId: "default" });

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      {threads.map((thread) => (
        <div key={thread.id}>
          <button onClick={() => onSelectThread(thread.id)}>
            {thread.name ?? "New conversation"}
          </button>
          <button onClick={() => renameThread(thread.id, "Renamed")}>
            Rename
          </button>
          <button onClick={() => archiveThread(thread.id)}>
            Archive
          </button>
        </div>
      ))}
    </div>
  );
}

export { ThreadSidebar }; // CHANGED: export (App.tsx uses ThreadSidebar)
