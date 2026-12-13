import Link from "next/link";
import Seal from "@/components/Seal";
import socials from "@/public/icon/socials";

const links = [
  { href: "/", label: "Prints" },
  { href: "/print-club", label: "Print club" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-rule mt-16">
      <div className="max-w-site mx-auto px-6 lg:px-16 py-12 flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Seal size={24} />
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
