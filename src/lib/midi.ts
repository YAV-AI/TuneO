// Minimal Standard MIDI File writer (format 1) for KIE's note data: one track per instrument.
import type { MidiInstrument } from "./kie";

const PPQ = 480;
const BPM = 120;
// At 120 BPM a beat is half a second, so seconds map straight onto ticks.
const TICKS_PER_SECOND = (PPQ * BPM) / 60;
// Every channel but 10 (index 9), which General MIDI reserves for drums.
const MELODIC_CHANNELS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15];

const u16 = (n: number) => [(n >> 8) & 0xff, n & 0xff];
const u32 = (n: number) => [(n >>> 24) & 0xff, (n >> 16) & 0xff, (n >> 8) & 0xff, n & 0xff];
const text = (s: string) => [...new TextEncoder().encode(s)];

function varLen(n: number) {
  const out = [n & 0x7f];
  while ((n >>= 7)) out.unshift((n & 0x7f) | 0x80);
  return out;
}

function chunk(type: string, body: number[]) {
  return [...text(type), ...u32(body.length), ...body];
}

function track(events: { tick: number; bytes: number[] }[]) {
  events.sort((a, b) => a.tick - b.tick);
  const body: number[] = [];
  let last = 0;
  for (const e of events) {
    body.push(...varLen(e.tick - last), ...e.bytes);
    last = e.tick;
  }
  body.push(0, 0xff, 0x2f, 0); // end of track
  return chunk("MTrk", body);
}

export function toMidiFile(instruments: MidiInstrument[]) {
  const tempo = track([{ tick: 0, bytes: [0xff, 0x51, 3, ...u32(60_000_000 / BPM).slice(1)] }]);
  let melodic = 0;
  const tracks = instruments.map((inst) => {
    // Drums go on channel 10 (index 9), as General MIDI expects; others get their own channel.
    const drums = /drum|percussion/i.test(inst.name);
    const ch = drums ? 9 : MELODIC_CHANNELS[melodic++ % MELODIC_CHANNELS.length];
    const name = text(inst.name.slice(0, 60));
    const events = [{ tick: 0, bytes: [0xff, 0x03, ...varLen(name.length), ...name] }];
    for (const n of inst.notes) {
      const pitch = Math.min(127, Math.max(0, Math.round(n.pitch)));
      const vel = Math.min(127, Math.max(1, Math.round(n.velocity * 127)));
      const on = Math.max(0, Math.round(n.start * TICKS_PER_SECOND));
      const off = Math.max(on + 1, Math.round(n.end * TICKS_PER_SECOND));
      events.push({ tick: on, bytes: [0x90 | ch, pitch, vel] }, { tick: off, bytes: [0x80 | ch, pitch, 0] });
    }
    return track(events);
  });
  const header = chunk("MThd", [...u16(1), ...u16(tracks.length + 1), ...u16(PPQ)]);
  return new Uint8Array([...header, ...tempo, ...tracks.flat()]);
}
