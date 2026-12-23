import Link from "next/link";
import socials from "@/public/icon/socials";
import NewsletterForm from "@/components/NewsletterForm";

const links = [
  { href: "/shop", label: "Prints" },
  { href: "/print-club", label: "Print club" },
  // { href: "/about", label: "About" }, // hidden for now
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  // The signup only shows once email sending (Resend) is set up.
  const newsletterReady = Boolean(process.env.RESEND_API_KEY);

  return (
    <footer className="border-t border-rule mt-16">
      {newsletterReady && (
        <div className="max-w-site mx-auto px-6 lg:px-16 pt-12 pb-10 border-b border-rule flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <p className="font-display text-xl">
              Get first access to new prints
            </p>
            <p className="text-sm text-text-muted">
              One email when a new print is ready. No spam.
            </p>
          </div>
          <NewsletterForm />
        </div>
      )}
      <div className="max-w-site mx-auto px-6 lg:px-16 py-12 flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="font-display text-xl">vanteroprints</span>
          </div>
          <p className="text-sm text-text-muted max-w-xs leading-relaxed">
            Japanese woodblock prints, carved and printed by hand in Chicago.
          </p>
        </div>

        <div className="flex flex-col gap-5 md:items-end">
          <ul className="flex gap-6 list-none">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex gap-5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-text-muted hover:text-text-primary transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} vanteroprints
          </p>
        </div>
      </div>
    </footer>
  );
}
