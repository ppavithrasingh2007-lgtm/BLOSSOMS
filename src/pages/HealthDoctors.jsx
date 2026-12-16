import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '@/components/ui-kit/Primitives';
import HealthNav from '@/components/health/HealthNav';
import DoctorDirectory from '@/components/health/DoctorDirectory';

export default function HealthDoctors() {
  const [params] = useSearchParams();
  const condition = params.get('condition') || '';

  return (
    <div>
      <PageHeader
        eyebrow="Healthcare directory"
        title="Find a doctor, clinic or helpline"
        description="BLOSSOM does not list individual doctors and never invents contact details. Choose what kind of help you need and where you are, and we will open official directories that you can verify directly."
        tone="lilac"
      >
        <HealthNav />
      </PageHeader>

      <div className="mt-6">
        <DoctorDirectory initialCondition={condition} key={condition} />
      </div>
    </div>
  );
}
