import Link from "next/link";
import {
  getAllProducts,
  getSubscriptionProduct,
  isNewProduct,
  PRINT_CLUB_HANDLE,
} from "@/lib/shopify";
import ProductCard from "@/components/ProductCard";
import PrintImage from "@/components/PrintImage";

const NEWEST_COUNT = 6;

export default async function HomePage() {
  const [products, club] = await Promise.all([
    getAllProducts().catch(() => []),
    getSubscriptionProduct(PRINT_CLUB_HANDLE).catch(() => null),
  ]);

  const clubPhoto = club?.images?.edges?.[0]?.node || null;
  // The club photo's alt text in Shopify doubles as this month's print title.
  const clubPrintTitle = clubPhoto?.altText?.trim() || null;
  const newest = products.slice(0, NEWEST_COUNT);

  return (
    <div className="pt-[var(--nav-h)]">
      {/* Hero */}
      <section className="max-w-site mx-auto px-6 lg:px-16 py-12 lg:py-20">
        <div
          className={`grid grid-cols-1 gap-10 lg:gap-16 items-center ${
            clubPhoto ? "lg:grid-cols-[1fr_1.1fr]" : ""
          }`}
        >
          <div className="flex flex-col gap-6 max-w-xl">
            <h1 className="font-display text-4xl lg:text-[3.4rem] leading-[1.1]">
              Japanese woodblock prints, carved and printed by hand
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              Original mokuhanga prints from my studio in Chicago, plus a
              members-only print club with a new print every month.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/shop" className="btn-ink">
                Shop prints
              </Link>
              <Link href="/print-club" className="btn-outline">
                Join the print club
              </Link>
            </div>
          </div>

          {clubPhoto && (
            <figure className="flex flex-col gap-3">
              <Link href="/print-club" className="block">
                <PrintImage
                  image={clubPhoto}
                  alt={clubPrintTitle || "This month's print club print"}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  maxHeight="70vh"
                  priority
                />
              </Link>
              <figcaption className="text-sm text-text-secondary">
                This month&apos;s print club print
                {clubPrintTitle ? (
                  <>
                    :{" "}
                    <span className="text-text-primary">{clubPrintTitle}</span>
                  </>
                ) : null}
                . Join by the end of the month to get it.
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* Newest prints */}
      <section className="max-w-site mx-auto px-6 lg:px-16 py-14 lg:py-16 border-t border-rule">
        <div className="flex items-baseline justify-between gap-6 mb-10">
          <h2 className="font-display text-3xl lg:text-4xl">New prints</h2>
          {products.length > NEWEST_COUNT && (
            <Link
              href="/shop"
              className="link text-text-primary whitespace-nowrap"
            >
              See all prints
            </Link>
          )}
        </div>
        {newest.length === 0 ? (
          <p className="text-text-muted py-8">Prints coming soon.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-14">
            {newest.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isNew={isNewProduct(product)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// import Link from "next/link";
// import Image from "next/image";
// import { getAllProducts } from "@/lib/shopify";

// export default async function HomePage() {
//   let featured = null;
//   try {
//     const products = await getAllProducts();
//     featured =
//       products.find((p) => p.tags.includes("featured")) || products[0] || null;
//   } catch (err) {
//     console.error("Shopify error:", err);
//   }

//   const heroImage = featured?.images?.edges?.[0]?.node;

//   return (
//     <section className="pt-[var(--nav-h)] flex items-start relative overflow-hidden">
//       <div className="max-w-site mx-auto px-6 lg:px-16 py-24 grid grid-cols-1 md:grid-cols-[1fr_320px] lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_420px] gap-12 lg:gap-20 items-center w-full">
//         {/* Copy */}
//         <div className="flex flex-col gap-6">
//           <span className="text-base font-medium tracking-widest uppercase text-accent">
//             Mokuhanga · 木版画
//           </span>
//           <h1 className="font-display text-5xl lg:text-7xl font-normal leading-none tracking-tight">
//             Hand-carved
//             <br />
//             woodblock prints
//           </h1>
//           <p className="text-lg text-text-secondary max-w-lg leading-loose">
//             Traditional Japanese mokuhanga, made in Chicago. Each print
//             hand-carved and hand-pulled on washi paper.
//           </p>
//           <div className="mt-8">
//             <Link
//               href="/shop"
//               className="border border-black/50 dark:border-white/50 text-text-secondary text-base font-medium tracking-widest uppercase px-8 py-3.5 rounded-sm dark:hover:border-white hover:border-black hover:text-text-primary transition-colors"
//             >
//               View prints
//             </Link>
//           </div>
//         </div>

//         {/* Image */}
//         <div className="flex flex-col gap-3">
//           <div className="aspect-[5/7] relative bg-[#f5f4dc] rounded-sm overflow-hidden w-full">
//             {heroImage ? (
//               <Image
//                 src={heroImage.url}
//                 alt={heroImage.altText || "Print"}
//                 fill
//                 className="object-cover rounded-sm"
//                 priority
//               />
//             ) : (
//               <div className="w-full h-full flex items-center justify-center">
//                 <span className="font-display text-7xl text-text-muted opacity-15">
//                   夜桜
//                 </span>
//               </div>
//             )}
//           </div>
//           <div className="flex justify-between text-xs text-text-muted tracking-wide">
//             <span>{featured?.title || "Midnight Sakura — Yozakura 夜桜"}</span>
//             <span>Mokuhanga · 7 blocks · 2026</span>
//           </div>
//         </div>
//       </div>

//       <span
//         className="hidden lg:block absolute right-6 top-1/2 -translate-y-1/2 rotate-90 font-display text-xs tracking-[0.3em] text-text-muted opacity-50 whitespace-nowrap"
//         aria-hidden
//       >
//         木版画
//       </span>
//     </section>
//   );
// }
