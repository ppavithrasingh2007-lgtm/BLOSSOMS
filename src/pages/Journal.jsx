import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { NotebookPen, Pencil, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { PageHeader, SoftCard, EmptyState } from '@/components/ui-kit/Primitives';
import JournalForm from '@/components/journal/JournalForm';
import SymptomChart from '@/components/charts/SymptomChart';
import { SELF_CARE_ICON, symptomLabel } from '@/components/journal/symptomOptions';
import { useCycora } from '@/lib/store';
import { formatKey } from '@/lib/cycle';
import { Image } from '@/components/ui/image';
import { IMAGES, IMAGE_ALTS } from '@/lib/images';

export default function Journal() {
  const { journal, deleteJournal } = useCycora();
  const [params, setParams] = useSearchParams();
  const [open, setOpen] = useState(params.get('log') === '1');
  const [editing, setEditing] = useState(null);
  const [confirmId, setConfirmId] = useState(null);

  const entries = [...journal].sort((a, b) => (a.date < b.date ? 1 : -1));
  const counts = entries.reduce((acc, entry) => {
    (entry.symptoms || []).forEach((id) => {
      const label = symptomLabel(id);
      acc[label] = (acc[label] || 0) + 1;
    });
    return acc;
  }, {});

  const handleOpenChange = (next) => {
    setOpen(next);
    if (!next) {
      setEditing(null);
      if (params.get('log')) {
        params.delete('log');
        setParams(params, { replace: true });
      }
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Symptom & mood journal"
        title="A quiet record of how you actually feel"
        description="Everything here is optional. A symptom is information, not a diagnosis — patterns are worth noticing, and a clinician is the right person to interpret them."
        tone="lilac"
      >
        <button
          type="button"
          className="btn-primary"
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
        >
          <NotebookPen className="h-4 w-4" aria-hidden="true" />
          Add an entry
        </button>
      </PageHeader>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
        <section aria-labelledby="entries-heading">
          <h2 id="entries-heading" className="text-lg font-semibold">Your entries</h2>
          <div className="mt-3 space-y-3">
            {entries.length ? (
              entries.map((entry) => (
                <article key={entry.id} className="rounded-2xl border border-border/80 bg-white p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="font-heading text-[1.02rem] font-semibold">
                      {formatKey(entry.date, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setEditing(entry);
                          setOpen(true);
                        }}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-2.5 text-[0.72rem] font-semibold text-plum hover:bg-blossom"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Edit
                      </button>
                      {confirmId === entry.id ? (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              deleteJournal(entry.id);
                              setConfirmId(null);
                            }}
                            className="rounded-full bg-destructive px-3 py-1.5 text-[0.72rem] font-semibold text-white"
                          >
                            Delete
                          </button>
                          <button type="button" onClick={() => setConfirmId(null)} className="px-2 text-[0.72rem] font-semibold underline">
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmId(entry.id)}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-2.5 text-[0.72rem] font-semibold text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Delete
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {(entry.symptoms || []).map((id) => (
                      <span key={id} className="pill bg-blossom text-plum">{symptomLabel(id)}</span>
                    ))}
                    {entry.flow && entry.flow !== 'None' && <span className="pill bg-peach text-plum">Flow: {entry.flow}</span>}
                    {entry.mood && <span className="pill bg-lilac text-plum">Mood {entry.mood}/5</span>}
                    {entry.energy && <span className="pill bg-mint text-plum">Energy {entry.energy}/5</span>}
                    {entry.sleep && <span className="pill bg-white text-plum ring-1 ring-border">Sleep {entry.sleep}/5</span>}
                  </div>

                  {entry.notes && <p className="mt-2 text-[0.85rem] leading-relaxed text-ink">{entry.notes}</p>}
                </article>
              ))
            ) : (
              <EmptyState
                illustration={<SELF_CARE_ICON className="mx-auto w-28" />}
                title="Nothing logged yet"
                description="Add how you feel on one day. There is no minimum, no streak and no wrong entry."
                action={
                  <button type="button" className="btn-primary" onClick={() => setOpen(true)}>
                    Add my first entry
                  </button>
                }
              />
            )}
          </div>
        </section>

        <aside className="space-y-4">
          <div className="overflow-hidden rounded-[1.5rem] border border-border/70 bg-white p-2 shadow-soft">
            <Image src={IMAGES.desk} alt={IMAGE_ALTS.desk} fittingType="fill" className="aspect-[4/3] w-full rounded-[1.2rem]" />
            <p className="px-2 pb-1 pt-2.5 text-[0.76rem] leading-relaxed text-ink">
              Two lines are enough. A journal is for noticing, not for proving anything.
            </p>
          </div>
          <SoftCard tone="blossom">
            <h2 className="text-base font-semibold">Symptoms you log most</h2>
            <p className="mt-1 text-[0.78rem] leading-relaxed text-ink">
              Counted from your own entries only. This is not a risk score and does not indicate a condition.
            </p>
            <div className="mt-3">
              <SymptomChart counts={counts} />
            </div>
          </SoftCard>
          <SoftCard tone="peach">
            <p className="text-[0.82rem] leading-relaxed text-plum">
              Symptoms change for ordinary reasons — sleep, stress, food, travel, medication. Patterns that continue for
              several months are the ones worth discussing with a health professional.
            </p>
          </SoftCard>
        </aside>
      </div>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-h-[88vh] max-w-lg overflow-y-auto rounded-[1.5rem] border-border bg-cream">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl font-semibold text-plum">
              {editing ? 'Edit this entry' : 'How are you today?'}
            </DialogTitle>
            <DialogDescription className="text-[0.85rem] leading-relaxed text-ink">
              Pick only what feels relevant. You can leave everything blank except the date.
            </DialogDescription>
          </DialogHeader>
          <JournalForm
            key={editing?.id || 'new'}
            editing={editing}
            onDone={() => handleOpenChange(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
