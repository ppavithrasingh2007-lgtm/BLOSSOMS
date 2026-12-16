import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, ArrowRight, Clock, Info } from 'lucide-react';
import { PageHeader, SoftCard, Note } from '@/components/ui-kit/Primitives';
import { getPose, POSES } from '@/data/movement/poses';
import PoseFigure from '@/components/wellness/PoseFigure';
import NotFound from './NotFound';

export default function PoseDetail() {
  const { slug } = useParams();
  const pose = getPose(slug);
  if (!pose) return <NotFound />;

  const nextPoses = POSES.filter((item) => item.slug !== pose.slug).slice(0, 3);

  return (
    <div>
      <Link to="/wellness/centre" className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-plum">
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Yoga &amp; wellness centre
      </Link>

      <PageHeader eyebrow="Pose guide" title={pose.name} description={`${pose.sanskrit} — ${pose.summary}`} tone="mint" />

      <div className="mt-5 grid gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div className="rounded-[1.5rem] border border-border/80 bg-white p-4 shadow-soft">
          <PoseFigure shape={pose.shape} label={`Illustration of ${pose.name}`} className="w-full rounded-[1.2rem]" />
          <p className="mt-2 flex items-center gap-1.5 text-[0.78rem] font-semibold text-plum">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {pose.duration}
          </p>
        </div>

        <div className="space-y-3">
          <SoftCard>
            <h2 className="text-[1.05rem] font-semibold">What the pose involves</h2>
            <p className="mt-1.5 text-[0.88rem] leading-relaxed text-ink">{pose.summary}</p>
            <h3 className="mt-4 text-[0.9rem] font-semibold">Step by step</h3>
            <ol className="mt-1.5 space-y-1.5 text-[0.86rem] leading-relaxed">
              {pose.steps.map((step, index) => (
                <li key={step} className="flex gap-2">
                  <span className="font-semibold text-plum">{index + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </SoftCard>

          <SoftCard tone="white">
            <h2 className="text-[1rem] font-semibold">Possible general wellbeing benefits</h2>
            <ul className="mt-1.5 space-y-1.5 text-[0.85rem] leading-relaxed">
              {pose.benefits.map((benefit) => (
                <li key={benefit} className="flex gap-2">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.76rem] text-ink">Effects vary. No pose is medically necessary, and none of this cures a condition.</p>
          </SoftCard>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <SoftCard tone="lilac">
          <h2 className="flex items-center gap-2 text-[0.95rem] font-semibold">
            <Info className="h-4 w-4" aria-hidden="true" /> Easier options
          </h2>
          <ul className="mt-2 space-y-1.5 text-[0.84rem] leading-relaxed">
            {pose.easier.map((item) => <li key={item}>• {item}</li>)}
          </ul>
        </SoftCard>
        <SoftCard tone="peach">
          <h2 className="flex items-center gap-2 text-[0.95rem] font-semibold">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" /> Take extra care if you have
          </h2>
          <ul className="mt-2 space-y-1.5 text-[0.84rem] leading-relaxed">
            {pose.caution.map((item) => <li key={item}>• {item}</li>)}
          </ul>
        </SoftCard>
      </div>

      <Note tone="mint">
        <strong>Stop when:</strong> {pose.stop} Pain, dizziness, numbness or discomfort are signals to come out of a pose,
        not things to push through.
      </Note>

      <div className="mt-5 flex flex-wrap gap-2">
        <Link to="/wellness/centre/routine/gentle-yoga-10" className="inline-flex items-center gap-2 rounded-full bg-plum px-4 py-2.5 text-[0.76rem] font-semibold text-cream">
          Try a 10-minute routine <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link to="/wellness/centre/period-yoga" className="rounded-full bg-white px-4 py-2.5 text-[0.76rem] font-semibold text-plum ring-1 ring-border">
          Yoga during your period
        </Link>
        <Link to="/health/doctors" className="rounded-full bg-white px-4 py-2.5 text-[0.76rem] font-semibold text-plum ring-1 ring-border">
          Find a healthcare professional
        </Link>
      </div>

      <section className="mt-8" aria-labelledby="more-poses">
        <h2 id="more-poses" className="text-[1.05rem] font-semibold">Try another pose</h2>
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {nextPoses.map((item) => (
            <li key={item.slug}>
              <Link to={`/wellness/centre/pose/${item.slug}`} className="flex h-full flex-col rounded-[1.2rem] border border-border/80 bg-white p-2.5 shadow-soft hover:-translate-y-0.5 hover:shadow-lift">
                <PoseFigure shape={item.shape} label={`Illustration of ${item.name}`} className="w-full rounded-[0.9rem]" />
                <span className="mt-2 px-1 text-[0.8rem] font-semibold">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
