import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CalendarDays, NotebookPen } from 'lucide-react';
import { PageHeader, SoftCard, Note, EmptyState } from '@/components/ui-kit/Primitives';
import CycleSummary from '@/components/tracker/CycleSummary';
import CycleCalendarCard from '@/components/tracker/CycleCalendarCard';
import CycleHistory from '@/components/tracker/CycleHistory';
import LogPeriodDialog from '@/components/tracker/LogPeriodDialog';
import { EmptyCycle } from '@/components/illustrations/Scenes';
import { useCycora } from '@/lib/store';
import { cycleStats, dayStatus, formatKey, todayKey } from '@/lib/cycle';

export default function Cycle() {
  const { periods, profile, deletePeriod } = useCycora();
  const stats = cycleStats(periods, profile.typicalCycle);
  const [params, setParams] = useSearchParams();
  const [open, setOpen] = useState(params.get('log') === '1');
  const [editing, setEditing] = useState(null);
  const [selected, setSelected] = useState(null);

  const openDialog = (entry = null, start = '') => {
    setEditing(entry);
    setSelected(entry ? null : start ? { key: start } : null);
    setOpen(true);
  };

  const handleClose = (next) => {
    setOpen(next);
    if (!next) {
      setEditing(null);
      if (params.get('log')) {
        params.delete('log');
        setParams(params, { replace: true });
      }
    }
  };

  const handleSelectDay = (key, status) => {
    if (status.onPeriod) {
      const entry = stats.entries.find((p) => key >= p.start && key <= p.end);
      if (entry) {
        openDialog(entry);
        return;
      }
    }
    if (key > todayKey()) return;
    setSelected({ key, status });
  };

  return (
    <div>
      <PageHeader
        eyebrow="My cycle"
        title="Your calendar, in your own words"
        description="Record the first and last day of each period. Estimates appear only when there is enough of your own history — and they are always estimates."
        tone="blossom"
      >
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => openDialog()} className="btn-primary">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            Log period
          </button>
          <a href="#history" className="btn-secondary">See history</a>
        </div>
      </PageHeader>

      <div className="mt-6">
        <CycleSummary stats={stats} />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <CycleCalendarCard stats={stats} onSelectDay={handleSelectDay} selectedKey={selected?.key} />

        <div className="space-y-4">
          {selected ? (
            <SoftCard tone="lilac">
              <p className="eyebrow">Selected day</p>
              <p className="mt-1.5 font-heading text-lg font-semibold">
                {formatKey(selected.key, { weekday: 'long', day: 'numeric', month: 'long' })}
              </p>
              <p className="mt-1 text-[0.8rem] text-ink">
                {selected.status?.onPeriod ? 'Recorded as a period day.' : selected.status?.predicted ? 'Inside an estimated window — not a record.' : 'No record for this day.'}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={() => openDialog(null, selected.key)} className="btn-primary !py-2.5 text-xs">
                  Log a period starting here
                </button>
                <button type="button" onClick={() => setSelected(null)} className="btn-quiet text-xs">Clear</button>
              </div>
            </SoftCard>
          ) : (
            <SoftCard tone="mint">
              <p className="eyebrow">How this works</p>
              <ul className="mt-2 space-y-2 text-[0.84rem] leading-relaxed text-plum">
                <li>· Tap any day to start a period entry, or a recorded day to edit it.</li>
                <li>· Solid pink days are yours. Dashed days are estimates.</li>
                <li>· Cycle length is calculated from the gap between your period start dates.</li>
                <li>· Nothing is predicted from a "typical" 28-day cycle unless you entered one yourself.</li>
              </ul>
            </SoftCard>
          )}

          <SoftCard>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="eyebrow">Symptoms</p>
                <p className="mt-1 text-[0.88rem] leading-relaxed text-ink">
                  Optional logging for cramps, mood, flow and more. Separate from your period dates.
                </p>
              </div>
              <NotebookPen className="h-5 w-5 shrink-0 text-rose" aria-hidden="true" />
            </div>
            <a href="/journal?log=1" className="btn-secondary mt-4 w-full text-xs">Open symptom journal</a>
          </SoftCard>

          <Note tone="peach">
            Predictions are calculated from your recorded start dates. They cannot confirm ovulation or pregnancy, and
            they should never be used as contraception.
          </Note>
        </div>
      </div>

      <section id="history" className="mt-10 scroll-mt-24">
        <h2 className="text-lg font-semibold">Recorded history</h2>
        <p className="mt-1 text-[0.85rem] text-ink">
          {stats.cyclesRecorded
            ? `${stats.cyclesRecorded} cycle ${stats.cyclesRecorded === 1 ? 'gap' : 'gaps'} recorded.`
            : 'Your first entry starts the history.'}
        </p>
        <div className="mt-4">
          {periods.length ? (
            <CycleHistory periods={periods} onEdit={(entry) => openDialog(entry)} onDelete={deletePeriod} />
          ) : (
            <EmptyState
              illustration={<EmptyCycle className="w-full" />}
              title="No periods recorded yet"
              description="Add the first day of your most recent period and BLOSSOM can begin to show your own pattern."
              action={<button type="button" onClick={() => openDialog()} className="btn-primary">Log my first period</button>}
            />
          )}
        </div>
      </section>

      <LogPeriodDialog
        open={open}
        onOpenChange={handleClose}
        editing={editing}
        initialStart={selected?.key || ''}
      />
    </div>
  );
}
