import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Search, Share2, Sparkles } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Image } from '@/components/ui/image';
import { PageHeader, SoftCard, Note, EmptyState } from '@/components/ui-kit/Primitives';
import { HEALTH_IMAGES } from '@/data/health/healthImages';
import { MARKET_CATEGORIES, PRICE_TYPES } from '@/data/marketplace';
import ListingCard from '@/components/marketplace/ListingCard';

const REASONS = [
  { id: 'misleading-claims', label: 'Misleading health claims' },
  { id: 'unsafe-product', label: 'Unsafe product' },
  { id: 'scam', label: 'Possible scam' },
  { id: 'inappropriate', label: 'Inappropriate content' },
  { id: 'wrong-information', label: 'Incorrect information' },
  { id: 'other', label: 'Something else' },
];

export default function Marketplace() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [priceType, setPriceType] = useState('all');
  const [location, setLocation] = useState('');
  const [reporting, setReporting] = useState(null);
  const [reportReason, setReportReason] = useState('misleading-claims');
  const [reportDetails, setReportDetails] = useState('');
  const [reportState, setReportState] = useState('idle');

  useEffect(() => {
    let mounted = true;
    base44.entities.MarketplaceListing.filter({ status: 'approved' }, { sort: '-created_date', limit: 100 })
      .then((page) => {
        if (mounted) setListings(page.items || []);
      })
      .catch(() => {
        if (mounted) {
          setListings([]);
          setError('Community listings are just getting started, so there is nothing to show yet.');
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return listings.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (priceType !== 'all' && item.price_type !== priceType) return false;
      if (location.trim() && !(item.location || '').toLowerCase().includes(location.trim().toLowerCase())) return false;
      if (!q) return true;
      return [item.name, item.description, item.provider_name, item.materials].join(' ').toLowerCase().includes(q);
    });
  }, [listings, query, category, priceType, location]);

  const openReport = (listing) => {
    setReporting(listing);
    setReportReason('misleading-claims');
    setReportDetails('');
    setReportState('idle');
  };

  const submitReport = async (event) => {
    event.preventDefault();
    setReportState('saving');
    try {
      await base44.entities.MarketplaceReport.create({
        listing_id: reporting.id,
        listing_name: reporting.name,
        reason: reportReason,
        details: reportDetails.trim(),
        status: 'open',
      });
      setReportState('done');
    } catch (err) {
      setReportState('error');
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Community marketplace"
        title="Discover products that support women’s wellbeing"
        description="“Explore useful products, discover community initiatives, and learn about menstrual health and everyday wellness — all in one place.”"
        tone="peach"
      >
        <div className="flex flex-wrap gap-2">
          <Link
            to="/marketplace/share"
            className="inline-flex items-center gap-2 rounded-full bg-plum px-5 py-3 text-[0.8rem] font-semibold text-cream"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" /> SHARE YOUR PRODUCT FOR FREE
          </Link>
          <Link
            to="/marketplace/admin"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 text-[0.78rem] font-semibold text-plum ring-1 ring-border"
          >
            Listing review (admins)
          </Link>
        </div>
        <p className="mt-3 max-w-2xl text-[0.78rem] text-ink">
          Free to submit, free to browse, free to contact a provider. BLOSSOM does not sell advertising, rank listings by
          payment, or endorse every product shown.
        </p>
      </PageHeader>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {[
          { src: HEALTH_IMAGES.breast.src, alt: HEALTH_IMAGES.breast.alt, caption: 'Everyday wellbeing products' },
          { src: 'https://media.base44.com/images/public/6ae2971bf881e8633ebc117d/7880e7b8e_generated_image.png', alt: 'Illustration of reusable period products and a yoga mat flat lay', caption: 'Reusable and student-friendly' },
          { src: 'https://media.base44.com/images/public/6ae2971bf881e8633ebc117d/f71a7163d_generated_image.png', alt: 'Illustration of a community market stall run by two women', caption: 'Community-led initiatives' },
        ].map((item) => (
          <figure key={item.caption} className="overflow-hidden rounded-[1.4rem] border border-border/70 bg-white shadow-soft">
            <Image src={item.src} alt={item.alt} fittingType="fill" className="aspect-[3/2] w-full" />
            <figcaption className="px-3.5 py-2.5 text-[0.76rem] font-semibold text-plum">{item.caption}</figcaption>
          </figure>
        ))}
      </div>

      <section className="mt-8" aria-labelledby="browse-heading">
        <h2 id="browse-heading" className="text-[1.3rem] font-semibold">Browse by category</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {MARKET_CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategory(category === item.id ? 'all' : item.id)}
              aria-pressed={category === item.id}
              className={`rounded-2xl border p-3 text-left transition ${category === item.id ? 'border-plum bg-blossom/60' : 'border-border bg-white hover:bg-cream'}`}
            >
              <span className="block text-[0.84rem] font-semibold leading-snug">{item.label}</span>
              <span className="mt-0.5 block text-[0.72rem] text-ink">{item.short}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="listings-heading">
        <h2 id="listings-heading" className="text-[1.3rem] font-semibold">Community listings</h2>

        <div className="mt-3 rounded-[1.4rem] border border-border/80 bg-white p-4 shadow-soft">
          <label htmlFor="listing-search" className="label">Search listings</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink" aria-hidden="true" />
            <input
              id="listing-search"
              type="search"
              className="field pl-9"
              placeholder="Search a product, material or organisation"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="listing-price" className="label">Price type</label>
              <select id="listing-price" className="field" value={priceType} onChange={(event) => setPriceType(event.target.value)}>
                <option value="all">Any price type</option>
                {PRICE_TYPES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="listing-location" className="label">Location or service area</label>
              <input
                id="listing-location"
                className="field"
                placeholder="For example Pune, or “online”"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => { setQuery(''); setCategory('all'); setPriceType('all'); setLocation(''); }}
            className="mt-3 text-[0.74rem] font-semibold text-plum underline decoration-rose decoration-2 underline-offset-2"
          >
            Clear all filters
          </button>
        </div>

        {loading && <p className="mt-4 text-sm text-ink" role="status">Loading community listings…</p>}
        {error && <p className="mt-4 rounded-2xl bg-blossom px-4 py-3 text-sm text-plum" role="alert">{error}</p>}

        {!loading && listings.length === 0 && (
          <div className="mt-4">
            <EmptyState
              illustration={<Sparkles className="mx-auto h-10 w-10 text-plum/50" aria-hidden="true" />}
              title="No approved listings yet"
              description="BLOSSOM does not invent products or providers. This space fills up when volunteers and small businesses submit real listings and they pass review. You could be the first."
              action={
                <Link to="/marketplace/share" className="rounded-full bg-plum px-4 py-2.5 text-xs font-semibold text-cream">
                  Share a product for free
                </Link>
              }
            />
          </div>
        )}

        {!loading && listings.length > 0 && (
          <>
            <p className="mt-4 text-xs font-semibold text-ink" role="status" aria-live="polite">
              {results.length} {results.length === 1 ? 'listing' : 'listings'} shown
            </p>
            {results.length === 0 ? (
              <p className="mt-2 rounded-2xl bg-lilac/60 px-4 py-3 text-sm text-plum">
                No listings match those filters yet. Try clearing the category or location.
              </p>
            ) : (
              <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((listing) => (
                  <li key={listing.id}>
                    <ListingCard listing={listing} onReport={openReport} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </section>

      {reporting && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-plum/40 p-4" role="dialog" aria-modal="true" aria-labelledby="report-heading">
          <div className="w-full max-w-md rounded-[1.6rem] bg-white p-5 shadow-lift">
            <h3 id="report-heading" className="text-[1.05rem] font-semibold">Report this listing</h3>
            <p className="mt-1 text-[0.8rem] text-ink">Reporting “{reporting.name}”. Reports are reviewed by a BLOSSOM admin.</p>
            {reportState === 'done' ? (
              <div className="mt-3 rounded-2xl bg-mint/70 px-4 py-3 text-[0.85rem] text-plum">
                Thank you — your report has been saved and is awaiting review.
                <button type="button" onClick={() => setReporting(null)} className="mt-2 block rounded-full bg-plum px-4 py-2 text-xs font-semibold text-cream">Close</button>
              </div>
            ) : (
              <form onSubmit={submitReport} className="mt-3 space-y-3">
                <div>
                  <label htmlFor="report-reason" className="label">Reason</label>
                  <select id="report-reason" className="field" value={reportReason} onChange={(event) => setReportReason(event.target.value)}>
                    {REASONS.map((reason) => <option key={reason.id} value={reason.id}>{reason.label}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="report-details" className="label">What is wrong? (optional)</label>
                  <textarea id="report-details" className="field min-h-[80px]" value={reportDetails} onChange={(event) => setReportDetails(event.target.value)} maxLength={600} />
                </div>
                {reportState === 'error' && <p className="text-[0.8rem] text-plum" role="alert">The report could not be saved. Please try again.</p>}
                <div className="flex gap-2">
                  <button type="submit" disabled={reportState === 'saving'} className="rounded-full bg-plum px-4 py-2.5 text-xs font-semibold text-cream disabled:opacity-60">
                    {reportState === 'saving' ? 'Sending…' : 'Send report'}
                  </button>
                  <button type="button" onClick={() => setReporting(null)} className="rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-plum ring-1 ring-border">Cancel</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <section className="mt-8 grid gap-3 lg:grid-cols-2">
        <SoftCard tone="mint">
          <h2 className="text-[1rem] font-semibold">How this marketplace stays fair</h2>
          <ul className="mt-2 space-y-1.5 text-[0.82rem] leading-relaxed">
            <li>• No submission fees, no paid placement, no hidden sponsored ranking.</li>
            <li>• Every listing is reviewed before it appears, and can be reported by anyone.</li>
            <li>• Listings are clearly labelled as community submissions — not BLOSSOM endorsements.</li>
            <li>• No testimonials, star ratings or invented reviews are published.</li>
            <li>• Products making medical claims must have that claim verified before publication.</li>
          </ul>
        </SoftCard>
        <SoftCard tone="lilac">
          <h2 className="flex items-center gap-2 text-[1rem] font-semibold">
            <AlertTriangle className="h-4 w-4 text-plum" aria-hidden="true" /> Please remember
          </h2>
          <p className="mt-2 text-[0.82rem] leading-relaxed">
            No product sold anywhere can cure PCOS, endometriosis, cancer, infertility or another disease. If a listing
            promises that, report it. Buying a product never replaces medical assessment — and never send payment to a
            link you cannot verify.
          </p>
          <p className="mt-2 text-[0.78rem] text-plum">
            Educational content is separate from promotional listings and is marked as such throughout BLOSSOM.
          </p>
        </SoftCard>
      </section>

      <div className="mt-5">
        <Note tone="peach">
          Are you a volunteer, student group or small business? Submitting is free and takes about three minutes. We ask
          for contact details only so a reviewer can reach you — they are never published without your consent.
        </Note>
      </div>
    </div>
  );
}
