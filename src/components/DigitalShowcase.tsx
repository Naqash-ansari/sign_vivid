"use client";

import Link from "next/link";
import {
  Activity,
  Bell,
  Check,
  Code2,
  Globe,
  Heart,
  Megaphone,
  Smartphone,
  Sparkles,
  Terminal,
} from "lucide-react";
import { useState } from "react";

type TrackKey = "websites" | "apps" | "software" | "social";

type Track = {
  key: TrackKey;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  timeline: string;
  deliverables: string[];
  tags: string[];
  Icon: typeof Globe;
};

const tracks: Track[] = [
  {
    key: "websites",
    label: "Websites",
    eyebrow: "Web Design & Development",
    title: "Fast, conversion-focused websites built for your business",
    description:
      "From local business brochure sites to custom e-commerce storefronts and booking platforms, every site is engineered for mobile speed, local UK SEO, and effortless lead capture.",
    timeline: "2-4 weeks",
    deliverables: [
      "Custom responsive UI tailored to your brand identity",
      "Quote forms, online bookings, and WhatsApp lead routing",
      "Technical SEO structure, metadata, and analytics setup",
      "Managed hosting guidance, SSL, and post-launch support",
    ],
    tags: ["Next.js", "React", "E-Commerce", "SEO Ready"],
    Icon: Globe,
  },
  {
    key: "apps",
    label: "Mobile Apps",
    eyebrow: "iOS, Android & Customer Portals",
    title: "Branded mobile apps that keep customers coming back",
    description:
      "Whether you run a hospitality brand, retail chain, or service business, we design and build intuitive mobile experiences for ordering, loyalty, bookings, and real-time updates.",
    timeline: "4-8 weeks",
    deliverables: [
      "Cross-platform iOS & Android builds with native feel",
      "Push notifications, loyalty cards, and in-app bookings",
      "Secure customer accounts, payments, and order tracking",
      "App Store & Google Play release preparation",
    ],
    tags: ["iOS & Android", "React Native", "Push Alerts", "Payments"],
    Icon: Smartphone,
  },
  {
    key: "software",
    label: "Custom Software",
    eyebrow: "Portals, Dashboards & Automation",
    title: "Tailored web software built around your workflow",
    description:
      "Replace messy spreadsheets with clean internal dashboards, quoting tools, CRM integrations, and automated client portals built specifically for how your team operates.",
    timeline: "4-10 weeks",
    deliverables: [
      "Custom admin dashboards, staff portals, and reporting",
      "CRM, accounting, and third-party API integrations",
      "Role-based access control and cloud database architecture",
      "Automated notifications, PDF quotes, and email workflows",
    ],
    tags: ["Dashboards", "APIs & CRM", "Cloud Backend", "Automation"],
    Icon: Code2,
  },
  {
    key: "social",
    label: "Social & Business Ads",
    eyebrow: "Social Marketing & Paid Advertising",
    title: "Promote your business with targeted social media & paid ads",
    description:
      "We manage your social media and run targeted advertising campaigns on Instagram, Facebook, TikTok, and Google to bring local footfall, WhatsApp enquiries, and online sales straight to your business.",
    timeline: "Monthly / Campaign-based",
    deliverables: [
      "Targeted Meta, Instagram, TikTok & Google business ad campaigns",
      "Promotional reels, offer graphics & shopfront launch creatives",
      "Local UK radius targeting & Click-to-WhatsApp / Quote lead funnels",
      "Weekly ad optimisation and clear monthly ROI & lead reporting",
    ],
    tags: ["Business Ads", "Meta & TikTok", "Local Targeting", "Lead Gen"],
    Icon: Megaphone,
  },
];

