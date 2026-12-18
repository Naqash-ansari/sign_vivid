import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Clock, Mail, MapPin, Phone } from "lucide-react";

const signageLinks = [
  { label: "All Configurators", href: "/configurator-selection" },
  { label: "LED Neon", href: "/led-neon-configurator" },
  { label: "Glass Neon", href: "/glass-neon-configurator" },
  { label: "3D Letters", href: "/letters-configurator" },
  { label: "Moss Signs", href: "/moss-configurator" },
];

const studioLinks = [
  { label: "Software & Digital", href: "/software-and-digital", badge: "New" },
  { label: "Prices & Process", href: "/prices-and-process" },
  { label: "Projects", href: "/project" },
  { label: "Support & FAQs", href: "/support" },
  { label: "Request a Quote", href: "/quote" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#111319] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(232,114,12,0.16),transparent_38%),radial-gradient(circle_at_88%_100%,rgba(232,114,12,0.1),transparent_35%)]" />

      <div className="relative mx-auto max-w-6xl px-6 pb-10 pt-16">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.95fr_1.15fr]">
          <div>
            <Link href="/" className="inline-flex rounded-lg bg-white px-3.5 py-2 shadow-sm">
              <Image
                src="/nlogo.webp"
                alt="Sign Vivid"
                width={190}
                height={80}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              Sign Vivid crafts custom illuminated signage, shopfront fascias, websites, mobile
              apps, and social media campaigns — handled in-house across the UK.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/80">
              <MapPin className="h-3.5 w-3.5 text-brand-orange" aria-hidden="true" />
              <span>UK Nationwide Delivery &amp; Fitting</span>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-orange">
              Signage Products
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              {signageLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/70 transition hover:text-brand-orange"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-orange">
              Studio &amp; Digital
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              {studioLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-white/70 transition hover:text-brand-orange"
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="rounded-full bg-brand-orange/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-orange">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-orange">
              Contact Us
            </p>
            <div className="mt-5 space-y-3 text-sm">
              <a
                href="tel:+447728339751"
                className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-semibold text-white transition hover:border-brand-orange/60 hover:text-brand-orange"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand-orange" aria-hidden="true" />
                <span>+44 7728 339751</span>
              </a>

              <a
                href="mailto:info@signvivid.co.uk"
                className="flex items-center gap-3 text-white/75 transition hover:text-brand-orange"
              >
                <Mail className="h-4 w-4 shrink-0 text-brand-orange" aria-hidden="true" />
                <span>info@signvivid.co.uk</span>
              </a>

              <a
                href="mailto:sales@signvivid.co.uk"
                className="flex items-center gap-3 text-white/75 transition hover:text-brand-orange"
              >
                <Mail className="h-4 w-4 shrink-0 text-brand-orange" aria-hidden="true" />
                <span>sales@signvivid.co.uk</span>
              </a>

              <p className="flex items-center gap-3 pt-1 text-xs text-white/55">
                <Clock className="h-4 w-4 shrink-0 text-white/40" aria-hidden="true" />
                <span>Mon - Fri: 9:00 - 17:00</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Sign Vivid Ltd. All rights reserved.</p>

          <p className="font-semibold uppercase tracking-[0.2em] text-white/60">
            Design &nbsp;•&nbsp; Print &nbsp;•&nbsp; Sign &nbsp;•&nbsp; Software
          </p>

          <a
            href="#"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-semibold text-white/75 transition hover:border-brand-orange hover:text-brand-orange"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
