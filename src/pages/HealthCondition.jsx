import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/ui-kit/Primitives';
import ConditionSections from '@/components/health/ConditionSections';
import ConditionCard from '@/components/health/ConditionCard';
import { getHealthCondition, conditionsInCategory } from '@/data/health';
import NotFound from './NotFound';

export default function HealthCondition() {
  const { slug } = useParams();
  const condition = getHealthCondition(slug);

  if (!condition) return <NotFound />;

  const related = conditionsInCategory(condition.category)
    .filter((item) => item.slug !== condition.slug)
    .slice(0, 3);

  return (
    <div>
      <Link
        to="/health/conditions"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-plum"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        All health conditions
      </Link>

      <PageHeader
        eyebrow={`Category ${condition.categoryLetter} · ${condition.categoryTitle}`}
        title={condition.name}
        description={condition.plain}
        tone={condition.categoryTone}
      >
        <div className="flex flex-wrap gap-2">
          <span className="pill bg-white/85 text-plum">Condition {condition.position} in this category</span>
          <Link to={`/health/doctors?condition=${condition.slug}`} className="pill bg-plum text-cream">
            Find a doctor for this
          </Link>
        </div>
      </PageHeader>

      <div className="mt-6">
        <ConditionSections condition={condition} />
      </div>

      {related.length > 0 && (
        <section className="mt-8" aria-labelledby="related-heading">
          <div className="flex items-end justify-between gap-3">
            <h2 id="related-heading" className="text-[1.15rem] font-semibold">Also in {condition.categoryTitle}</h2>
            <Link
              to={`/health/conditions?category=${condition.category}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-plum"
            >
              See all <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <ConditionCard condition={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
