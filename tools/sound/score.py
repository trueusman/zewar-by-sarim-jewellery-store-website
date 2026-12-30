"""Makes the music of The Snap Edit, all with one orchestra:  python3 score.py snap|strings|drums|tune|stones ../../public/sound
strings, drums and tune run in circles on top of each other while the visitor scrolls (sound.js brings them in one after another),
stones holds five short calls, one for each stone that sits, and snap is the ending. The tune is our own: two quick notes up and
a long one, and the ending answers it. Every player is worked out alone (own pitch, timing, vibrato and seat) and then the hall
is added, so it stays clear. Needs numpy and ffmpeg."""
import subprocess, sys
import numpy as np

R = 44100
E = 60 / 116 / 2                      # one eighth note, in seconds
PART, FOLDER = sys.argv[1:3]
ROUND = round(32 * E * R)             # four bars, in samples
N = {'snap': int(4.4 * R), 'stones': 9 * R, 'strings': ROUND, 'drums': ROUND, 'tune': 2 * ROUND}[PART]
CIRCLE = PART in ('strings', 'drums', 'tune')     # what rings on at the end is heard at the beginning
START = 0 if CIRCLE else .02
rnd = np.random.default_rng(7)
dry, wet = np.zeros((2, N)), np.zeros((2, N))      # straight to the ear, and into the hall
hz = lambda n: 440 * 2 ** ((n - 69) / 12)

def put(sound, at, pan, loud, room):
    i = int(at * R); a = (pan + 1) * np.pi / 4; sound = sound * loud
    while len(sound):
        now, sound = sound[:N - i], sound[N - i:]
        for side, g in enumerate((np.cos(a), np.sin(a))):
            dry[side, i:i + len(now)] += now * g
            wet[side, i:i + len(now)] += now * g * room
        i = 0
        if not CIRCLE: break

def shape(n, rise, fall, dip=.82):
    """quick start, settles a little, holds, then lets go"""
    t = np.arange(n) / R; end = n / R
    e = np.minimum(1, t / rise) ** 1.4 * (dip + (1 - dip) * np.exp(-np.maximum(0, t - rise) / .18))
    return e * np.clip((end - t) / fall, 0, 1) ** 1.6

def player(note, last, kind, cents):
    n = int((last + kind['fall'] * .5) * R); t = np.arange(n) / R; f = hz(note) * 2 ** (cents / 1200)
    wob = kind['vib'] * np.clip((t - .25) / .5, 0, 1) * np.sin(2 * np.pi * (kind['rate'] + rnd.uniform(-.4, .4)) * t + rnd.uniform(0, 6.28))
    drift = 2.0 * np.sin(2 * np.pi * rnd.uniform(.2, .6) * t + rnd.uniform(0, 6.28))
    scoop = -kind['scoop'] * np.exp(-t / .03)
    turn = 2 * np.pi * np.cumsum(f * 2 ** ((wob + drift + scoop) / 1200)) / R
    env = shape(n, kind['rise'], kind['fall']); out = np.zeros(n)
    for k in range(1, int(min(kind['top'], 9000 / f)) + 1):
        h = k * f
        body = k ** -kind['slope'] * (kind['floor'] + sum(g * np.exp(-((h - c) / w) ** 2) for c, w, g in kind['form']))
        # the high part of a tone comes in with loudness: this is what makes brass sound like brass
        out += body * env ** (1 + kind['bite'] * (k - 1) / 6) * np.sin(k * turn + (rnd.uniform(0, 6.28) if kind['free'] else 0))
    return out / 2.2

TRUMPET = dict(rise=.035, fall=.16, vib=7, rate=5.3, scoop=35, top=26, slope=.55, floor=.25, form=[(1250, 900, 1), (2600, 1300, .45)], bite=.9, free=False)
HORN = dict(rise=.05, fall=.25, vib=3, rate=4.8, scoop=30, top=18, slope=.85, floor=.2, form=[(420, 420, 1), (1000, 700, .4)], bite=1.1, free=False)
LOW = dict(rise=.045, fall=.25, vib=0, rate=4, scoop=25, top=24, slope=.75, floor=.25, form=[(380, 420, 1), (1100, 700, .35)], bite=1.2, free=False)
STRING = dict(rise=.09, fall=.35, vib=9, rate=5.6, scoop=0, top=22, slope=1, floor=.7, form=[(900, 900, .5), (2800, 1000, .3)], bite=.2, free=True)
BOW = dict(rise=.012, fall=.12, vib=0, rate=5, scoop=0, top=20, slope=1, floor=.7, form=[(900, 900, .5), (2800, 1000, .4)], bite=.2, free=True)
VOICE = dict(rise=.22, fall=.7, vib=14, rate=5.2, scoop=20, top=30, slope=.7, floor=.05, form=[(720, 160, 1), (1150, 180, .6), (2800, 350, .22)], bite=.1, free=True)

