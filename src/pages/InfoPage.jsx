import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { PageHeader, SoftCard, Note } from '@/components/ui-kit/Primitives';

const CONTENT = {
  about: {
    eyebrow: 'About',
    title: 'BLOSSOM is a quieter kind of period app',
    intro:
      'BLOSSOM began with a simple idea: menstrual health information should feel warm, honest and easy to understand, and a tracker should never pretend to know more than it does.',
    sections: [
      {
        title: 'What BLOSSOM does',
        body: 'It keeps a record of the period dates you choose to log, calculates the gaps between them, and shows clearly-labelled estimates. Alongside that, it offers plain-language education, practical preparation checklists and gentle movement options.',
      },
      {
        title: 'What BLOSSOM will never do',
        body: 'It will not diagnose a condition, confirm ovulation or pregnancy, score your health, sell your data, or promise that a home remedy will cure pain. Where a question needs a clinician, BLOSSOM says so.',
      },
      {
        title: 'How your information is stored',
        body: 'Everything you enter stays in this browser on this device. There is no BLOSSOM account database holding your cycle. That also means it will not follow you to a new phone, and clearing browser data erases it.',
      },
      {
        title: 'Where the content comes from',
        body: 'The education here is a plain-language summary of widely taught information, with links to the NHS, the World Health Organization, ACOG and NICE for further reading.',
      },
    ],
    sources: true,
  },
  privacy: {
    eyebrow: 'Privacy',
    title: 'What BLOSSOM stores, honestly',
    intro:
      'Menstrual information is personal. BLOSSOM is built to collect as little as possible, and to be clear about the limits of that protection.',
    sections: [
      {
        title: 'Where your data lives',
        body: 'Your name or nickname, period dates, journal entries, kit checklists, comfort ticks and favourites are saved in your browser’s local storage on this device. They are not uploaded to a BLOSSOM database.',
      },
      {
        title: 'What this does not protect against',
        body: 'Local storage is not encrypted. Anyone with access to this device and browser could see the information, and clearing browser data will remove it permanently. BLOSSOM cannot recover it for you.',
      },
      {
        title: 'Accounts',
        body: 'If you choose to create an account, your email address is handled by the platform’s authentication service so you can log in. Your cycle entries and checklists still stay in this browser rather than being attached to that account.',
      },
      {
        title: 'Sharing',
        body: 'BLOSSOM does not sell or share your entries with advertisers or third parties, and there is no analytics profiling of your cycle. External links to health organisations open in a new tab and are governed by their own privacy policies.',
      },
      {
        title: 'Your control',
        body: 'You can edit any period or journal entry, remove favourites, and clear everything from your profile page at any time. Deleting is immediate and permanent.',
      },
    ],
  },
  disclaimer: {
    eyebrow: 'Health disclaimer',
    title: 'Education, not medical advice',
    intro:
      'BLOSSOM is an educational self-tracking tool. It is not a medical device, does not provide a diagnosis and is not a substitute for care from a qualified health professional.',
    sections: [
      {
        title: 'Estimates are estimates',
        body: 'Cycle and period predictions are calculated from the dates you enter. Bodies change, cycles vary, and an estimate can be early or late. BLOSSOM cannot confirm ovulation, fertility or pregnancy, and must never be used as contraception.',
      },
      {
        title: 'Symptoms are not diagnoses',
        body: 'Recording cramps, mood, flow or fatigue does not identify a condition. Only a qualified clinician, using your history and appropriate tests, can assess and diagnose.',
      },
      {
        title: 'Movement and comfort content',
        body: 'Stretches, breathing exercises and comfort suggestions are general ideas that many people find helpful. They are not a treatment plan. Stop any activity that hurts.',
      },
      {
        title: 'Seek help when something feels wrong',
        body: 'Contact a clinician for severe or worsening pain, very heavy or prolonged bleeding, bleeding between periods or after sex, or periods that stop for several months. Seek urgent care for sudden severe pain, heavy bleeding with dizziness or fainting, or a high temperature with a rash while wearing a tampon.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'How to get the right help',
    intro:
      'BLOSSOM is an educational app without a support inbox, so messages cannot be received here. These routes will get you to a real person.',
    sections: [
      {
        title: 'If this is urgent',
        body: 'Contact your local emergency number or the urgent care service where you live. Do not wait for an app to tell you what to do.',
      },
      {
        title: 'For a health question',
        body: 'Speak to a GP, practice nurse, pharmacist, school nurse, sexual health clinic or gynaecologist. A pharmacist can usually advise on period pain and product choice without an appointment.',
      },
      {
        title: 'About the content here',
        body: 'If something in BLOSSOM seems inaccurate, check the source links on the relevant page. The education pages link to the NHS, WHO, ACOG and NICE so you can read the original guidance.',
      },
      {
        title: 'About this app',
        body: 'BLOSSOM is a demonstration wellness website. It has no support desk, no newsletter and no sales. Nothing on this site asks for payment.',
      },
    ],
    sources: true,
  },
};

export default function InfoPage({ kind = 'about' }) {
  const content = CONTENT[kind] || CONTENT.about;

  return (
    <div>
      <PageHeader eyebrow={content.eyebrow} title={content.title} description={content.intro} tone="cream" />

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {content.sections.map((section) => (
          <SoftCard key={section.title}>
            <h2 className="text-[1.05rem] font-semibold">{section.title}</h2>
            <p className="mt-2 text-[0.88rem] leading-relaxed text-ink">{section.body}</p>
          </SoftCard>
        ))}
      </div>

      {content.sources && (
        <SoftCard tone="mint" className="mt-4">
          <h2 className="text-base font-semibold">Trusted places to read more</h2>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
            {[
              { label: 'NHS — periods', url: 'https://www.nhs.uk/conditions/periods/' },
              { label: 'WHO — menstrual health', url: 'https://www.who.int/news-room/fact-sheets/detail/menstrual-health' },
              { label: 'ACOG — patient education', url: 'https://www.acog.org/womens-health/patient-education' },
              { label: 'NICE — heavy menstrual bleeding', url: 'https://www.nice.org.uk/guidance/ng88' },
            ].map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-[0.84rem] font-semibold text-plum underline decoration-rose decoration-2 underline-offset-4"
                >
                  {source.label}
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </SoftCard>
      )}

      <Note tone="blossom">
        <p>
          BLOSSOM is educational and does not diagnose conditions.{' '}
          <Link to="/disclaimer" className="link-soft">Read the full health disclaimer</Link> or{' '}
          <Link to="/privacy" className="link-soft">how your data is stored</Link>.
        </p>
      </Note>
    </div>
  );
}
