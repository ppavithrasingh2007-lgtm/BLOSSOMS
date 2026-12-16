import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader, SoftCard, Note } from '@/components/ui-kit/Primitives';
import { CONDITIONS } from '@/data/conditions';

export default function Conditions() {
  return (
    <div>
      <PageHeader
        eyebrow="Health conditions"
        title="Conditions that can affect menstrual health"
        description="Plain-language explanations of ten conditions, including how they are assessed and when to ask for help. Symptoms alone cannot confirm any of them."
        tone="blossom"
      >
        <Link to="/explore/ask" className="btn-secondary">When should I see someone?</Link>
      </PageHeader>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {CONDITIONS.map((condition) => (
          <Link
            key={condition.slug}
            to={`/explore/conditions/${condition.slug}`}
            className="group flex flex-col rounded-[1.5rem] border border-border/80 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
          >
            <h2 className="text-lg font-semibold leading-snug">{condition.name}</h2>
            <p className="mt-1.5 flex-1 text-[0.86rem] leading-relaxed text-ink">{condition.tagline}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {condition.signs.slice(0, 2).map((sign) => (
                <li key={sign} className="pill bg-blossom text-plum">{sign}</li>
              ))}
            </ul>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-plum">
              Read more
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>

      <Note tone="peach">
        This page is education, not diagnosis. If something feels wrong, painful or unusual for you, that is reason
        enough to ask a health professional — you do not need to be certain first.
      </Note>

      <SoftCard tone="lilac" className="mt-6">
        <h2 className="text-lg font-semibold">If you are worried right now</h2>
        <p className="mt-1.5 text-[0.88rem] leading-relaxed text-ink">
          Seek urgent help for sudden severe pelvic or abdominal pain, very heavy bleeding with dizziness or fainting,
          or a high temperature with a rash while wearing a tampon. In an emergency, contact your local emergency number.
        </p>
      </SoftCard>
    </div>
  );
}
