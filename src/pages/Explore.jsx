import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, HeartHandshake, Leaf, Sparkles } from 'lucide-react';
import { PageHeader, SoftCard, SectionHeading, Chip } from '@/components/ui-kit/Primitives';
import InfoAccordion from '@/components/ui-kit/InfoAccordion';
import { CYCLE_PHASES, EDUCATION_TOPICS, MYTHS } from '@/data/education';
import { TRUSTED_SOURCES } from '@/data/faq';
import { UterusDiagram } from '@/components/illustrations/Scenes';
import { Image } from '@/components/ui/image';
import { IMAGES, IMAGE_ALTS } from '@/lib/images';

const CATEGORIES = ['All', 'Cycle basics', 'Your body', 'Life stages', 'Hygiene', 'Myths & facts', 'Getting help'];

const EXPLORE_LINKS = [
  { to: '/explore/conditions', label: 'Health conditions', text: 'Ten conditions explained calmly, with sources.', icon: BookOpen, tone: 'bg-blossom' },
  { to: '/explore/menopause', label: 'Menopause & beyond', text: 'Perimenopause, symptoms and midlife wellbeing.', icon: Sparkles, tone: 'bg-peach' },
  { to: '/explore/products', label: 'Product guide', text: 'Pads, tampons, cups, period underwear and cloth.', icon: Leaf, tone: 'bg-mint' },
  { to: '/explore/videos', label: 'Video library', text: 'Curated topics that open in YouTube search.', icon: Compass, tone: 'bg-lilac' },
  { to: '/explore/ask', label: 'Ask without embarrassment', text: 'Straight answers to the questions people hold back.', icon: HeartHandshake, tone: 'bg-blossom' },
];

export default function Explore() {
  const [category, setCategory] = useState('All');
  const topics = useMemo(
    () => (category === 'All' ? EDUCATION_TOPICS : EDUCATION_TOPICS.filter((t) => t.category === category)),
    [category],
  );

  return (
    <div>
      <PageHeader
        eyebrow="Explore"
        title="Menstrual health, explained like a friend would"
        description="Beginner-friendly explanations without the fear. This library is educational — it cannot diagnose anything, and it never replaces a conversation with a clinician."
        tone="peach"
      >
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {EXPLORE_LINKS.map(({ to, label, text, icon: Icon, tone }) => (
            <Link key={to} to={to} className="group flex items-start gap-3 rounded-2xl bg-white/80 px-4 py-3 transition hover:bg-white">
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${tone}`}>
                <Icon className="h-4 w-4 text-plum" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[0.86rem] font-semibold">{label}</span>
                <span className="mt-0.5 block text-[0.74rem] leading-snug text-ink">{text}</span>
              </span>
            </Link>
          ))}
        </div>
      </PageHeader>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {[
          { src: IMAGES.products, alt: IMAGE_ALTS.products, caption: 'Products, without a favourite' },
          { src: IMAGES.lifeStage, alt: IMAGE_ALTS.lifeStage, caption: 'Every life stage included' },
          { src: IMAGES.friends, alt: IMAGE_ALTS.friends, caption: 'Questions, answered kindly' },
        ].map((item) => (
          <figure key={item.caption} className="overflow-hidden rounded-[1.4rem] border border-border/70 bg-white shadow-soft">
            <Image src={item.src} alt={item.alt} fittingType="fill" className="aspect-[3/2] w-full" />
            <figcaption className="px-3.5 py-2.5 text-[0.78rem] font-semibold text-plum">{item.caption}</figcaption>
          </figure>
        ))}
      </div>

      <section className="mt-9" aria-labelledby="phases-heading">
        <SectionHeading
          eyebrow="Cycle basics"
          title="The four phases, gently explained"
          description="Phase timing shifts from cycle to cycle, and hormonal contraception changes the picture entirely."
        />
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {CYCLE_PHASES.map((phase, index) => (
            <SoftCard key={phase.id} tone={phase.tone} className="!p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold">{phase.name}</h3>
                <Chip tone="white">{phase.when}</Chip>
              </div>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-plum">{phase.summary}</p>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-ink">{phase.body}</p>
              <p className="mt-2.5 text-[0.78rem] leading-relaxed text-plum"><strong>Care:</strong> {phase.care}</p>
              <p className="mt-2 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-ink/80">Phase {index + 1} of 4</p>
            </SoftCard>
          ))}
        </div>

        <div className="mt-5 grid items-center gap-6 rounded-[1.6rem] bg-lilac/60 p-6 sm:grid-cols-[0.55fr_1fr]">
          <UterusDiagram className="mx-auto w-40" />
          <div>
            <h3 className="text-lg font-semibold">A tasteful diagram, not a diagnosis</h3>
            <p className="mt-2 text-[0.88rem] leading-relaxed text-ink">
              The uterus sits in the pelvis between the bladder and the rectum. The fallopian tubes extend towards the
              ovaries, and the cervix is the narrow opening at the base. If you are ever unsure about anatomy or a
              symptom, a clinician or school nurse can explain it in person.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="library-heading">
        <SectionHeading eyebrow="Education library" title="Short reads, no jargon" description="Tap any title to expand it." />
        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`min-h-[40px] rounded-full px-4 text-xs font-semibold transition ${
                category === item ? 'bg-plum text-cream' : 'bg-white text-plum ring-1 ring-border hover:ring-rose'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-4">
          <InfoAccordion
            items={topics.map((topic) => ({
              id: topic.id,
              title: topic.title,
              hint: `${topic.category} · ${topic.summary}`,
              body: (
                <div className="space-y-3">
                  {topic.sections.map((section) => (
                    <div key={section.heading}>
                      <p className="text-[0.82rem] font-bold uppercase tracking-[0.1em] text-ink">{section.heading}</p>
                      {section.body.map((paragraph) => (
                        <p key={paragraph} className="mt-1 text-[0.9rem] leading-relaxed text-ink">{paragraph}</p>
                      ))}
                    </div>
                  ))}
                </div>
              ),
            }))}
          />
        </div>
        {!topics.length && <p className="mt-4 text-sm text-ink">Nothing in this category yet.</p>}
      </section>

      <section className="mt-10" aria-labelledby="myths-heading">
        <SectionHeading eyebrow="Myths & facts" title="Five things worth un-learning" />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {MYTHS.map((item) => (
            <SoftCard key={item.myth} tone="white" className="!p-5">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-rose">Myth</p>
              <p className="mt-1 text-[0.9rem] font-semibold">{item.myth}</p>
              <p className="mt-2.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-plum">Fact</p>
              <p className="mt-1 text-[0.85rem] leading-relaxed text-ink">{item.fact}</p>
            </SoftCard>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-[1.6rem] border border-border/80 bg-white p-6">
        <h2 className="text-lg font-semibold">Where this information comes from</h2>
        <p className="mt-1.5 text-[0.85rem] leading-relaxed text-ink">
          BLOSSOM summarises widely taught, general information. For anything specific to you, use these sources or speak
          to a qualified clinician.
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {TRUSTED_SOURCES.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 text-[0.82rem] font-semibold text-plum underline decoration-rose decoration-2 underline-offset-4"
              >
                {source.label}
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
