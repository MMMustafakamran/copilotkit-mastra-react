// The page's "Convert a custom catalog" After snippet, verbatim.
"use client"; // ADDED: the catalog holds React components
import { z } from "zod"; // ADDED: import (the snippet uses z without importing it)
import {
  createGenerativeUI,
  standardUI,
} from "@copilotkit/react-core/v2/generative-ui";

// ADDED: `Airport` and `Arrow` are registered and never defined on the page; the smallest versions.
function Airport({ code, city }: { code: string; city: string }) {
  return (
    <div className="text-center">
      <p className="text-2xl font-bold">{code}</p>
      <p className="text-xs">{city}</p>
    </div>
  );
}
function Arrow() {
  return <span className="text-2xl">{"→"}</span>;
}

export const appUI = createGenerativeUI({
  id: "acme/flights@1",
  extends: [standardUI],
  components: {
    Airport: {
      component: Airport,
      description: "An airport by IATA code, with its city under it.",
      props: z.object({ code: z.string(), city: z.string() }),
    },
    Arrow: { component: Arrow, description: "An arrow between two airports." },
  },
});
