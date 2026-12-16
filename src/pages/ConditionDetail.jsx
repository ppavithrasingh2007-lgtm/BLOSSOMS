import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { PageHeader, SoftCard, Note } from '@/components/ui-kit/Primitives';
import InfoAccordion from '@/components/ui-kit/InfoAccordion';
import { CONDITIONS, getCondition } from '@/data/conditions';
import NotFound from './NotFound';

export default function ConditionDetail() {
  const { slug } = useParams();
  const condition = getCondition(slug);

  if (!condition) return <NotFound />;

  const related = CONDITIONS.filter((c) => c.slug !== condition.slug).slice(0, 3);

  return (
    <div>
      <Link to="/explore/conditions" className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-plum">
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        All conditions
      </Link>

      <PageHeader eyebrow="Health conditions" title={condition.name} description={condition.tagline} tone={condition.tone}>
        <div className="flex flex-wrap gap-2">
          {condition.signs.slice(0, 3).map((sign) => (
            <span key={sign} className="pill bg-white/80 text-plum">{sign}</span>
          ))}
        </div>
      </PageHeader>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5">
          <SoftCard>
            <h2 className="text-lg font-semibold">What it is</h2>
            <p className="mt-2 text-[0.92rem] leading-relaxed text-ink">{condition.what}</p>
          </SoftCard>

          <SoftCard tone="white">
            <h2 className="text-lg font-semibold">In more detail</h2>
            <div className="mt-3">
              <InfoAccordion
                items={[
                  {
                    id: 'signs',
                    title: 'Common signs and symptoms',
                    body: (
                      <ul className="list-disc space-y-1 pl-5">
                        {condition.signs.map((sign) => (
                          <li key={sign} className="text-[0.9rem] leading-relaxed text-ink">{sign}</li>
                        ))}
                      </ul>
                    ),
                  },
                  { id: 'menstrual', title: 'How it can affect menstrual health', body: <p>{condition.menstrual}</p> },
                  { id: 'assessment', title: 'How a healthcare professional may assess it', body: <p>{condition.assessment}</p> },
                  { id: 'management', title: 'General management information', body: <p>{condition.management}</p> },
                  { id: 'seek', title: 'When to seek medical advice', body: <p>{condition.seek}</p> },
                ]}
              />
            </div>
          </SoftCard>

          <Note tone="blossom">
            Symptoms alone cannot confirm a diagnosis. Nothing on this page is a substitute for personalised medical
            advice, and no treatment should be started or stopped based on it.
          </Note>
        </div>

        <aside className="space-y-4">
          <SoftCard tone="mint">
            <h2 className="text-base font-semibold">Further reading</h2>
            <ul className="mt-2 space-y-2">
              {condition.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-start gap-1.5 text-[0.84rem] font-semibold text-plum underline decoration-rose decoration-2 underline-offset-4"
                  >
                    {source.label}
                    <ExternalLink className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[0.72rem] leading-relaxed text-ink">
              External sites open in a new tab. BLOSSOM is not responsible for their content.
            </p>
          </SoftCard>

          <SoftCard tone="peach">
            <h2 className="text-base font-semibold">Related reading</h2>
            <ul className="mt-2 space-y-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={`/explore/conditions/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-[0.86rem] font-semibold text-plum"
                  >
                    {item.name}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </SoftCard>

          <Link to="/explore/ask" className="btn-secondary w-full">Ask without embarrassment</Link>
        </aside>
      </div>
    </div>
  );
}
