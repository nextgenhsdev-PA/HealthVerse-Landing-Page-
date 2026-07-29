import { MessageSquare, CheckCircle2 } from "lucide-react";

const POSTS = [
  {
    name: "Sarah Johnson",
    tag: "Diabetes Support",
    time: "3 hours ago",
    text: "Just got my A1C results back and it dropped from 8.2 to 6.9! The diet changes recommended by the community really helped.",
    likes: 47,
    comments: 13,
  },
  {
    name: "Mike Rodriguez",
    tag: "Heart Health",
    time: "5 hours ago",
    text: 'Can anyone explain what "ejection fraction" means in simple terms? My cardiologist mentioned it but I forgot to ask.',
    likes: 22,
    comments: 9,
  },
];

const BENEFITS = [
  "Share health experiences anonymously or publicly",
  "AI-powered specialist recommendations based on your posts",
  "Condition-specific support communities",
  "Verified doctor responses and guidance",
];

export default function CommunitySection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        {/* Left: mock feed */}
        <div className="space-y-4">
          {POSTS.map((post) => (
            <div key={post.name} className="card">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500/20 text-sm font-semibold text-brand-300">
                  {post.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-200">{post.name}</p>
                  <p className="text-xs text-slate-500">
                    {post.time} · {post.tag}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-400">{post.text}</p>
              <div className="mt-3 flex gap-4 text-xs text-slate-500">
                <span>♡ {post.likes}</span>
                <span className="flex items-center gap-1">
                  <MessageSquare className="h-3.5 w-3.5" /> {post.comments}
                </span>
              </div>
            </div>
          ))}

          <div className="card flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-200">
                Dr. Emily Chen <span className="text-brand-400">· Verified Specialist</span>
              </p>
              <p className="text-xs text-slate-500">Endocrinologist · Recommended for you</p>
            </div>
            <button className="btn-secondary px-4 py-1.5 text-xs">Book</button>
          </div>
        </div>

        {/* Right: copy */}
        <div>
          <span className="section-eyebrow">
            <MessageSquare className="h-3.5 w-3.5" /> Health Social Network
          </span>

          <h2 className="mt-5 text-3xl font-bold text-slate-200 sm:text-4xl">
            Share, Learn &{" "}
            <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
              Get Recommended
            </span>
          </h2>

          <p className="mt-4 text-slate-400">
            Post your health concerns, get support from the community, and receive
            personalized specialist recommendations. Our AI analyzes your posts to match
            you with relevant healthcare providers.
          </p>

          <ul className="mt-6 space-y-3">
            {BENEFITS.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-slate-300">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-400" />
                {item}
              </li>
            ))}
          </ul>

          <button className="btn-primary mt-8">Join the Community →</button>
        </div>
      </div>
    </section>
  );
}