def group(kind, note, when, last, loud, pan, many, room, spread=5, wide=.15):
    for _ in range(many):
        put(player(note, last * E, kind, rnd.uniform(-spread, spread)), START + when * E + rnd.uniform(0, .014), np.clip(pan + rnd.uniform(-wide, wide), -1, 1), loud / many ** .5, room)

def timpani(note, when, loud, pan=.25):
    t = np.arange(int(1.9 * R)) / R; f = hz(note)
    s = sum(g * np.exp(-t / d) * np.sin(2 * np.pi * f * m * t * (1 + .012 * np.exp(-t / .05) / np.maximum(t, 1e-3) * 1e-3)) for m, g, d in [(1, 1, .75), (1.5, .55, .5), (1.99, .35, .38), (2.44, .2, .25), (2.9, .12, .2)])
    knock = rnd.standard_normal(len(t)) * np.exp(-t / .006); knock = np.convolve(knock, np.ones(24) / 24, 'same')
    put((s + knock * .8) * np.minimum(1, t / .002), START + when * E, pan, loud, .35)

def deep(when, loud):
    t = np.arange(int(2.6 * R)) / R
    turn = 2 * np.pi * np.cumsum(58 + 90 * np.exp(-t / .06)) / R
    skin = np.convolve(rnd.standard_normal(len(t)) * np.exp(-t / .02), np.ones(60) / 60, 'same')
    put((np.sin(turn) * np.exp(-t / .42) + .5 * np.sin(2 * turn) * np.exp(-t / .2) + skin * 1.2) * np.minimum(1, t / .003), START + when * E, 0, loud, .22)

# ---- the score. The low notes stay far apart, so nothing gets muddy
# D minor, B flat, F, C and again with G minor: [low note, horns, high voices]
BARS = [(38, [57, 62, 65], [65, 69, 74]), (34, [58, 62, 65], [65, 70, 74]), (41, [57, 60, 65], [65, 69, 72]), (36, [55, 60, 64], [67, 72, 76])]
AGAIN = BARS[:2] + [(43, [58, 62, 67], [67, 70, 74]), BARS[3]]
TUNE = [(0, 69, .9), (1, 74, .9), (2, 77, 5.7), (8, 65, .9), (9, 70, .9), (10, 74, 5.7), (16, 65, .9), (17, 72, .9), (18, 77, 5.7), (24, 67, .9), (25, 72, .9), (26, 76, 3.8), (30, 74, .9), (31, 72, .9),
        (32, 69, .9), (33, 74, .9), (34, 81, 5.7), (40, 70, .9), (41, 74, .9), (42, 77, 3.8), (46, 76, .9), (47, 74, .9), (48, 67, .9), (49, 74, .9), (50, 79, 5.7), (56, 67, .9), (57, 72, .9), (58, 76, 5.7)]
if PART == 'strings':
    for b, (bass, mid, high) in enumerate(BARS):
        group(STRING, bass + 12, b * 8, 7.8, .1, .3, 5, .4, 8, .2)
        for k, n in enumerate(mid): group(VOICE, n, b * 8, 7.8, .05, [-.35, .05, .4][k], 5, .8, 14, .3)
        notes = mid[1:] + high[1:]
        for n in range(16): group(BOW, notes[[0, 2, 1, 3][n % 4]], b * 8 + n / 2, .42, .075 * (1.2 if n % 4 == 0 else .8), -.4, 4, .3, 7, .3)
if PART == 'drums':
    for b, (bass, mid, high) in enumerate(BARS):
        group(LOW, bass + 12, b * 8, 7.5, .12, -.1, 3, .3)
        beats = [(0, .5), (3, .22), (4, .34), (6, .24)] + ([(6.5, .26), (7, .32), (7.5, .4)] if b == 3 else [(7, .2)])
        for when, loud in beats: timpani(bass + 12 if bass < 40 else bass, b * 8 + when, loud * .62)
        deep(b * 8, .34)
if PART == 'tune':
    for b, (bass, mid, high) in enumerate(BARS + AGAIN):
        for k, n in enumerate(mid): group(HORN, n, b * 8, 7.6, .05, -.55 + k * .15, 3, .5)
        for k, n in enumerate(high): group(VOICE, n, b * 8, 7.8, .035, [-.35, .05, .4][k], 5, .8, 14, .3)
    for when, note, last in TUNE:
        group(TRUMPET, note, when, last, .13, .22, 3, .45, 4, .12)
        group(HORN, note - 12, when, last, .1, -.3, 4, .5, 4, .15)
if PART == 'stones':
    for i, note in enumerate([62, 65, 67, 69, 72]):
        at = i * 1.8 / E
        group(TRUMPET, note + 12, at, 1.7, .1, .22, 3, .5, 4, .12)
        group(HORN, note, at, 2, .13, -.3, 4, .5, 4, .15)
        group(VOICE, note + 12, at, 2, .05, 0, 5, .8, 14, .4)
        timpani(note - 24, at, .4)
        deep(at, .3)
