import { Link } from 'react-router-dom';
import { ArrowRight, Lock, Sparkles } from 'lucide-react';
import { CycoraMark } from '@/components/layout/Logo';
import { Image } from '@/components/ui/image';
import { HEALTH_IMAGES } from '@/data/health/healthImages';

export default function Welcome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blossom via-cream to-lilac/80 px-4 py-10">
      <div className="mx-auto w-full max-w-xl">
        <div className="flex flex-col items-center text-center">
          <Link to="/" className="inline-flex items-center gap-2.5" aria-label="BLOSSOM home">
            <CycoraMark className="h-10 w-10" />
            <span className="font-heading text-2xl font-semibold tracking-[0.16em] text-plum">BLOSSOM</span>
          </Link>
          <h1 className="mt-6 font-heading text-[2.1rem] font-semibold leading-tight text-plum">Welcome to BLOSSOM</h1>
          <p className="mt-2 text-[0.95rem] text-ink">“Your health journey, your privacy, your space.”</p>
        </div>

        <div className="mt-6 overflow-hidden rounded-[1.7rem] border border-white/80 bg-white shadow-soft">
          <Image src={HEALTH_IMAGES.together.src} alt={HEALTH_IMAGES.together.alt} fittingType="fill" className="aspect-[16/9] w-full" />
        </div>

        <div className="mt-5 grid gap-2.5">
          <Link to="/register" className="inline-flex items-center justify-center gap-2 rounded-full bg-plum px-6 py-3.5 text-[0.88rem] font-semibold text-cream">
            Create an Account <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link to="/login" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-[0.88rem] font-semibold text-plum ring-1 ring-border">
            Log In
          </Link>
          <Link to="/" className="py-2 text-center text-[0.8rem] font-semibold text-plum underline decoration-rose decoration-2 underline-offset-4">
            Continue without an account
          </Link>
        </div>

        <div className="mt-6 rounded-2xl bg-white/70 p-4 text-[0.78rem] leading-relaxed text-ink">
          <p className="flex items-start gap-2">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-plum" aria-hidden="true" />
            <span>
              You can explore all of BLOSSOM’s general health education without an account — conditions, yoga guides,
              wellness routines, community listings and the doctor directory are open to everyone. An account lets you
              save preferences and keep supported tracking information, and you can still use the tracker as a guest.
            </span>
          </p>
        </div>

        <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[0.72rem] text-ink">
          <Sparkles className="h-3.5 w-3.5 text-rose" aria-hidden="true" />
          Health education, not medical advice. Read our{' '}
          <Link to="/privacy" className="font-semibold underline">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
}
