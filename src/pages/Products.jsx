import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import { PageHeader, SoftCard, Note, ProgressPill, Chip } from '@/components/ui-kit/Primitives';
import InfoAccordion from '@/components/ui-kit/InfoAccordion';
import FavouriteButton from '@/components/FavouriteButton';
import { PRODUCTS, ECO_CHECKLIST } from '@/data/products';
import { ProductIcon } from '@/components/illustrations/Products';
import { useCycora } from '@/lib/store';
import { IMAGES, IMAGE_ALTS } from '@/lib/images';

function EcoChecklist() {
  const { kits, saveKit } = useCycora();
  const [checked, setChecked] = useState(kits.eco?.checked || []);

  const toggle = (id) => {
    const next = checked.includes(id) ? checked.filter((i) => i !== id) : [...checked, id];
    setChecked(next);
    saveKit('eco', { checked: next });
  };

  return (
    <SoftCard tone="mint">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Eco period checklist</h2>
        <Chip tone="white">Optional</Chip>
      </div>
      <p className="mt-1 text-[0.84rem] leading-relaxed text-ink">
        Small habits for reusable products. Tick what you already do — it saves to this device.
      </p>
      <div className="mt-3">
        <ProgressPill value={checked.length} total={ECO_CHECKLIST.length} label="Eco habits in place" />
      </div>
      <ul className="mt-4 space-y-2">
        {ECO_CHECKLIST.map((item) => (
          <li key={item.id}>
            <label htmlFor={`eco-${item.id}`} className="flex cursor-pointer items-start gap-3 rounded-xl bg-white/80 px-3 py-2.5">
              <input
                id={`eco-${item.id}`}
                type="checkbox"
                className="mt-1 h-4 w-4 accent-[#503448]"
                checked={checked.includes(item.id)}
                onChange={() => toggle(item.id)}
              />
              <span className="text-[0.84rem] leading-snug text-plum">{item.label}</span>
            </label>
          </li>
        ))}
      </ul>
    </SoftCard>
  );
}

export default function Products() {
  return (
    <div>
      <PageHeader
        eyebrow="Products & sustainability"
        title="Every option, without a favourite"
        description="There is no best product for everyone. This guide explains how each option works and what to consider, so you can choose what fits your body, budget and day."
        tone="mint"
      >
        <div className="flex flex-wrap gap-2 text-xs font-semibold text-plum">
          <span className="pill bg-white/80">No prices or stock claims</span>
          <span className="pill bg-white/80">No sponsored content</span>
        </div>
      </PageHeader>

      <div className="mt-6 grid items-center gap-6 rounded-[1.8rem] bg-white p-5 shadow-soft sm:grid-cols-[0.9fr_1.1fr]">
        <Image src={IMAGES.products} alt={IMAGE_ALTS.products} fittingType="fill" className="aspect-[4/3] w-full rounded-2xl" />
        <div>
          <h2 className="text-[1.4rem] font-semibold">Five common choices</h2>
          <p className="mt-2 text-[0.9rem] leading-relaxed text-ink">
            Many people use more than one product — pads at night, a cup during the day, period underwear as backup. You
            can change products at any point, including mid-period.
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {PRODUCTS.map((product) => (
              <li key={product.id} className="pill bg-blossom text-plum">{product.name}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {PRODUCTS.map((product) => (
          <SoftCard key={product.id} className="!p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-blossom/60">
                  <ProductIcon type={product.type} className="h-10 w-10" />
                </span>
                <div>
                  <h2 className="text-lg font-semibold leading-snug">{product.name}</h2>
                  <p className="mt-1 text-[0.82rem] leading-relaxed text-ink">{product.summary}</p>
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              {product.eco ? <Chip tone="mint">Reusable</Chip> : <Chip tone="white">Disposable</Chip>}
              <FavouriteButton id={`product-${product.id}`} label={product.name} />
            </div>
            <div className="mt-3">
              <InfoAccordion
                tone="white"
                items={[
                  {
                    id: 'how',
                    title: 'How it is used',
                    body: (
                      <ol className="list-decimal space-y-1 pl-5">
                        {product.how.map((step) => (
                          <li key={step} className="text-[0.86rem] leading-relaxed text-ink">{step}</li>
                        ))}
                      </ol>
                    ),
                  },
                  {
                    id: 'care',
                    title: 'Hygiene and care',
                    body: (
                      <ul className="list-disc space-y-1 pl-5">
                        {product.care.map((step) => (
                          <li key={step} className="text-[0.86rem] leading-relaxed text-ink">{step}</li>
                        ))}
                      </ul>
                    ),
                  },
                  {
                    id: 'pros',
                    title: 'Practical advantages',
                    body: (
                      <ul className="list-disc space-y-1 pl-5">
                        {product.advantages.map((step) => (
                          <li key={step} className="text-[0.86rem] leading-relaxed text-ink">{step}</li>
                        ))}
                      </ul>
                    ),
                  },
                  {
                    id: 'consider',
                    title: 'Worth considering',
                    body: (
                      <ul className="list-disc space-y-1 pl-5">
                        {product.consider.map((step) => (
                          <li key={step} className="text-[0.86rem] leading-relaxed text-ink">{step}</li>
                        ))}
                      </ul>
                    ),
                  },
                ]}
              />
            </div>
          </SoftCard>
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <EcoChecklist />
        <div className="space-y-4">
          <SoftCard tone="blossom">
            <h2 className="text-base font-semibold">Choosing on a budget or with limited access</h2>
            <p className="mt-1.5 text-[0.85rem] leading-relaxed text-ink">
              Some schools, workplaces, universities and health services provide free period products. Ask what is
              available where you study or work. Reusable options can cost more upfront but last for years — they are not
              an option for everyone, and that is okay.
            </p>
          </SoftCard>
          <SoftCard tone="peach">
            <h2 className="text-base font-semibold">If a product feels wrong</h2>
            <p className="mt-1.5 text-[0.85rem] leading-relaxed text-ink">
              Discomfort, itching, unusual odour or pain are reasons to stop using a product and speak to a clinician. A
              product that suits someone else may not suit you.
            </p>
          </SoftCard>
          <Note tone="lilac">
            BLOSSOM receives no payment from any brand and shows no sponsored content. Prices, stock and reviews are
            deliberately absent because we cannot verify them.
          </Note>
        </div>
      </div>

      <div className="mt-6 text-center">
        <Link to="/wellness/kit" className="btn-primary">Build a pouch with your chosen products</Link>
      </div>
    </div>
  );
}
