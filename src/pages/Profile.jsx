import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, LogIn, LogOut, Trash2, User } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { PageHeader, SoftCard, Note, Chip } from '@/components/ui-kit/Primitives';
import { useCycora, GOALS } from '@/lib/store';
import { FAVOURITE_ITEMS } from '@/lib/searchIndex';
import { cycleStats } from '@/lib/cycle';
import AccountSettings from '@/components/account/AccountSettings';

export default function Profile() {
  const { profile, periods, journal, favourites, completed, kits, updateProfile, clearAll } = useCycora();
  const [name, setName] = useState(profile.name || '');
  const [typicalCycle, setTypicalCycle] = useState(profile.typicalCycle || '');
  const [typicalPeriod, setTypicalPeriod] = useState(profile.typicalPeriod || '');
  const [goals, setGoals] = useState(profile.goals || []);
  const [reminders, setReminders] = useState(profile.reminders || { period: false, prep: false });
  const [saved, setSaved] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [account, setAccount] = useState(null);
  const [checkingAccount, setCheckingAccount] = useState(true);

  const stats = cycleStats(periods, profile.typicalCycle);
  const favouriteItems = favourites
    .map((id) => FAVOURITE_ITEMS.find((item) => item.id === id))
    .filter(Boolean);
  const kitCount = Object.keys(kits).filter((key) => key !== 'eco').length;

  useEffect(() => {
    let mounted = true;
    base44.auth
      .me()
      .then((user) => {
        if (mounted) setAccount(user);
      })
      .catch(() => {
        if (mounted) setAccount(null);
      })
      .finally(() => {
        if (mounted) setCheckingAccount(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const save = (event) => {
    event.preventDefault();
    updateProfile({
      name: name.trim(),
      typicalCycle,
      typicalPeriod,
      goals,
      reminders,
      onboarded: true,
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2600);
  };

  const toggleGoal = (id) => {
    setGoals((prev) => (prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]));
  };

  return (
    <div>
      <PageHeader eyebrow="My profile" title={profile.name ? `Hello, ${profile.name}` : 'Your profile and preferences'} tone="lilac">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-plum">
          <span className="pill bg-white/80">{periods.length} period entries</span>
          <span className="pill bg-white/80">{journal.length} journal entries</span>
          <span className="pill bg-white/80">{favourites.length} favourites</span>
          <span className="pill bg-white/80">{kitCount} pouches saved</span>
        </div>
      </PageHeader>

      <div className="mt-6">
        <AccountSettings />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <form onSubmit={save} className="space-y-4">
          <SoftCard>
            <h2 className="text-lg font-semibold">About you</h2>
            <div className="mt-3 space-y-3">
              <div>
                <label htmlFor="profile-name" className="label">First name or nickname</label>
                <input id="profile-name" className="field" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="profile-cycle" className="label">Usual cycle length (days)</label>
                  <input
                    id="profile-cycle"
                    type="number"
                    min={15}
                    max={75}
                    className="field"
                    value={typicalCycle}
                    onChange={(e) => setTypicalCycle(e.target.value)}
                    placeholder="Optional"
                  />
                </div>
                <div>
                  <label htmlFor="profile-period" className="label">Usual period length (days)</label>
                  <input
                    id="profile-period"
                    type="number"
                    min={1}
                    max={14}
                    className="field"
                    value={typicalPeriod}
                    onChange={(e) => setTypicalPeriod(e.target.value)}
                    placeholder="Optional"
                  />
                </div>
              </div>
            </div>
          </SoftCard>

          <SoftCard tone="blossom">
            <h2 className="text-lg font-semibold">What BLOSSOM should help with</h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {GOALS.map((goal) => {
                const active = goals.includes(goal.id);
                return (
                  <button
                    key={goal.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleGoal(goal.id)}
                    className={`flex min-h-[54px] items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-left text-[0.85rem] font-semibold transition ${
                      active ? 'bg-white ring-2 ring-plum' : 'bg-white/60 ring-1 ring-white hover:ring-rose'
                    }`}
                  >
                    <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${active ? 'bg-plum text-cream' : 'bg-blossom'}`}>
                      {active && <Check className="h-3 w-3" aria-hidden="true" />}
                    </span>
                    {goal.label}
                  </button>
                );
              })}
            </div>
          </SoftCard>

          <SoftCard tone="mint">
            <h2 className="text-lg font-semibold">In-app reminders</h2>
            <p className="mt-1 text-[0.8rem] leading-relaxed text-ink">
              BLOSSOM does not send push notifications, texts or emails. These switches only control notes on your
              dashboard.
            </p>
            <div className="mt-3 space-y-2">
              {[
                { id: 'period', label: 'Note when my period estimate is close' },
                { id: 'prep', label: 'Note a few days before, to pack my pouch' },
              ].map((option) => (
                <label key={option.id} htmlFor={`reminder-${option.id}`} className="flex cursor-pointer items-center gap-3 rounded-xl bg-white/80 px-3.5 py-3">
                  <input
                    id={`reminder-${option.id}`}
                    type="checkbox"
                    className="h-4 w-4 accent-[#503448]"
                    checked={Boolean(reminders[option.id])}
                    onChange={(e) => setReminders({ ...reminders, [option.id]: e.target.checked })}
                  />
                  <span className="text-[0.85rem] text-plum">{option.label}</span>
                </label>
              ))}
            </div>
          </SoftCard>

          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className="btn-primary">Save preferences</button>
            <span role="status" aria-live="polite" className="text-[0.8rem] font-semibold text-plum">
              {saved ? 'Saved on this device.' : ''}
            </span>
          </div>
        </form>

        <aside className="space-y-4">
          <SoftCard>
            <h2 className="flex items-center gap-2 text-base font-semibold">
              <User className="h-4 w-4" aria-hidden="true" />
              Account
            </h2>
            {checkingAccount ? (
              <p className="mt-2 text-[0.85rem] text-ink">Checking…</p>
            ) : account?.email ? (
              <>
                <p className="mt-2 text-[0.85rem] text-ink">Signed in as</p>
                <p className="text-[0.9rem] font-semibold text-plum">{account.full_name || account.email}</p>
                <p className="text-[0.78rem] text-ink">{account.email}</p>
                <button
                  type="button"
                  onClick={async () => {
                    await base44.auth.logout();
                    window.location.href = '/';
                  }}
                  className="btn-secondary mt-3 w-full text-xs"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Sign out
                </button>
              </>
            ) : (
              <>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-ink">
                  You are using BLOSSOM without an account. Everything still works and stays on this device.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link to="/login" className="btn-primary !py-2.5 text-xs">
                    <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                    Log in
                  </Link>
                  <Link to="/register" className="btn-secondary !py-2.5 text-xs">Create account</Link>
                </div>
              </>
            )}
          </SoftCard>

          <SoftCard tone="lilac">
            <h2 className="text-base font-semibold">Your favourites</h2>
            {favouriteItems.length ? (
              <ul className="mt-2 space-y-1.5">
                {favouriteItems.map((item) => (
                  <li key={item.id}>
                    <Link to={item.to} className="flex items-center justify-between gap-2 rounded-xl bg-white/80 px-3 py-2 text-[0.82rem] font-semibold text-plum">
                      <span className="min-w-0">{item.title}</span>
                      <Chip tone="white">{item.type}</Chip>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1.5 text-[0.83rem] leading-relaxed text-ink">
                Nothing saved yet. Use the Save button on articles, products, videos or routines.
              </p>
            )}
            <p className="mt-2 text-[0.72rem] text-ink">
              {completed.length} routine{completed.length === 1 ? '' : 's'} marked done.
            </p>
          </SoftCard>

          <SoftCard tone="peach">
            <h2 className="text-base font-semibold">Your data</h2>
            <ul className="mt-1.5 space-y-1 text-[0.8rem] leading-relaxed text-ink">
              <li>· Stored in this browser on this device, not on a BLOSSOM server.</li>
              <li>· Not encrypted and not synchronised between devices.</li>
              <li>· Clearing your browser data will erase it.</li>
              <li>· {stats.entries.length} period entries and {journal.length} journal entries are saved.</li>
            </ul>
            {confirmClear ? (
              <div className="mt-3 rounded-xl bg-white/80 p-3">
                <p className="text-[0.8rem] font-semibold text-plum">Delete everything saved on this device?</p>
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      clearAll();
                      setConfirmClear(false);
                    }}
                    className="rounded-full bg-destructive px-4 py-2 text-xs font-semibold text-white"
                  >
                    Yes, delete all
                  </button>
                  <button type="button" onClick={() => setConfirmClear(false)} className="text-xs font-semibold text-ink underline">
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Clear all my data
              </button>
            )}
          </SoftCard>

          <Note tone="mint">
            Read the <Link to="/privacy" className="link-soft">privacy note</Link> and the{' '}
            <Link to="/disclaimer" className="link-soft">health disclaimer</Link>.
          </Note>
        </aside>
      </div>
    </div>
  );
}
