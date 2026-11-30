// CHANGED: the page's "app/page.tsx" (Add a page target), in its own file: a Next.js page file may only export the page.
"use client"; // ADDED: GenerativeUISurface and the catalog are client code
import { GenerativeUISurface } from "@copilotkit/react-core/v2/generative-ui";
import { shopUI } from "./catalog";

// ADDED: `Product` and `ProductRow` are used by the page and never defined; the smallest versions.
type Product = { id: string; name: string; price: number };
function ProductRow({ products }: { products: Product[] }) {
  return (
    <ul className="flex gap-4">
      {products.map((product) => (
        <li key={product.id} className="rounded border p-3">
          {product.name} ${product.price}
        </li>
      ))}
    </ul>
  );
}

export function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <GenerativeUISurface
      id="featured"
      ui={shopUI}
      description="The Featured Products row of the home page. When the customer asks to see products here, show them as a ProductGrid with one ProductCard for each product. When they ask for the featured products again, delete this surface."
      components={["ProductGrid", "ProductCard"]}
      fallback={<ProductRow products={products} />}
    />
  );
}