export default function DigitalShowcase() {
  const [activeKey, setActiveKey] = useState<TrackKey>("websites");
  const active = tracks.find((track) => track.key === activeKey) ?? tracks[0];

  return (
    <div
      data-animate="static"
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#12151E] p-6 text-white shadow-2xl sm:p-8 lg:p-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(232,114,12,0.18),transparent_42%),radial-gradient(circle_at_10%_90%,rgba(59,130,246,0.12),transparent_40%)]" />

      <div
        className="relative flex flex-wrap gap-2 border-b border-white/10 pb-6"
        role="tablist"
        aria-label="Digital and software capabilities"
      >
        {tracks.map((track) => {
          const Icon = track.Icon;
          const isSelected = track.key === active.key;
          return (
            <button
              key={track.key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveKey(track.key)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition ${
                isSelected
                  ? "bg-brand-orange text-white shadow-[0_0_24px_rgba(232,114,12,0.45)]"
                  : "border border-white/10 bg-white/5 text-white/70 hover:border-brand-orange/50 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{track.label}</span>
            </button>
          );
        })}
      </div>

      <div
        key={active.key}
        data-animate="static"
        className="digital-tab-enter relative mt-8 grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center"
      >
        <div data-animate="static">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-orange/30 bg-brand-orange/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-brand-orange">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{active.eyebrow}</span>
          </div>
          <h3 className="mt-4 text-3xl font-black leading-tight text-white">
            {active.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            {active.description}
          </p>

          <ul className="mt-6 space-y-3">
            {active.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm font-medium text-white/90">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-orange/20 text-brand-orange">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {active.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/75"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href="/quote"
              className="rounded bg-brand-orange px-6 py-3 text-sm font-bold text-white shadow-[0_0_24px_rgba(232,114,12,0.35)] transition hover:bg-orange-600"
            >
              Discuss {active.label}
            </Link>
            <span className="text-xs font-bold uppercase tracking-widest text-white/50">
              Timeline: <strong className="text-white">{active.timeline}</strong>
            </span>
          </div>
        </div>

        <TrackMockup activeKey={active.key} />
      </div>
    </div>
  );
}

function TrackMockup({ activeKey }: { activeKey: TrackKey }) {
  if (activeKey === "websites") {
    return (
      <div
        data-animate="static"
        className="overflow-hidden rounded-xl border border-white/15 bg-[#0B0D13] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="rounded bg-white/5 px-3 py-1 font-mono text-[11px] text-white/60">
            https://yourbrand.co.uk
          </span>
          <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            99 Speed
          </span>
        </div>

        <div className="p-5">
          <div className="rounded-lg border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-5">
            <span className="inline-block rounded-full bg-brand-orange/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-brand-orange">
              Live Storefront
            </span>
            <p className="mt-3 text-xl font-black text-white">High-Converting Web Experience</p>
            <p className="mt-1.5 text-xs text-white/60">
              Instant quote flow, mobile checkout, and UK local SEO baked in.
            </p>
            <div className="mt-4 flex gap-2">
              <span className="rounded bg-brand-orange px-3 py-1.5 text-[11px] font-bold text-white">
                Book Now
              </span>
              <span className="rounded border border-white/15 px-3 py-1.5 text-[11px] font-bold text-white/80">
                View Demo
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              ["Load Time", "0.8s"],
              ["SEO Score", "100%"],
              ["Leads", "+3.4x"],
            ].map(([label, val]) => (
              <div key={label} className="rounded-lg border border-white/10 bg-white/5 p-3 text-center">
                <p className="text-lg font-black text-white">{val}</p>
                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/50">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (activeKey === "apps") {
    return (
      <div data-animate="static" className="flex justify-center">
        <div className="w-full max-w-[300px] rounded-[2rem] border-4 border-white/15 bg-[#0B0D13] p-4 shadow-2xl">
          <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-white/20" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-brand-orange">
                Customer App
              </p>
              <p className="text-base font-black text-white">Brand Rewards</p>
            </div>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange/20 text-brand-orange">
              <Bell className="h-4 w-4 animate-pulse" aria-hidden="true" />
            </span>
          </div>

          <div className="digital-float mt-4 rounded-xl bg-gradient-to-br from-brand-orange to-orange-600 p-4 text-white shadow-lg">
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/80">
              Active Pass
            </p>
            <p className="mt-1 text-2xl font-black">1,240 pts</p>
            <p className="mt-2 text-xs text-white/85">Tap to redeem in-store or online</p>
          </div>

          <div className="mt-4 space-y-2.5">
            {[
              ["Order #4082", "Ready for pickup"],
              ["Push Alert", "20% weekend offer sent"],
              ["Apple / Google Pay", "1-tap checkout enabled"],
            ].map(([title, sub]) => (
              <div
                key={title}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2.5"
              >
                <div>
                  <p className="text-xs font-bold text-white">{title}</p>
                  <p className="text-[10px] text-white/55">{sub}</p>
                </div>
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (activeKey === "software") {
    const bars = [42, 68, 54, 86, 72, 95];
    return (
      <div
        data-animate="static"
        className="overflow-hidden rounded-xl border border-white/15 bg-[#0B0D13] p-5 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-brand-orange" aria-hidden="true" />
            <span className="font-mono text-xs font-bold text-white">ops-portal.signvivid</span>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
            <Activity className="h-3 w-3" aria-hidden="true" />
            API Synced
          </span>
        </div>

        <div className="mt-4 rounded-lg border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-white/60">Monthly Automated Jobs</span>
            <span className="font-black text-brand-orange">+42% Efficiency</span>
          </div>
          <div className="mt-4 flex h-24 items-end gap-2">
            {bars.map((height, idx) => (
              <div
                key={idx}
                className="digital-bar-grow flex-1 rounded-t bg-gradient-to-t from-brand-orange/40 to-brand-orange"
                style={{ height: `${height}%`, animationDelay: `${idx * 80}ms` }}
              />
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-white/10 bg-black/50 p-3 font-mono text-[11px] leading-relaxed text-white/75">
          <p className="text-emerald-400">&gt; webhook.dispatch(&quot;quote.approved&quot;)</p>
          <p className="text-white/55">&gt; syncing CRM + invoicing pipeline... ok (48ms)</p>
        </div>
      </div>
    );
  }

  return (
    <div
      data-animate="static"
      className="overflow-hidden rounded-xl border border-white/15 bg-[#0B0D13] p-5 shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-orange">
          <span className="h-2 w-2 animate-pulse rounded-full bg-brand-orange" />
          Business Ad Campaign Live
        </span>
        <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-white/80">
          Meta • TikTok • Google
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-lg border border-white/10 bg-gradient-to-br from-brand-orange/30 via-white/5 to-purple-500/20 p-4">
          <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white">
            Sponsored Local Ad
          </span>
          <p className="mt-2.5 text-base font-black text-white">
            Shopfront Reveal + Offer Campaign
          </p>
          <p className="mt-1.5 text-xs text-white/70">
            10-mile local radius • Click-to-WhatsApp &amp; Quote CTA
          </p>
          <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-3 text-xs font-bold text-white">
            <span className="flex items-center gap-1.5">
              <Heart className="h-4 w-4 animate-pulse fill-brand-orange text-brand-orange" aria-hidden="true" />
              <span>28.4k local views</span>
            </span>
            <span className="rounded bg-brand-orange px-2 py-0.5 text-[10px]">Active</span>
          </div>
        </div>

        <div className="space-y-2.5">
          {[
            ["Local Reach", "+310%"],
            ["Ad ROAS", "4.8x"],
            ["New Enquiries", "82 / mo"],
          ].map(([label, val]) => (
            <div key={label} className="rounded-lg border border-white/10 bg-white/5 p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-white/50">
                {label}
              </p>
              <p className="mt-0.5 text-base font-black text-white">{val}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
