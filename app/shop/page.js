import { getAllProducts, isNewProduct } from "@/lib/shopify";
import ProductCard from "@/components/ProductCard";

export const metadata = {
  title: "Shop",
  description: "Original hand-pulled woodblock prints.",
};

export default async function ShopPage() {
  let products = [];
  try {
    products = await getAllProducts();
  } catch {
    // Shopify not yet connected
  }

  return (
    <div className="pt-[var(--nav-h)]">
      <div className="max-w-site mx-auto px-6 lg:px-16 py-14 lg:py-20">
        <header className="flex flex-col gap-4 mb-14 max-w-lg">
          <h1 className="font-display text-5xl lg:text-6xl">Prints</h1>
          <p className="text-base text-text-secondary leading-relaxed">
            Each original is hand-carved and hand-pulled on Nishinouchi washi.
            No two prints are identical.
          </p>
        </header>

        {products.length === 0 ? (
          <p className="text-text-muted text-sm py-16">Prints coming soon.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-14">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isNew={isNewProduct(product)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
