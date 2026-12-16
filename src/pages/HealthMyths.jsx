import { PageHeader } from '@/components/ui-kit/Primitives';
import HealthNav from '@/components/health/HealthNav';
import MythQuiz from '@/components/health/MythQuiz';

export default function HealthMyths() {
  return (
    <div>
      <PageHeader
        eyebrow="Myth or fact?"
        title="What do you actually know about period health?"
        description="Ten common claims, answered with explanations drawn from recognised medical organisations. No sign-up, no score saved, and no shaming — most of us were taught some of these myths."
        tone="blossom"
      >
        <HealthNav />
      </PageHeader>

      <div className="mt-6 max-w-3xl">
        <MythQuiz />
      </div>
    </div>
  );
}
