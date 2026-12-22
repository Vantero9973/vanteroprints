import Link from "next/link";
import PrintImage from "@/components/PrintImage";
import { formatPrice } from "@/lib/shopify";

export default function ProductCard({ product, isNew = false }) {
  const image = product.images?.edges?.[0]?.node;
  const prices = product.variants?.edges
    ?.map((e) => parseFloat(e.node.price.amount))
    .sort((a, b) => a - b);
  const currency = product.variants?.edges?.[0]?.node.price.currencyCode;
  const soldOut =
    product.variants?.edges?.length > 0 &&
    product.variants.edges.every((e) => !e.node.availableForSale);
  const badge = soldOut ? "Sold out" : isNew ? "New" : null;

  return (
    <Link href={`/shop/${product.handle}`} className="group block">
      <div className="relative">
        <PrintImage
          image={image}
          alt={product.title}
          sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
          mode="tile"
        />
        {badge && (
          <span
            className={`absolute top-3 left-3 text-xs font-medium px-2.5 py-1 rounded-[2px] ${
              soldOut
                ? "bg-paper text-text-secondary"
                : "bg-accent text-on-accent"
            }`}
          >
            {badge}
          </span>
        )}
      </div>
      <div className="flex justify-between items-baseline gap-4 pt-4">
        <span className="font-display text-lg text-text-primary underline decoration-transparent underline-offset-4 group-hover:decoration-current transition-colors">
          {product.title}
        </span>
        {prices?.[0] && currency && (
          <span className="text-sm text-text-secondary tabular-nums whitespace-nowrap">
            {formatPrice(prices[0], currency)}
          </span>
        )}
      </div>
    </Link>
  );
}
