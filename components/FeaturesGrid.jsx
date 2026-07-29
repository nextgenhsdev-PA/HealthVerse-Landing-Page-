import { Brain, CalendarCheck, MessageCircle, Users, ShieldCheck, Star } from "lucide-react";

const FEATURES = [
  {
    icon: Brain,
    title: "AI Medical Review",
    desc: "Upload your medical records and get instant AI-powered analysis. Our algorithms identify patterns, flag potential concerns, and provide easy-to-understand summaries.",
  },
  {
    icon: CalendarCheck,
    title: "Doctor Appointments",
    desc: "Book appointments with verified, real doctors across specialties. Get matched with the right specialist based on your condition and preferences.",
  },
  {
    icon: MessageCircle,
    title: "Health Social Network",
    desc: "Share your health journey, ask questions, and connect with others facing similar challenges. Get community support and specialist recommendations.",
  },
  {
    icon: Users,
    title: "Telemedicine Groups",
    desc: "Join condition-specific telemedicine groups led by healthcare professionals. Learn about your illness alongside others in interactive group sessions.",
  },
  {
    icon: Star,
    title: "Specialist Matching",
    desc: "Our AI analyzes your posts and health data to recommend the most relevant specialists. Get personalized recommendations from verified providers.",
  },
  {
    icon: ShieldCheck,
    title: "HIPAA Compliant",
    desc: "Your health data is protected with enterprise-grade encryption and full HIPAA compliance. We never share your data without explicit consent.",
  },
];

export default function FeaturesGrid() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="section-eyebrow">Core Features</span>
        <h2 className="mt-5 text-3xl font-bold text-slate-200 sm:text-4xl">
          Everything You Need for{" "}
          <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
            Better Health
          </span>
        </h2>
        <p className="mt-4 text-slate-400">
          A comprehensive platform that bridges AI technology, medical expertise, and
          community support.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="card">
            <div className="mb-4 inline-flex rounded-xl bg-brand-500/10 p-3">
              <Icon className="h-5 w-5 text-brand-400" />
            </div>
            <h3 className="font-semibold text-slate-200">{title}</h3>
            <p className="mt-2 text-sm text-slate-400">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
