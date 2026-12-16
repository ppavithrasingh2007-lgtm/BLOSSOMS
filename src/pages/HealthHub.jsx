import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CalendarHeart, HeartPulse, ShieldCheck, Sparkles, Stethoscope } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { SectionHeading, SoftCard, Note } from '@/components/ui-kit/Primitives';
import { HEALTH_CATEGORIES, HEALTH_STATS, conditionsInCategory } from '@/data/health';
import { HEALTH_IMAGES } from '@/data/health/healthImages';
import HealthNav from '@/components/health/HealthNav';
import EarlyRecognition from '@/components/health/EarlyRecognition';
import DoctorDirectory from '@/components/health/DoctorDirectory';

const TONES = {
  blossom: 'bg-blossom',
  lilac: 'bg-lilac',
  peach: 'bg-peach',
  mint: 'bg-mint',
};

const TOOLS = [
  { to: '/health/symptoms', icon: ShieldCheck, title: 'What are you experiencing?', text: 'Select symptoms and see which education pages may be relevant — with urgent signs flagged first.' },
  { to: '/health/prevention', icon: Sparkles, title: 'What can you do before a problem gets worse?', text: 'Ten honest prevention and risk-reduction guides, including what is not possible.' },
  { to: '/health/appointment', icon: CalendarHeart, title: 'What should I tell my doctor?', text: 'Build private notes for your appointment and copy them when you are ready.' },
  { to: '/health/myths', icon: BookOpen, title: 'Myth or fact?', text: 'Test what you know about period pain, breast lumps, PCOS and screening.' },
];

