"use client"; // ADDED: this whole file (the page shows the provider only; the chat is the Components page's step 3)
import { CopilotChat } from "@copilotkit/react-core/v2";
import { Providers } from "./providers";

export default function Page() {
  return (
    <Providers>
      <CopilotChat />
    </Providers>
  );
}
