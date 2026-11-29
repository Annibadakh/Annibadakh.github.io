import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const ROWS = [
  ["context", "Context"],
  ["decision", "Decision"],
  ["why", "Why"],
  ["result", "Result"],
];

// A case study as an Architecture Decision Record (ADR) card. Used on the home page and /case-studies/.
export default function CaseStudyCard({ cs, number, headingLevel = "h3" }) {
  const Heading = headingLevel;
  const headline = cs.metrics[0];
  return (
    <article className="card flex min-w-0 flex-col overflow-hidden">
      <header className="grid gap-2 border-b border-dashed border-line px-6 py-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            ADR-{String(number).padStart(3, "0")} · {cs.period}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-second/40 bg-second/10 px-2 py-0.5 font-mono text-[10.5px] text-ink">
            <CheckCircle2 size={12} className="text-second" /> Shipped · in production
          </span>
        </div>
        <Heading className="text-xl font-bold sm:text-2xl">
          <Link to={`/case-studies/${cs.slug}/`} className="hover:text-accent-ink">
            {cs.title}
          </Link>
        </Heading>
        <p className="text-sm text-muted">{cs.subtitle}</p>
      </header>

      <dl className="flex-1 px-6 py-2">
        {ROWS.map(([key, label]) => (
          <div key={key} className="grid gap-1 border-b border-line py-3.5 last:border-b-0 sm:grid-cols-[100px_minmax(0,1fr)] sm:gap-4">
            <dt className="pt-0.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent-ink">{label}</dt>
            <dd className="text-sm">{cs.adr[key]}</dd>
          </div>
        ))}
      </dl>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-chip/40 px-6 py-4">
        <p className="flex min-w-0 items-baseline gap-2">
          <span className="font-display text-2xl font-bold tabular-nums">{headline.value}</span>
          <span className="text-sm text-muted">{headline.label}</span>
        </p>
        <Link
          to={`/case-studies/${cs.slug}/`}
          className="btn-ghost rounded-full bg-surface !py-2"
          aria-label={`Read the full ${cs.title} case study`}
        >
          Full case study <ArrowRight size={15} />
        </Link>
      </footer>
    </article>
  );
}
