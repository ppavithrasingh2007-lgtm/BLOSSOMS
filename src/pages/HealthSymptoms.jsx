import { PageHeader } from '@/components/ui-kit/Primitives';
import HealthNav from '@/components/health/HealthNav';
import SymptomGuide from '@/components/health/SymptomGuide';

export default function HealthSymptoms() {
  return (
    <div>
      <PageHeader
        eyebrow="Symptom awareness"
        title="What are you experiencing?"
        description="A short guide to help you find the right education pages. It is not a quiz you pass or fail, and it cannot diagnose anything. Emergency warning signs are shown before anything else."
        tone="peach"
      >
        <HealthNav />
      </PageHeader>

      <div className="mt-6">
        <SymptomGuide />
      </div>
    </div>
  );
}
