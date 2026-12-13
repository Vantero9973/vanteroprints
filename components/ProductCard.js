import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/shopify";

export default function ProductCard({ product }) {
  const image = product.images?.edges?.[0]?.node;
  const prices = product.variants?.edges
    ?.map((e) => parseFloat(e.node.price.amount))
    .sort((a, b) => a - b);
  const currency = product.variants?.edges?.[0]?.node.price.currencyCode;

  return (
    <Link href={`/shop/${product.handle}`} className="group block">
      <div className="sheet">
        <div className="aspect-[5/7] relative">
          {image ? (
            <Image
              src={image.url}
              alt={image.altText || product.title}
              fill
              sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="font-display text-5xl text-text-muted opacity-30">
                版
              </span>
            </div>
          )}
        </div>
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
