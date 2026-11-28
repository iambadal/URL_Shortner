import { ArrowRight, BarChart3, Link2, Share2 } from "lucide-react";
import { Link } from "react-router-dom";
import PublicPageLayout from "../components/PublicPageLayout";

const steps = [
  {
    number: "01",
    icon: Link2,
    title: "Create your account",
    description:
      "Sign up to keep your links organized and access them from your dashboard.",
  },
  {
    number: "02",
    icon: ArrowRight,
    title: "Shorten a link",
    description:
      "Paste a destination URL and Linkify creates a short link you can copy.",
  },
  {
    number: "03",
    icon: Share2,
    title: "Share it anywhere",
    description:
      "Use your short link in messages, posts, documents, or wherever you share URLs.",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Review link activity",
    description:
      "Use your dashboard and analytics to see how your links are performing.",
  },
];

export default function HowItWorks() {
  return (
    <PublicPageLayout
      eyebrow="A simpler way to share"
      title="How Linkify works"
      description="Turn a long destination into a shareable short link, then keep track of it from one place."
    >
      <ol className="grid gap-5 md:grid-cols-2">
        {steps.map(({ number, icon: Icon, title, description }) => (
          <li
            key={number}
            className="rounded-2xl border border-[var(--line)] bg-white p-7 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf4e9] text-[var(--forest)]">
                <Icon size={23} />
              </span>
              <span className="text-sm font-bold tracking-widest text-[var(--muted)]">
                {number}
              </span>
            </div>
            <h2 className="mt-6 text-xl font-bold">{title}</h2>
            <p className="mt-2 leading-7 text-[var(--muted)]">{description}</p>
          </li>
        ))}
      </ol>

      <div className="mt-8 rounded-2xl bg-[var(--forest-dark)] p-8 text-white sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold">Ready to make your first link?</h2>
          <p className="mt-2 text-white/75">Create an account to get started.</p>
        </div>
        <Link
          to="/"
          state={{ authModal: "signup" }}
          className="mt-6 inline-flex rounded-xl bg-[var(--lime)] px-5 py-3 font-semibold text-[var(--forest-dark)] transition hover:bg-[var(--lime-dark)] sm:mt-0"
        >
          Get started free
        </Link>
      </div>
    </PublicPageLayout>
  );
}
