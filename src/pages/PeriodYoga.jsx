import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, HeartPulse } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { PageHeader, SoftCard, Note } from '@/components/ui-kit/Primitives';
import { IMAGES, IMAGE_ALTS } from '@/lib/images';
import { POSES } from '@/data/movement/poses';
import PoseFigure from '@/components/wellness/PoseFigure';

const GENTLE = ['childs-pose', 'supported-reclining-bound-angle', 'legs-up-the-wall', 'knee-to-chest', 'easy-seated', 'corpse-pose'];

export default function PeriodYoga() {
  const poses = POSES.filter((pose) => GENTLE.includes(pose.slug));

  return (
    <div>
      <Link to="/wellness/centre" className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-plum">
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Yoga &amp; wellness centre
      </Link>

      <PageHeader
        eyebrow="Yoga during your period"
        title="Move if it helps. Rest if it does not."
        description="Some people find gentle movement eases cramping and low mood. Others need complete rest — that is a valid choice, not laziness."
        tone="blossom"
      />

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <SoftCard>
          <h2 className="text-[1.05rem] font-semibold">What may help on a period day</h2>
          <ul className="mt-2 space-y-1.5 text-[0.86rem] leading-relaxed">
            <li>• <strong>Gentle stretches</strong> for the lower back and hips, staying well within comfort.</li>
            <li>• <strong>Slow breathing</strong> — in for 4, out for 6, no breath holding.</li>
            <li>• <strong>Comfortable walking</strong> — even five minutes, indoors if you prefer.</li>
            <li>• <strong>Supported resting positions</strong> with cushions under the knees.</li>
            <li>• <strong>A short optional routine</strong> you can pause or abandon.</li>
            <li>• <strong>Heat</strong> on the lower belly, which many people find soothing.</li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to="/wellness/centre/routine/period-day-comfort" className="inline-flex items-center gap-2 rounded-full bg-plum px-4 py-2.5 text-[0.76rem] font-semibold text-cream">
              Period-day comfort routine <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/health/conditions/dysmenorrhea" className="rounded-full bg-white px-4 py-2.5 text-[0.76rem] font-semibold text-plum ring-1 ring-border">
              About period pain
            </Link>
          </div>
        </SoftCard>
        <div className="overflow-hidden rounded-[1.5rem] border border-border/70 bg-white shadow-soft">
          <Image src={IMAGES.comfort.src || IMAGES.comfort} alt={IMAGE_ALTS.comfort} fittingType="fill" className="aspect-[4/3] w-full" />
        </div>
      </div>

      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {poses.map((pose) => (
          <li key={pose.slug}>
            <Link to={`/wellness/centre/pose/${pose.slug}`} className="flex h-full flex-col rounded-[1.2rem] border border-border/80 bg-white p-2.5 shadow-soft hover:-translate-y-0.5 hover:shadow-lift">
              <PoseFigure shape={pose.shape} label={`Illustration of ${pose.name}`} className="w-full rounded-[0.9rem]" />
              <span className="mt-2 px-1 text-[0.8rem] font-semibold">{pose.name}</span>
              <span className="mt-0.5 px-1 text-[0.7rem] text-ink">{pose.duration}</span>
            </Link>
          </li>
        ))}
      </ul>

      <Note tone="peach">
        <strong>Please stop and seek advice</strong> if movement makes the pain worse, or if you feel dizzy or faint. New,
        severe or worsening period pain should be medically assessed — yoga does not diagnose anything and does not treat
        heavy bleeding, endometriosis or every cause of pain.
      </Note>

      <div className="mt-5 flex flex-wrap gap-2">
        <Link to="/health/conditions" className="inline-flex items-center gap-2 rounded-full bg-plum px-4 py-2.5 text-[0.76rem] font-semibold text-cream">
          <HeartPulse className="h-4 w-4" aria-hidden="true" /> LEARN ABOUT YOUR MENSTRUAL HEALTH
        </Link>
        <Link to="/health/doctors" className="rounded-full bg-white px-4 py-2.5 text-[0.76rem] font-semibold text-plum ring-1 ring-border">
          FIND A HEALTHCARE PROFESSIONAL
        </Link>
      </div>
    </div>
  );
}
