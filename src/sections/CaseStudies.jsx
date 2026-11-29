import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Section from "../components/ui/Section";
import CaseStudyCard from "../components/ui/CaseStudyCard";
import { caseStudies, featuredCaseStudies } from "../data/caseStudies";

// Home page: the featured case studies, plus a link to the full list at /case-studies/.
export default function CaseStudies() {
  return (
    <Section
      id="case-studies"
      eyebrow="Case studies"
      title="Decisions behind the systems"
      intro="Written like the decision records engineering teams keep: the context, what I decided, why, and how it turned out."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {featuredCaseStudies.map((cs) => (
          <CaseStudyCard key={cs.slug} cs={cs} number={caseStudies.indexOf(cs) + 1} />
        ))}
      </div>
      {caseStudies.length > featuredCaseStudies.length && (
        <div className="mt-8 flex justify-center">
          <Link to="/case-studies/" className="btn-primary rounded-full px-6">
            View all {caseStudies.length} case studies <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </Section>
  );
}
