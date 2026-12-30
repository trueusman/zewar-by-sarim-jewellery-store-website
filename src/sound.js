/* The sounds of the stone game and The Snap Edit, made by the browser itself, so there are no files to load. */
const VOLUME = .32;  // 0 is silent, 1 is as loud as the device goes

/* rock breaking: a dull knock and a run of tiny snaps. power: 1 for a tap, more for the last one */
function crack(audio, out, at, power) {
  const knock = audio.createOscillator(), body = audio.createGain();
  knock.frequency.setValueAtTime(150, at);
  knock.frequency.exponentialRampToValueAtTime(48, at + .13);
  body.gain.setValueAtTime(.0001, at);
  body.gain.exponentialRampToValueAtTime(.5, at + .004);
  body.gain.exponentialRampToValueAtTime(.0001, at + .2);
  knock.connect(body).connect(out);
  knock.start(at);
  knock.stop(at + .22);

  const length = .28 + power * .22, noise = audio.createBuffer(1, Math.ceil(audio.sampleRate * length), audio.sampleRate);
  const data = noise.getChannelData(0);
  for (let snap = 0; snap < 7 + power * 9; snap++) {
    const from = Math.floor(Math.random() ** 1.8 * data.length * .85), loud = (1 - from / data.length) * (.35 + Math.random() * .65);
    const fade = audio.sampleRate * (.002 + Math.random() * .009);
    for (let i = from; i < Math.min(data.length, from + fade * 6); i++) data[i] += (Math.random() * 2 - 1) * loud * Math.exp((from - i) / fade);
  }
  const grit = audio.createBufferSource(), tone = audio.createBiquadFilter(), level = audio.createGain();
  grit.buffer = noise;
  tone.type = "bandpass";
  tone.frequency.value = 1900;
  tone.Q.value = .6;
  level.gain.value = .55;
  grit.connect(tone).connect(level).connect(out);
  grit.start(at);
}

/* a few soft bells going up */
function bells(audio, out, at) {
  [784, 988, 1175, 1568].forEach((note, i) => [[1, .16, 1.5], [2.76, .035, .5]].forEach(([times, loud, last]) => {
    const bell = audio.createOscillator(), level = audio.createGain(), from = at + i * .11;
    bell.frequency.value = note * times;
    level.gain.setValueAtTime(.0001, from);
    level.gain.exponentialRampToValueAtTime(loud, from + .012);
    level.gain.exponentialRampToValueAtTime(.0001, from + last);
    bell.connect(level).connect(out);
    bell.start(from);
    bell.stop(from + last + .05);
  }));
}

/* hit: 1, 2 or 3 */
export function hitSound(audio, hit, at = audio.currentTime + .005) {
  const out = audio.createGain();
  out.gain.value = VOLUME;
  out.connect(audio.destination);
  crack(audio, out, at, [.6, 1, 2.2][hit - 1]);
  if (hit === 3) bells(audio, out, at + .28);
}

