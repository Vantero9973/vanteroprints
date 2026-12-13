import Link from "next/link";
import PrintImage from "@/components/PrintImage";
import { formatPrice } from "@/lib/shopify";

export default function ProductCard({ product }) {
  const image = product.images?.edges?.[0]?.node;
  const prices = product.variants?.edges
    ?.map((e) => parseFloat(e.node.price.amount))
    .sort((a, b) => a - b);
  const currency = product.variants?.edges?.[0]?.node.price.currencyCode;

  return (
    <Link href={`/shop/${product.handle}`} className="group block">
      <PrintImage
        image={image}
        alt={product.title}
        sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
        mode="tile"
      />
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
