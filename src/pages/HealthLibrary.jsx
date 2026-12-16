import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '@/components/ui-kit/Primitives';
import HealthNav from '@/components/health/HealthNav';
import ConditionLibrary from '@/components/health/ConditionLibrary';
import { HEALTH_STATS } from '@/data/health';

export default function HealthLibrary() {
  const [params] = useSearchParams();
  const category = params.get('category') || 'all';

  return (
    <div>
      <PageHeader
        eyebrow="Health library"
        title="Every condition, explained in plain English"
        description={`${HEALTH_STATS.conditions} conditions across ${HEALTH_STATS.categories} categories. Search by name or symptom, or filter by category. Each page follows the same twelve sections so nothing feels like a dead end.`}
        tone="lilac"
      >
        <HealthNav />
      </PageHeader>

      <div className="mt-6">
        <ConditionLibrary initialCategory={category} key={category} />
      </div>
    </div>
  );
}
