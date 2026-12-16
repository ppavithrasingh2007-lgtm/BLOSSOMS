import { Link } from 'react-router-dom';
import { ExternalLink, MessageCircleQuestion } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { PageHeader, SoftCard, Note } from '@/components/ui-kit/Primitives';
import InfoAccordion from '@/components/ui-kit/InfoAccordion';
import { FAQS, TRUSTED_SOURCES } from '@/data/faq';
import { IMAGES, IMAGE_ALTS } from '@/lib/images';

export default function Ask() {
  return (
    <div>
      <PageHeader
        eyebrow="Ask without embarrassment"
        title="The questions everyone has and nobody says out loud"
        description="Respectful, general answers to the things people often feel awkward asking. No question here is silly."
        tone="blossom"
      />

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <InfoAccordion
            items={FAQS.map((faq) => ({
              id: faq.id,
              title: faq.question,
              body: <p>{faq.answer}</p>,
            }))}
          />
        </div>

        <aside className="space-y-4">
          <div className="overflow-hidden rounded-[1.7rem] bg-white p-2 shadow-soft">
            <Image src={IMAGES.friends} alt={IMAGE_ALTS.friends} fittingType="fill" className="aspect-[4/3] w-full rounded-[1.4rem]" />
            <p className="px-3 py-3 text-[0.76rem] leading-relaxed text-ink">
              Asking for help is a skill, not a weakness. You can write a question down and hand it over if saying it
              aloud feels hard.
            </p>
          </div>

          <SoftCard tone="lilac">
            <h2 className="flex items-center gap-2 text-base font-semibold">
              <MessageCircleQuestion className="h-4 w-4" aria-hidden="true" />
              What this page is
            </h2>
            <p className="mt-1.5 text-[0.84rem] leading-relaxed text-ink">
              A general education section written in advance. BLOSSOM does not offer anonymous submissions, personal
              replies, chat with a clinician or medical consultations. Nothing you type is sent anywhere — there is
              nothing to type.
            </p>
          </SoftCard>

          <SoftCard tone="mint">
            <h2 className="text-base font-semibold">Check with a reliable source</h2>
            <ul className="mt-2 space-y-2">
              {TRUSTED_SOURCES.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-start gap-1.5 text-[0.84rem] font-semibold text-plum underline decoration-rose decoration-2 underline-offset-4"
                  >
                    {source.label}
                    <ExternalLink className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </SoftCard>

          <SoftCard tone="peach">
            <h2 className="text-base font-semibold">If you need more than information</h2>
            <p className="mt-1.5 text-[0.84rem] leading-relaxed text-ink">
              A GP, practice nurse, pharmacist, school nurse, sexual health clinic or gynaecologist can help. In an
              emergency, contact your local emergency number.
            </p>
            <Link to="/explore/conditions" className="mt-3 inline-block text-sm font-semibold text-plum underline decoration-rose decoration-2 underline-offset-4">
              Read about specific conditions
            </Link>
          </SoftCard>
        </aside>
      </div>

      <Note tone="blossom">
        Answers here are general and cannot account for your medical history. Symptoms alone cannot confirm a condition,
        and no information on this page should delay you seeking care if something feels wrong.
      </Note>
    </div>
  );
}                                                                                                                                                                                                                                                                                                                                                                  
