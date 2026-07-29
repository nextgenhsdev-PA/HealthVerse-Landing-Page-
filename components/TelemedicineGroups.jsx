import { Video, Users } from "lucide-react";

const GROUPS = [
  {
    title: "Diabetes Management",
    doctor: "Dr. Sarah Mitchell",
    tags: ["Blood Sugar Control", "Diet Planning", "Exercise"],
    time: "Tomorrow, 3:00 PM",
    members: 234,
  },
  {
    title: "Heart Health 101",
    doctor: "Dr. James Park",
    tags: ["Blood Pressure", "Cholesterol", "Cardiac Rehab"],
    time: "Wed, 5:00 PM",
    members: 189,
  },
  {
    title: "Mental Wellness Circle",
    doctor: "Dr. Lisa Wang",
    tags: ["Anxiety", "Stress Management", "Mindfulness"],
    time: "Thu, 7:00 PM",
    members: 312,
  },
];

export default function TelemedicineGroups() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="section-eyebrow">
          <Video className="h-3.5 w-3.5" /> Telemedicine Groups
        </span>
        <h2 className="mt-5 text-3xl font-bold text-slate-200 sm:text-4xl">
          Learn Together,{" "}
          <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
            Heal Together
          </span>
        </h2>
        <p className="mt-4 text-slate-400">
          Join telemedicine groups led by specialists. Learn about your condition with
          others who share your journey, in real-time interactive sessions.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {GROUPS.map((group) => (
          <div key={group.title} className="card">
            <div className="mb-3 inline-flex rounded-xl bg-brand-500/10 p-3">
              <Video className="h-5 w-5 text-brand-400" />
            </div>
            <h3 className="font-semibold text-slate-200">{group.title}</h3>
            <p className="text-xs text-slate-500">{group.doctor}</p>

            <div className="mt-3 flex flex-wrap gap-2">
              {group.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-navy-700 px-2.5 py-1 text-[11px] text-slate-400"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
              <span>Next session: {group.time}</span>
              <span className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" /> {group.members}
              </span>
            </div>

            <button className="btn-secondary mt-4 w-full justify-center">Join Group →</button>
          </div>
        ))}
      </div>
    </section>
  );
}
