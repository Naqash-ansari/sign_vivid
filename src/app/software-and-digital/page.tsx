import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Code2,
  Cpu,
  Globe,
  Layers,
  Megaphone,
  MessageSquare,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  Terminal,
  TrendingUp,
  Video,
} from "lucide-react";
import DigitalShowcase from "@/components/DigitalShowcase";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Software, Apps & Social Marketing | Sign Vivid",
  description:
    "Custom websites, mobile apps, business software, social media marketing, and paid business advertising by Sign Vivid across the UK.",
};

const marqueeItems = [
  "Next.js & React Websites",
  "iOS & Android Mobile Apps",
  "Business Advertising & Paid Ads",
  "Social Media Marketing",
  "Meta, Instagram & TikTok Ads",
  "Google Local Search Ads",
  "Custom Dashboards & Portals",
  "Lead Generation Funnels",
];

const pillars = [
  {
    title: "Website Design & Development",
    badge: "Web & E-Commerce",
    desc: "High-speed business websites, online stores, and booking platforms built to convert street and search traffic into real enquiries.",
    points: ["Next.js & modern web stacks", "Mobile-first & UK local SEO", "Integrated quote & booking flows"],
    snippet: "https://yourbrand.co.uk  •  99 Lighthouse",
    featured: true,
    Icon: Globe,
  },
  {
    title: "Mobile & Web Applications",
    badge: "iOS, Android & Portals",
    desc: "Custom mobile apps, ordering tools, and client dashboards designed around how your customers and staff actually work.",
    points: ["iOS & Android app delivery", "Loyalty, push alerts & payments", "Real-time customer tracking"],
    snippet: "iOS + Android  •  Push & Apple Pay Ready",
    featured: false,
    Icon: Smartphone,
  },
  {
    title: "Custom Business Software",
    badge: "Workflow & Automation",
    desc: "Bespoke internal software, quoting calculators, and automated reporting systems that remove manual admin and scale with you.",
    points: ["Tailored dashboards & role access", "Automated email & PDF workflows", "Cloud-hosted & API connected"],
    snippet: "> sync.crm() -> automated_pipeline: ok",
    featured: false,
    Icon: Code2,
  },
  {
    title: "Social Marketing & Business Ads",
    badge: "Advertising & Growth",
    desc: "Promote your business with targeted Instagram, Facebook, TikTok, and Google ad campaigns — turning local attention into daily calls, messages, and store visits.",
    points: [
      "Paid business ad campaigns (Meta, TikTok & Google)",
      "Promotional reels, offers & monthly content management",
      "Local area targeting & Click-to-WhatsApp lead funnels",
    ],
    snippet: "+310% Local Reach  •  Paid Ads & Lead Gen",
    featured: true,
    Icon: Megaphone,
  },
];

const adPillars = [
  {
    title: "Paid Business Advertising",
    text: "We set up, design, and manage high-converting ad campaigns on Facebook, Instagram, TikTok, and Google so local customers find your business first.",
    tag: "Meta • TikTok • Google Ads",
    Icon: Target,
  },
  {
    title: "Reels, Creatives & Offers",
    text: "Scroll-stopping short videos, product promos, and grand-opening announcements built around your signage, storefront, and key offers.",
    tag: "Short-Form Video + Graphics",
    Icon: Video,
  },
  {
    title: "Local Lead & WhatsApp Funnels",
    text: "Ads connect directly to your WhatsApp, booking page, or quote form — capturing real customer enquiries instead of empty vanity likes.",
    tag: "Click-to-WhatsApp & Quote",
    Icon: BarChart3,
  },
];

