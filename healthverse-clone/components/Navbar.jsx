import { HeartPulse } from "lucide-react";

const LINKS = ["Features", "AI Review", "Community", "Telemedicine", "Pricing"];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-navy-800 bg-navy-950/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2 font-bold text-slate-200">
          <HeartPulse className="h-5 w-5 text-brand-400" />
          Nova<span className="text-brand-400">Health</span>
        </div>

        <ul className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
          {LINKS.map((link) => (
            <li key={link} className="cursor-pointer transition-colors hover:text-slate-200">
              {link}
            </li>
          ))}
        </ul>

        <button className="btn-primary">Get Started →</button>
      </nav>
    </header>
  );
}
