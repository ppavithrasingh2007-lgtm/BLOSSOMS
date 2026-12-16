import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, Lock, Sparkles } from 'lucide-react';
import { PageHeader, SoftCard, Note } from '@/components/ui-kit/Primitives';
import { useCycora, GOALS } from '@/lib/store';
import { todayKey } from '@/lib/cycle';

export default function Start() {
  const { profile, updateProfile, addPeriod } = useCycora();
  const navigate = useNavigate();
  const [name, setName] = useState(
    profile.name || new URLSearchParams(window.location.search).get('name') || '',
  );
  const [typicalCycle, setTypicalCycle] = useState(profile.typicalCycle || '');
  const [typicalPeriod, setTypicalPeriod] = useState(profile.typicalPeriod || '');
  const [goals, setGoals] = useState(profile.goals || []);
  const [periodStart, setPeriodStart] = useState('');
  const [reminders, setReminders] = useState(profile.reminders || { period: false, prep: false });
  const [error, setError] = useState('');

  const toggleGoal = (id) => {
    setGoals((prev) => (prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]));
  };

  const finish = (skip = false) => {
    if (!skip && typicalCycle && (Number(typicalCycle) < 15 || Number(typicalCycle) > 75)) {
      setError('A usual cycle length between 15 and 75 days is accepted here. You can leave it blank instead.');
      return;
    }
    updateProfile({
      name: skip ? profile.name : name.trim(),
      typicalCycle: skip ? profile.typicalCycle : typicalCycle,
      typicalPeriod: skip ? profile.typicalPeriod : typicalPeriod,
      goals: skip ? profile.goals : goals,
      reminders: skip ? profile.reminders : reminders,
      onboarded: true,
    });
    if (!skip && periodStart) {
      addPeriod({ start: periodStart, end: periodStart });
    }
    navigate('/dashboard');
  };

  return (
    <div>
      <PageHeader
        eyebrow="Welcome to BLOSSOM"
        title="A few gentle questions, all optional"
        description="This shapes what BLOSSOM shows you first. You can change every answer later in your profile."
      >
        <Note tone="mint">
          <span className="flex items-start gap-2">
            <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              BLOSSOM has no database of your cycle. Everything you enter is saved in this browser on this device, so it
              will not follow you to another device and it is not encrypted.
            </span>
          </span>
        </Note>
      </PageHeader>

      <form
        className="mt-6 space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
          finish(false);
        }}
      >
        <SoftCard>
          <label htmlFor="name" className="label">First name or nickname</label>
          <input
            id="name"
            className="field"
            placeholder="What should BLOSSOM call you?"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={40}
          />
          <p className="mt-2 text-[0.75rem] text-ink">Used only for your greeting. Nothing is sent anywhere.</p>
        </SoftCard>

        <SoftCard tone="blossom">
          <h2 className="text-lg font-semibold">What would you like help with?</h2>
          <p className="mt-1 text-[0.85rem] text-ink">Choose as many as you like.</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {GOALS.map((goal) => {
              const active = goals.includes(goal.id);
              return (
                <button
                  key={goal.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleGoal(goal.id)}
                  className={`flex min-h-[62px] items-start gap-3 rounded-2xl px-4 py-3 text-left transition ${
                    active ? 'bg-white ring-2 ring-plum' : 'bg-white/70 ring-1 ring-white hover:ring-rose'
                  }`}
                >
                  <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${active ? 'bg-plum text-cream' : 'bg-blossom text-plum'}`}>
                    {active ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
                  </span>
                  <span>
                    <span className="block text-[0.88rem] font-semibold">{goal.label}</span>
                    <span className="mt-0.5 block text-[0.75rem] leading-snug text-ink">{goal.hint}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </SoftCard>

        <SoftCard tone="lilac">
          <h2 className="text-lg font-semibold">Your usual pattern</h2>
          <p className="mt-1 text-[0.85rem] leading-relaxed text-ink">
            Optional. BLOSSOM never assumes a 28-day cycle, so if you already know your usual length it can use it as a
            starting point — clearly labelled as an estimate until you have recorded cycles of your own.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="typical-cycle" className="label">Usual cycle length (days)</label>
              <input
                id="typical-cycle"
                type="number"
                inputMode="numeric"
                min={15}
                max={75}
                className="field"
                placeholder="e.g. 30"
                value={typicalCycle}
                onChange={(e) => setTypicalCycle(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="typical-period" className="label">Usual period length (days)</label>
              <input
                id="typical-period"
                type="number"
                inputMode="numeric"
                min={1}
                max={14}
                className="field"
                placeholder="e.g. 5"
                value={typicalPeriod}
                onChange={(e) => setTypicalPeriod(e.target.value)}
              />
            </div>
          </div>
          <div className="mt-4">
            <label htmlFor="period-start" className="label">First day of your last period</label>
            <input
              id="period-start"
              type="date"
              className="field"
              max={todayKey()}
              value={periodStart}
              onChange={(e) => setPeriodStart(e.target.value)}
            />
            <p className="mt-2 text-[0.75rem] text-ink">Adds one recorded day. You can add the full range in the calendar.</p>
          </div>
        </SoftCard>

        <SoftCard tone="mint">
          <h2 className="text-lg font-semibold">Reminder preferences</h2>
          <div className="mt-3 space-y-3">
            {[
              { id: 'period', label: 'Show an in-app note when my period estimate is close', hint: 'Appears on your dashboard only.' },
              { id: 'prep', label: 'Show a preparation note a few days before', hint: 'A nudge to pack your pouch.' },
            ].map((option) => (
              <label key={option.id} htmlFor={option.id} className="flex cursor-pointer items-start gap-3 rounded-2xl bg-white/80 px-4 py-3">
                <input
                  id={option.id}
                  type="checkbox"
                  className="mt-1 h-4 w-4 accent-[#503448]"
                  checked={Boolean(reminders[option.id])}
                  onChange={(e) => setReminders({ ...reminders, [option.id]: e.target.checked })}
                />
                <span>
                  <span className="block text-[0.88rem] font-semibold">{option.label}</span>
                  <span className="mt-0.5 block text-[0.75rem] text-ink">{option.hint}</span>
                </span>
              </label>
            ))}
          </div>
          <p className="mt-3 text-[0.72rem] leading-relaxed text-ink">
            BLOSSOM does not send push notifications, emails or texts. These notes only appear inside the app.
          </p>
        </SoftCard>

        {error && (
          <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-[0.85rem] font-medium text-destructive">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="btn-primary">Save and enter BLOSSOM</button>
          <button type="button" onClick={() => finish(true)} className="btn-secondary">Skip for now</button>
          <Link to="/login" className="text-xs font-semibold text-plum underline decoration-rose decoration-2 underline-offset-4">
            I have an account
          </Link>
        </div>
      </form>
    </div>
  );
}