const unifiedBenefits = [
  {
    title: "One brand voice, street to screen",
    text: "Your shopfront fascia, vehicle livery, website, and Instagram feed share the exact same colours, typography, and polish.",
    Icon: Layers,
  },
  {
    title: "Built for local & UK-wide growth",
    text: "Connect QR signage, Google Business visibility, fast landing pages, and targeted social campaigns into one measurable funnel.",
    Icon: TrendingUp,
  },
  {
    title: "Direct team, zero hand-offs",
    text: "Designers, developers, and signage specialists collaborate in-house so nothing gets lost between agencies.",
    Icon: ShieldCheck,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & scope",
    text: "We map your goals, users, features, and timeline — whether it is a business site, mobile app, or monthly social plan.",
    Icon: MessageSquare,
  },
  {
    step: "02",
    title: "UI/UX & prototype",
    text: "Interactive wireframes, visual layouts, and brand assets aligned with your existing or new Sign Vivid identity.",
    Icon: Sparkles,
  },
  {
    step: "03",
    title: "Build & creative",
    text: "Clean, tested production code or studio-grade social creatives built in structured milestones you can review.",
    Icon: Code2,
  },
  {
    step: "04",
    title: "Launch & growth",
    text: "Smooth deployment, store/domain setup, analytics tracking, and ongoing maintenance or monthly campaign growth.",
    Icon: Rocket,
  },
];

const packages = [
  {
    name: "Business Website",
    tag: "Most popular for local brands",
    summary: "A sharp, fast website built to showcase your work and capture quotes.",
    items: [
      "Custom multi-page design & copy polish",
      "Mobile responsive + core UK local SEO",
      "Quote / contact form & WhatsApp integration",
      "Analytics & launch support",
    ],
  },
  {
    name: "App & Custom Software",
    tag: "Tailored digital products",
    summary: "Bespoke mobile apps, customer portals, and internal business tools.",
    items: [
      "Product scoping & clickable UI prototype",
      "iOS / Android app or full-stack web portal",
      "Auth, database, payments & API sync",
      "Testing, deployment & support options",
    ],
  },
  {
    name: "Social Marketing & Business Ads",
    tag: "Advertising & monthly growth",
    summary: "Full social media management and paid business advertising to drive real local customers.",
    items: [
      "Meta, Instagram, TikTok & Google ad campaigns",
      "Monthly content calendar, reels & promo creatives",
      "Local radius targeting & WhatsApp / quote funnels",
      "Weekly optimisation & transparent ROI reporting",
    ],
  },
];

