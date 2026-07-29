import { HeartPulse } from "lucide-react";

const FOOTER_COLS = [
  { title: "Product", links: ["AI Review", "Appointments", "Community"] },
  { title: "Company", links: ["About", "Careers", "Blog"] },
  { title: "Legal", links: ["Privacy", "Terms", "HIPAA"] },
];

export default function CTAFooter() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <div className="rounded-3xl border border-navy-700 bg-gradient-to-b from-navy-800 to-navy-900 px-6 py-16 shadow-glow">
          <h2 className="text-3xl font-bold text-slate-200 sm:text-4xl">
            Ready to Transform Your{" "}
            <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
              Health Journey
            </span>
            ?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Join hundreds of thousands of users who trust NovaHealth for AI-powered
            insights, real doctor access, and a supportive health community.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button className="btn-primary">Get Started for Free →</button>
            <button className="btn-secondary">Schedule a Demo</button>
          </div>
        </div>
      </section>

      <footer className="border-t border-navy-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-bold text-slate-200">
              <HeartPulse className="h-5 w-5 text-brand-400" />
              Nova<span className="text-brand-400">Health</span>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              AI-powered healthcare platform connecting patients, doctors, and
              communities.
            </p>
          </div>

          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold text-slate-200">{col.title}</p>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link} className="text-sm text-slate-500 hover:text-slate-300">
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>
    </>
  );
}
