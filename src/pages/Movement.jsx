import { useMemo, useState } from 'react';
import { Check, Clock, Gauge } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { PageHeader, SoftCard, Note, Chip } from '@/components/ui-kit/Primitives';
import InfoAccordion from '@/components/ui-kit/InfoAccordion';
import FavouriteButton from '@/components/FavouriteButton';
import { ACTIVITIES, ACTIVITY_CATEGORIES } from '@/data/wellness';
import { useCycora } from '@/lib/store';
import { IMAGES, IMAGE_ALTS } from '@/lib/images';

export default function Movement() {
  const { isCompleted, toggleCompleted } = useCycora();
  const [category, setCategory] = useState('All');

  const activities = useMemo(
    () => (category === 'All' ? ACTIVITIES : ACTIVITIES.filter((a) => a.category === category)),
    [category],
  );

  const doneCount = ACTIVITIES.filter((a) => isCompleted(a.id)).length;

  return (
    <div>
      <PageHeader
        eyebrow="Fitness & movement"
        title="Move if it helps. Rest if it does not."
        description="Short, gentle routines with no equipment beyond a chair or a wall. Favourite the ones you like and mark them done — both are saved on this device."
        tone="mint"
      >
        <div className="flex flex-wrap gap-2 text-xs font-semibold text-plum">
          <span className="pill bg-white/80">{ACTIVITIES.length} routines</span>
          <span className="pill bg-white/80">{doneCount} marked done</span>
          <span className="pill bg-white/80">{new Set(ACTIVITIES.map((a) => a.difficulty)).size} levels</span>
        </div>
      </PageHeader>

      <div className="mt-5 flex flex-wrap gap-2">
        {ACTIVITY_CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={`min-h-[42px] rounded-full px-4 text-xs font-semibold transition ${
              category === item ? 'bg-plum text-cream' : 'bg-white text-plum ring-1 ring-border hover:ring-rose'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {activities.map((activity) => {
          const done = isCompleted(activity.id);
          const image = activity.image ? IMAGES[activity.image] : null;
          return (
            <SoftCard key={activity.id} className="flex flex-col !p-5">
              {image && (
                <Image
                  src={image}
                  alt={IMAGE_ALTS[activity.image]}
                  fittingType="fill"
                  className="mb-4 h-36 w-full rounded-2xl"
                />
              )}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <Chip tone={activity.category === 'Rest' ? 'lilac' : 'blossom'}>{activity.category}</Chip>
                  <h2 className="mt-2 text-[1.05rem] font-semibold leading-snug">{activity.title}</h2>
                </div>
                <FavouriteButton id={activity.id} label={activity.title} />
              </div>
              <p className="mt-2 text-[0.85rem] leading-relaxed text-ink">{activity.description}</p>
              <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[0.75rem] font-semibold text-ink">
                <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{activity.duration} min</span>
                <span className="inline-flex items-center gap-1"><Gauge className="h-3.5 w-3.5" aria-hidden="true" />{activity.difficulty}</span>
              </div>
              <div className="mt-3 flex-1">
                <InfoAccordion
                  items={[{ id: 'steps', title: 'How to do it', body: (
                    <ol className="list-decimal space-y-1 pl-5">
                      {activity.steps.map((step) => (
                        <li key={step} className="text-[0.86rem] leading-relaxed text-ink">{step}</li>
                      ))}
                    </ol>
                  ) }]}
                />
              </div>
              <button
                type="button"
                aria-pressed={done}
                onClick={() => toggleCompleted(activity.id)}
                className={`mt-3 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full px-4 text-xs font-semibold transition ${
                  done ? 'bg-plum text-cream' : 'bg-blossom text-plum hover:bg-blush'
                }`}
              >
                {done && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                {done ? 'Marked done' : 'Mark as done'}
              </button>
            </SoftCard>
          );
        })}
      </div>

      <Note tone="lilac">
        Movement preferences vary. Rest is an appropriate choice on difficult days, and "marked done" is just a private
        note to yourself — there are no streaks, points or targets.
      </Note>

      <SoftCard tone="peach" className="mt-6">
        <h2 className="text-base font-semibold">Before you start</h2>
        <p className="mt-1.5 text-[0.85rem] leading-relaxed text-ink">
          Stop if anything hurts. If you are pregnant, recovering from surgery or injury, or managing a health condition,
          check with a clinician or qualified instructor first. These routines are general suggestions, not a
          physiotherapy plan.
        </p>
      </SoftCard>
    </div>
  );
}
