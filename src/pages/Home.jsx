import { Link } from 'react-router-dom';
import { BookOpen, ShieldCheck, Sparkle } from 'lucide-react';
import HomeHero from '@/components/home/HomeHero';
import HomeSpotlight from '@/components/home/HomeSpotlight';
import HomeFeatures from '@/components/home/HomeFeatures';
import HomeCalendarPeek from '@/components/home/HomeCalendarPeek';
import HomeJourney from '@/components/home/HomeJourney';
import HomeKitPeek from '@/components/home/HomeKitPeek';
import { SoftCard } from '@/components/ui-kit/Primitives';
import { Sparkle as SparkleMark } from '@/components/illustrations/Brand';
import { Image } from '@/components/ui/image';
import { IMAGES, IMAGE_ALTS } from '@/lib/images';

export default function Home() {
  return (
    <div className="pb-4">
      <HomeHero />
      <HomeSpotlight />
      <HomeFeatures />
      <HomeCalendarPeek />

      <section className="mt-16 grid gap-6 rounded-[2rem] bg-lilac/60 px-6 py-9 sm:px-9 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="eyebrow">
            <SparkleMark className="h-3.5 w-3.5" fill="#503448" />
            You are not a textbook
          </p>
          <h2 className="mt-2 text-balance text-[1.8rem] font-semibold sm:text-[2.15rem]">
            Your body deserves understanding
          </h2>
          <p className="mt-3 max-w-xl text-[0.97rem] leading-relaxed text-ink">
            Cycles vary. Some are short, some are long, some change every month. BLOSSOM never assumes a 28-day cycle,
            never diagnoses from your entries, and never suggests that a calendar can tell you whether you are ovulating
            or pregnant. It simply keeps your own information in one calm place.
          </p>
          <Link to="/explore/ask" className="btn-secondary mt-6">
            Ask without embarrassment
          </Link>
        </div>
        <div className="grid gap-3">
          {[
            { icon: BookOpen, title: 'Plain language first', text: 'Beginner-friendly, reviewed style explanations.' },
            { icon: ShieldCheck, title: 'Your entries stay here', text: 'Stored in this browser on this device only.' },
            { icon: Sparkle, title: 'Estimates, clearly labelled', text: 'No certainty we cannot honestly give.' },
          ].map(({ icon: Icon, title, text }) => (
            <SoftCard key={title} tone="white" className="!p-4">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blossom">
                  <Icon className="h-[1.15rem] w-[1.15rem] text-plum" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[0.98rem] font-semibold">{title}</h3>
                  <p className="mt-0.5 text-[0.82rem] leading-relaxed text-ink">{text}</p>
                </div>
              </div>
            </SoftCard>
          ))}
        </div>
      </section>

      <HomeJourney />
      <HomeKitPeek />

      <section className="mt-16" aria-labelledby="moments-heading">
        <h2 id="moments-heading" className="text-balance text-[1.6rem] font-semibold sm:text-[1.9rem]">
          Care that fits the day you are having
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { src: IMAGES.yoga, alt: IMAGE_ALTS.yoga, caption: 'Gentle movement', note: 'Stretch, walk, or rest instead.' },
            { src: IMAGES.comfort, alt: IMAGE_ALTS.comfort, caption: 'Comfort mode', note: 'A heat pack and permission to stop.' },
            { src: IMAGES.walking, alt: IMAGE_ALTS.walking, caption: 'Everyday preparation', note: 'A small pouch, one less worry.' },
          ].map((item) => (
            <figure key={item.caption} className="overflow-hidden rounded-[1.5rem] border border-border/70 bg-white shadow-soft">
              <Image src={item.src} alt={item.alt} fittingType="fill" className="aspect-[4/3] w-full" />
              <figcaption className="px-4 py-3">
                <span className="block text-[0.88rem] font-semibold text-plum">{item.caption}</span>
                <span className="mt-0.5 block text-[0.78rem] leading-snug text-ink">{item.note}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mt-16 overflow-hidden rounded-[2rem] bg-plum px-6 py-10 text-center text-cream sm:px-10">
        <SparkleMark className="mx-auto h-8 w-8" fill="#F7C8D0" />
        <h2 className="mx-auto mt-4 max-w-xl text-balance text-[1.8rem] font-semibold text-cream sm:text-[2.1rem]">
          Start with a single entry
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-[0.95rem] leading-relaxed text-blossom">
          Nothing is shared, nothing is judged. Add the first day of your last period and your calendar begins to make
          sense.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/cycle?log=1" className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-cream px-6 py-3 text-sm font-semibold text-plum transition hover:bg-blossom">
            Log my period
          </Link>
          <Link to="/start" className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-blossom/40 px-6 py-3 text-sm font-semibold text-cream transition hover:bg-white/10">
            Set up my profile
          </Link>
        </div>
      </section>
    </div>
  );
}