/* ---------- The Snap Edit: a small score of our own, also made by the browser ---------- */
/* a big hall: the echo of every sound below */
function hall(audio, out) {
  const echo = audio.createConvolver(), wet = audio.createGain(), soft = audio.createBiquadFilter(), room = audio.createBuffer(2, audio.sampleRate * 2.4, audio.sampleRate);
  [0, 1].forEach(side => {
    const data = room.getChannelData(side);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3.2;
  });
  echo.buffer = room;
  wet.gain.value = .32;
  soft.type = "lowpass";                                          // a warm echo: without this it hisses
  soft.frequency.value = 1500;
  echo.connect(soft).connect(wet).connect(out);
  const both = audio.createGain();
  both.connect(out);
  both.connect(echo);
  return both;
}
function drum(audio, out, at, loud) {
  const skin = audio.createOscillator(), level = audio.createGain();
  skin.frequency.setValueAtTime(118, at);
  skin.frequency.exponentialRampToValueAtTime(44, at + .16);
  level.gain.setValueAtTime(.0001, at);
  level.gain.exponentialRampToValueAtTime(loud, at + .006);
  level.gain.exponentialRampToValueAtTime(.0001, at + .85);
  skin.connect(level).connect(out);
  skin.start(at);
  skin.stop(at + .9);
}
/* horns or strings: a few slightly different saws behind a filter that opens. rise and last in seconds */
function horns(audio, out, at, notes, { loud, rise, last, bright }) {
  const tone = audio.createBiquadFilter(), level = audio.createGain();
  tone.type = "lowpass";
  tone.frequency.setValueAtTime(180, at);
  tone.frequency.exponentialRampToValueAtTime(bright, at + rise);
  tone.frequency.exponentialRampToValueAtTime(260, at + last);
  level.gain.setValueAtTime(.0001, at);
  level.gain.exponentialRampToValueAtTime(loud / notes.length, at + rise);
  level.gain.exponentialRampToValueAtTime(.0001, at + last);
  tone.connect(level).connect(out);
  notes.forEach(note => [-7, 0, 6].forEach(off => {
    const saw = audio.createOscillator();
    saw.type = "sawtooth";
    saw.frequency.value = note;
    saw.detune.value = off;
    saw.connect(tone);
    saw.start(at);
    saw.stop(at + last + .05);
  }));
}
function click(audio, out, at) {
  const noise = audio.createBuffer(1, Math.ceil(audio.sampleRate * .09), audio.sampleRate), data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audio.sampleRate * .009));
  const fingers = audio.createBufferSource(), tone = audio.createBiquadFilter(), level = audio.createGain();
  fingers.buffer = noise;
  tone.type = "bandpass";
  tone.frequency.value = 1500;
  tone.Q.value = 5;                                               // a short knock, not a hiss
  level.gain.value = 4;
  fingers.connect(tone).connect(level).connect(out);
  fingers.start(at);
}
/* what: 0 to 4 for each stone that sits, "snap" at the end */
export function snapSound(audio, out, what, at) {
  if (what === "snap") {
    click(audio, out, at);
    drum(audio, out, at + .13, 1);
    horns(audio, out, at + .13, [73.4, 146.8, 220, 293.7, 370], { loud: 1.5, rise: .09, last: 1.8, bright: 1800 });
    bells(audio, out, at + .3);
  } else {
    drum(audio, out, at, .55);
    horns(audio, out, at, [[146.8, 293.7], [174.6, 349.2], [196, 392], [220, 440], [261.6, 523.3]][what], { loud: .6, rise: .06, last: 1.5, bright: 1500 });
  }
}

/* the music: our own tune, four chords over eight bars, written as steps of an eighth note.
   It grows with the scroll: low strings, then drums, then the horns with the tune, then everything faster */
const STEP = 60 / 116 / 2;
const pitch = n => 440 * 2 ** ((n - 69) / 12);                    // 69 is the A above middle C
const CHORDS = [[38, 57, 62, 65], [34, 58, 62, 65], [31, 55, 58, 62], [33, 57, 61, 64]];
const RUN = [1, 2, 3, 2, 1, 3, 2, 3];
const TUNE = { 0: [69, 4], 4: [74, 3], 7: [72, 1], 8: [70, 6], 14: [69, 2], 16: [67, 4], 20: [70, 2], 22: [69, 2], 24: [64, 4], 28: [69, 4],
  32: [74, 4], 36: [77, 3], 39: [76, 1], 40: [74, 6], 46: [72, 2], 48: [70, 3], 51: [69, 1], 52: [67, 4], 56: [69, 4], 60: [73, 4] };
