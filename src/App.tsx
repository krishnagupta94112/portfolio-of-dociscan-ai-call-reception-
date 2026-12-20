/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { LandingSections } from './components/LandingSections';
import { LiveDemoSection } from './components/LiveDemoSection';
import { Navbar } from './components/Navbar';
import { PricingAndSetupSections } from './components/PricingAndSetupSections';
import { SmartFeaturesSection } from './components/SmartFeaturesSection';
import { DociscanLiveDemoClient } from './utils/audioSession';
import {
  CallStatus,
  DemoBooking,
  TranscriptEntry,
  getDemoWsUrl,
} from './utils/demoProtocol';

export default function App() {
  const [callStatus, setCallStatus] = useState<CallStatus>('idle');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [visitorLevel, setVisitorLevel] = useState(0);
  const [agentLevel, setAgentLevel] = useState(0);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [confirmedBooking, setConfirmedBooking] = useState<DemoBooking | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const wsUrl = getDemoWsUrl(import.meta.env.VITE_DEMO_WS_URL);
  const demoClientRef = useRef<DociscanLiveDemoClient | null>(null);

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
    if (callStatus === 'idle' || callStatus === 'ended' || callStatus === 'error' || callStatus === 'mic_blocked' || callStatus === 'busy') {
      handleStartCall();
    }
  }, [callStatus, handleStartCall]);

  return (
    <div className="relative min-h-screen bg-[#050505] text-white">
      <div className="dociscan-grain pointer-events-none fixed inset-0 z-0 opacity-40" aria-hidden="true" />

      <div className="relative z-10">
        <Navbar onStartDemoClick={scrollToDemoAndStart} />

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

          <SmartFeaturesSection />

          <PricingAndSetupSections onStartDemoCall={scrollToDemoAndStart} />
        </main>
      </div>
    </div>
  );
}
