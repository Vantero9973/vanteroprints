import ContactForm from "@/components/ContactForm";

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
  // The form only appears once email sending is set up.
  const formReady = Boolean(process.env.RESEND_API_KEY);

  return (
    <div className="pt-[var(--nav-h)]">
      <div className="max-w-site mx-auto px-6 lg:px-16 py-16 lg:py-24">
        <div
          className={
            formReady
              ? "grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-14 lg:gap-24 items-start"
              : "max-w-xl"
          }
        >
          <div className="flex flex-col">
            <h1
              className={`font-display text-5xl leading-none mb-8 ${formReady ? "lg:text-6xl" : "lg:text-7xl"}`}
            >
              Get in touch
            </h1>

            <p className="text-lg text-text-secondary leading-relaxed mb-10 max-w-md">
              Questions about a print, the print club, a commission, or anything
              else.{" "}
              {formReady
                ? "Send a message here, or email me directly."
                : "Email me directly."}
            </p>

            <a
              href="mailto:vanteroprints@gmail.com"
              className="link font-display text-2xl lg:text-[1.7rem] text-text-primary self-start break-all"
            >
              vanteroprints@gmail.com
            </a>

            <div className="mt-14 pt-8 border-t border-rule">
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

          {formReady && (
            <div className="lg:pt-4">
              <ContactForm />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
