import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_DEMO_WS_URL,
  DEMO_MAX_SECONDS,
  computeRmsLevel,
  downsampleFloat32ToInt16Pcm,
  formatCallTimer,
  formatInr,
  getDemoWsUrl,
  getRemainingDemoSeconds,
  isCountdownWarningActive,
  parseDemoWsMessage,
  pcm16ToFloat32,
} from './demoProtocol';

test('getDemoWsUrl resolves env value or default production demo endpoint', () => {
  assert.equal(getDemoWsUrl(undefined), DEFAULT_DEMO_WS_URL);
  assert.equal(getDemoWsUrl('   '), DEFAULT_DEMO_WS_URL);
  assert.equal(getDemoWsUrl('wss://custom.dociscan.in/ws/demo'), 'wss://custom.dociscan.in/ws/demo');
});

test('call timer and 3-minute countdown helpers calculate bounds accurately', () => {
  assert.equal(formatCallTimer(0), '00:00');
  assert.equal(formatCallTimer(65), '01:05');
  assert.equal(formatCallTimer(DEMO_MAX_SECONDS), '03:00');

  assert.equal(getRemainingDemoSeconds(0), 180);
  assert.equal(getRemainingDemoSeconds(150), 30);
  assert.equal(getRemainingDemoSeconds(210), 0);

  assert.equal(isCountdownWarningActive(149), false);
  assert.equal(isCountdownWarningActive(150), true);
  assert.equal(isCountdownWarningActive(179), true);
  assert.equal(isCountdownWarningActive(180), false);
});

test('downsampleFloat32ToInt16Pcm converts 48kHz audio to 16kHz Int16 PCM', () => {
  const input = new Float32Array(480);
  for (let i = 0; i < input.length; i++) {
    input[i] = Math.sin((2 * Math.PI * i) / 48) * 0.5;
  }
  const pcm = downsampleFloat32ToInt16Pcm(input, 48000, 16000);
  assert.equal(pcm.length, 160);
  const maxVal = Math.max(...Array.from(pcm));
  const minVal = Math.min(...Array.from(pcm));
  assert.ok(maxVal > 14000 && maxVal <= 17000);
  assert.ok(minVal < -14000 && minVal >= -17000);

  const roundTrip = pcm16ToFloat32(pcm);
  assert.equal(roundTrip.length, 160);
  assert.ok(computeRmsLevel(roundTrip) > 0.3);
});

test('parseDemoWsMessage parses transcripts, bookings, busy state, and binary PCM', () => {
  const transcriptEvent = parseDemoWsMessage(
    JSON.stringify({
      type: 'transcript',
      speaker: 'agent',
      text: 'नमस्ते, मैं Dociscan Demo Hospital से AI रिसेप्शनिस्ट बोल रही हूँ।',
      final: true,
    }),
  );
  assert.deepEqual(transcriptEvent, {
    kind: 'transcript',
    speaker: 'agent',
    text: 'नमस्ते, मैं Dociscan Demo Hospital से AI रिसेप्शनिस्ट बोल रही हूँ।',
    isFinal: true,
  });

  const bookingEvent = parseDemoWsMessage(
    JSON.stringify({
      type: 'booking_confirmed',
      booking: {
        appointmentId: '20261217-01-006',
        patientName: 'Ramesh Verma',
        age: 42,
        phone: '9876543210',
        problem: 'पेट दर्द',
        doctor: 'Dr. Rohan Kulkarni',
        date: '17 Dec 2026',
        time: '12:00 PM',
      },
    }),
  );
  assert.equal(bookingEvent.kind, 'booking_confirmed');
  if (bookingEvent.kind === 'booking_confirmed') {
    assert.equal(bookingEvent.booking.appointmentId, '20261217-01-006');
    assert.equal(bookingEvent.booking.doctor, 'Dr. Rohan Kulkarni');
  }

  const busyEvent = parseDemoWsMessage(JSON.stringify({ type: 'busy' }));
  assert.equal(busyEvent.kind, 'busy');

  const pcmBytes = new Int16Array([1000, -1000, 500]).buffer;
  const audioEvent = parseDemoWsMessage(pcmBytes);
  assert.equal(audioEvent.kind, 'audio_pcm16');
  if (audioEvent.kind === 'audio_pcm16') {
    assert.equal(audioEvent.pcm.length, 3);
    assert.equal(audioEvent.pcm[0], 1000);
  }
});

test('formatInr formats Indian currency amounts cleanly', () => {
  assert.equal(formatInr(3999), '₹3,999');
  assert.equal(formatInr(5999), '₹5,999');
  assert.equal(formatInr(8999), '₹8,999');
  assert.equal(formatInr(100000), '₹1,00,000');
});
