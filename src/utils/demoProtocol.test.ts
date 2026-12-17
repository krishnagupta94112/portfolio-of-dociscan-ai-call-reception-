import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_DEMO_WS_URL,
  DEMO_MAX_SECONDS,
  base64ToInt16Array,
  computeRmsLevel,
  downsampleFloat32ToInt16Pcm,
  formatCallTimer,
  formatInr,
  getDemoWsUrl,
  getRemainingDemoSeconds,
  int16ArrayToBase64,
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

test('downsampleFloat32ToInt16Pcm and base64 round-trip accurately', () => {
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

  const b64 = int16ArrayToBase64(pcm);
  const decoded = base64ToInt16Array(b64);
  assert.equal(decoded.length, pcm.length);
  assert.equal(decoded[0], pcm[0]);
  assert.equal(decoded[42], pcm[42]);

  const roundTrip = pcm16ToFloat32(decoded);
  assert.equal(roundTrip.length, 160);
  assert.ok(computeRmsLevel(roundTrip) > 0.3);
});

test('parseDemoWsMessage handles voice.dociscan.in protocol and demo events', () => {
  const readyEvent = parseDemoWsMessage(
    JSON.stringify({
      type: 'ready',
      sessionId: 'CALL-DEMO-01',
      hospitalName: 'Dociscan Demo Hospital',
      model: 'gemini-3.8-live',
    }),
  );
  assert.equal(readyEvent.kind, 'ready');

  const nestedTranscript = parseDemoWsMessage(
    JSON.stringify({
      type: 'transcript',
      entry: {
        id: 'turn-1',
        speaker: 'agent',
        text: 'नमस्ते, मैं Dociscan Demo Hospital से AI रिसेप्शनिस्ट बोल रही हूँ।',
        timestamp: '10:02:15',
      },
    }),
  );
  assert.deepEqual(nestedTranscript, {
    kind: 'transcript',
    id: 'turn-1',
    speaker: 'agent',
    text: 'नमस्ते, मैं Dociscan Demo Hospital से AI रिसेप्शनिस्ट बोल रही हूँ।',
    timestamp: '10:02:15',
    isFinal: true,
  });

  const detailsEvent = parseDemoWsMessage(
    JSON.stringify({
      type: 'details',
      details: {
        name: 'Ramesh Verma',
        age: 42,
        phone: '9876543210',
        service: 'पेट दर्द',
        doctor_name: 'Dr. Rohan Kulkarni',
        date: '17 Dec 2026',
        time: '12:00 PM',
        matchedBookingId: '20261217-01-006',
        confirmed: true,
      },
    }),
  );
  assert.equal(detailsEvent.kind, 'details');
  if (detailsEvent.kind === 'details') {
    assert.equal(detailsEvent.details.confirmed, true);
    assert.equal(detailsEvent.details.matchedBookingId, '20261217-01-006');
  }

  assert.equal(parseDemoWsMessage(JSON.stringify({ type: 'interrupted' })).kind, 'interrupted');
  assert.equal(
    parseDemoWsMessage(JSON.stringify({ type: 'agent_turn_complete' })).kind,
    'agent_turn_complete',
  );
  assert.equal(
    parseDemoWsMessage(JSON.stringify({ type: 'auto_hangup', message: 'धन्यवाद!' })).kind,
    'call_ended',
  );
  assert.equal(parseDemoWsMessage(JSON.stringify({ type: 'busy' })).kind, 'busy');
});

test('formatInr formats Indian currency amounts cleanly', () => {
  assert.equal(formatInr(3999), '₹3,999');
  assert.equal(formatInr(5999), '₹5,999');
  assert.equal(formatInr(8999), '₹8,999');
  assert.equal(formatInr(100000), '₹1,00,000');
});
