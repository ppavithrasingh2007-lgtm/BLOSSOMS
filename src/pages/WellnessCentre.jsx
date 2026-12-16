import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, HeartPulse, Leaf, Moon, ShieldCheck, Sparkles, Stethoscope } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { PageHeader, SectionHeading, SoftCard, Note } from '@/components/ui-kit/Primitives';
import { IMAGES, IMAGE_ALTS } from '@/lib/images';
import { POSES } from '@/data/movement/poses';
import { EXERCISES, EXERCISE_GROUPS } from '@/data/movement/exercises';
import { ROUTINES, GOALS } from '@/data/movement/routines';
import PoseFigure from '@/components/wellness/PoseFigure';

const WHY = [
  { icon: HeartPulse, title: 'Physical fitness', text: 'Regular movement supports heart and lung fitness at any size.' },
  { icon: Sparkles, title: 'Flexibility & mobility', text: 'Gentle stretching keeps joints moving comfortably.' },
  { icon: ShieldCheck, title: 'Strength & balance', text: 'Simple strength work supports bones and everyday confidence.' },
  { icon: Leaf, title: 'Stress support', text: 'Slow breathing and gentle movement can help you feel calmer.' },
  { icon: Moon, title: 'Sleep quality', text: 'A wind-down routine can help your body shift towards rest.' },
  { icon: HeartPulse, title: 'Mood & wellbeing', text: 'Movement you enjoy can lift your mood — effects vary.' },
];

const WELLNESS_CARDS = [
  { title: 'Balanced everyday meals', text: 'Regular meals with carbohydrates, protein, vegetables and fats support energy across the month. No food group needs to be banned.' },
  { title: 'Iron-rich foods', text: 'Lentils, beans, leafy greens and lean meat help replace iron. If you have heavy periods and feel exhausted, ask for a blood test rather than guessing.' },
  { title: 'Hydration', text: 'Water through the day, and more in hot weather or with exercise. There is no single perfect number for everyone.' },
  { title: 'Sleep routines', text: 'A regular bedtime, dim lights and less screen time before bed help more than any supplement promising perfect sleep.' },
  { title: 'Rest and recovery', text: 'Rest days are part of training, not a failure. Pain, dizziness or numbness means stop.' },
  { title: 'Recognising when to get help', text: 'Tiredness that does not improve, pain that worsens, or breathlessness on mild activity deserve medical assessment.' },
];

