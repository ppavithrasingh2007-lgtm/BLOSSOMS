import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import { PageHeader, SoftCard, Note } from '@/components/ui-kit/Primitives';
import InfoAccordion from '@/components/ui-kit/InfoAccordion';
import { MODES } from '@/data/wellness';
import { IMAGES, IMAGE_ALTS } from '@/lib/images';

export default function Modes() {
  const [active, setActive] = useState(MODES[0].id);
  const mode = MODES.find((m) => m.id === active) || MODES[0];

  return (
    <div>
      <PageHeader
        eyebrow="College, work & travel"
        title="Prepared for wherever your day happens"
        description="Three quick-access guides for the situations where periods are most inconvenient. Practical, discreet and free of assumptions."
        tone="lilac"
      />

      <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Life settings">
        {MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active === item.id}
            onClick={() => setActive(item.id)}
            className={`min-h-[42px] rounded-full px-4 text-xs font-semibold transition ${
              active === item.id ? 'bg-plum text-cream' : 'bg-white text-plum ring-1 ring-border hover:ring-rose'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-4">
          <div className="overflow-hidden rounded-[1.7rem] bg-white p-2 shadow-soft">
            <Image
              src={IMAGES[mode.image]}
              alt={IMAGE_ALTS[mode.image]}
              fittingType="fill"
              className="aspect-[4/3] w-full rounded-[1.4rem]"
            />
          </div>
          <SoftCard tone="blossom">
            <h2 className="text-lg font-semibold">{mode.label}</h2>
            <p className="mt-1.5 text-[0.86rem] leading-relaxed text-ink">{mode.intro}</p>
            <Link to={`/wellness/kit?preset=${mode.id === 'outside' ? 'outside' : mode.id}`} className="btn-secondary mt-3 w-full text-xs">
              Open the matching pouch
            </Link>
          </SoftCard>
          <Note tone="mint">
            BLOSSOM does not know your location and does not list nearby shops, toilets or facilities. Only real, verified
            places should ever be shown here.
          </Note>
        </div>

        <div>
          <InfoAccordion
            items={mode.sections.map((section) => ({
              id: section.title,
              title: section.title,
              body: (
                <ul className="list-disc space-y-1.5 pl-5">
                  {section.items.map((item) => (
                    <li key={item} className="text-[0.87rem] leading-relaxed text-ink">{item}</li>
                  ))}
                </ul>
              ),
            }))}
          />
        </div>
      </div>
    </div>
  );
}
