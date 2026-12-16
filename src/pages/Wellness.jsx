import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake, LifeBuoy, NotebookPen, ShieldAlert, Sparkles } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { PageHeader, SoftCard, SectionHeading, Note } from '@/components/ui-kit/Primitives';
import { IMAGES, IMAGE_ALTS } from '@/lib/images';

const ENTRIES = [
  { to: '/wellness/comfort', label: 'Period comfort mode', text: 'A calming page for uncomfortable days, with a self-care checklist.', icon: HeartHandshake, tone: 'bg-blossom', image: 'comfort' },
  { to: '/wellness/kit', label: 'Emergency kit', text: 'Build and save a pouch for college, work, travel or overnight.', icon: LifeBuoy, tone: 'bg-peach', image: 'pouch' },
  { to: '/wellness/unexpected', label: 'My period started unexpectedly', text: 'Six clear steps, plus a practical stain guide.', icon: ShieldAlert, tone: 'bg-lilac', image: 'friends' },
  { to: '/wellness/modes', label: 'College, work & travel', text: 'Preparation and support for the places your day takes you.', icon: Sparkles, tone: 'bg-mint', image: 'walking' },
  { to: '/wellness/movement', label: 'Movement library', text: 'Stretching, yoga, walking, strength and rest — saved favourites.', icon: NotebookPen, tone: 'bg-blossom', image: 'yoga' },
  { to: '/journal', label: 'Symptom journal', text: 'Notice what you feel, without turning it into a score.', icon: NotebookPen, tone: 'bg-lilac', image: 'desk' },
];

export default function Wellness() {
  return (
    <div>
      <PageHeader
        eyebrow="Wellness"
        title="Care for the day you are actually having"
        description="Some days call for a stretch. Others call for a heat pack and a closed door. Both are here."
        tone="mint"
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/wellness/comfort" className="btn-primary">Open comfort mode</Link>
          <Link to="/wellness/unexpected" className="btn-secondary">My period started unexpectedly</Link>
        </div>
      </PageHeader>

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        {ENTRIES.map(({ to, label, text, icon: Icon, tone, image }) => (
          <Link
            key={to}
            to={to}
            className="group flex gap-4 rounded-[1.5rem] border border-border/80 bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
          >
            <Image
              src={IMAGES[image]}
              alt={IMAGE_ALTS[image]}
              fittingType="fill"
              className="h-24 w-24 shrink-0 rounded-2xl"
            />
            <span className="min-w-0">
              <span className={`grid h-8 w-8 place-items-center rounded-xl ${tone}`}>
                <Icon className="h-4 w-4 text-plum" aria-hidden="true" />
              </span>
              <span className="mt-2 block text-[0.95rem] font-semibold leading-snug">{label}</span>
              <span className="mt-1 block text-[0.78rem] leading-snug text-ink">{text}</span>
              <span className="mt-2 inline-flex items-center gap-1 text-[0.75rem] font-semibold text-plum">
                Open
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </span>
          </Link>
        ))}
      </div>

      <section className="mt-10">
        <SectionHeading
          eyebrow="Two ideas to hold"
          title="Rest is allowed, and pain is information"
          description="Nothing in BLOSSOM promises to cure discomfort. It offers small, safe, general things that many people find helpful."
        />
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <SoftCard tone="blossom">
            <h3 className="text-lg font-semibold">Movement is optional</h3>
            <p className="mt-2 text-[0.88rem] leading-relaxed text-ink">
              Gentle movement helps some people and irritates others. You can skip it entirely, choose a rest routine
              instead, and change your mind halfway through.
            </p>
            <Link to="/wellness/movement" className="mt-3 inline-block text-sm font-semibold text-plum underline decoration-rose decoration-2 underline-offset-4">
              Browse movement options
            </Link>
          </SoftCard>
          <SoftCard tone="peach">
            <h3 className="text-lg font-semibold">When to stop and ask for help</h3>
            <p className="mt-2 text-[0.88rem] leading-relaxed text-ink">
              Seek medical attention for severe, sudden or worsening pain, very heavy bleeding, fainting, or a high
              temperature with a rash while wearing a tampon. Home comfort measures are not a substitute for care.
            </p>
            <Link to="/explore/ask" className="mt-3 inline-block text-sm font-semibold text-plum underline decoration-rose decoration-2 underline-offset-4">
              When should I see someone?
            </Link>
          </SoftCard>
        </div>
      </section>

      <Note tone="mint">
        BLOSSOM's wellness content is general and educational. It is not physiotherapy, medical advice or a treatment plan
        for any condition. Stop any activity that hurts.
      </Note>
    </div>
  );
}
