/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { FaqPage } from './components/FaqPage';
import { FeaturesPage } from './components/FeaturesPage';
import { HeroSection } from './components/HeroSection';
import { LandingSections } from './components/LandingSections';
import { LiveDemoSection } from './components/LiveDemoSection';
import { Navbar } from './components/Navbar';
import { PricingAndSetupSections } from './components/PricingAndSetupSections';
import { DociscanLiveDemoClient } from './utils/audioSession';
import {
  CallStatus,
  DemoBooking,
  TranscriptEntry,
  getDemoWsUrl,
} from './utils/demoProtocol';
import { ROUTE_SEO_META, normalizeRoutePath, type RoutePath } from './utils/seo';

interface AppProps {
  initialPath?: RoutePath;
}

function getCurrentRoute(initialPath?: RoutePath): RoutePath {
  if (initialPath) return initialPath;
  if (typeof window !== 'undefined') {
    return normalizeRoutePath(window.location.pathname);
  }
  return '/';
}

export default function App({ initialPath }: AppProps = {}) {
  const [route, setRoute] = useState<RoutePath>(() => getCurrentRoute(initialPath));
  const [callStatus, setCallStatus] = useState<CallStatus>('idle');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [visitorLevel, setVisitorLevel] = useState(0);
  const [agentLevel, setAgentLevel] = useState(0);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [confirmedBooking, setConfirmedBooking] = useState<DemoBooking | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const wsUrl = getDemoWsUrl(import.meta.env.VITE_DEMO_WS_URL);
  const demoClientRef = useRef<DociscanLiveDemoClient | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoutePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const meta = ROUTE_SEO_META[route];
    document.title = meta.title;
  }, [route]);

  const stopActiveClient = useCallback(() => {
    if (demoClientRef.current) {
      demoClientRef.current.stop('ended');
      demoClientRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (demoClientRef.current) {
        demoClientRef.current.stop('ended');
        demoClientRef.current = null;
      }
    };
  }, []);

  const handleStartCall = useCallback(() => {
    stopActiveClient();
    setTranscript([]);
    setConfirmedBooking(null);
    setElapsedSeconds(0);
    setErrorMessage(null);

    const client = new DociscanLiveDemoClient({
      onStatusChange: setCallStatus,
      onTranscriptUpsert: (entry) =>
        setTranscript((prev) => {
          const idx = prev.findIndex((item) => item.id === entry.id);
          if (idx >= 0) {
            const next = [...prev];
            next[idx] = entry;
            return next;
          }
          return [...prev, entry];
        }),
      onTranscriptRemove: (id) =>
        setTranscript((prev) => prev.filter((item) => item.id !== id)),
      onBookingConfirmed: setConfirmedBooking,
      onVisitorLevel: setVisitorLevel,
      onAgentLevel: setAgentLevel,
      onElapsedChange: setElapsedSeconds,
      onErrorMessage: setErrorMessage,
    });

    demoClientRef.current = client;
    void client.start(wsUrl);
  }, [stopActiveClient, wsUrl]);

  const handleEndCall = useCallback(() => {
    stopActiveClient();
  }, [stopActiveClient]);

  const scrollToDemoAndStart = useCallback(() => {
    const demoEl = document.getElementById('demo');
    if (demoEl) {
      demoEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (
      callStatus === 'idle' ||
      callStatus === 'ended' ||
      callStatus === 'error' ||
      callStatus === 'mic_blocked' ||
      callStatus === 'busy'
    ) {
      handleStartCall();
    }
  }, [callStatus, handleStartCall]);

  if (route === '/features') {
    return <FeaturesPage />;
  }

  if (route === '/faq') {
    return <FaqPage />;
  }

  if (route === '/about') {
    return <AboutPage />;
  }

  return (
    <div className="relative min-h-screen bg-[#050505] text-white">
      <div className="dociscan-grain pointer-events-none fixed inset-0 z-0 opacity-40" aria-hidden="true" />

      <div className="relative z-10">
        <Navbar currentPath="/" onStartDemoClick={scrollToDemoAndStart} />

        <main>
          <HeroSection
            callStatus={callStatus}
            visitorLevel={visitorLevel}
            agentLevel={agentLevel}
            onStartDemoCall={scrollToDemoAndStart}
          />

          <LiveDemoSection
            callStatus={callStatus}
            elapsedSeconds={elapsedSeconds}
            visitorLevel={visitorLevel}
            agentLevel={agentLevel}
            transcript={transcript}
            confirmedBooking={confirmedBooking}
            errorMessage={errorMessage}
            wsUrl={wsUrl}
            onStartCall={handleStartCall}
            onEndCall={handleEndCall}
          />

          <LandingSections />

          <PricingAndSetupSections onStartDemoCall={scrollToDemoAndStart} />
        </main>
      </div>
    </div>
  );
}
