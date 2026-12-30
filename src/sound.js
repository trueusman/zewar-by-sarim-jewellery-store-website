/* The sounds of the stone game, made by the browser itself, so there are no files to load. */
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

let audio;
export function playHit(hit) {
  try {
    audio ??= new (window.AudioContext ?? window.webkitAudioContext)();
    audio.resume();
    hitSound(audio, hit);
  } catch { /* no sound here; the game works without it */ }
}
