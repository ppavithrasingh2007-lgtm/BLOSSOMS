import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { PageHeader, SoftCard, Note } from '@/components/ui-kit/Primitives';
import InfoAccordion from '@/components/ui-kit/InfoAccordion';
import { IMAGES, IMAGE_ALTS } from '@/lib/images';

const SECTIONS = [
  {
    id: 'stages',
    title: 'Perimenopause and menopause',
    body: (
      <>
        <p>Perimenopause is the time when periods become irregular and hormone levels fluctuate, usually starting in the 40s but sometimes earlier. It can last several years.</p>
        <p>Menopause is confirmed 12 months after your last period, when you are not using hormonal contraception. Postmenopause is the time afterwards.</p>
      </>
    ),
  },
  {
    id: 'symptoms',
    title: 'Common symptoms',
    body: (
      <ul className="list-disc space-y-1 pl-5">
        <li>Changes in period timing, flow or heaviness</li>
        <li>Hot flushes and night sweats</li>
        <li>Sleep difficulties, low mood or anxiety</li>
        <li>Vaginal dryness or discomfort during sex</li>
        <li>Joint aches, brain fog and changes in libido</li>
      </ul>
    ),
  },
  {
    id: 'sleep',
    title: 'Sleep and emotional wellbeing',
    body: (
      <>
        <p>Night sweats and broken sleep can affect mood and concentration. A cool room, layered bedding and a consistent bedtime help some people.</p>
        <p>Persistent low mood, anxiety or feelings of losing yourself are common and treatable. Talking to a clinician is worthwhile — you do not have to push through.</p>
      </>
    ),
  },
  {
    id: 'nutrition',
    title: 'Nutrition',
    body: (
      <p>Regular meals with protein, plenty of vegetables and enough calcium and vitamin D support energy and bone health. There is no single "menopause diet", and supplements are not a substitute for a balanced intake unless a clinician advises them.</p>
    ),
  },
  {
    id: 'bones',
    title: 'Bone health',
    body: (
      <p>Oestrogen helps protect bone density, so the risk of osteoporosis rises after menopause. Weight-bearing activity, adequate calcium and vitamin D, not smoking and limiting alcohol all help. A clinician may arrange a bone density scan if you have risk factors.</p>
    ),
  },
  {
    id: 'strength',
    title: 'Strength and weight-bearing activity',
    body: (
      <p>Two short strength sessions a week — using body weight, bands or weights — plus regular walking or dancing, support muscles, joints and bones. Start where you are and build gradually.</p>
    ),
  },
  {
    id: 'treatment',
    title: 'Treatment options, including hormone therapy',
    body: (
      <>
        <p>Options include lifestyle measures, non-hormonal treatments for specific symptoms, and hormone replacement therapy (HRT), which replaces oestrogen and sometimes progestogen.</p>
        <p>HRT is not suitable for everyone and its risks and benefits depend on your history, age and how it is taken. A clinician can discuss this properly rather than in generalities.</p>
      </>
    ),
  },
  {
    id: 'seek',
    title: 'When to seek professional advice',
    body: (
      <p>Speak to a clinician if symptoms are affecting your sleep, work or relationships, if you bleed between periods or after sex, or if you have any bleeding after 12 months without a period. Seek urgent help for very heavy bleeding with dizziness.</p>
    ),
  },
];

export default function Menopause() {
  return (
    <div>
      <PageHeader
        eyebrow="Life stages"
        title="Menopause and beyond"
        description="A quiet, factual guide to perimenopause, menopause and the years afterwards — for anyone going through it, and anyone supporting someone who is."
        tone="peach"
      >
        <Link to="/explore/conditions" className="btn-secondary">Browse health conditions</Link>
      </PageHeader>

      <div className="mt-6 grid items-center gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="overflow-hidden rounded-[1.8rem] bg-white/70 p-2 shadow-lift ring-1 ring-white">
          <Image src={IMAGES.lifeStage} alt={IMAGE_ALTS.lifeStage} fittingType="fill" className="aspect-[4/5] w-full rounded-[1.5rem]" />
        </div>
        <div>
          <h2 className="text-balance text-[1.5rem] font-semibold">A stage, not a decline</h2>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-ink">
            Menopause is a normal life stage, not an illness. It can still be uncomfortable, and support is available.
            Symptoms vary widely in type, severity and duration, and the experience of someone in their early 40s can look
            nothing like someone in their mid 50s.
          </p>
          <div className="mt-4 grid gap-2 text-[0.85rem] text-plum">
            <p className="rounded-xl bg-white px-4 py-2.5">The average age of menopause is around 51, but it varies.</p>
            <p className="rounded-xl bg-white px-4 py-2.5">Perimenopause can start years before your last period.</p>
            <p className="rounded-xl bg-white px-4 py-2.5">Early menopause (before 45) and premature ovarian insufficiency (before 40) need specialist input.</p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <InfoAccordion items={SECTIONS} />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <SoftCard tone="lilac">
          <h2 className="text-base font-semibold">Reliable sources</h2>
          <ul className="mt-2 space-y-2 text-[0.85rem] font-semibold">
            {[
              { label: 'NHS — menopause', url: 'https://www.nhs.uk/conditions/menopause/' },
              { label: 'Women’s Health Concern', url: 'https://www.womens-health-concern.org/' },
              { label: 'NICE — menopause guidance', url: 'https://www.nice.org.uk/guidance/ng23' },
            ].map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-plum underline decoration-rose decoration-2 underline-offset-4"
                >
                  {source.label}
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </SoftCard>
        <SoftCard tone="mint">
          <h2 className="text-base font-semibold">Gentle movement for this stage</h2>
          <p className="mt-1.5 text-[0.86rem] leading-relaxed text-ink">
            Strength, balance and walking routines support bones, joints and sleep. BLOSSOM's movement library includes
            short sessions you can do at home.
          </p>
          <Link to="/wellness/movement" className="mt-3 inline-block text-sm font-semibold text-plum underline decoration-rose decoration-2 underline-offset-4">
            Open the movement library
          </Link>
        </SoftCard>
      </div>

      <Note tone="peach">
        This page is general education. Treatment decisions — including starting or stopping hormone therapy — should be
        made with a qualified clinician who knows your history.
      </Note>
    </div>
  );
}
