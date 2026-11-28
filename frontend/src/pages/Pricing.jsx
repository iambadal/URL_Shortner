import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import PublicPageLayout from "../components/PublicPageLayout";

const freeFeatures = [
  "Create and manage short links",
  "View link click analytics",
  "Access your links from a personal dashboard",
];

const premiumFeatures = [
  "Everything in Free",
  "Custom short-link aliases",
  "Premium account features as they become available",
];

function FeatureList({ features }) {
  return (
    <ul className="mt-6 space-y-3">
      {features.map((feature) => (
        <li key={feature} className="flex gap-3 text-sm leading-6 text-[var(--muted)]">
          <Check size={18} className="mt-1 shrink-0 text-[var(--forest)]" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Pricing() {
  return (
    <PublicPageLayout
      eyebrow="Plans"
      title="Simple, transparent pricing"
      description="Start shortening links for free. Premium pricing and self-service upgrades are not available yet."
    >
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-[var(--line)] bg-white p-8 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-wider text-[var(--forest)]">
            Free
          </p>
          <p className="mt-4 text-4xl font-extrabold">$0</p>
          <p className="mt-2 text-sm text-[var(--muted)]">No payment required</p>
          <FeatureList features={freeFeatures} />
          <Link
            to="/"
            state={{ authModal: "signup" }}
            className="mt-8 block rounded-xl bg-[var(--forest-dark)] px-5 py-3 text-center font-semibold text-white transition hover:bg-[var(--forest)]"
          >
            Create a free account
          </Link>
        </section>

        <section className="rounded-2xl border-2 border-[var(--forest)] bg-white p-8 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-wider text-[var(--forest)]">
            Premium
          </p>
          <p className="mt-4 text-3xl font-extrabold">Coming soon</p>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Pricing and upgrades will be announced when available.
          </p>
          <FeatureList features={premiumFeatures} />
          <p className="mt-8 rounded-xl bg-[#edf4e9] px-4 py-3 text-sm leading-6 text-[var(--forest-dark)]">
            There is no checkout or account upgrade flow in the app yet.
          </p>
        </section>
      </div>
    </PublicPageLayout>
  );
}
