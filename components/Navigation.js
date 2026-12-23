"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import socials from "@/public/icon/socials";

const links = [
  { href: "/shop", label: "Prints" },
  { href: "/print-club", label: "Print club" },
  // { href: "/about", label: "About" }, // hidden for now
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href) =>
    href === "/shop" ? pathname.startsWith("/shop") : pathname === href;

  return (
    <nav className="fixed bg-paper bg-grain top-0 left-0 right-0 z-50 pt-[env(safe-area-inset-top)]">
      <div className="border-b border-rule">
        <div className="max-w-site mx-auto px-6 lg:px-16 h-[78px] flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="vanteroprints, home"
          >
            <span className="font-display text-2xl lg:text-[1.7rem] text-text-primary">
              vanteroprints
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            <ul className="flex gap-8 list-none">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`text-[0.95rem] underline underline-offset-[6px] transition-colors ${
                      isActive(l.href)
                        ? "text-text-primary decoration-current"
                        : "text-text-secondary decoration-transparent hover:text-text-primary hover:decoration-rule"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4 border-l border-rule pl-8">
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
          </div>

          <button
            className="md:hidden flex flex-col gap-2 p-1 cursor-pointer"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span
              className={`block w-6 h-px bg-text-primary transition-transform duration-200 ${
                open ? "rotate-45 translate-y-[9px]" : ""
              }`}
            />
            <span
              className={`block w-6 h-px bg-text-primary transition-opacity duration-200 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-px bg-text-primary transition-transform duration-200 ${
                open ? "-rotate-45 -translate-y-[9px]" : ""
              }`}
            />
          </button>
        </div>

        {open && (
          <div className="md:hidden px-6 pb-6 flex flex-col gap-4 border-t border-rule pt-5">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`font-display text-2xl ${
                  isActive(l.href) ? "text-text-primary" : "text-text-secondary"
                }`}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <div className="flex gap-5 pt-4 border-t border-rule">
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
          </div>
        )}
      </div>
    </nav>
  );
}