export default function SoftwareAndDigitalPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white pt-16 text-brand-dark">
        <section className="relative overflow-hidden bg-[#0C0E14] px-6 py-20 text-white sm:py-24">
          <div
            className="digital-grid-pan pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(232,114,12,0.22),transparent_42%),radial-gradient(circle_at_82%_65%,rgba(59,130,246,0.16),transparent_40%)]" />

          <div className="relative mx-auto max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
              <div>
                <div className="hero-kicker inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.24em] text-white/90 backdrop-blur">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-brand-orange" />
                  <span>Sign Vivid // Software &amp; Digital Studio</span>
                </div>

                <h1 className="mt-6 text-4xl font-black leading-[1.04] tracking-tight sm:text-5xl md:text-6xl">
                  <span className="hero-word-line">Websites, apps</span>{" "}
                  <span className="hero-word-line bg-gradient-to-r from-brand-orange via-amber-300 to-orange-400 bg-clip-text text-transparent">
                    &amp; business
                  </span>
                  <br />
                  <span className="hero-word-line">advertising.</span>
                </h1>

                <p className="hero-summary mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
                  You are now in Sign Vivid&apos;s Digital Division. Alongside signage, we build
                  custom websites and mobile apps, manage social media, and run targeted business
                  ad campaigns that bring real customers to your brand.
                </p>

                <div className="hero-actions mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/quote"
                    className="inline-flex items-center gap-2 rounded bg-brand-orange px-7 py-3.5 text-sm font-bold text-white shadow-[0_0_30px_rgba(232,114,12,0.4)] transition hover:bg-orange-600"
                  >
                    <span>Start a Digital Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href="#showcase"
                    className="rounded border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-bold text-white transition hover:border-brand-orange hover:text-brand-orange"
                  >
                    Interactive Demo
                  </a>
                </div>
              </div>

              <div data-animate="static" className="relative mx-auto w-full max-w-lg">
                <div className="digital-float relative rounded-2xl border border-white/15 bg-[#141824]/90 p-5 shadow-2xl backdrop-blur">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <span className="font-mono text-[11px] text-white/55">
                      signvivid-digital.studio
                    </span>
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                      LIVE
                    </span>
                  </div>

                  <div className="mt-4 rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-xs leading-relaxed">
                    <p className="text-white/45">{"// full-stack + growth stack"}</p>
                    <p className="mt-1.5 text-brand-orange">
                      const <span className="text-white">studio</span> = {"{"}
                    </p>
                    <p className="pl-4 text-emerald-300">
                      web: <span className="text-amber-200">&quot;Next.js &amp; E-Commerce&quot;</span>,
                    </p>
                    <p className="pl-4 text-emerald-300">
                      apps: <span className="text-amber-200">&quot;iOS &amp; Android&quot;</span>,
                    </p>
                    <p className="pl-4 text-emerald-300">
                      social: <span className="text-amber-200">&quot;Reels, Content &amp; Ads&quot;</span>,
                    </p>
                    <p className="text-brand-orange">{"}"};</p>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2.5">
                    {[
                      ["Websites", "Fast & SEO", Globe],
                      ["Apps", "iOS / Android", Smartphone],
                      ["Business Ads", "Meta & TikTok", Megaphone],
                    ].map(([title, sub, Icon]) => {
                      const ItemIcon = Icon as typeof Globe;
                      return (
                        <div
                          key={title as string}
                          className="rounded-lg border border-white/10 bg-white/5 p-3"
                        >
                          <ItemIcon className="h-4 w-4 text-brand-orange" aria-hidden="true" />
                          <p className="mt-2 text-xs font-bold text-white">{title as string}</p>
                          <p className="text-[10px] text-white/55">{sub as string}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="digital-float-delayed mt-4 flex items-center justify-between gap-4 rounded-xl border border-brand-orange/30 bg-[#1B1F2E]/95 px-4 py-3 shadow-xl backdrop-blur sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:w-64">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-orange text-white">
                      <Cpu className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-black text-white">Software + Signage</p>
                      <p className="text-[11px] text-white/60">1 unified UK team</p>
                    </div>
                  </div>
                  <span className="h-2.5 w-2.5 animate-ping rounded-full bg-brand-orange" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="digital-marquee-wrap overflow-hidden border-y border-white/10 bg-[#151822] py-3.5 text-white">
          <div className="digital-marquee-track items-center gap-8">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <div key={`${item}-${index}`} className="flex shrink-0 items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-white/80">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <AnchorNav />

        <section id="capabilities" className="bg-[#F6F6F4] px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Digital Capabilities"
              title="Software, apps and social built differently"
              text="A dedicated digital suite crafted to look sharp, load fast, and drive real enquiries alongside your signage."
            />
            <div className="grid gap-6 md:grid-cols-2">
              {pillars.map(({ title, badge, desc, points, snippet, featured, Icon }) => (
                <article
                  key={title}
                  className={`group relative overflow-hidden rounded-2xl border p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${
                    featured
                      ? "border-brand-dark bg-brand-dark text-white shadow-xl"
                      : "border-black/5 bg-white text-brand-dark shadow-sm hover:border-brand-orange/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-xl transition ${
                        featured
                          ? "bg-brand-orange text-white shadow-[0_0_20px_rgba(232,114,12,0.4)]"
                          : "bg-orange-50 text-brand-orange group-hover:bg-brand-orange group-hover:text-white"
                      }`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                        featured ? "bg-white/10 text-white/80" : "bg-brand-grey text-brand-mid"
                      }`}
                    >
                      {badge}
                    </span>
                  </div>

                  <h2 className="mt-6 text-2xl font-black">{title}</h2>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      featured ? "text-white/75" : "text-brand-mid"
                    }`}
                  >
                    {desc}
                  </p>

                  <div
                    className={`mt-5 flex items-center gap-2 rounded-lg px-3.5 py-2.5 font-mono text-xs ${
                      featured
                        ? "border border-white/10 bg-black/35 text-orange-300"
                        : "border border-gray-100 bg-brand-grey text-brand-dark"
                    }`}
                  >
                    <Terminal className="h-3.5 w-3.5 shrink-0 text-brand-orange" aria-hidden="true" />
                    <span className="truncate">{snippet}</span>
                  </div>

                  <ul
                    className={`mt-5 space-y-2 border-t pt-5 text-sm font-medium ${
                      featured ? "border-white/10 text-white/90" : "border-gray-100 text-brand-dark"
                    }`}
                  >
                    {points.map((point) => (
                      <li key={point} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="showcase" className="bg-white px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Interactive Studio Console"
              title="Preview each software & digital track"
              text="Click between Websites, Mobile Apps, Custom Software, and Social & Business Ads to inspect live UI mockups and deliverables."
            />
            <DigitalShowcase />
          </div>
        </section>

        <section id="advertising" className="bg-[#F6F6F4] px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
              <div>
                <SectionHeading
                  eyebrow="Social Marketing & Business Advertising"
                  title="Put your business in front of the right local buyers"
                  text="Good signage brings people in from the street; smart social marketing and paid ads bring them in from every phone in your area. We plan, design, launch, and optimise your business advertising end-to-end."
                />
                <div className="space-y-4">
                  {adPillars.map(({ title, text, tag, Icon }) => (
                    <article
                      key={title}
                      className="flex gap-4 rounded-xl border border-black/5 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-orange/50 hover:shadow-md"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-brand-orange">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-black text-brand-dark">{title}</h3>
                          <span className="rounded-full bg-brand-grey px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-mid">
                            {tag}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-brand-mid">{text}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-[#0C0E14] p-7 text-white shadow-2xl">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(232,114,12,0.24),transparent_48%)]" />
                <div className="relative">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-brand-orange">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-brand-orange" />
                      Ad Growth Funnel
                    </span>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white/80">
                      UK Local Targeting
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-black">
                    How our advertising turns views into enquiries
                  </h3>

                  <div className="mt-6 space-y-3">
                    {[
                      ["01", "Local Audience Targeting", "5-25 mile radius around your business"],
                      ["02", "Scroll-Stopping Ad Creative", "Reels, shopfront showcases & promo offers"],
                      ["03", "Direct Lead Capture", "Click-to-WhatsApp, calls & quote forms"],
                      ["04", "Trackable Monthly ROI", "Clear report on spend, leads & bookings"],
                    ].map(([step, label, sub]) => (
                      <div
                        key={step}
                        className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 px-4 py-3.5"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-orange text-xs font-black text-white">
                            {step}
                          </span>
                          <div>
                            <p className="text-sm font-bold text-white">{label}</p>
                            <p className="text-xs text-white/60">{sub}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/quote"
                      className="rounded bg-brand-orange px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
                    >
                      Launch an Ad Campaign
                    </Link>
                    <a
                      href={`https://wa.me/447728339751?text=${encodeURIComponent(
                        "Hi Sign Vivid, I want to promote my business with social media marketing and paid ads.",
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:border-brand-orange hover:text-brand-orange"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="relative overflow-hidden bg-[#0C0E14] px-6 py-20 text-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(232,114,12,0.16),transparent_42%)]" />
          <div className="relative mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Signage + Software"
              title="Why clients choose one studio for both"
              text="Most businesses hire separate sign makers, web developers, and social teams. With Sign Vivid, your physical and digital brand move together."
              dark
            />

            <div className="grid gap-5 md:grid-cols-3">
              {unifiedBenefits.map(({ title, text, Icon }) => (
                <article
                  key={title}
                  className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:border-brand-orange/50"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-orange text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-black">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{text}</p>
                </article>
              ))}
            </div>

            <div className="mt-14 border-t border-white/10 pt-14">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.28em] text-brand-orange">
                Animated Delivery Pipeline
              </p>
              <h3 className="text-3xl font-black">How we take your digital build live</h3>
              <div className="relative mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                <div
                  className="pointer-events-none absolute left-8 right-8 top-10 hidden h-px bg-gradient-to-r from-brand-orange/80 via-orange-300/40 to-brand-orange/80 lg:block"
                  aria-hidden="true"
                />
                {processSteps.map(({ step, title, text, Icon }) => (
                  <article
                    key={step}
                    className="relative rounded-xl border border-white/10 bg-[#141824] p-6 transition hover:-translate-y-1 hover:border-brand-orange/60"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange text-xs font-black text-white shadow-[0_0_16px_rgba(232,114,12,0.45)]">
                        {step}
                      </span>
                      <Icon className="h-4 w-4 text-white/50" aria-hidden="true" />
                    </div>
                    <h4 className="mt-5 text-xl font-black">{title}</h4>
                    <p className="mt-3 text-sm leading-relaxed text-white/65">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="packages" className="bg-brand-grey px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Flexible Scope"
              title="Ways to work with our digital team"
              text="Every build is scoped around your goals and budget. Here are the three most common starting points."
            />
            <div className="grid gap-6 lg:grid-cols-3">
              {packages.map((pkg, index) => (
                <article
                  key={pkg.name}
                  className={`flex flex-col justify-between rounded-2xl border p-7 shadow-sm transition hover:-translate-y-1.5 hover:shadow-xl ${
                    index === 1
                      ? "border-brand-orange bg-brand-dark text-white shadow-xl"
                      : "border-black/5 bg-white text-brand-dark"
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                      {pkg.tag}
                    </p>
                    <h3 className="mt-2 text-2xl font-black">{pkg.name}</h3>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        index === 1 ? "text-white/75" : "text-brand-mid"
                      }`}
                    >
                      {pkg.summary}
                    </p>
                    <ul
                      className={`mt-6 space-y-2.5 border-t pt-5 text-sm ${
                        index === 1 ? "border-white/10 text-white/90" : "border-gray-100 text-brand-dark"
                      }`}
                    >
                      {pkg.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/quote"
                    className={`mt-8 block rounded px-5 py-3 text-center text-sm font-bold transition ${
                      index === 1
                        ? "bg-brand-orange text-white hover:bg-orange-600"
                        : "bg-brand-dark text-white hover:bg-brand-orange"
                    }`}
                  >
                    Request a Quote
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-20">
          <div className="mx-auto max-w-6xl rounded-2xl bg-[#0C0E14] p-8 text-white shadow-2xl sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-orange">
                  Ready to Launch?
                </p>
                <h2 className="mt-3 text-3xl font-black">
                  Need a website, mobile app, or social media plan?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70 md:text-base">
                  Share your brief and goals. Our software and creative team will recommend the
                  clearest build route with transparent UK timelines.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/quote"
                  className="inline-flex justify-center rounded bg-brand-orange px-7 py-3.5 text-sm font-bold text-white transition hover:bg-orange-600"
                >
                  Request Free Offer
                </Link>
                <a
                  href={`https://wa.me/447728339751?text=${encodeURIComponent(
                    "Hi Sign Vivid, I would like to discuss a website, app, or social media project.",
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex justify-center rounded border border-white/25 px-7 py-3.5 text-sm font-bold text-white transition hover:border-brand-orange hover:text-brand-orange"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function AnchorNav() {
  const items = [
    ["Capabilities", "#capabilities"],
    ["Live Explorer", "#showcase"],
    ["Business Ads", "#advertising"],
    ["Pipeline", "#process"],
    ["Packages", "#packages"],
  ];

  return (
    <div className="sticky top-16 z-30 border-b border-white/10 bg-[#0C0E14]/95 px-6 text-white backdrop-blur">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 overflow-x-auto py-3.5"
        aria-label="Software and digital sections"
      >
        <span className="hidden shrink-0 items-center gap-2 text-xs font-black uppercase tracking-[0.22em] text-brand-orange sm:inline-flex">
          <span className="h-2 w-2 animate-pulse rounded-full bg-brand-orange" />
          Digital Studio
        </span>
        <div className="flex gap-2.5">
          {items.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="shrink-0 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white/75 transition hover:border-brand-orange hover:text-white"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  text: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-10">
      <p className="mb-2 text-sm font-bold uppercase tracking-[0.28em] text-brand-orange">{eyebrow}</p>
      <h2 className={`text-4xl font-black ${dark ? "text-white" : "text-brand-dark"}`}>{title}</h2>
      <p className={`mt-3 max-w-2xl text-sm leading-relaxed md:text-base ${dark ? "text-white/65" : "text-brand-mid"}`}>
        {text}
      </p>
    </div>
  );
}
