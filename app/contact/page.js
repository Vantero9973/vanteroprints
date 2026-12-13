export const metadata = {
  title: "Contact",
  description: "Get in touch with Vantero Prints.",
};

const socials = [
  { label: "TikTok", href: "https://tiktok.com/@vanteroprints" },
  { label: "Instagram", href: "https://instagram.com/vanteroprints" },
  { label: "YouTube", href: "https://youtube.com/@vanteroprints" },
];

export default function ContactPage() {
  return (
    <div className="pt-[122px]">
      <div className="max-w-site mx-auto px-6 lg:px-16 py-20 lg:py-28">
        <div className="max-w-xl">
          <h1 className="font-display text-5xl lg:text-7xl leading-none mb-8">
            Get in touch
          </h1>

          <p className="text-lg text-text-secondary leading-relaxed mb-10 max-w-md">
            Questions about a print, custom commissions, or anything else: email
            me directly.
          </p>

          <a
            href="mailto:vanteroprints@gmail.com"
            className="link font-display text-2xl lg:text-3xl text-text-primary"
          >
            vanteroprints@gmail.com
          </a>

          <div className="mt-16 pt-10 border-t border-rule">
            <h2 className="text-text-muted mb-4">Follow along as I carve</h2>
            <ul className="flex gap-8 list-none">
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
      </div>
    </div>
  );
}
