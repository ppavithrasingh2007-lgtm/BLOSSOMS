import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Pause, Play, RotateCcw, SkipForward, Square } from 'lucide-react';
import { PageHeader, SoftCard, Note } from '@/components/ui-kit/Primitives';
import { getRoutine } from '@/data/movement/routines';
import NotFound from './NotFound';

function format(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export default function RoutinePlayer() {
  const { slug } = useParams();
  const routine = getRoutine(slug);
  const [index, setIndex] = useState(0);
  const [remaining, setRemaining] = useState(routine?.steps[0]?.seconds || 0);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);

  const step = routine?.steps[index];

  useEffect(() => {
    if (!running || !routine) return;
    if (remaining <= 0) {
      if (index === routine.steps.length - 1) {
        setRunning(false);
        setFinished(true);
        return;
      }
      const nextIndex = index + 1;
      setIndex(nextIndex);
      setRemaining(routine.steps[nextIndex].seconds);
      return;
    }
    const timer = window.setTimeout(() => setRemaining((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [running, remaining, index, routine]);

  if (!routine) return <NotFound />;

  const total = routine.steps.reduce((sum, item) => sum + item.seconds, 0);
  const doneSeconds = routine.steps.slice(0, index).reduce((sum, item) => sum + item.seconds, 0) + (step.seconds - remaining);
  const percent = Math.min(100, Math.round((doneSeconds / total) * 100));

  const next = () => {
    if (index === routine.steps.length - 1) {
      setRunning(false);
      setFinished(true);
      return;
    }
    const nextIndex = index + 1;
    setIndex(nextIndex);
    setRemaining(routine.steps[nextIndex].seconds);
  };

  const restart = () => {
    setIndex(0);
    setRemaining(routine.steps[0].seconds);
    setRunning(false);
    setFinished(false);
  };

  return (
    <div>
      <Link to="/wellness/centre" className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-plum">
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Yoga &amp; wellness centre
      </Link>

      <PageHeader eyebrow="Guided routine" title={routine.title} description={routine.intro} tone="lilac">
        <p className="text-[0.78rem] font-semibold text-plum">
          {routine.steps.length} steps · about {Math.round(total / 60)} minutes
        </p>
      </PageHeader>

      {finished ? (
        <SoftCard tone="mint" className="mt-5 text-center">
          <Check className="mx-auto h-8 w-8 text-plum" aria-hidden="true" />
          <h2 className="mt-2 text-[1.3rem] font-semibold">That is the whole routine</h2>
          <p className="mx-auto mt-1.5 max-w-md text-[0.88rem] leading-relaxed">
            However much you completed is enough. Rest, drink some water, and come back whenever you like.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button type="button" onClick={restart} className="inline-flex items-center gap-2 rounded-full bg-plum px-4 py-2.5 text-xs font-semibold text-cream">
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Do it again
            </button>
            <Link to="/wellness/centre" className="rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-plum ring-1 ring-border">Back to the centre</Link>
          </div>
        </SoftCard>
      ) : (
        <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <SoftCard>
            <p className="text-[0.74rem] font-bold uppercase tracking-wide text-plum">
              Step {index + 1} of {routine.steps.length}
            </p>
            <h2 className="mt-1 text-[1.4rem] font-semibold leading-snug">{step.name}</h2>
            <p className="mt-1 text-[0.9rem] leading-relaxed text-ink">{step.cue}</p>

            <p className="mt-5 text-center font-heading text-[3rem] font-semibold leading-none text-plum" aria-live="off">
              {format(remaining)}
            </p>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-cream ring-1 ring-border" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label="Routine progress">
              <div className="h-full rounded-full bg-plum transition-all duration-500" style={{ width: `${percent}%` }} />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setRunning((value) => !value)}
                className="inline-flex items-center gap-2 rounded-full bg-plum px-4 py-2.5 text-xs font-semibold text-cream"
              >
                {running ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
                {running ? 'Pause' : remaining === step.seconds ? 'Start' : 'Resume'}
              </button>
              <button type="button" onClick={next} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-plum ring-1 ring-border">
                <SkipForward className="h-4 w-4" aria-hidden="true" /> Next step
              </button>
              <button type="button" onClick={() => { setRunning(false); setFinished(true); }} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-plum ring-1 ring-border">
                <Square className="h-4 w-4" aria-hidden="true" /> Finish here
              </button>
            </div>
            <p className="mt-3 text-[0.76rem] text-ink">You can pause or stop at any time. Nothing is recorded.</p>
          </SoftCard>

          <SoftCard tone="white">
            <h2 className="text-[1rem] font-semibold">The whole routine</h2>
            <ol className="mt-2 space-y-1.5 text-[0.84rem] leading-relaxed">
              {routine.steps.map((item, stepIndex) => (
                <li key={item.name} className={`flex gap-2 rounded-xl px-2 py-1.5 ${stepIndex === index ? 'bg-blossom/70 font-semibold text-plum' : ''}`}>
                  <span className="text-plum">{stepIndex + 1}.</span>
                  <span className="flex-1">{item.name}</span>
                  <span className="text-[0.76rem] text-ink">{format(item.seconds)}</span>
                </li>
              ))}
            </ol>
          </SoftCard>
        </div>
      )}

      <div className="mt-4">
        <Note tone="peach">
          If any movement causes pain, dizziness or numbness, stop. You do not need to complete the routine, and you do
          not need to earn rest.
        </Note>
      </div>
    </div>
  );
}
