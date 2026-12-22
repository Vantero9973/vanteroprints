import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import Image from "next/image";
import {
  getAllProducts,
  getSubscriptionProduct,
  isNewProduct,
  PRINT_CLUB_HANDLE,
} from "@/lib/shopify";
import ProductCard from "@/components/ProductCard";
import PrintImage from "@/components/PrintImage";
import NewsletterForm from "@/components/NewsletterForm";

const socials = [
  { label: "Instagram", href: "https://instagram.com/vanteroprints" },
  { label: "TikTok", href: "https://tiktok.com/@vanteroprints" },
  { label: "YouTube", href: "https://youtube.com/@vanteroprints" },
];

const promises = [
  {
    title: "Hand-printed",
    body: "Every print is carved and pulled by hand, then signed and numbered.",
  },
  {
    title: "Ships worldwide",
    body: "Packed flat with care and sent anywhere in the world.",
  },
  {
    title: "Secure checkout",
    body: "Payments are handled securely by Shopify.",
  },
];

// Drop a photo of yourself carving at public/about.jpg and it appears here.
const ABOUT_PHOTO = "/about.jpg";
const hasAboutPhoto = fs.existsSync(
  path.join(process.cwd(), "public", "about.jpg"),
);

export default async function HomePage() {
  const [products, club] = await Promise.all([
    getAllProducts().catch(() => []),
    getSubscriptionProduct(PRINT_CLUB_HANDLE).catch(() => null),
  ]);

  const clubPhoto = club?.images?.edges?.[0]?.node || null;
  // The club photo's alt text in Shopify doubles as this month's print title.
  const clubPrintTitle = clubPhoto?.altText?.trim() || null;
  const newsletterReady = Boolean(process.env.RESEND_API_KEY);

  return (
    <div className="pt-[var(--nav-h)]">
      {/* Intro */}
      <section className="max-w-site mx-auto px-6 lg:px-16 pt-14 lg:pt-20 pb-12">
        <h1 className="font-display text-4xl lg:text-6xl leading-[1.1] max-w-3xl">
          Japanese woodblock prints, carved and printed by hand in Chicago
        </h1>
        <div className="flex flex-wrap gap-3 mt-8">
          <a href="#prints" className="btn-ink">
            Shop prints
          </a>
          <Link href="/print-club" className="btn-outline">
            Join the print club
          </Link>
        </div>
      </section>

      {/* Print club */}
      {club && (
        <section className="max-w-site mx-auto px-6 lg:px-16 pb-16">
          <div
            className={`bg-sheet grid grid-cols-1 items-center ${clubPhoto ? "md:grid-cols-2" : ""}`}
          >
            {clubPhoto && (
              <Link href="/print-club" className="block">
                <PrintImage
                  image={clubPhoto}
                  alt={clubPrintTitle || "This month's print club print"}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  maxHeight="70vh"
                />
              </Link>
            )}
            <div className="p-8 lg:p-14 flex flex-col gap-4">
              <p className="text-text-muted">
                This month&apos;s print club print
              </p>
              <h2 className="font-display text-3xl lg:text-4xl leading-tight">
                {clubPrintTitle || "A new print every month"}
              </h2>
              <p className="text-text-secondary leading-relaxed max-w-md">
                A new hand-printed woodblock print in your mailbox every month.
                $20, shipped anywhere in the world. Club prints are members only
                and never sold in the shop.
              </p>
              <p className="text-text-primary font-medium">
                Join by the end of the month to get this one.
              </p>
              <div>
                <Link href="/print-club" className="btn-ink">
                  Join the print club
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Prints */}
      <section
        id="prints"
        className="max-w-site mx-auto px-6 lg:px-16 py-14 lg:py-16 border-t border-rule scroll-mt-[var(--nav-h)]"
      >
        <h2 className="font-display text-3xl lg:text-4xl mb-10">Prints</h2>
        {products.length === 0 ? (
          <p className="text-text-muted py-8">Prints coming soon.</p>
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
      </section>

      {/* Promises */}
      <section className="max-w-site mx-auto px-6 lg:px-16 py-12 border-t border-rule">
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-8 list-none">
          {promises.map((item) => (
            <li key={item.title} className="flex flex-col gap-2">
              <h3 className="font-display text-xl">{item.title}</h3>
              <p className="text-text-secondary leading-relaxed">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* About */}
      <section className="max-w-site mx-auto px-6 lg:px-16 py-16 border-t border-rule">
        <div
          className={`grid grid-cols-1 gap-10 lg:gap-16 items-center ${
            hasAboutPhoto ? "md:grid-cols-2" : ""
          }`}
        >
          {hasAboutPhoto && (
            <Image
              src={ABOUT_PHOTO}
              alt="Carving a woodblock"
              width={1200}
              height={900}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="w-full h-auto"
            />
          )}
          <div className="flex flex-col gap-4 max-w-xl">
            <h2 className="font-display text-3xl lg:text-4xl">About</h2>
            <p className="text-text-secondary leading-relaxed">
              I make mokuhanga, traditional Japanese woodblock prints: each
              color is carved into its own block, brushed with watercolor and
              rice paste, and printed by hand with a baren. I share every step
              of the process online.
            </p>
            <ul className="flex gap-6 list-none">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link text-text-primary"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      {newsletterReady && (
        <section className="max-w-site mx-auto px-6 lg:px-16 py-16 border-t border-rule">
          <div className="flex flex-col gap-4 max-w-xl">
            <h2 className="font-display text-3xl lg:text-4xl">
              Get first access to new prints
            </h2>
            <p className="text-text-secondary leading-relaxed">
              An email when a new print is ready, before it&apos;s posted
              anywhere else. No spam.
            </p>
            <NewsletterForm />
          </div>
        </section>
      )}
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
