import { CheckCircle2, ScanLine } from "lucide-react";

const CHECKLIST = [
  "Instant analysis of blood work & lab results",
  "Medication interaction warnings",
  "Trend tracking across multiple reports",
  "Plain-language explanations of medical jargon",
];

const RESULTS = [
  { label: "Hemoglobin", value: "14.2 g/dL", status: "normal", pct: 75 },
  { label: "WBC Count", value: "7,200 /µL", status: "normal", pct: 65 },
  { label: "Platelet Count", value: "145K /µL", status: "low", pct: 40 },
  { label: "Glucose", value: "110 mg/dL", status: "borderline", pct: 55 },
];

const STATUS_COLOR = {
  normal: "text-brand-400",
  low: "text-amber-400",
  borderline: "text-amber-400",
};

export default function AIReviewShowcase() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        {/* Left: copy */}
        <div>
          <span className="section-eyebrow">
            <ScanLine className="h-3.5 w-3.5" /> AI-Powered Analysis
          </span>

          <h2 className="mt-5 text-3xl font-bold text-slate-200 sm:text-4xl">
            Let AI Review Your{" "}
            <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
              Medical Data
            </span>
          </h2>

          <p className="mt-4 text-slate-400">
            Upload lab results, prescriptions, or medical records. Our AI instantly
            analyzes patterns, cross-references medical databases, and provides clear,
            actionable insights you can discuss with your doctor.
          </p>

          <ul className="mt-6 space-y-3">
            {CHECKLIST.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-slate-300">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-400" />
                {item}
              </li>
            ))}
          </ul>

          <button className="btn-primary mt-8">Try AI Review Free →</button>
        </div>

        {/* Right: mock dashboard card */}
        <div className="card shadow-glow">
          <div className="flex items-center justify-between border-b border-navy-700 pb-4">
            <div>
              <p className="text-sm font-semibold text-slate-200">AI Health Analysis</p>
              <p className="text-xs text-slate-500">Complete Blood Count · Processed</p>
            </div>
            <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-400">
              98% Confidence
            </span>
          </div>

          <div className="mt-4 space-y-4">
            {RESULTS.map((r) => (
              <div key={r.label}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">{r.label}</span>
                  <span className="flex items-center gap-2">
                    <span className="text-slate-200">{r.value}</span>
                    <span className={`text-xs ${STATUS_COLOR[r.status]}`}>{r.status}</span>
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-navy-700">
                  <div
                    className="h-1.5 rounded-full bg-gradient-to-r from-brand-500 to-brand-400"
                    style={{ width: `${r.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-navy-700 bg-navy-900 p-4">
            <p className="text-xs font-semibold text-brand-300">✧ AI Insight</p>
            <p className="mt-1 text-xs text-slate-400">
              Your platelet count is slightly below the normal range. Consider discussing
              follow-up testing with your healthcare provider.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