export default function HealthHub() {
  return (
    <div>
      <section className="relative -mx-4 -mt-6 overflow-hidden rounded-b-[2.2rem] bg-gradient-to-br from-blossom via-cream to-lilac px-5 pb-8 pt-9 sm:-mx-6 sm:px-8 lg:-mx-10 lg:px-12">
        <p className="eyebrow">BLOSSOM women’s health hub</p>
        <h1 className="mt-3 max-w-3xl text-balance font-heading text-[2rem] font-bold uppercase leading-[1.02] tracking-tight text-plum sm:text-[2.9rem] lg:text-[3.3rem]">
          Know your body. Recognise the signs. Get help early.
        </h1>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="max-w-xl text-[0.98rem] leading-relaxed text-ink">
              “Your periods and reproductive health can tell you important things about your wellbeing. Learn what is
              normal for you, recognise changes that need attention, and understand when to seek medical help.”
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link to="/health/conditions" className="inline-flex items-center gap-2 rounded-full bg-plum px-5 py-3 text-[0.8rem] font-semibold text-cream shadow-soft">
                EXPLORE ALL HEALTH CONDITIONS <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/health/symptoms" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[0.8rem] font-semibold text-plum ring-1 ring-border">
                CHECK YOUR WARNING SIGNS
              </Link>
              <Link to="/health/doctors" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[0.8rem] font-semibold text-plum ring-1 ring-border">
                FIND A DOCTOR
              </Link>
            </div>
            <p className="mt-4 flex items-center gap-2 text-[0.76rem] font-semibold text-plum">
              <HeartPulse className="h-4 w-4" aria-hidden="true" />
              {HEALTH_STATS.conditions} conditions explained · {HEALTH_STATS.categories} categories · free to read, no account needed
            </p>
          </div>
          <div className="overflow-hidden rounded-[1.7rem] border border-white/70 bg-white/60 shadow-soft">
            <Image src={HEALTH_IMAGES.together.src} alt={HEALTH_IMAGES.together.alt} fittingType="fill" className="aspect-[4/3] w-full" />
          </div>
        </div>
      </section>

      <HealthNav />

      <div className="mt-4 rounded-2xl border border-rose/50 bg-white px-4 py-3">
        <p className="text-[0.82rem] leading-relaxed text-ink">
          <strong className="font-semibold text-plum">In an emergency</strong> — severe sudden pain, fainting with pain or
          bleeding, or very heavy bleeding with weakness — call your local emergency number now. In India: 112, or 108 for
          an ambulance.
        </p>
      </div>

      <div className="mt-10">
        <EarlyRecognition />
      </div>

      <section className="mt-12" aria-labelledby="categories-heading">
        <SectionHeading
          eyebrow="The library"
          title="Every category, every condition"
          description="Each condition has its own page with the same twelve sections: what it is, signs, early recognition, causes, prevention, what to do, tests, treatment, lifestyle, when to get help, finding a doctor and trusted sources."
          action={
            <Link to="/health/conditions" className="inline-flex items-center gap-2 text-sm font-semibold text-plum">
              Browse all {HEALTH_STATS.conditions} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {HEALTH_CATEGORIES.map((category) => (
            <li key={category.id}>
              <Link
                to={`/health/conditions?category=${category.id}`}
                className="group flex h-full flex-col rounded-[1.4rem] border border-border/80 bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
              >
                <span className={`pill ${TONES[category.tone]} w-fit text-[0.68rem]`}>Category {category.letter}</span>
                <span className="mt-2.5 text-[0.95rem] font-semibold leading-snug">{category.title}</span>
                <span className="mt-1 text-[0.78rem] leading-relaxed text-ink">{category.short}</span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[0.74rem] font-semibold text-plum">
                  {conditionsInCategory(category.id).length} conditions
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="tools-heading">
        <SectionHeading eyebrow="Tools" title="Understand, prepare, and get help" />
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <li key={tool.to}>
                <Link
                  to={tool.to}
                  className="group flex h-full gap-3 rounded-[1.4rem] border border-border/80 bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-lilac">
                    <Icon className="h-5 w-5 text-plum" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[0.92rem] font-semibold leading-snug">{tool.title}</span>
                    <span className="mt-1 block text-[0.78rem] leading-relaxed text-ink">{tool.text}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="breast-heading">
        <div className="grid gap-4 rounded-[1.8rem] border border-border/70 bg-white p-5 shadow-soft lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="overflow-hidden rounded-[1.4rem]">
            <Image src={HEALTH_IMAGES.breast.src} alt={HEALTH_IMAGES.breast.alt} fittingType="fill" className="aspect-[4/3] w-full" />
          </div>
          <div>
            <p className="eyebrow">Breast awareness</p>
            <h2 id="breast-heading" className="mt-1.5 text-[1.4rem] font-semibold leading-snug">
              Most breast changes are not cancer — and every persistent change deserves a look.
            </h2>
            <p className="mt-2 text-[0.88rem] leading-relaxed text-ink">
              Notice how your breasts normally look and feel at different points in your cycle. A lump, skin dimpling, a
              nipple turning in, or unusual discharge should be checked. Not having a lump does not rule cancer out, and a
              clear test does not cover new symptoms later.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link to="/health/conditions?category=e" className="rounded-full bg-plum px-4 py-2.5 text-xs font-semibold text-cream">
                Breast conditions
              </Link>
              <Link to="/health/conditions/breast-cancer" className="rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-plum ring-1 ring-border">
                Breast cancer guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="doctors-heading">
        <SectionHeading
          eyebrow="Real help, real people"
          title="Need help? Connect with a healthcare professional"
          description="Choose the type of clinician you need and your city, and we will open official directories and hospital portals. BLOSSOM never invents doctors or contact details."
        />
        <div className="mt-5">
          <DoctorDirectory />
        </div>
      </section>

      <section className="mt-12">
        <SoftCard tone="plum">
          <h2 className="text-[1.15rem] font-semibold">A note about this information</h2>
          <p className="mt-2 text-[0.86rem] leading-relaxed text-cream/90">
            BLOSSOM explains conditions in simple language and links to recognised health organisations. It does not
            diagnose, prescribe, or replace a clinician’s assessment. Some conditions cause no symptoms early on, and
            tracking cannot rule out serious illness.
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-[0.74rem] font-semibold">
            <Link to="/disclaimer" className="rounded-full bg-cream px-4 py-2 text-plum">Health disclaimer</Link>
            <Link to="/privacy" className="rounded-full bg-cream/80 px-4 py-2 text-plum">Privacy</Link>
            <Link to="/wellness/centre" className="rounded-full bg-cream/80 px-4 py-2 text-plum">Yoga &amp; wellness centre</Link>
            <Link to="/marketplace" className="rounded-full bg-cream/80 px-4 py-2 text-plum">Community marketplace</Link>
          </div>
        </SoftCard>
      </section>

      <div className="mt-6">
        <Note tone="lilac">
          <span className="flex items-start gap-2">
            <Stethoscope className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              If a symptom is persistent, worsening, or simply worrying you, that is reason enough to book an
              appointment. You do not need to prove you are unwell first.
            </span>
          </span>
        </Note>
      </div>
    </div>
  );
}
