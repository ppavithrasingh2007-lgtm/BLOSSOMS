import { Link } from 'react-router-dom';
import { NotebookPen } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { PageHeader, SoftCard, Note, EmptyState } from '@/components/ui-kit/Primitives';
import CycleLengthChart from '@/components/charts/CycleLengthChart';
import SymptomChart from '@/components/charts/SymptomChart';
import { EmptyCycle, TeaWoman } from '@/components/illustrations/Scenes';
import { useCycora } from '@/lib/store';
import { cycleStats, formatKey, shortDate } from '@/lib/cycle';
import { MOODS, symptomLabel } from '@/components/journal/symptomOptions';
import { IMAGES, IMAGE_ALTS } from '@/lib/images';

export default function Insights() {
  const { periods, journal, profile } = useCycora();
  const stats = cycleStats(periods, profile.typicalCycle);

  const counts = journal.reduce((acc, entry) => {
    (entry.symptoms || []).forEach((id) => {
      const label = symptomLabel(id);
      acc[label] = (acc[label] || 0) + 1;
    });
    return acc;
  }, {});

  const moodEntries = journal.filter((entry) => entry.mood);
  const avgMood = moodEntries.length
    ? (moodEntries.reduce((sum, entry) => sum + entry.mood, 0) / moodEntries.length).toFixed(1)
    : null;
  const notes = journal.filter((entry) => entry.notes).slice().sort((a, b) => (a.date < b.date ? 1 : -1));

  const hasAnything = periods.length > 0 || journal.length > 0;

  return (
    <div>
      <PageHeader
        eyebrow="My pattern story"
        title="Here is what you have recorded so far"
        description="This page only reflects your own entries. It does not diagnose anything and it does not score your health."
        tone="mint"
      >
        {hasAnything && (
          <div className="flex flex-wrap gap-2 text-xs font-semibold text-plum">
            <span className="pill bg-white/80">{periods.length} period {periods.length === 1 ? 'entry' : 'entries'}</span>
            <span className="pill bg-white/80">{journal.length} journal {journal.length === 1 ? 'entry' : 'entries'}</span>
            <span className="pill bg-white/80">{stats.cyclesRecorded} recorded cycle gaps</span>
          </div>
        )}
      </PageHeader>

      {!hasAnything ? (
        <div className="mt-6">
          <EmptyState
            illustration={<EmptyCycle className="w-full" />}
            title="Your story starts with one entry"
            description="Add a period date or a single journal entry and this page will begin to fill in. Nothing is invented here — if there is no data, there is nothing to show."
            action={
              <div className="flex flex-wrap justify-center gap-3">
                <Link to="/cycle?log=1" className="btn-primary">Log a period</Link>
                <Link to="/journal?log=1" className="btn-secondary">Add a journal entry</Link>
              </div>
            }
          />
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: 'Average cycle', value: stats.avgCycle ? `${stats.avgCycle} days` : 'Not yet', hint: stats.avgCycle ? `Shortest ${stats.minCycle} · longest ${stats.maxCycle}` : 'Needs two recorded starts' },
              { label: 'Average period', value: stats.avgPeriod ? `${stats.avgPeriod} days` : 'Not yet', hint: stats.avgPeriod ? `From ${stats.durations.length} recorded periods` : 'Add a last day to your entries' },
              { label: 'Mood average', value: avgMood ? `${avgMood} / 5` : 'Not logged', hint: avgMood ? `From ${moodEntries.length} entries` : 'Mood is optional' },
            ].map((item) => (
              <SoftCard key={item.label} tone="white" className="!p-5">
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.14em] text-ink">{item.label}</p>
                <p className="mt-1 font-heading text-2xl font-semibold">{item.value}</p>
                <p className="mt-1 text-[0.75rem] leading-snug text-ink">{item.hint}</p>
              </SoftCard>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <SoftCard>
              <h2 className="text-lg font-semibold">Recorded cycle lengths</h2>
              <p className="mt-1 text-[0.82rem] leading-relaxed text-ink">
                Each bar is the number of days between two of your recorded period starts.
              </p>
              <div className="mt-4">
                <CycleLengthChart lengths={stats.lengths} />
              </div>
              {stats.lengths.length > 0 && (
                <p className="mt-2 text-[0.75rem] leading-relaxed text-ink">
                  Cycle length varies naturally. A single short or long gap is not a diagnosis.
                </p>
              )}
            </SoftCard>

            <SoftCard tone="lilac">
              <h2 className="text-lg font-semibold">Symptoms you notice most</h2>
              <p className="mt-1 text-[0.82rem] leading-relaxed text-ink">
                Frequency in your journal — never a medical finding.
              </p>
              <div className="mt-4">
                <SymptomChart counts={counts} />
              </div>
            </SoftCard>
          </div>

          <SoftCard tone="blossom">
            <h2 className="text-lg font-semibold">Your cycle timeline</h2>
            <ol className="mt-4 space-y-3">
              {stats.entries.slice().reverse().map((entry) => {
                const duration = stats.durations.find((d) => d.start === entry.start)?.length || 1;
                return (
                  <li key={entry.id} className="flex items-start gap-3">
                    <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-plum ring-4 ring-white" aria-hidden="true" />
                    <div>
                      <p className="text-[0.9rem] font-semibold">{formatKey(entry.start, { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                      <p className="text-[0.78rem] text-ink">
                        {duration} {duration === 1 ? 'day' : 'days'} recorded
                        {entry.notes ? ` · ${entry.notes}` : ''}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </SoftCard>

          <div className="grid gap-5 lg:grid-cols-2">
            <SoftCard>
              <h2 className="text-lg font-semibold">Your notes</h2>
              {notes.length ? (
                <ul className="mt-3 space-y-3">
                  {notes.slice(0, 6).map((entry) => (
                    <li key={entry.id} className="rounded-xl bg-cream px-3 py-2.5">
                      <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-ink">{shortDate(entry.date)}</p>
                      <p className="mt-1 text-[0.86rem] leading-relaxed text-plum">“{entry.notes}”</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-[0.85rem] leading-relaxed text-ink">
                  No notes yet. A short line about how a day felt is often the most useful thing to look back on.
                </p>
              )}
              <Link to="/journal?log=1" className="btn-quiet mt-3 !px-0 text-xs">
                <NotebookPen className="h-4 w-4" aria-hidden="true" />
                Add a note
              </Link>
            </SoftCard>

            <SoftCard tone="peach" className="!p-0 overflow-hidden">
              <Image src={IMAGES.comfort} alt={IMAGE_ALTS.comfort} fittingType="fill" className="h-40 w-full" />
              <div className="p-5">
                <h2 className="text-base font-semibold">What this page cannot tell you</h2>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-ink">
                  It cannot confirm ovulation, fertility or pregnancy, and it cannot diagnose a condition. Patterns can
                  change with sleep, stress, travel, medication and life stage.
                </p>
                <Link to="/explore/conditions" className="mt-3 inline-block text-sm font-semibold text-plum underline decoration-rose decoration-2 underline-offset-4">
                  Read about conditions and when to seek help
                </Link>
              </div>
            </SoftCard>
          </div>

          <Note tone="mint">
            {MOODS[2].label} is a fine average. There is no target mood, no streak to keep and no score to improve —
            only your own record.
          </Note>

          <div className="flex justify-center pt-2">
            <TeaWoman className="w-32 opacity-90" />
          </div>
        </div>
      )}
    </div>
  );
}
