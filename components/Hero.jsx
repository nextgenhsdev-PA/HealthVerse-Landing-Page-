import { Sparkles, Play } from "lucide-react";

const STATS = [
  { value: "500K+", label: "Active Users" },
  { value: "10K+", label: "Verified Doctors" },
  { value: "1M+", label: "AI Reviews" },
  { value: "99.9%", label: "Uptime" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-radial-glow">
      <div className="mx-auto max-w-5xl px-6 py-24 text-center">
        <span className="section-eyebrow mx-auto mb-6">
          <Sparkles className="h-3.5 w-3.5" /> AI-Powered Healthcare Revolution
        </span>

        <h1 className="text-4xl font-bold leading-tight text-slate-200 sm:text-6xl">
          Your Health,{" "}
          <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
            Reimagined
          </span>{" "}
          with AI & Community
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-slate-400">
          AI-powered medical data review, real doctor appointments, health social
          networking, and telemedicine groups — all in one platform.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button className="btn-primary">Start Your Health Journey →</button>
          <button className="btn-secondary">
            <Play className="h-4 w-4" /> Watch Demo
          </button>
        </div>

        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-bold text-slate-200 sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
