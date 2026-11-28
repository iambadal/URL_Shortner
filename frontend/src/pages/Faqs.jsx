import PublicPageLayout from "../components/PublicPageLayout";

const questions = [
  {
    question: "How do I create a short link?",
    answer:
      "Create an account, open your dashboard, paste the destination URL, and submit it to generate a short link.",
  },
  {
    question: "Can I see how many times a link was clicked?",
    answer:
      "Yes. Linkify records click activity and shows analytics for links in your account.",
  },
  {
    question: "Can I choose my own short-link alias?",
    answer:
      "Custom aliases are a Premium feature. Premium pricing and upgrades are not available in the app yet.",
  },
  {
    question: "Is there a free plan?",
    answer:
      "Yes. You can create an account and use the core link-shortening features for free.",
  },
  {
    question: "How are account passwords stored?",
    answer:
      "The backend stores password hashes rather than plain-text passwords.",
  },
  {
    question: "Where can I manage my links?",
    answer:
      "After signing in, use the dashboard and My Links area to view and manage your links.",
  },
];

export default function Faqs() {
  return (
    <PublicPageLayout
      eyebrow="Help"
      title="Frequently asked questions"
      description="A few quick answers about creating, managing, and understanding your Linkify links."
    >
      <div className="mx-auto max-w-3xl space-y-4">
        {questions.map(({ question, answer }) => (
          <details
            key={question}
            className="group rounded-2xl border border-[var(--line)] bg-white p-6 shadow-sm"
          >
            <summary className="cursor-pointer list-none pr-6 text-lg font-bold marker:hidden">
              {question}
            </summary>
            <p className="mt-4 leading-7 text-[var(--muted)]">{answer}</p>
          </details>
        ))}
      </div>
    </PublicPageLayout>
  );
}