if PART == 'snap':                                 # C, then D major, wide open
    CHORDS = [(0, 2, 36, [55, 60, 64], [67, 72, 76]), (2, 6.6, 38, [57, 62, 66], [69, 74, 78])]
    CALL = [(0, 67, .9), (1, 72, .9), (2, 78, 6.2)]
    for i, (when, last, bass, mid, high) in enumerate(CHORDS):
        grow = [.85, 1][i]
        group(LOW, bass + 12, when, last - .35, .15 * grow, -.1, 3, .3)
        group(LOW, bass, when, last - .35, .13 * grow, .1, 2, .2)
        for k, n in enumerate(mid): group(HORN, n, when, last - .3, .055 * grow, -.55 + k * .15, 3, .5)
        for k, n in enumerate(high): group(STRING, n, when, last, .034 * grow, [-.6, -.2, .45][k], 6, .55, 9, .25)
        for k, n in enumerate(high): group(VOICE, n, when, last, .05 * grow, [-.35, .05, .4][k], 5, .8, 14, .3)
    for when, note, last in CALL:
        group(TRUMPET, note, when, last, .17, .22, 3, .45, 4, .12)
        group(HORN, note - 12, when, last, .1, -.3, 4, .5, 4, .15)
    for n in range(16):                                # short bows below the tune
        c = CHORDS[n >= 4]; notes = c[3][1:] + c[4][:2]
        group(BOW, notes[[0, 2, 1, 3][n % 4]], n / 2, .42, .05 * (1.15 if n % 4 == 0 else .8), -.45, 4, .3, 7, .3)
    for when, note, loud in [(0, 48, .45), (1, 43, .3), (1.5, 43, .4), (2, 38, .7), (5, 45, .16)]:
        timpani(note, when, loud * .62)
    for when, loud in [(0, .5), (2, .62)]: deep(when, loud)

# ---- the hall: the high part of the echo dies first, and the low part never enters it
def hall():
    n = int(2.6 * R); t = np.arange(n) / R; f = np.fft.rfftfreq(n, 1 / R); out = np.zeros(n)
    for low, high, d in [(220, 700, .62), (700, 2000, .5), (2000, 5000, .3), (5000, 9000, .16)]:
        band = np.fft.rfft(rnd.standard_normal(n)); band[(f < low) | (f >= high)] = 0
        out += np.fft.irfft(band, n) * np.exp(-t / d)
    out[:int(.022 * R)] = 0
    return out / np.sqrt((out ** 2).sum())
size = N if CIRCLE else 2 ** 20
mix = np.array([dry[s] + .75 * np.fft.irfft(np.fft.rfft(wet[s], size) * np.fft.rfft(hall(), size), size)[:N] for s in (0, 1)])
f = np.fft.rfftfreq(N, 1 / R)                      # for small speakers: less of the deepest and boxy sounds, more of the clear ones
g = np.maximum(f, 1)
tone = (1 - .35 * np.exp(-(np.log2(g / 290) / .7) ** 2)) * (1 - .35 / (1 + (g / 130) ** 4)) * (1 + .9 * np.exp(-(np.log2(g / 2400) / 1.1) ** 2)) * (1 + .4 / (1 + (5000 / g) ** 4)) / (1 + (42 / g) ** 6)
mix = np.fft.irfft(np.fft.rfft(mix, axis=1) * tone, N, axis=1)
if not CIRCLE:
    # loud places are turned down smoothly, nothing is cut off
    power = np.abs(mix).max(0); w = int(.012 * R); k = np.hanning(w); k /= k.sum()
    mix /= np.percentile(power, 99.5); power = np.abs(mix).max(0)
    peak = np.array([power[max(0, i - w):i + w].max() for i in range(0, N, 64)]).repeat(64)[:N]
    mix *= np.convolve(np.minimum(1, .9 / np.maximum(peak, 1e-6)), k, 'same')
    mix *= np.clip(((N - np.arange(N)) / R) / .8, 0, 1)
    mix *= min(1, .92 / np.abs(mix).max())
else:
    mix = np.tanh(mix / {'strings': .38, 'drums': 1, 'tune': .55}[PART]) * .8
    mix = np.concatenate([mix, mix[:, :R // 4]], axis=1)      # a little more than one round, so the loop has no seam
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '2', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '160k' if PART == 'snap' else '112k', f'{FOLDER}/{PART}.mp3'], input=mix.T.astype('<f4').tobytes(), check=True)
half = R // 2; print(PART, 'peak %.2f' % np.abs(mix).max(), 'loudness', ' '.join('%.2f' % np.sqrt((mix[:, i:i + half] ** 2).mean()) for i in range(0, N - half, half)))
