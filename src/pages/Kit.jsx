import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Plus, X } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { PageHeader, SoftCard, Note, ProgressPill } from '@/components/ui-kit/Primitives';
import { KIT_PRESETS } from '@/data/wellness';
import { Pouch } from '@/components/illustrations/Scenes';
import { useCycora } from '@/lib/store';
import { IMAGES, IMAGE_ALTS } from '@/lib/images';

function KitChecklist({ preset }) {
  const { kits, saveKit } = useCycora();
  const stored = kits[preset.id] || { checked: [], custom: [] };
  const [checked, setChecked] = useState(stored.checked || []);
  const [custom, setCustom] = useState(stored.custom || []);
  const [newItem, setNewItem] = useState('');

  const persist = (nextChecked, nextCustom) => saveKit(preset.id, { checked: nextChecked, custom: nextCustom });

  const toggle = (id) => {
    const next = checked.includes(id) ? checked.filter((i) => i !== id) : [...checked, id];
    setChecked(next);
    persist(next, custom);
  };

  const addItem = (event) => {
    event.preventDefault();
    const label = newItem.trim();
    if (!label) return;
    if ([...preset.items, ...custom].some((item) => item.label.toLowerCase() === label.toLowerCase())) {
      setNewItem('');
      return;
    }
    const next = [...custom, { id: `custom-${Date.now()}`, label }];
    setCustom(next);
    setNewItem('');
    persist(checked, next);
  };

  const removeItem = (id) => {
    const next = custom.filter((item) => item.id !== id);
    const nextChecked = checked.filter((i) => i !== id);
    setCustom(next);
    setChecked(nextChecked);
    persist(nextChecked, next);
  };

  const all = [...preset.items, ...custom];
  const doneCount = all.filter((item) => checked.includes(item.id)).length;

  return (
    <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="space-y-4">
        <div className="rounded-[1.7rem] bg-peach/60 p-4">
          <Image src={IMAGES.pouch} alt={IMAGE_ALTS.pouch} fittingType="fill" className="aspect-square w-full rounded-[1.4rem]" />
        </div>
        <SoftCard tone="blossom" className="!p-5">
          <h2 className="text-base font-semibold">{preset.label} pouch</h2>
          <p className="mt-1.5 text-[0.84rem] leading-relaxed text-ink">{preset.description}</p>
          <div className="mt-3">
            <ProgressPill value={doneCount} total={all.length} label="Packed" />
          </div>
          <p className="mt-2 text-[0.72rem] leading-relaxed text-ink">
            {doneCount === all.length && all.length > 0
              ? 'Everything is ticked. Nice — your pouch is ready.'
              : `${all.length - doneCount} item${all.length - doneCount === 1 ? '' : 's'} still to pack.`}
          </p>
        </SoftCard>
      </div>

      <SoftCard>
        <h2 className="text-lg font-semibold">Checklist</h2>
        <p className="mt-1 text-[0.82rem] text-ink">Tick what is already in your bag. Add anything of your own.</p>
        <ul className="mt-3 space-y-2">
          {all.map((item) => {
            const done = checked.includes(item.id);
            const isCustom = item.id.startsWith('custom-');
            return (
              <li key={item.id} className="flex items-center gap-2">
                <button
                  type="button"
                  aria-pressed={done}
                  onClick={() => toggle(item.id)}
                  className={`flex flex-1 items-start gap-3 rounded-2xl px-3.5 py-3 text-left transition ${
                    done ? 'bg-mint/70 ring-1 ring-mint' : 'bg-cream ring-1 ring-border hover:ring-rose'
                  }`}
                >
                  <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md ${done ? 'bg-plum text-cream' : 'bg-white ring-1 ring-border'}`}>
                    {done && <Check className="h-3 w-3" aria-hidden="true" />}
                  </span>
                  <span className={`text-[0.86rem] leading-snug ${done ? 'text-ink line-through decoration-rose decoration-2' : 'text-plum'}`}>
                    {item.label}
                  </span>
                </button>
                {isCustom && (
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.label}`}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink transition hover:bg-destructive/10 hover:text-destructive"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        <form onSubmit={addItem} className="mt-4 flex flex-wrap gap-2">
          <label htmlFor="custom-item" className="sr-only">Add your own item</label>
          <input
            id="custom-item"
            className="field flex-1"
            placeholder="Add your own item"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            maxLength={60}
          />
          <button type="submit" className="btn-secondary" disabled={!newItem.trim()}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add
          </button>
        </form>
        <p className="mt-3 text-[0.72rem] leading-relaxed text-ink">
          Saved on this device for this pouch only. Nothing is uploaded or shared.
        </p>
      </SoftCard>
    </div>
  );
}

export default function Kit() {
  const [params] = useSearchParams();
  const initial = KIT_PRESETS.find((p) => p.id === params.get('preset'))?.id || KIT_PRESETS[0].id;
  const [active, setActive] = useState(initial);
  const preset = KIT_PRESETS.find((p) => p.id === active) || KIT_PRESETS[0];

  return (
    <div>
      <PageHeader
        eyebrow="Emergency kit"
        title="A small pouch, one less worry"
        description="Choose a setting, tick what you already carry and add anything missing. Each list is saved separately."
        tone="peach"
      >
        <div className="flex items-center gap-3">
          <Pouch className="h-14 w-14" />
          <p className="max-w-md text-[0.82rem] leading-relaxed text-ink">
            There is no shop and no product recommendations here — just a checklist for the things you have decided you
            want with you.
          </p>
        </div>
      </PageHeader>

      <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Pouch presets">
        {KIT_PRESETS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active === item.id}
            onClick={() => setActive(item.id)}
            className={`min-h-[42px] rounded-full px-4 text-xs font-semibold transition ${
              active === item.id ? 'bg-plum text-cream' : 'bg-white text-plum ring-1 ring-border hover:ring-rose'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-5">
        <KitChecklist key={preset.id} preset={preset} />
      </div>

      <Note tone="mint">
        Restock your pouch at the end of each period, and take used items out when you get home. Reusable products need
        washing before they go back in.
      </Note>
    </div>
  );
}
