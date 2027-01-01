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

/* ---------- The Snap Edit: recordings of our own small orchestra (tools/sound makes them) ---------- */
/* strings, drums and tune run in circles together and come in one after another with the scroll; stones holds five short calls */
const PARTS = ["strings", "drums", "tune", "snap", "stones"];   // fetched in this order
const ROUND = 32 * 60 / 116 / 2, CALL = 1.8;                  // seconds: four bars, and the room each call has in its file
const SET = .7, HOLD = .787;                                 // HOLD: one held breath before the snap
const recorded = {};
let audio, stage, tunes, calls, ending, loops, layers = {}, asked = false;

export async function loadMusic() {
  if (asked) return;
  asked = true;
  const reader = new (window.OfflineAudioContext ?? window.webkitOfflineAudioContext)(2, 1, 44100);
  for (const part of PARTS) {
    if (recorded[part]) continue;
    try {
      const data = await (await fetch(`/sound/${part}.mp3`)).arrayBuffer();
      recorded[part] = await new Promise((done, fail) => reader.decodeAudioData(data, done, fail));
    } catch { asked = false; }                               // the next visit to the page tries again
  }
}
/* the dry click of the fingers */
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
/* browsers allow sound only after the visitor has clicked or tapped somewhere on the site */
function open() {
  if (!navigator.userActivation?.hasBeenActive) return false;
  audio ??= new (window.AudioContext ?? window.webkitAudioContext)();
  if (audio.state !== "running") audio.resume();
  if (!stage) {
    stage = audio.createGain();
    stage.gain.value = .75;
    stage.connect(audio.createDynamicsCompressor()).connect(audio.destination);  // several sounds at once never crackle
    tunes = audio.createGain();
    tunes.gain.value = 0;
    tunes.connect(stage);
    calls = audio.createGain();
    calls.gain.value = .5;                                    // the snap stays the biggest moment
    calls.connect(stage);
  }
  return true;
}
function play(part, out, at, from, long) {
  const sound = audio.createBufferSource();
  sound.buffer = recorded[part];
  sound.connect(out);
  sound.start(at, from, long);
  return sound;
}
/* what: 0 to 4 for each stone that sits, "snap" at the end */
export function playSnap(what) {
  try {
    if (!open()) return;
    const at = audio.currentTime + .01;
    if (what !== "snap") {
      if (recorded.stones) play("stones", calls, at, what * CALL, CALL);
      return;
    }
    quietEnding();
    click(audio, stage, at);
    if (!recorded.snap) return;
    /* past the compressor: the ending may be as loud as it was recorded */
    ending = audio.createGain();
    ending.gain.value = .9;
    ending.connect(audio.destination);
    play("snap", ending, at + .13);
  } catch { /* no sound here; the picture is enough */ }
}
/* scrolled back before the snap: its music goes away softly */
function quietEnding() {
  if (!ending) return;
  const old = ending;
  ending = null;
  old.gain.setTargetAtTime(0, audio.currentTime, .12);
  setTimeout(() => old.disconnect(), 1000);
}
function startLoops() {
  layers = {};
  loops = [];
  loops.from = audio.currentTime + .04;
}
/* a part that arrives later joins in at the right place */
function join(part) {
  const at = Math.max(loops.from, audio.currentTime + .02), long = ROUND * (part === "tune" ? 2 : 1), gone = at - loops.from;
  const level = audio.createGain();
  level.gain.value = 0;
  level.connect(tunes);
  layers[part] = { level, now: 0 };
  const sound = play(part, level, at, gone < .1 ? gone : .1 + (gone - .1) % long);
  sound.loop = true;
  sound.loopStart = .1;                                     // each file holds a little more than its round, so the seam cannot be heard
  sound.loopEnd = .1 + long;
  loops.push(sound);
}
function stopLoops() {
  loops?.forEach(sound => sound.stop());
  loops = null;
}
const rise = (p, from, to) => Math.min(1, Math.max(0, (p - from) / (to - from)));
/* called many times a second. rest: milliseconds since the last scroll. The music fades in, and out again when the page rests.
   It stops just before the snap, which has its own music */
export function followMusic(p, rest) {
  try {
    const on = p <= HOLD && rest < 1100;
    if (!on && !stage) return;
    if (!open()) return;
    if (p < HOLD) quietEnding();
    const now = audio.currentTime;
    tunes.gain.setTargetAtTime(on ? 1 : 0, now, on ? .15 : p > HOLD ? .06 : .5);
    if (!on) {
      if (tunes.gain.value < .01) stopLoops();                // silent: the next scroll starts again at the first bar
      return;
    }
    if (!loops) {
      if (!recorded.strings) return;
      startLoops();
    }
    const calmer = p >= SET;                                  // all stones sit: the same music, a little calmer
    const wanted = { strings: .75 + rise(p, 0, .4) * .25, drums: rise(p, .14, .3) * (calmer ? .6 : 1), tune: rise(p, .3, .46) * (calmer ? .7 : 1) };
    for (const part in wanted) {
      if (!recorded[part]) continue;
      if (!layers[part]) join(part);
      const layer = layers[part];
      if (Math.abs(layer.now - wanted[part]) < .01) continue;
      layer.now = wanted[part];
      layer.level.gain.setTargetAtTime(layer.now, now, .25);
    }
  } catch { /* no sound here */ }
}
/* stops what is still sounding, when the visitor leaves or turns the sound off */
export function hushSnap() { quietEnding(); try { stopLoops(); } catch { /* already silent */ } stage?.disconnect(); stage = tunes = calls = null; }
export function playHit(hit) {
  try {
    audio ??= new (window.AudioContext ?? window.webkitAudioContext)();
    audio.resume();
    hitSound(audio, hit);
  } catch { /* no sound here; the game works without it */ }
}