function string(audio, out, at, note, loud, bright) {
  const tone = audio.createBiquadFilter(), level = audio.createGain();
  tone.type = "lowpass";
  tone.frequency.value = bright;
  level.gain.setValueAtTime(.0001, at);
  level.gain.exponentialRampToValueAtTime(loud, at + .018);
  level.gain.exponentialRampToValueAtTime(.0001, at + STEP * 1.25);
  tone.connect(level).connect(out);
  [-6, 6].forEach(off => {
    const saw = audio.createOscillator();
    saw.type = "sawtooth";
    saw.frequency.value = pitch(note);
    saw.detune.value = off;
    saw.connect(tone);
    saw.start(at);
    saw.stop(at + STEP * 1.3);
  });
}
/* one step of the music. p: the scroll, 0 to 1 */
export function musicStep(audio, out, step, at, p) {
  const n = step % 64, chord = CHORDS[Math.floor(n / 8) % 4], beat = n % 8;
  if (beat === 0) horns(audio, out, at, [pitch(chord[0]), pitch(chord[0] + 12)], { loud: .3 + p * .3, rise: .12, last: STEP * 8.4, bright: 380 + p * 500 });
  string(audio, out, at, chord[RUN[beat]], (beat % 4 ? .13 : .2) + p * .04, 1100 + p * 600);
  if (p > .66) string(audio, out, at + STEP / 2, chord[RUN[beat]] + 12, .07, 1500);
  if (p > .2 && (beat === 0 || beat === 3 || (p > .45 && beat === 6))) drum(audio, out, at, beat ? .32 : .5);
  if (p > .66 && beat % 2) drum(audio, out, at, .26);
  const sung = p > .4 && TUNE[n];
  if (sung) horns(audio, out, at, [pitch(sung[0]), pitch(sung[0] - 12)], { loud: .5, rise: .07, last: sung[1] * STEP + .25, bright: 1900 });
}

const SET = .7, HOLD = .787;                                 // HOLD: one held breath before the snap
let audio, stage, tunes, step = 0, next = 0;
/* browsers allow sound only after the visitor has clicked or tapped somewhere on the site */
function open() {
  if (!navigator.userActivation?.hasBeenActive) return false;
  audio ??= new (window.AudioContext ?? window.webkitAudioContext)();
  if (audio.state !== "running") audio.resume();
  if (!stage) {
    const out = audio.createGain();
    out.gain.value = VOLUME;
    out.connect(audio.createDynamicsCompressor()).connect(audio.destination);  // several sounds at once never crackle
    stage = hall(audio, out);
    tunes = audio.createGain();
    tunes.gain.value = 0;
    tunes.connect(stage);
    next = 0;
  }
  return true;
}
export function playSnap(what) {
  try {
    if (!open()) return;
    snapSound(audio, stage, what, audio.currentTime + .01);
  } catch { /* no sound here; the picture is enough */ }
}
/* called many times a second. rest: milliseconds since the last scroll. The music fades in, and out again when the page rests.
   It stops for good just before the snap: after it only the pieces speak */
export function followMusic(p, rest) {
  try {
    const on = p <= HOLD && rest < 1100;
    if (!on && !stage) return;
    if (!open()) return;
    const now = audio.currentTime;
    tunes.gain.setTargetAtTime(on ? 1.25 : 0, now, on ? .15 : p > HOLD ? .08 : .5);
    if (!on && tunes.gain.value < .01) { next = 0; return; }      // silent: nothing more is written until the next scroll
    if (next < now) { next = now + .04; step -= step % 8; }       // starts again at the beginning of a bar
    for (; next < now + .18; next += STEP) musicStep(audio, tunes, step++, next, p >= SET ? .6 : p);  // all stones sit: the same music, a little calmer
  } catch { /* no sound here */ }
}
/* stops what is still sounding, when the visitor leaves or turns the sound off */
export function hushSnap() { stage?.disconnect(); stage = tunes = null; step = 0; }
export function playHit(hit) {
  try {
    audio ??= new (window.AudioContext ?? window.webkitAudioContext)();
    audio.resume();
    hitSound(audio, hit);
  } catch { /* no sound here; the game works without it */ }
}
