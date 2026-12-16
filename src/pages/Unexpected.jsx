import { Link } from 'react-router-dom';
import { AlertTriangle, Droplets, ShieldCheck } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { PageHeader, SoftCard, Note } from '@/components/ui-kit/Primitives';
import { QUICK_GUIDE, STAIN_GUIDE } from '@/data/wellness';
import { IMAGES, IMAGE_ALTS } from '@/lib/images';

export default function Unexpected() {
  return (
    <div>
      <PageHeader
        eyebrow="Right now"
        title="My period started unexpectedly"
        description="Six steps, in plain language. Read the first one and breathe — this happens to nearly everyone."
        tone="blossom"
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/wellness/kit" className="btn-primary">Check my pouch</Link>
          <a href="#stains" className="btn-secondary">Stain help</a>
        </div>
      </PageHeader>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {QUICK_GUIDE.map((item) => (
          <SoftCard key={item.step} tone={item.step % 2 === 0 ? 'white' : 'blossom'} className="!p-5">
            <div className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-plum text-sm font-bold text-cream">
                {item.step}
              </span>
              <div>
                <h2 className="text-[1.02rem] font-semibold leading-snug">{item.title}</h2>
                <p className="mt-1.5 text-[0.85rem] leading-relaxed text-ink">{item.text}</p>
              </div>
            </div>
          </SoftCard>
        ))}
      </div>

      <div id="stains" className="mt-8 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <SoftCard>
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <Droplets className="h-4 w-4 text-rose" aria-hidden="true" />
            Stain help for fresh marks
          </h2>
          <p className="mt-1.5 text-[0.85rem] leading-relaxed text-ink">
            Blood stains respond best to cold water and patience. Heat sets them in, so keep hot water and tumble dryers
            away until the mark is gone.
          </p>
          <ol className="mt-3 space-y-2">
            {STAIN_GUIDE.map((step, index) => (
              <li key={step} className="flex gap-2.5 text-[0.86rem] leading-relaxed text-plum">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blossom text-[0.68rem] font-bold">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <Note tone="lilac">
            Check the fabric care label first. Delicate or dry-clean-only items are better handed to a professional.
          </Note>
        </SoftCard>

        <div className="space-y-4">
          <div className="overflow-hidden rounded-[1.7rem] bg-white p-2 shadow-soft">
            <Image src={IMAGES.friends} alt={IMAGE_ALTS.friends} fittingType="fill" className="aspect-[4/3] w-full rounded-[1.4rem]" />
            <p className="px-3 py-3 text-[0.76rem] leading-relaxed text-ink">
              Ask a friend, teacher, colleague, campus staff member or pharmacist. People help with this all the time.
            </p>
          </div>
          <SoftCard tone="mint">
            <h2 className="flex items-center gap-1.5 text-base font-semibold">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Quick reminders
            </h2>
            <ul className="mt-2 space-y-1.5 text-[0.84rem] leading-relaxed text-ink">
              <li>· Never flush pads, tampons, wrappers or wipes.</li>
              <li>· Change improvised protection like tissue quickly.</li>
              <li>· Wash your hands before and after changing products.</li>
              <li>· A jumper around the waist is a perfectly good solution.</li>
            </ul>
          </SoftCard>
          <SoftCard tone="peach">
            <h2 className="flex items-center gap-1.5 text-base font-semibold">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              When this is more than a leak
            </h2>
            <p className="mt-1.5 text-[0.84rem] leading-relaxed text-ink">
              If you are soaking protection every hour, feel faint or dizzy, or have severe pain, seek medical help.
            </p>
          </SoftCard>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-semibold">Where are you right now?</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {[
            { to: '/wellness/modes', label: 'At college, work or travelling', text: 'Step-by-step preparation and support for each setting.' },
            { to: '/explore/products', label: 'Choosing what to use', text: 'How each product works, honestly and without favourites.' },
            { to: '/explore/ask', label: 'I have a question', text: 'Common questions answered without judgement.' },
          ].map((item) => (
            <Link key={item.to} to={item.to} className="rounded-2xl border border-border/80 bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift">
              <p className="text-[0.9rem] font-semibold">{item.label}</p>
              <p className="mt-1 text-[0.78rem] leading-snug text-ink">{item.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
