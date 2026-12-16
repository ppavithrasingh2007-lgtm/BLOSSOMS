import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/ui-kit/Primitives';
import HealthNav from '@/components/health/HealthNav';
import AppointmentPrep from '@/components/health/AppointmentPrep';

export default function HealthAppointment() {
  return (
    <div>
      <PageHeader
        eyebrow="Appointment preparation"
        title="What should I tell my doctor?"
        description="A simple checklist to help you describe your symptoms clearly and remember what you wanted to ask. Every field is optional, and you can leave at any time."
        tone="mint"
      >
        <HealthNav />
      </PageHeader>

      <div className="mt-6">
        <AppointmentPrep />
      </div>

      <p className="mt-5 text-[0.82rem] text-ink">
        Want to know what assessment might involve?{' '}
        <Link to="/health/conditions" className="font-semibold text-plum underline">Open the condition library</Link> and read
        section G on any condition page.
      </p>
    </div>
  );
}
