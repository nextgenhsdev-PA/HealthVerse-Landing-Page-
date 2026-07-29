import { CheckCircle2, Star } from "lucide-react";

const TIERS = [
  {
    name: "Free",
    tagline: "Perfect for getting started",
    price: "$0",
    features: [
      "Basic AI health review",
      "Community access",
      "1 telemedicine group",
      "3 doctor searches/month",
    ],
  },
  {
    name: "Pro",
    tagline: "For active health management",
    price: "$19",
    highlight: true,
    features: [
      "Unlimited AI reviews",
      "Priority doctor appointments",
      "Unlimited telemedicine groups",
      "Medication interaction alerts",
      "Health trend analytics",
    ],
  },
  {
    name: "Family",
    tagline: "Care for the whole family",
    price: "$39",
    features: [
      "Everything in Pro",
      "Up to 6 family members",
      "Family health dashboard",
      "Pediatric AI analysis",
      "Family doctor matching",
    ],
  },
];

export default function Pricing() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="section-eyebrow">
          <Star className="h-3.5 w-3.5" /> Simple Pricing
        </span>
        <h2 className="mt-5 text-3xl font-bold text-slate-200 sm:text-4xl">
          Start Free,{" "}
          <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
            Upgrade Anytime
          </span>
        </h2>
        <p className="mt-4 text-slate-400">
          Access core features for free. Upgrade for advanced AI analysis, priority
          appointments, and unlimited telemedicine groups.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-3">
        {TIERS.map((tier) => (
          <div
            key={tier.name}
            className={`card relative ${tier.highlight ? "border-brand-500 shadow-glow" : ""}`}
          >
            {tier.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-500 px-3 py-1 text-[11px] font-semibold text-navy-950">
                Most Popular
              </span>
            )}
            <p className="font-semibold text-slate-200">{tier.name}</p>
            <p className="text-xs text-slate-500">{tier.tagline}</p>
            <p className="mt-4 text-3xl font-bold text-slate-200">
              {tier.price}
              <span className="text-sm font-normal text-slate-500">/month</span>
            </p>

            <ul className="mt-5 space-y-2.5">
              {tier.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-slate-400">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-400" />
                  {f}
                </li>
              ))}
            </ul>

            <button
              className={`mt-6 w-full justify-center ${
                tier.highlight ? "btn-primary" : "btn-secondary"
              }`}
            >
              Choose {tier.name}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
