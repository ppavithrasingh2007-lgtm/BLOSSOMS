import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Loader2, ShieldCheck, Upload } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { PageHeader, SoftCard, Note } from '@/components/ui-kit/Primitives';
import { MARKET_CATEGORIES, PRICE_TYPES } from '@/data/marketplace';

const EMPTY = {
  name: '',
  category: '',
  description: '',
  provider_name: '',
  contact_email: '',
  contact_phone: '',
  contact_public: false,
  link: '',
  price: '',
  price_type: 'free',
  location: '',
  materials: '',
  accessibility_notes: '',
  consent_permission: false,
  consent_accuracy: false,
};

export default function ShareProduct() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [imageUrl, setImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(null);
  const [submitError, setSubmitError] = useState('');

  const update = (id, value) => {
    setForm((prev) => ({ ...prev, [id]: value }));
    setErrors((prev) => ({ ...prev, [id]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please add the product or initiative name.';
    if (!form.category) next.category = 'Choose the closest category.';
    if (form.description.trim().length < 20) next.description = 'Please write at least a sentence or two (20+ characters).';
    if (!form.provider_name.trim()) next.provider_name = 'Tell us who is sharing this.';
    if (form.contact_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contact_email)) next.contact_email = 'That email address does not look right.';
    if (form.contact_public && !form.contact_email && !form.contact_phone) next.contact_public = 'Add an email or phone number, or choose to keep contact details private.';
    if (form.link && !/^https?:\/\/.+\..+/.test(form.link)) next.link = 'Please use a full link starting with https://';
    if (!form.consent_permission) next.consent_permission = 'Please confirm you have permission to share this content.';
    if (!form.consent_accuracy) next.consent_accuracy = 'Please confirm the information is accurate and makes no medical cure claims.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const uploadImage = async (file) => {
    if (!file) return;
    setUploading(true);
    setErrors((prev) => ({ ...prev, image: undefined }));
    try {
      const result = await base44.integrations.Core.UploadPublicFile({ file });
      setImageUrl(result.file_url);
    } catch (err) {
      setErrors((prev) => ({ ...prev, image: 'The image could not be uploaded. You can submit without one.' }));
    } finally {
      setUploading(false);
    }
  };

  const submit = async (event) => {
    event.preventDefault();
    setSubmitError('');
    if (!validate()) {
      document.getElementById('share-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    setSaving(true);
    try {
      const record = await base44.entities.MarketplaceListing.create({
        ...form,
        image_url: imageUrl,
        status: 'pending',
      });
      setSubmitted(record);
    } catch (err) {
      setSubmitError('Your listing could not be saved just now. Please try again in a moment.');
    } finally {
      setSaving(false);
    }
  };

  if (submitted) {
    return (
      <div>
        <Link to="/marketplace" className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-plum">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Back to the marketplace
        </Link>
        <SoftCard tone="mint" className="mt-4">
          <CheckCircle2 className="h-8 w-8 text-plum" aria-hidden="true" />
          <h1 className="mt-2 text-[1.5rem] font-semibold">Your submission has been received</h1>
          <p className="mt-2 text-[0.9rem] leading-relaxed">
            It is now <strong>awaiting review</strong>. A BLOSSOM reviewer checks listings for safety, accurate claims and
            appropriate content before anything is published. Submitting does not guarantee publication.
          </p>
          <p className="mt-2 rounded-xl bg-white/80 px-3 py-2 text-[0.78rem] text-plum">
            Reference: <span className="font-mono">{submitted.id?.slice(0, 8)}</span>
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to="/marketplace" className="rounded-full bg-plum px-4 py-2.5 text-xs font-semibold text-cream">Browse listings</Link>
            <button type="button" onClick={() => { setSubmitted(null); setForm(EMPTY); setImageUrl(''); }} className="rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-plum ring-1 ring-border">
              Share another product
            </button>
          </div>
        </SoftCard>
      </div>
    );
  }

  return (
    <div>
      <Link to="/marketplace" className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-plum">
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Back to the marketplace
      </Link>

      <PageHeader
        eyebrow="Free submission"
        title="Share your product for free"
        description="For volunteers, students, community groups, women-led initiatives and small businesses. There is no fee, no subscription and no paid promotion. Submissions are reviewed before publication."
        tone="peach"
      />

      <Note tone="mint">
        <span className="flex items-start gap-2">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            We never ask for card details. Only add contact details you are willing to have reviewed by our team; they
            are displayed publicly only if you tick the consent box below.
          </span>
        </span>
      </Note>

      <form id="share-form" onSubmit={submit} className="mt-5 space-y-4" noValidate>
        <SoftCard>
          <h2 className="text-[1.05rem] font-semibold">About the product or initiative</h2>
          <div className="mt-3 grid gap-3.5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="share-name" className="label">Product or initiative name *</label>
              <input id="share-name" className="field" value={form.name} onChange={(event) => update('name', event.target.value)} aria-invalid={!!errors.name} maxLength={90} />
              {errors.name && <p className="mt-1 text-[0.76rem] text-plum" role="alert">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="share-category" className="label">Category *</label>
              <select id="share-category" className="field" value={form.category} onChange={(event) => update('category', event.target.value)} aria-invalid={!!errors.category}>
                <option value="">Choose a category</option>
                {MARKET_CATEGORIES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
              {errors.category && <p className="mt-1 text-[0.76rem] text-plum" role="alert">{errors.category}</p>}
            </div>
            <div>
              <label htmlFor="share-price-type" className="label">Free, paid, donation or community supported? *</label>
              <select id="share-price-type" className="field" value={form.price_type} onChange={(event) => update('price_type', event.target.value)}>
                {PRICE_TYPES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="share-description" className="label">Short description *</label>
              <textarea id="share-description" className="field min-h-[110px]" value={form.description} onChange={(event) => update('description', event.target.value)} aria-invalid={!!errors.description} maxLength={600} />
              <p className="mt-1 text-[0.72rem] text-ink">{form.description.length}/600 characters. Describe what it is and who it helps — no medical claims.</p>
              {errors.description && <p className="mt-1 text-[0.76rem] text-plum" role="alert">{errors.description}</p>}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="share-image" className="label">Product image (optional)</label>
              <label className="flex cursor-pointer items-center gap-2 rounded-2xl border border-dashed border-border bg-cream px-4 py-3 text-[0.8rem] font-semibold text-plum">
                <Upload className="h-4 w-4" aria-hidden="true" />
                {uploading ? 'Uploading…' : imageUrl ? 'Replace image' : 'Choose an image'}
                <input id="share-image" type="file" accept="image/*" className="sr-only" onChange={(event) => uploadImage(event.target.files?.[0])} />
              </label>
              <p className="mt-1 text-[0.72rem] text-ink">Images are stored publicly — anyone with the link can open them. Do not upload photos of people without their permission.</p>
              {imageUrl && <p className="mt-1 text-[0.72rem] font-semibold text-plum">Image uploaded ✓</p>}
              {errors.image && <p className="mt-1 text-[0.76rem] text-plum" role="alert">{errors.image}</p>}
            </div>
            <div>
              <label htmlFor="share-price" className="label">Price, if applicable</label>
              <input id="share-price" className="field" value={form.price} onChange={(event) => update('price', event.target.value)} placeholder="For example ₹250, or “free”" maxLength={40} />
            </div>
            <div>
              <label htmlFor="share-location" className="label">Location or service area</label>
              <input id="share-location" className="field" value={form.location} onChange={(event) => update('location', event.target.value)} placeholder="For example Pune, or “ships across India”" maxLength={80} />
            </div>
            <div>
              <label htmlFor="share-materials" className="label">Ingredients or materials</label>
              <input id="share-materials" className="field" value={form.materials} onChange={(event) => update('materials', event.target.value)} placeholder="For example 100% cotton, unscented" maxLength={160} />
            </div>
            <div>
              <label htmlFor="share-accessibility" className="label">Accessibility, affordability or sustainability notes</label>
              <input id="share-accessibility" className="field" value={form.accessibility_notes} onChange={(event) => update('accessibility_notes', event.target.value)} placeholder="For example student pricing, plastic-free packaging" maxLength={160} />
            </div>
          </div>
        </SoftCard>

        <SoftCard>
          <h2 className="text-[1.05rem] font-semibold">Who is sharing this?</h2>
          <div className="mt-3 grid gap-3.5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="share-provider" className="label">Your name, organisation or business *</label>
              <input id="share-provider" className="field" value={form.provider_name} onChange={(event) => update('provider_name', event.target.value)} aria-invalid={!!errors.provider_name} maxLength={90} />
              {errors.provider_name && <p className="mt-1 text-[0.76rem] text-plum" role="alert">{errors.provider_name}</p>}
            </div>
            <div>
              <label htmlFor="share-email" className="label">Contact email (optional)</label>
              <input id="share-email" type="email" className="field" value={form.contact_email} onChange={(event) => update('contact_email', event.target.value)} aria-invalid={!!errors.contact_email} />
              {errors.contact_email && <p className="mt-1 text-[0.76rem] text-plum" role="alert">{errors.contact_email}</p>}
            </div>
            <div>
              <label htmlFor="share-phone" className="label">Contact phone (optional)</label>
              <input id="share-phone" type="tel" className="field" value={form.contact_phone} onChange={(event) => update('contact_phone', event.target.value)} maxLength={24} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="share-link" className="label">Website or product link (optional)</label>
              <input id="share-link" type="url" className="field" value={form.link} onChange={(event) => update('link', event.target.value)} placeholder="https://" aria-invalid={!!errors.link} />
              {errors.link && <p className="mt-1 text-[0.76rem] text-plum" role="alert">{errors.link}</p>}
            </div>
            <label className="flex items-start gap-2.5 rounded-2xl bg-cream p-3 text-[0.8rem] sm:col-span-2">
              <input type="checkbox" checked={form.contact_public} onChange={(event) => update('contact_public', event.target.checked)} className="mt-0.5 h-4 w-4 accent-plum" />
              <span>I agree that my email or phone number can be shown publicly on my listing.</span>
            </label>
            {errors.contact_public && <p className="text-[0.76rem] text-plum sm:col-span-2" role="alert">{errors.contact_public}</p>}
          </div>
        </SoftCard>

        <SoftCard tone="lilac">
          <h2 className="text-[1.05rem] font-semibold">Before you submit</h2>
          <div className="mt-3 space-y-2.5">
            <label className="flex items-start gap-2.5 text-[0.82rem] leading-relaxed">
              <input type="checkbox" checked={form.consent_permission} onChange={(event) => update('consent_permission', event.target.checked)} className="mt-0.5 h-4 w-4 accent-plum" />
              <span>I have permission to share this content and these images. *</span>
            </label>
            {errors.consent_permission && <p className="text-[0.76rem] text-plum" role="alert">{errors.consent_permission}</p>}
            <label className="flex items-start gap-2.5 text-[0.82rem] leading-relaxed">
              <input type="checkbox" checked={form.consent_accuracy} onChange={(event) => update('consent_accuracy', event.target.checked)} className="mt-0.5 h-4 w-4 accent-plum" />
              <span>The information is accurate, and I am not claiming this product diagnoses, treats or cures any condition. *</span>
            </label>
            {errors.consent_accuracy && <p className="text-[0.76rem] text-plum" role="alert">{errors.consent_accuracy}</p>}
          </div>
          <p className="mt-3 text-[0.74rem] leading-relaxed text-ink">
            Listings are reviewed to prevent scams, misleading claims, harmful products and inappropriate content.
            Submitting does not guarantee publication, and BLOSSOM may edit or remove a listing.
          </p>
        </SoftCard>

        {submitError && <p className="rounded-2xl bg-blossom px-4 py-3 text-sm text-plum" role="alert">{submitError}</p>}

        <button type="submit" disabled={saving} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-plum px-6 py-3.5 text-[0.85rem] font-semibold text-cream disabled:opacity-60 sm:w-auto">
          {saving && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          {saving ? 'Submitting…' : 'SUBMIT FOR FREE REVIEW'}
        </button>
      </form>
    </div>
  );
}
