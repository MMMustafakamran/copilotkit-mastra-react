"use client"; // ADDED: the provider holds React components (Components page, step 3)
// ADDED: this whole file. The page gives the catalog, ProductCard and CartActions only: no provider, cart or chat.
import { useState } from "react";
import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";
import { CartActions, shopUI, type Cart } from "./catalog";

function useCart(): Cart {
  const [items, setItems] = useState<Cart["items"]>([]);
  return {
    items,
    addItem: (productId, quantity) =>
      setItems((current) => {
        const found = current.find((item) => item.productId === productId);
        return found
          ? current.map((item) =>
              item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item,
            )
          : [...current, { productId, quantity }];
      }),
  };
}

export default function Page() {
  const cart = useCart();
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components" generativeUI={{ ui: shopUI }}>
      <CartActions cart={cart} />
      <div className="flex h-screen">
        <aside className="w-64 border-r p-4 text-sm" data-testid="cart">
          <h3 className="font-semibold">Cart</h3>
          {cart.items.length === 0 ? (
            <p>empty</p>
          ) : (
            <ul>
              {cart.items.map((item) => (
                <li key={item.productId}>
                  {item.productId} x {item.quantity}
                </li>
              ))}
            </ul>
          )}
        </aside>
        <div className="flex-1">
          <CopilotChat />
        </div>
      </div>
    </CopilotKitProvider>
  );
}
