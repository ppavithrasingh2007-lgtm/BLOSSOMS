mport { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon } from 'lucide-react';
import { EmptyCycle } from '@/components/illustrations/Scenes';

export default function NotFound() {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'prerender-status-code';
    meta.content = '404';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  return (
    <div className="mx-auto max-w-xl py-14 text-center">
      <EmptyCycle className="mx-auto w-48" />
      <p className="eyebrow mt-6 justify-center">Page not found</p>
      <h1 className="mt-3 text-[2rem] font-semibold">This page has wandered off</h1>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-ink">
        The link may be old, or the page may have moved. Everything still waiting for you is a tap away.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary">
          <HomeIcon className="h-4 w-4" aria-hidden="true" />
          Back home
        </Link>
        <Link to="/cycle" className="btn-secondary">
          Go to my cycle
        </Link>
      </div>
    </div>
  );
}
