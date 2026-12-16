import { PageHeader, SoftCard } from '@/components/ui-kit/Primitives';

export default function Terms() {
  return (
    <div>
      <PageHeader
        eyebrow="Terms of use"
        title="Using BLOSSOM"
        description="Plain-language terms for a free educational website with a community marketplace. No surprises, no hidden payments."
        tone="lilac"
      />

      <div className="mt-5 space-y-3">
        <SoftCard>
          <h2 className="text-[1rem] font-semibold">1. Education, not medical care</h2>
          <p className="mt-1.5 text-[0.86rem] leading-relaxed text-ink">
            BLOSSOM explains health topics in simple language. It does not diagnose conditions, prescribe treatment, or
            replace a qualified clinician. In an emergency, contact local emergency services.
          </p>
        </SoftCard>
        <SoftCard>
          <h2 className="text-[1rem] font-semibold">2. Your account</h2>
          <p className="mt-1.5 text-[0.86rem] leading-relaxed text-ink">
            Keep your password private and use an email address you can access. You are responsible for activity under
            your account. Tracking information you enter is saved in this browser on this device; account details such as
            name and email are held by the authentication service that signs you in.
          </p>
        </SoftCard>
        <SoftCard>
          <h2 className="text-[1rem] font-semibold">3. Community marketplace</h2>
          <p className="mt-1.5 text-[0.86rem] leading-relaxed text-ink">
            Listings are submitted by volunteers, community groups and small businesses. Submitting is free. BLOSSOM does
            not sell placement, does not endorse every product, and reviews listings before publication. Medical cure
            claims, unsafe products and misleading content are removed. Report anything that concerns you.
          </p>
        </SoftCard>
        <SoftCard>
          <h2 className="text-[1rem] font-semibold">4. No guarantees</h2>
          <p className="mt-1.5 text-[0.86rem] leading-relaxed text-ink">
            We work to keep information accurate and links working, but content can become out of date. External
            organisations control their own websites and availability. No screening, product or lifestyle change
            guarantees prevention, diagnosis or recovery.
          </p>
        </SoftCard>
        <SoftCard>
          <h2 className="text-[1rem] font-semibold">5. Your choices</h2>
          <p className="mt-1.5 text-[0.86rem] leading-relaxed text-ink">
            You can use almost all of BLOSSOM without an account, change your preferences at any time, download the data
            saved on your device, and ask for your account to be deleted. See the{' '}
            <a href="/privacy" className="font-semibold text-plum underline">Privacy Policy</a> for details.
          </p>
        </SoftCard>
      </div>
    </div>
  );
}
