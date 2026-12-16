import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ExternalLink, Flag, Trash2, X } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { PageHeader, SoftCard } from '@/components/ui-kit/Primitives';
import { getCategoryLabel } from '@/data/marketplace';

const TABS = [
  { id: 'pending', label: 'Pending' },
  { id: 'approved', label: 'Published' },
  { id: 'rejected', label: 'Rejected' },
  { id: 'reports', label: 'Reports' },
];

export default function MarketplaceAdmin() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [tab, setTab] = useState('pending');
  const [listings, setListings] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');

  const load = () => {
    setLoading(true);
    Promise.all([
      base44.entities.MarketplaceListing.list({ sort: '-created_date', limit: 100 }),
      base44.entities.MarketplaceReport.list({ sort: '-created_date', limit: 50 }),
    ])
      .then(([listingPage, reportPage]) => {
        setListings(listingPage.items || []);
        setReports(reportPage.items || []);
      })
      .catch(() => setNotice('Some records could not be loaded. Check your admin access and try again.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    let mounted = true;
    base44.auth.me()
      .then((me) => { if (mounted) setUser(me); })
      .catch(() => { if (mounted) setUser(null); })
      .finally(() => { if (mounted) setChecking(false); });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (user?.role === 'admin') load();
  }, [user]);

  const setStatus = async (listing, status) => {
    setNotice('');
    try {
      await base44.entities.MarketplaceListing.update(listing.id, { status });
      load();
      setNotice(`“${listing.name}” is now ${status}.`);
    } catch (err) {
      setNotice('That change could not be saved.');
    }
  };

  const remove = async (listing) => {
    try {
      await base44.entities.MarketplaceListing.delete(listing.id);
      load();
      setNotice(`“${listing.name}” was deleted.`);
    } catch (err) {
      setNotice('That listing could not be deleted.');
    }
  };

  const markReviewed = async (report) => {
    try {
      await base44.entities.MarketplaceReport.update(report.id, { status: 'reviewed' });
      load();
    } catch (err) {
      setNotice('That report could not be updated.');
    }
  };

  if (checking) {
    return <p className="mt-6 text-sm text-ink">Checking access…</p>;
  }

  if (!user || user.role !== 'admin') {
    return (
      <div>
        <PageHeader eyebrow="Listing review" title="Admins only" tone="lilac">
          <p className="text-sm text-ink">Only BLOSSOM administrators can review marketplace submissions.</p>
        </PageHeader>
        <SoftCard className="mt-5">
          <p className="text-[0.9rem] leading-relaxed">
            {user
              ? 'Your account is signed in but is not an admin. Ask a BLOSSOM administrator to change your role in the app dashboard.'
              : 'You are browsing as a guest. Sign in with an administrator account to review listings.'}
          </p>
          <div className="mt-3 flex gap-2">
            <Link to="/marketplace" className="rounded-full bg-plum px-4 py-2.5 text-xs font-semibold text-cream">Back to the marketplace</Link>
            {!user && <Link to="/login" className="rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-plum ring-1 ring-border">Log in</Link>}
          </div>
        </SoftCard>
      </div>
    );
  }

  const visible = listings.filter((item) => item.status === tab);
  const openReports = reports.filter((report) => report.status === 'open');

  return (
    <div>
      <PageHeader
        eyebrow="Listing review"
        title="Marketplace submissions"
        description="Approve, reject, expire or delete community listings. Reports are listed separately."
        tone="lilac"
      />

      <div className="mt-4 flex flex-wrap gap-1.5">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            aria-pressed={tab === item.id}
            className={`rounded-full px-4 py-2 text-[0.76rem] font-semibold transition ${tab === item.id ? 'bg-plum text-cream' : 'bg-white text-plum ring-1 ring-border hover:bg-blossom'}`}
          >
            {item.label}
            {item.id === 'pending' && ` (${listings.filter((l) => l.status === 'pending').length})`}
            {item.id === 'reports' && ` (${openReports.length})`}
          </button>
        ))}
      </div>

      {notice && <p className="mt-3 rounded-2xl bg-mint/70 px-4 py-2.5 text-[0.82rem] text-plum" role="status">{notice}</p>}
      {loading && <p className="mt-4 text-sm text-ink">Loading…</p>}

      {tab !== 'reports' && !loading && (
        <div className="mt-4 space-y-3">
          {visible.length === 0 && <p className="rounded-2xl bg-white px-4 py-3 text-sm text-ink ring-1 ring-border">Nothing here right now.</p>}
          {visible.map((listing) => (
            <SoftCard key={listing.id} className="p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[0.72rem] font-semibold uppercase tracking-wide text-plum">{getCategoryLabel(listing.category)} · {listing.status}</p>
                  <h3 className="mt-1 text-[1rem] font-semibold">{listing.name}</h3>
                  <p className="mt-1 max-w-2xl text-[0.82rem] leading-relaxed text-ink">{listing.description}</p>
                  <p className="mt-1.5 text-[0.74rem] text-ink">
                    By {listing.provider_name || 'not given'}
                    {listing.contact_email ? ` · ${listing.contact_email}` : ''}
                    {listing.contact_phone ? ` · ${listing.contact_phone}` : ''}
                    {listing.contact_public ? ' (public contact consented)' : ' (contact private)'}
                  </p>
                  {listing.link && (
                    <a href={listing.link} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-[0.76rem] font-semibold text-plum underline">
                      {listing.link} <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {listing.status !== 'approved' && (
                    <button type="button" onClick={() => setStatus(listing, 'approved')} className="inline-flex items-center gap-1.5 rounded-full bg-plum px-3 py-2 text-[0.72rem] font-semibold text-cream">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" /> Approve
                    </button>
                  )}
                  {listing.status !== 'rejected' && (
                    <button type="button" onClick={() => setStatus(listing, 'rejected')} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-[0.72rem] font-semibold text-plum ring-1 ring-border">
                      <X className="h-3.5 w-3.5" aria-hidden="true" /> Reject
                    </button>
                  )}
                  {listing.status === 'approved' && (
                    <button type="button" onClick={() => setStatus(listing, 'expired')} className="rounded-full bg-white px-3 py-2 text-[0.72rem] font-semibold text-plum ring-1 ring-border">
                      Mark expired
                    </button>
                  )}
                  <button type="button" onClick={() => remove(listing)} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-[0.72rem] font-semibold text-plum ring-1 ring-border">
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Delete
                  </button>
                </div>
              </div>
            </SoftCard>
          ))}
        </div>
      )}

      {tab === 'reports' && (
        <div className="mt-4 space-y-3">
          {reports.length === 0 && <p className="rounded-2xl bg-white px-4 py-3 text-sm text-ink ring-1 ring-border">No reports yet.</p>}
          {reports.map((report) => (
            <SoftCard key={report.id} className="p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-wide text-plum">
                    <Flag className="h-3.5 w-3.5" aria-hidden="true" /> {report.reason} · {report.status}
                  </p>
                  <h3 className="mt-1 text-[0.95rem] font-semibold">{report.listing_name || 'Listing'}</h3>
                  {report.details && <p className="mt-1 max-w-2xl text-[0.82rem] text-ink">{report.details}</p>}
                </div>
                {report.status === 'open' && (
                  <button type="button" onClick={() => markReviewed(report)} className="rounded-full bg-plum px-3 py-2 text-[0.72rem] font-semibold text-cream">
                    Mark reviewed
                  </button>
                )}
              </div>
            </SoftCard>
          ))}
        </div>
      )}
    </div>
  );
}
