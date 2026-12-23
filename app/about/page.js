import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { notFound } from "next/navigation";

// Hidden for now: delete this line (and the notFound() call below) and
// re-add the About links in Navigation.js and Footer.js to bring it back.
const HIDDEN = true;

export const metadata = {
  title: "About",
  description:
    "Japanese woodblock prints, carved and printed by hand in Chicago.",
};

const socials = [
  { label: "Instagram", href: "https://instagram.com/vanteroprints" },
  { label: "TikTok", href: "https://tiktok.com/@vanteroprints" },
  { label: "YouTube", href: "https://youtube.com/@vanteroprints" },
];

// const promises = [
//   {
//     title: "Hand-printed",
//     body: "Every print is carved and pulled by hand, then signed and numbered.",
//   },
//   {
//     title: "Ships worldwide",
//     body: "Packed flat with care and sent anywhere in the world.",
//   },
//   {
//     title: "Secure checkout",
//     body: "Payments are handled securely by Shopify.",
//   },
// ];

// Drop a photo of yourself carving at public/about.jpg and it appears here.
const hasPhoto = fs.existsSync(path.join(process.cwd(), "public", "about.jpg"));

export default function AboutPage() {
  if (HIDDEN) notFound();
  return (
    <div className="pt-[var(--nav-h)]">
      <section className="max-w-site mx-auto px-6 lg:px-16 py-16 lg:py-24">
        <div
          className={`grid grid-cols-1 gap-12 lg:gap-20 items-start ${
            hasPhoto ? "md:grid-cols-2" : ""
          }`}
        >
          {hasPhoto && (
            <Image
              src="/about.jpg"
              alt="Carving a woodblock"
              width={1200}
              height={900}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="w-full h-auto"
              priority
            />
          )}
          <div className="flex flex-col gap-6 max-w-xl">
            <h1 className="font-display text-5xl lg:text-6xl leading-none">
              About
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              I make mokuhanga, traditional Japanese woodblock prints, in my
              studio in Chicago. Each color is carved into its own block,
              brushed with watercolor and rice paste, and printed by hand with a
              baren. I share every step of the process online.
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

      {/* <section className="max-w-site mx-auto px-6 lg:px-16 py-12 border-t border-rule">
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-8 list-none">
          {promises.map((item) => (
            <li key={item.title} className="flex flex-col gap-2">
              <h2 className="font-display text-xl">{item.title}</h2>
              <p className="text-text-secondary leading-relaxed">{item.body}</p>
            </li>
          ))}
        </ul>
      </section> */}
    </div>
  );
}
