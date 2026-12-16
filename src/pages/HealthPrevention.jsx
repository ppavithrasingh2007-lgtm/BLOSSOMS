import { ExternalLink, ShieldAlert } from 'lucide-react';
import { PageHeader, SoftCard, Note } from '@/components/ui-kit/Primitives';
import HealthNav from '@/components/health/HealthNav';
import { PREVENTION_GUIDES } from '@/data/health/prevention';
import { getSources } from '@/data/health/sources';

export default function HealthPrevention() {
  return (
    <div>
      <PageHeader
        eyebrow="Prevention centre"
        title="What can you do before a problem gets worse?"
        description="Early awareness can genuinely help. It is also honest to say that not every disease can be prevented or detected early. Each guide below separates what is proven, what may lower risk, what is not possible, and when to speak to a clinician."
        tone="mint"
      >
        <HealthNav />
      </PageHeader>

      <div className="mt-6 rounded-[1.6rem] bg-plum px-5 py-6 text-cream">
        <p className="flex items-start gap-3 text-[1.05rem] font-bold uppercase leading-snug sm:text-[1.2rem]">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose" aria-hidden="true" />
          <span>No diet, supplement or exercise plan can prevent or cure every condition. Be careful with anything that promises it can.</span>
        </p>
      </div>

      <div className="mt-6 space-y-3">
        {PREVENTION_GUIDES.map((guide, index) => (
          <SoftCard key={guide.id} as="details" className="group [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer items-start gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mint text-[0.78rem] font-bold text-plum" aria-hidden="true">
                {index + 1}
              </span>
              <span className="flex-1">
                <span className="block text-[1rem] font-semibold leading-snug">{guide.title}</span>
                <span className="mt-0.5 block text-[0.82rem] leading-relaxed text-ink">{guide.summary}</span>
              </span>
              <span className="text-xs font-semibold text-plum group-open:hidden">Open</span>
              <span className="hidden text-xs font-semibold text-plum group-open:inline">Close</span>
            </summary>

            <div className="mt-4 grid gap-3 lg:grid-cols-2">
              <div className="rounded-2xl bg-mint/60 p-3.5">
                <p className="text-[0.72rem] font-bold uppercase tracking-wide text-plum">What the evidence supports</p>
                <ul className="mt-1.5 space-y-1.5 text-[0.84rem] leading-relaxed">
                  {guide.actions.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-plum/50" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-peach/60 p-3.5">
                <p className="text-[0.72rem] font-bold uppercase tracking-wide text-plum">Limits and what is not possible</p>
                <ul className="mt-1.5 space-y-1.5 text-[0.84rem] leading-relaxed">
                  {guide.limits.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-plum/50" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-3 rounded-2xl bg-white/85 px-4 py-3 text-[0.84rem] leading-relaxed">
              <strong className="font-semibold">When to speak to a professional:</strong> {guide.talk}
            </p>

            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
              {getSources(guide.sources).map((source) => (
                <a
                  key={source.url}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[0.76rem] font-semibold text-plum underline decoration-rose decoration-2 underline-offset-2"
                >
                  {source.label}
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </SoftCard>
        ))}
      </div>

      <div className="mt-6">
        <Note tone="lilac">
          Screening recommendations depend on your age, personal risk, and the country you live in. Follow the programme
          you are invited to, and ask a clinician what applies to you.
        </Note>
      </div>
    </div>
  );
}
