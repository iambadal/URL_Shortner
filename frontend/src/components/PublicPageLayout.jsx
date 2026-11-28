import PublicNav from "./PublicNav";

export default function PublicPageLayout({
  eyebrow,
  title,
  description,
  children,
}) {
  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <header className="bg-[var(--forest-dark)] text-white">
        <PublicNav />
      </header>

      <main className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--forest)]">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            {description}
          </p>
        </div>

        <div className="mt-12">{children}</div>
      </main>

      <footer className="border-t border-[var(--line)] px-6 py-8 text-center text-sm text-[var(--muted)]">
        Linkify — shorten, share, and understand your links.
      </footer>
    </div>
  );
}