export default function WellnessCentre() {
  const [goal, setGoal] = useState('');
  const [group, setGroup] = useState('all');

  const routineMatches = useMemo(
    () => (goal ? ROUTINES.filter((routine) => routine.goal.includes(goal)) : ROUTINES),
    [goal],
  );
  const exerciseMatches = useMemo(
    () => (group === 'all' ? EXERCISES : EXERCISES.filter((item) => item.group === group)),
    [group],
  );

  return (
    <div>
      <section className="relative -mx-4 -mt-6 overflow-hidden rounded-b-[2.2rem] bg-gradient-to-br from-lilac via-cream to-mint px-5 pb-8 pt-9 sm:-mx-6 sm:px-8 lg:-mx-10 lg:px-12">
        <p className="eyebrow">Yoga &amp; wellness centre</p>
        <h1 className="mt-3 max-w-3xl text-balance font-heading text-[2rem] font-bold uppercase leading-[1.04] tracking-tight text-plum sm:text-[2.7rem] lg:text-[3rem]">
          Move gently. Feel stronger. Care for yourself.
        </h1>
        <p className="mt-3 max-w-2xl text-[0.98rem] leading-relaxed text-ink">
          “Discover beginner-friendly yoga, simple exercises, relaxation techniques, and daily habits that can support
          your physical and emotional wellbeing.”
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link to="/wellness/centre/routine/morning-stretch" className="inline-flex items-center gap-2 rounded-full bg-plum px-5 py-3 text-[0.8rem] font-semibold text-cream">
            Start a 5-minute routine <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link to="/wellness/centre/period-yoga" className="rounded-full bg-white px-5 py-3 text-[0.8rem] font-semibold text-plum ring-1 ring-border">
            Yoga during your period
          </Link>
          <Link to="/wellness/centre/pose/childs-pose" className="rounded-full bg-white px-5 py-3 text-[0.8rem] font-semibold text-plum ring-1 ring-border">
            Browse poses
          </Link>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            { src: 'https://media.base44.com/images/public/6ae2971bf881e8633ebc117d/87fb0373d_generated_image.png', alt: 'Illustration of three women practising gentle yoga in a calm room', caption: 'Every body, every level' },
            { src: IMAGES.yoga, alt: IMAGE_ALTS.yoga, caption: 'Gentle seated stretches' },
            { src: 'https://media.base44.com/images/public/6ae2971bf881e8633ebc117d/5c5e00d90_generated_image.png', alt: 'Illustration of a woman breathing calmly with eyes closed', caption: 'Pause and breathe' },
          ].map((item) => (
            <figure key={item.caption} className="overflow-hidden rounded-[1.4rem] border border-white/70 bg-white/70 shadow-soft">
              <Image src={item.src} alt={item.alt} fittingType="fill" className="aspect-[4/3] w-full" />
              <figcaption className="px-3.5 py-2.5 text-[0.76rem] font-semibold text-plum">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Note tone="lilac">
        <p>
          Movement here is for wellbeing — never punishment, and never about a particular body shape. Yoga is not a cure
          for menstrual disorders, PCOS, endometriosis, infertility or cancer, and it does not replace medical treatment.
          Stop if something hurts.
        </p>
      </Note>

      <section className="mt-8" aria-labelledby="why-heading">
        <SectionHeading eyebrow="Why bother?" title="Why is movement important?" description="Effects vary from person to person. These are general benefits of suitable activity, not promises about any condition." />
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.title} className="rounded-[1.3rem] border border-border/80 bg-white p-4 shadow-soft">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-mint"><Icon className="h-4.5 w-4.5 h-4 w-4 text-plum" aria-hidden="true" /></span>
                <h3 className="mt-2 text-[0.92rem] font-semibold">{item.title}</h3>
                <p className="mt-0.5 text-[0.8rem] leading-relaxed text-ink">{item.text}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-8" aria-labelledby="goal-heading">
        <SectionHeading eyebrow="Optional" title="What would help you most today?" description="Choose a goal to see routines that may suit it. You can skip this completely — it never diagnoses anything." />
        <div className="mt-3 flex flex-wrap gap-1.5">
          {GOALS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setGoal(goal === item.id ? '' : item.id)}
              aria-pressed={goal === item.id}
              className={`rounded-full px-3.5 py-2 text-[0.76rem] font-semibold transition ${goal === item.id ? 'bg-plum text-cream' : 'bg-white text-plum ring-1 ring-border hover:bg-blossom'}`}
            >
              {item.label}
            </button>
          ))}
          {goal && (
            <button type="button" onClick={() => setGoal('')} className="rounded-full px-3.5 py-2 text-[0.76rem] font-semibold text-ink underline">
              Clear
            </button>
          )}
        </div>
        <p className="mt-2 text-[0.78rem] text-ink">{goal ? `${routineMatches.length} routine${routineMatches.length === 1 ? '' : 's'} may suit that goal.` : 'Showing all routines.'}</p>
      </section>

      <section className="mt-8" aria-labelledby="poses-heading">
        <SectionHeading eyebrow="Library" title="Gentle yoga poses" description="Twelve beginner poses. Each has its own page with steps, timing, easier options and who should take extra care." />
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {POSES.map((pose) => (
            <li key={pose.slug}>
              <Link to={`/wellness/centre/pose/${pose.slug}`} className="group flex h-full flex-col rounded-[1.3rem] border border-border/80 bg-white p-2.5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift">
                <PoseFigure shape={pose.shape} label={`Illustration of ${pose.name}`} className="w-full rounded-[0.9rem]" />
                <span className="mt-2 px-1 text-[0.82rem] font-semibold leading-snug">{pose.name}</span>
                <span className="mt-0.5 px-1 text-[0.68rem] italic text-ink">{pose.sanskrit}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8" aria-labelledby="exercises-heading">
        <SectionHeading eyebrow="Move your way" title="Beginner exercise library" />
        <div className="mt-3 flex flex-wrap gap-1.5">
          {EXERCISE_GROUPS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setGroup(item.id)}
              aria-pressed={group === item.id}
              className={`rounded-full px-3.5 py-2 text-[0.76rem] font-semibold transition ${group === item.id ? 'bg-plum text-cream' : 'bg-white text-plum ring-1 ring-border hover:bg-blossom'}`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {exerciseMatches.map((exercise) => (
            <li key={exercise.id} className="rounded-[1.3rem] border border-border/80 bg-white p-4 shadow-soft">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-[0.95rem] font-semibold">{exercise.title}</h3>
                <span className="pill bg-cream text-[0.64rem] text-plum ring-1 ring-border">{exercise.duration}</span>
              </div>
              <p className="mt-1 text-[0.8rem] leading-relaxed text-ink">{exercise.purpose}</p>
              <ol className="mt-2 space-y-1 text-[0.8rem] leading-relaxed">
                {exercise.steps.map((step, index) => (
                  <li key={step} className="flex gap-2">
                    <span className="font-semibold text-plum">{index + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-2 rounded-xl bg-lilac/60 px-3 py-2 text-[0.74rem] text-plum"><strong>Easier:</strong> {exercise.easier.join(' · ')}</p>
              <p className="mt-1.5 text-[0.74rem] text-ink"><strong>Safety:</strong> {exercise.caution}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8" aria-labelledby="routines-heading">
        <SectionHeading eyebrow="Guided" title="Wellness routines" description="Follow along with a timer, pause whenever you like, or stop early. Finishing is never required." />
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {routineMatches.map((routine) => (
            <li key={routine.slug}>
              <Link to={`/wellness/centre/routine/${routine.slug}`} className="group flex h-full flex-col rounded-[1.4rem] border border-border/80 bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift">
                <span className="pill w-fit bg-mint text-[0.64rem] text-plum">{routine.steps.length} steps</span>
                <span className="mt-2 text-[0.95rem] font-semibold leading-snug">{routine.title}</span>
                <span className="mt-1 text-[0.78rem] leading-relaxed text-ink">{routine.intro}</span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[0.74rem] font-semibold text-plum">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" /> Start guided routine
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8" aria-labelledby="breathing-heading">
        <SectionHeading eyebrow="Pause, breathe, and reset" title="Breathing and emotional wellbeing" />
        <div className="mt-4 grid gap-3 lg:grid-cols-2">
          <SoftCard tone="mint">
            <h3 className="text-[0.95rem] font-semibold">Comfortable slow breathing</h3>
            <ol className="mt-2 space-y-1.5 text-[0.84rem] leading-relaxed">
              <li>1. Sit or lie comfortably, shoulders soft.</li>
              <li>2. Breathe in through the nose for a slow count of 4.</li>
              <li>3. Breathe out for 6. Do not hold your breath.</li>
              <li>4. Repeat for 10 rounds. If you feel dizzy, return to normal breathing.</li>
            </ol>
            <p className="mt-2 text-[0.78rem] text-plum">Breathing helps some people feel calmer. It is not a treatment for anxiety, depression or a medical condition.</p>
          </SoftCard>
          <SoftCard tone="lilac">
            <h3 className="text-[0.95rem] font-semibold">When stress feels overwhelming</h3>
            <p className="mt-2 text-[0.84rem] leading-relaxed">
              Talking to someone you trust helps. So does a clinician or counsellor — you do not need to be in crisis to
              ask. In India, Tele-MANAS offers free mental health support on 14416, and emergency services are on 112.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link to="/health/doctors" className="rounded-full bg-plum px-4 py-2.5 text-[0.74rem] font-semibold text-cream">Find a professional</Link>
              <Link to="/health/conditions/pmdd" className="rounded-full bg-white px-4 py-2.5 text-[0.74rem] font-semibold text-plum ring-1 ring-border">About PMDD</Link>
            </div>
          </SoftCard>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {WELLNESS_CARDS.map((card) => (
            <div key={card.title} className="rounded-[1.3rem] border border-border/80 bg-white p-4 shadow-soft">
              <h3 className="text-[0.9rem] font-semibold">{card.title}</h3>
              <p className="mt-1 text-[0.79rem] leading-relaxed text-ink">{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8 rounded-[1.7rem] bg-plum p-6 text-cream">
        <h2 className="text-[1.2rem] font-semibold">Movement supports wellbeing — it does not replace care</h2>
        <p className="mt-2 text-[0.86rem] leading-relaxed text-cream/90">
          Severe, new or worsening period pain, heavy bleeding, or symptoms that keep you from daily life should be
          medically assessed, not managed only with yoga.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link to="/health" className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2.5 text-[0.76rem] font-semibold text-plum">
            <Stethoscope className="h-4 w-4" aria-hidden="true" /> LEARN ABOUT YOUR MENSTRUAL HEALTH
          </Link>
          <Link to="/health/doctors" className="rounded-full bg-cream/80 px-4 py-2.5 text-[0.76rem] font-semibold text-plum">
            FIND A HEALTHCARE PROFESSIONAL
          </Link>
        </div>
      </section>
    </div>
  );
}
