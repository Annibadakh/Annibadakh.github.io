import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import CaseStudyCard from "../components/ui/CaseStudyCard";
import { caseStudies } from "../data/caseStudies";
import { caseStudiesIndex } from "../data/seo";

// /case-studies/: every case study, shareable on its own.
export default function CaseStudiesPage() {
  useEffect(() => {
    document.title = caseStudiesIndex.title;
  }, []);

  const stacks = [...new Set(caseStudies.flatMap((c) => c.stack))].slice(0, 12);

  return (
    <div className="container py-12 sm:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link to="/" className="inline-flex items-center gap-1.5 hover:text-accent-ink">
          <ArrowLeft size={15} /> Home
        </Link>
      </nav>

      <header className="mt-8 max-w-3xl">
        <p className="eyebrow">Case studies · {caseStudies.length}</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
          Decisions behind the systems
        </h1>
        <p className="mt-4 text-lg text-muted">
          How I designed and shipped production systems: payments, event-driven messaging on AWS, QR-tracked logistics and a
          privacy-first WhatsApp assistant. Each one is written like a decision record: the context, what I decided, why, and
          how it turned out.
        </p>
        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies covered">
          {stacks.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {caseStudies.map((cs, i) => (
          <CaseStudyCard key={cs.slug} cs={cs} number={i + 1} headingLevel="h2" />
        ))}
      </div>

      <div className="card mt-12 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <h2 className="text-2xl font-bold">Building something similar?</h2>
          <p className="mt-1 text-muted">I'm happy to talk through the architecture or the trade-offs.</p>
        </div>
        <Link to="/#contact" className="btn-primary rounded-full px-6">
          Get in touch <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
