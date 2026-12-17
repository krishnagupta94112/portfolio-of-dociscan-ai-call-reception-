import { Suspense, lazy } from 'react';
import type { VoiceOrb3DProps } from './VoiceOrb3D';

const LazyVoiceOrb3D = lazy(() => import('./VoiceOrb3D'));

function OrbLoadingFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
      <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-white/15 bg-white/[0.03]">
        <div className="h-28 w-28 rounded-full border border-white/25 bg-white/[0.05]" />
      </div>
    </div>
  );
}

export function VoiceOrbCanvas(props: VoiceOrb3DProps) {
  return (
    <Suspense fallback={<OrbLoadingFallback />}>
      <LazyVoiceOrb3D {...props} />
    </Suspense>
  );
}
