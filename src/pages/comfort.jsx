import { Link } from 'react-router-dom';
import { Check, Flame, GlassWater, HeartHandshake, Sparkles, Wind } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { PageHeader, SoftCard, Note, ProgressPill } from '@/components/ui-kit/Primitives';
import { COMFORT_CHECKLIST, BREATHING } from '@/data/wellness';
import { RestingWoman } from '@/components/illustrations/Scenes';
import { useCycora } from '@/lib/store';
import { todayKey } from '@/lib/cycle';
import { IMAGES, IMAGE_ALTS } from '@/lib/images';

export default function Comfort() {
  const { comfort, toggleComfort } = useCycora();
  const dateKey = todayKey();
  const checked = comfort[dateKey] || [];

  return (
    <div>
      <PageHeader
        eyebrow="Period comfort mode"
        title="A quieter page for a harder day"
        description="Small, safe things that many people find soothing. Nothing here promises to cure period pain, and you can ignore all of it."
        tone="blossom"
      />

      <div className="mt-6 grid items-center gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="overflow-hidden rounded-[1.8rem] bg-white p-2 shadow-lift">
          <Image src={IMAGES.comfort} alt={IMAGE_ALTS.comfort} fittingType="fill" className="aspect-[4/3] w-full rounded-[1.5rem]" />
        </div>
        <div>
          <h2 className="text-[1.5rem] font-semibold">Start with one thing</h2>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-ink">
            You do not have to do the whole list. Pick whichever line feels possible right now. Your ticks are saved for
            today only, on this device.
          </p>
          <div className="mt-4">
            <ProgressPill value={checked.length} total={COMFORT_CHECKLIST.length} label="Today's self-care" />
          </div>
          <div className="mt-4 grid gap-2 text-[0.84rem] text-plum">
            <p className="flex items-center gap-2 rounded-xl bg-white px-3 py-2"><Flame className="h-4 w-4 text-rose" aria-hidden="true" /> Warmth on your tummy or lower back</p>
            <p className="flex items-center gap-2 rounded-xl bg-white px-3 py-2"><GlassWater className="h-4 w-4 text-rose" aria-hidden="true" /> Water within reach</p>
            <p className="flex items-center gap-2 rounded-xl bg-white px-3 py-2"><HeartHandshake className="h-4 w-4 text-rose" aria-hidden="true" /> Permission to do less</p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <SoftCard>
          <h2 className="text-lg font-semibold">Today's comfort checklist</h2>
          <p className="mt-1 text-[0.82rem] text-ink">Tick anything you have done, in any order.</p>
          <ul className="mt-3 space-y-2">
            {COMFORT_CHECKLIST.map((item) => {
              const done = checked.includes(item.id);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={done}
                    onClick={() => toggleComfort(dateKey, item.id)}
                    className={`flex w-full items-start gap-3 rounded-2xl px-3.5 py-3 text-left transition ${
                      done ? 'bg-mint/70 ring-1 ring-mint' : 'bg-cream ring-1 ring-border hover:ring-rose'
                    }`}
                  >
                    <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md ${done ? 'bg-plum text-cream' : 'bg-white ring-1 ring-border'}`}>
                      {done && <Check className="h-3 w-3" aria-hidden="true" />}
                    </span>
                    <span>
                      <span className={`block text-[0.88rem] font-semibold ${done ? 'text-plum line-through decoration-rose decoration-2' : 'text-plum'}`}>
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-[0.76rem] leading-snug text-ink">{item.note}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </SoftCard>

        <div className="space-y-4">
          <SoftCard tone="lilac">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <Wind className="h-4 w-4" aria-hidden="true" />
              {BREATHING.title}
            </h2>
            <p className="mt-1.5 text-[0.84rem] leading-relaxed text-ink">{BREATHING.intro}</p>
            <ol className="mt-3 space-y-2">
              {BREATHING.steps.map((step, index) => (
                <li key={step} className="flex gap-2.5 text-[0.85rem] leading-relaxed text-plum">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white text-[0.68rem] font-bold">{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </SoftCard>

          <SoftCard tone="mint">
            <h2 className="text-lg font-semibold">Warmth, safely</h2>
            <ul className="mt-2 space-y-1.5 text-[0.84rem] leading-relaxed text-ink">
              <li>· Wrap a heat pack in a cloth so it never touches bare skin directly.</li>
              <li>· Use it for around 20 minutes at a time rather than for hours.</li>
              <li>· Never sleep on a heat pack or use it if you cannot feel the area.</li>
              <li>· A warm bath or shower is another simple option.</li>
            </ul>
          </SoftCard>

          <SoftCard tone="peach">
            <h2 className="text-lg font-semibold">Movement, if you want it</h2>
            <p className="mt-1.5 text-[0.84rem] leading-relaxed text-ink">
              Gentle stretching, a short walk or a rest routine. Nothing is required.
            </p>
            <Link to="/wellness/movement" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-plum underline decoration-rose decoration-2 underline-offset-4">
              Open the movement library
            </Link>
          </SoftCard>
        </div>
      </div>

      <div className="mt-6 rounded-[1.6rem] border-2 border-rose/60 bg-white p-5">
        <h2 className="flex items-center gap-2 text-base font-semibold text-plum">
          <Sparkles className="h-4 w-4 text-rose" aria-hidden="true" />
          Please seek medical help if
        </h2>
        <ul className="mt-2 grid gap-1.5 text-[0.85rem] leading-relaxed text-ink sm:grid-cols-2">
          <li>· Pain is severe, sudden or getting worse</li>
          <li>· Pain does not improve with ordinary pain relief</li>
          <li>· You bleed very heavily or feel faint</li>
          <li>· You have a high temperature with a rash while wearing a tampon</li>
          <li>· You have pain during sex or when using the toilet</li>
          <li>· Something simply feels wrong for you</li>
        </ul>
        <p className="mt-3 text-[0.8rem] leading-relaxed text-plum">
          Home comfort measures can help you feel better, but they cannot treat an underlying condition.
        </p>
      </div>

      <div className="mt-6 flex justify-center">
        <RestingWoman className="w-full max-w-sm" />
      </div>

      <Note tone="lilac">
        Your checklist resets each day. Historical ticks are not shown anywhere and are not used to calculate anything.
      </Note>
    </div>
  );
}
