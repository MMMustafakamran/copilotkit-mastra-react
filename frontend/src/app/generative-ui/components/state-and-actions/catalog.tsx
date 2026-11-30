// The page's app/catalog.tsx from "Run your code on a click", with its ProductCard ("In the component, the event is
// a typed prop"). The page prints two different shopUI catalogs under the same file name (app state with `bind`,
// and functions with `events`); this is the functions one, which the click handler below needs.
"use client"; // ADDED: the catalog holds React components
import { useState } from "react";
import { z } from "zod"; // ADDED: import (the snippet uses z and createGenerativeUI without imports)
import {
  createGenerativeUI, // ADDED: see above
  useGenerativeUIFunction,
  type GenerativeUIComponentProps,
} from "@copilotkit/react-core/v2/generative-ui";

export const shopUI = createGenerativeUI({
  id: "acme/shop@1",
  functions: {
    addToCart: {
      description: "Add a product to the cart",
      parameters: z.object({ productId: z.string(), quantity: z.number().default(1) }),
    },
  },
  components: {
    ProductCard: {
      component: ProductCard,
      props: z.object({ productId: z.string(), name: z.string() }),
      events: { onAddToCart: {} },
    },
  },
});

function ProductCard({ productId, name, onAddToCart }: GenerativeUIComponentProps<typeof shopUI, "ProductCard">) {
  const [error, setError] = useState<string>();
  return (
    <article>
      <h4>{name}</h4>
      <button
        onClick={async () => {
          const result = await onAddToCart?.({ productId });
          if (result) setError(result.ok ? undefined : result.error.message);
        }}
      >
        Add to cart
      </button>
      {error ? <p role="alert">{error}</p> : null}
    </article>
  );
}

// ADDED: `Cart` is never defined on the page; the smallest cart with the addItem the handler calls.
export type Cart = {
  items: { productId: string; quantity: number }[];
  addItem: (productId: string, quantity: number) => void;
};

export function CartActions({ cart }: { cart: Cart }) {
  useGenerativeUIFunction(shopUI, "addToCart", ({ productId, quantity }) => {
    cart.addItem(productId, quantity);
    return { added: productId };
  });
  return null;
}
