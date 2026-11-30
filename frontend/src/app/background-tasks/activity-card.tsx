import { z } from "zod";
import type { ReactActivityMessageRenderer } from "@copilotkit/react-core/v2";

const contentSchema = z
  .object({ status: z.string().optional(), args: z.record(z.unknown()).optional() })
  .passthrough();

export const backgroundTaskActivityRenderer: ReactActivityMessageRenderer<
  z.infer<typeof contentSchema>
> = {
  activityType: "mastra-background-task",
  content: contentSchema,
  render: ({ content }) => {
    const working = content.status !== "completed" && content.status !== "failed";
    const topic = (content.args?.topic as string | undefined) ?? "task";
    return (
      <div data-status={content.status ?? "running"}>
        <strong>Deep research</strong> — {topic}
        <span>{working ? "Working…" : content.status}</span>
      </div>
    );
  },
};
