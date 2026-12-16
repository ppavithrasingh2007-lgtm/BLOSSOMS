import { Link } from 'react-router-dom';
import { CalendarDays, ClipboardCheck, NotebookPen, Sparkles, ArrowRight, Bell, Heart } from 'lucide-react';
import { Image } from '@/components/ui/image';
import CycleSummary from '@/components/tracker/CycleSummary';
import { SoftCard, Chip } from '@/components/ui-kit/Primitives';
import { useCycora } from '@/lib/store';
import { cycleStats, shortDate } from '@/lib/cycle';
import { EDUCATION_TOPICS } from '@/data/education';
import { IMAGES, IMAGE_ALTS } from '@/lib/images';

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

const SHORTCUTS = [
  { to: '/wellness/comfort', label: 'Comfort mode', text: 'Gentle relief for today', icon: Heart, tone: 'bg-blossom' },
  { to: '/wellness/kit', label: 'Emergency kit', text: 'Check your pouch', icon: ClipboardCheck, tone: 'bg-peach' },
  { to: '/journal?log=1', label: 'Log symptoms', text: 'A 30-second check-in', icon: NotebookPen, tone: 'bg-lilac' },
  { to: '/wellness/movement', label: 'Move gently', text: 'Stretch, walk or rest', icon: Sparkles, tone: 'bg-mint' },
];

export default function Dashboard() {
  const { profile, periods, journal } = useCycora();
  const stats = cycleStats(periods, profile.typicalCycle);
  const name = profile.name?.trim();
  const reminders = profile.reminders || {};
  const showPeriodReminder = reminders.period && stats.upcomingStart && stats.daysUntil !== null && stats.daysUntil <= 3 && !stats.overdueDays;
  const showPrepReminder = reminders.prep && stats.upcomingStart && stats.daysUntil !== null && stats.daysUntil <= 5 && !stats.overdueDays;
  const recommended = EDUCATION_TOPICS.filter((topic) => profile.goals?.includes('education') || true).slice(0, 3);

  return (
    <div>
      <header>
        <p className="eyebrow">{new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        <h1 className="mt-2 text-balance text-[1.9rem] font-semibold sm:text-[2.3rem]">
          {greeting()}{name ? `, ${name}` : ''}.
        </h1>
        <p className="mt-2 text-[0.95rem] text-ink">
          {stats.last
            ? 'Here is where you are in your cycle, based only on what you have recorded.'
            : 'Nothing to catch up on. Add a first entry whenever you are ready.'}
        </p>
      </header>

      {!profile.onboarded && (
        <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-lilac/70 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.85rem] leading-relaxed text-plum">
            Set a name, your usual cycle length and what you would like help with. It takes about a minute and you can
            skip anything.
          </p>
          <Link to="/start" className="btn-primary shrink-0 !py-2.5 text-xs">
            Personalise BLOSSOM
          </Link>
        </div>
      )}

      {(showPeriodReminder || showPrepReminder) && (
        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-border bg-white px-4 py-3 text-[0.83rem] leading-relaxed text-plum">
          <Bell className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            {showPeriodReminder
              ? `In-app reminder: your period may be due around ${shortDate(stats.upcomingStart)}. Estimates can be early or late.`
              : `In-app reminder: pack your pouch before ${shortDate(stats.upcomingStart)} if you want to be prepared.`}
            <span className="text-ink"> No notifications are sent to your phone or email — these notes only appear here.</span>
          </p>
        </div>
      )}

      <section className="mt-6" aria-labelledby="cycle-summary-heading">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 id="cycle-summary-heading" className="text-lg font-semibold">Cycle summary</h2>
          <Link to="/cycle" className="text-xs font-semibold text-plum underline decoration-rose decoration-2 underline-offset-4">
            Open calendar
          </Link>
        </div>
        <CycleSummary stats={stats} />
      </section>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/cycle?log=1" className="btn-primary">
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
          Log period
        </Link>
        <Link to="/journal?log=1" className="btn-secondary">
          <NotebookPen className="h-4 w-4" aria-hidden="true" />
          Quick symptom log
        </Link>
        <Link to="/insights" className="btn-secondary">
          My pattern story
        </Link>
      </div>

      <section className="mt-9" aria-labelledby="shortcuts-heading">
        <h2 id="shortcuts-heading" className="text-lg font-semibold">Shortcuts</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SHORTCUTS.map(({ to, label, text, icon: Icon, tone }) => (
            <Link
              key={label}
              to={to}
              className="group rounded-2xl border border-border/80 bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              <span className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}>
                <Icon className="h-4 w-4 text-plum" aria-hidden="true" />
              </span>
              <p className="mt-3 text-[0.92rem] font-semibold">{label}</p>
              <p className="text-[0.78rem] text-ink">{text}</p>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-9 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <section aria-labelledby="recommended-heading">
          <h2 id="recommended-heading" className="text-lg font-semibold">Worth a read</h2>
          <div className="mt-3 space-y-2.5">
            {recommended.map((topic) => (
              <Link
                key={topic.id}
                to="/explore"
                className="flex items-center justify-between gap-4 rounded-2xl border border-border/80 bg-white px-4 py-3.5 transition hover:border-rose"
              >
                <span>
                  <span className="block text-[0.92rem] font-semibold">{topic.title}</span>
                  <span className="mt-0.5 block text-[0.78rem] text-ink">{topic.summary}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
              </Link>
            ))}
          </div>
          <p className="mt-2 text-[0.72rem] text-ink">
            {journal.length
              ? `${journal.length} journal ${journal.length === 1 ? 'entry' : 'entries'} saved on this device.`
              : 'Your journal is empty — that is completely fine.'}
          </p>
        </section>

        <section aria-labelledby="selfcare-heading">
          <h2 id="selfcare-heading" className="text-lg font-semibold">Today's small care</h2>
          <SoftCard tone="peach" className="mt-3 overflow-hidden !p-0">
            <Image
              src={IMAGES.desk}
              alt={IMAGE_ALTS.desk}
              fittingType="fill"
              className="h-36 w-full"
            />
            <div className="p-5">
              <Chip tone="white">One thing only</Chip>
              <p className="mt-3 font-heading text-lg font-semibold leading-snug">
                Put your feet up for ten minutes with a warm drink.
              </p>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-ink">
                Rest counts as care. If today is a hard one, comfort mode has a checklist you can work through.
              </p>
              <Link to="/wellness/comfort" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-plum">
                Open comfort mode
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </SoftCard>
        </section>
      </div>
    </div>
  );
}
