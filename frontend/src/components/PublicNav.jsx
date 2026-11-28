import { Link, useNavigate } from "react-router-dom";
import { Link2 } from "lucide-react";

const links = [
  { to: "/#features", label: "Features" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/pricing", label: "Pricing" },
  { to: "/faqs", label: "FAQs" },
];

export default function PublicNav({ onAuth }) {
  const navigate = useNavigate();

  const openAuth = (authModal) => {
    if (onAuth) {
      onAuth(authModal);
      return;
    }

    navigate("/", { state: { authModal } });
  };

  return (
    <nav className="relative z-10 mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6 lg:px-8">
      <Link to="/" className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-lime-200">
          <Link2 size={26} strokeWidth={3} />
        </span>
        <span className="text-2xl font-bold tracking-tight">Linkify</span>
      </Link>

      <div className="order-3 flex w-full flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-200 md:order-none md:w-auto">
        {links.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className="transition hover:text-white"
          >
            {label}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => openAuth("login")}
          className="rounded-xl border border-white/25 px-4 py-2.5 text-sm font-medium transition hover:bg-white/10"
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => openAuth("signup")}
          className="rounded-xl bg-[var(--lime)] px-4 py-2.5 text-sm font-semibold text-[var(--forest-dark)] transition hover:bg-[var(--lime-dark)]"
        >
          Sign up
        </button>
      </div>
    </nav>
  );
}
