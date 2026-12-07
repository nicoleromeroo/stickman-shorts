"""sound3d: synthesized music + SFX for the 3D cartoon shorts (no downloaded audio, so no copyright claims).
Usage in a video's audio.py:
    import sys; sys.path.insert(0, "engine3d"); from sound3d import *
    D = Dur("work/<dir>/timing.json")            # duration from timing.py
    music = score(D, preset="sly", seed=7, stop=F(1099))   # stop = frame/30 where the music cuts for the twist (None = no stop)
    sfx = blank(D); cue(sfx, F(124), thunk(), 0.9) ...
    write("work/<dir>/music.wav", norm(music)); write("work/<dir>/sfx.wav", norm(sfx))
Presets (v2, 7 Dec — each one a different band, see PRESETS / MUSIC_FOR): sly (swing walking pizz bass + clarinet), mystery (music box + theremin + heartbeat),
upbeat (marimba + claps + glockenspiel), chip (fast 8-bit arps), cozy (swung Rhodes + brushes), tense (phrygian string ostinato + taiko),
hype (trap 808 + hi-hat rolls), dreamy (lydian bells, no drums), festive (sleigh bells + oom-pah), epic (taiko + brass + strings),
quirky (woodblocks + whole-tone marimba), lofi (dusty swung beat + Rhodes + vinyl crackle), spooky (3/4 waltz, music box + theremin),
synthwave (80s saw arps + gated snare), heroic (fanfare brass + driving strings + snare rolls), funky (slap bass + organ stabs)."""
import numpy as np, json, wave
SR = 48000
rng = np.random.default_rng(7)
F = lambda f: f / 30.0
def Dur(meta): return json.load(open(meta))["duration"]
def blank(dur): return np.zeros(int(round(dur * SR)))
def norm(x, peak=0.8): return x / max(1e-9, np.abs(x).max()) * peak
def cue(buf, t, x, g=1.0): place(buf, t, x, g)
def write(name, x):
    x = np.clip(x, -1, 1); w = wave.open(name, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x * 32767).astype(np.int16).tobytes()); w.close()
def env(n, a=0.005, d=0.2):
    t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)
def place(buf, t, x, g=1.0):
    i = int(t * SR)
    if i >= len(buf): return
    x = x[: len(buf) - i]; buf[i : i + len(x)] += g * x
def lp(x, k=0.1):  # one-pole low-pass (slow; prefer lpf)
    y = np.empty_like(x); s = 0.0
    for i in range(len(x)): s += k * (x[i] - s); y[i] = s
    return y
def lpf(x, cut):  # fast FFT low-pass
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[f > cut] *= np.exp(-(f[f > cut] - cut) / (cut * 0.3)); return np.fft.irfft(X, len(x))
def hpf(x, cut):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[f < cut] *= (f[f < cut] / cut) ** 2; return np.fft.irfft(X, len(x))
noise = lambda s: rng.standard_normal(int(s * SR))
tt = lambda s: np.arange(int(s * SR)) / SR
nf = lambda m: 440 * 2 ** ((m - 69) / 12)

# ---------------- instruments ----------------
def pluck(freq, s=0.35, bright=0.5):  # Karplus-Strong pizzicato
    n = int(s * SR); p = max(2, int(SR / freq)); buf = rng.uniform(-1, 1, p); out = np.empty(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = 0.5 * (buf[i % p] + buf[(i + 1) % p]) * (0.993 + 0.006 * bright)
    return out * env(n, 0.002, s * 0.5)
def kick(): t = tt(0.25); return np.sin(2 * np.pi * (50 + 90 * np.exp(-t * 30)) * t) * np.exp(-t * 14)
def snare(): n = noise(0.18); return hpf(n, 1500) * env(len(n), 0.001, 0.05) * 0.5 + np.sin(2 * np.pi * 190 * tt(0.18)) * env(len(n), 0.001, 0.04) * 0.4
def brass(freq, s):  # soft saw pad, filtered
    t = tt(s); x = sum(np.sin(2 * np.pi * freq * k * t + k) / k for k in range(1, 7))
    a = np.minimum(1, t / 0.06) * np.minimum(1, (s - t) / 0.12); return lpf(x * a, 1800) * 0.35
def clar(freq, s):  # tiptoe lead: odd harmonics
    t = tt(s); vib = 1 + 0.004 * np.sin(2 * np.pi * 5.5 * t) * np.minimum(1, t / 0.2)
    x = sum(np.sin(2 * np.pi * freq * k * t * vib) / k for k in (1, 3, 5, 7))
    return x * np.minimum(1, t / 0.03) * np.minimum(1, np.maximum(0, s - t) / 0.06) * 0.3

def whoosh(s=0.6, up=True):
    n = noise(s); t = tt(s); x = lpf(n, 2500) * np.sin(np.pi * t / s) ** 2; return hpf(x, 200)
def ting(freq=1760, s=1.0):
    t = tt(s); return (np.sin(2 * np.pi * freq * t) + 0.4 * np.sin(2 * np.pi * freq * 2.76 * t) + 0.2 * np.sin(2 * np.pi * freq * 5.4 * t)) * env(len(t), 0.001, 0.25)
def thunk(f0=90, s=0.5):
    t = tt(s); return np.sin(2 * np.pi * (f0 + 60 * np.exp(-t * 25)) * t) * np.exp(-t * 9) + lpf(noise(s), 900) * env(len(t), 0.001, 0.05)
def creak(s=0.8, f=180):
    t = tt(s); fr = f * (1 + 0.25 * np.sin(2 * np.pi * 1.3 * t)); ph = np.cumsum(fr) / SR
    x = np.sign(np.sin(2 * np.pi * ph)) * (rng.random(len(t)) < 0.35); return lpf(x.astype(float), 1500) * np.sin(np.pi * t / s) * 0.7
def rustle(s=1.2):
    n = noise(s); return hpf(n, 2500) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 7 * tt(s)))) * np.sin(np.pi * tt(s) / s) * 0.5
def pop(): t = tt(0.12); return np.sin(2 * np.pi * (300 + 900 * np.exp(-t * 40)) * t) * env(len(t), 0.001, 0.03)
def shh(s=0.7): return hpf(noise(s), 3500) * np.sin(np.pi * tt(s) / s) ** 2 * 0.6
def step(): return lpf(noise(0.08), 1200) * env(int(0.08 * SR), 0.001, 0.02)
def chuff(): return lpf(noise(0.22), 1800) * env(int(0.22 * SR), 0.005, 0.07)
def whistle(s=1.1):
    t = tt(s); a = np.minimum(1, t / 0.08) * np.minimum(1, (s - t) / 0.2)
    return (np.sin(2 * np.pi * 740 * t) + np.sin(2 * np.pi * 932 * t) + 0.5 * np.sin(2 * np.pi * 1110 * t)) * a * 0.3 + hpf(noise(s), 3000) * a * 0.05
def slide_down(s=0.7):
    t = tt(s); ph = np.cumsum(900 * np.exp(-t * 2.2)) / SR; return np.sin(2 * np.pi * ph) * np.minimum(1, t / 0.03) * np.minimum(1, (s - t) / 0.1) * 0.5
def scrape(s=0.6): return lpf(hpf(noise(s), 600), 3000) * np.sin(np.pi * tt(s) / s) * 0.5
def ding_cash():
    return ting(2093, 1.0) * 0.7 + ting(2637, 1.0) * 0.5


# ======================= MUSIC (v2, Nicole 7 Dec: "the music is always the same") =======================
# Every preset is its own little band: own instruments, own drum groove, own scale, tempo, swing, bass style,
# chord style and a catchy repeating motif. Old preset names still work. Only synthesized sound (no copyright claims).

# ---------- drums / percussion ----------
def kick(): t = tt(0.25); return np.sin(2 * np.pi * (50 + 90 * np.exp(-t * 30)) * t) * np.exp(-t * 14)
def snare(): n = noise(0.18); return hpf(n, 1500) * env(len(n), 0.001, 0.05) * 0.5 + np.sin(2 * np.pi * 190 * tt(0.18)) * env(len(n), 0.001, 0.04) * 0.4
def clap():
    n = hpf(lpf(noise(0.25), 5000), 900); e = np.zeros(len(n))
    for k, d in enumerate((0, 0.011, 0.022)):
        i = int(d * SR); e[i:] += env(len(n) - i, 0.0005, 0.012 if k < 2 else 0.07)
    return n * e * 0.6
def hat(open_=False): n = noise(0.3 if open_ else 0.05); return hpf(n, 7000) * env(len(n), 0.0005, 0.09 if open_ else 0.012) * 0.45
def shaker(): n = noise(0.08); return hpf(n, 5000) * np.sin(np.pi * tt(0.08) / 0.08) ** 2 * 0.3
def brush(): n = noise(0.22); return lpf(hpf(n, 2500), 9000) * np.sin(np.pi * tt(0.22) / 0.22) * 0.35
def rim(): t = tt(0.05); return (np.sin(2 * np.pi * 1700 * t) + hpf(noise(0.05), 3000) * 0.5) * np.exp(-t * 120) * 0.5
def tick(): return hpf(noise(0.03), 5000) * env(int(0.03 * SR), 0.001, 0.01)
def jingle():  # sleigh-bell shake
    t = tt(0.16); x = sum(np.sin(2 * np.pi * f * t + i) for i, f in enumerate((5200, 6650, 7900, 9300))) * 0.25
    return (x * (0.6 + 0.4 * rng.random(len(t))) + hpf(noise(0.16), 6000) * 0.5) * env(len(t), 0.004, 0.05)
def taiko(): t = tt(0.6); return lpf(np.sin(2 * np.pi * (62 + 40 * np.exp(-t * 18)) * t) * np.exp(-t * 5) + noise(0.6) * env(len(t), 0.001, 0.03) * 0.4, 900)
def wood(f=1050): t = tt(0.09); return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.7 * t)) * np.exp(-t * 60)
def heart(): return lpf(kick(), 200) * 0.9
def chiphit(): n = np.sign(noise(0.08)); return n * env(len(n), 0.001, 0.025) * 0.3
def gated_snare(): n = noise(0.35); return (hpf(n, 900) * 0.6 + np.sin(2 * np.pi * 180 * tt(0.35)) * 0.3) * (tt(0.35) < 0.22) * np.exp(-tt(0.35) * 4) * 0.8
DRUMS = dict(k=kick, s=snare, c=clap, h=hat, H=lambda: hat(True), z=shaker, b=brush, r=rim, t=tick, j=jingle,
             T=taiko, w=lambda: wood(1050), W=lambda: wood(760), e=heart, n=chiphit, g=gated_snare)

# ---------- pitched instruments ----------
def square(freq, s, duty=0.5):
    t = tt(s); ph = (freq * t) % 1; x = np.where(ph < duty, 0.25, -0.25)
    return lpf(x * np.minimum(1, t / 0.005) * np.exp(-t / max(0.08, s * 0.6)), 6000)
def triangle(freq, s): t = tt(s); x = 2 * np.abs(2 * ((freq * t) % 1) - 1) - 1; return x * np.minimum(1, t / 0.004) * np.minimum(1, np.maximum(0, s - t) / 0.02) * 0.5
def bell(freq, s): return ting(freq, s) * 0.5
def musicbox(freq, s): t = tt(max(s, 0.9)); return (np.sin(2 * np.pi * freq * t) + 0.25 * np.sin(2 * np.pi * freq * 3.01 * t) * np.exp(-t * 6)) * env(len(t), 0.001, 0.35) * 0.5
def marimba(freq, s):
    t = tt(min(max(s, 0.25), 0.6)); return (np.sin(2 * np.pi * freq * t) * np.exp(-t * 9) + 0.35 * np.sin(2 * np.pi * freq * 3.93 * t) * np.exp(-t * 30)) * np.minimum(1, t / 0.002) * 0.6
def rhodes(freq, s):
    t = tt(max(s, 0.4)); I = 1.6 * np.exp(-t * 4)
    x = np.sin(2 * np.pi * freq * t + I * np.sin(2 * np.pi * freq * t)) + 0.15 * np.sin(2 * np.pi * freq * 7 * t) * np.exp(-t * 25)
    return x * np.minimum(1, t / 0.004) * np.exp(-t / 0.9) * np.minimum(1, np.maximum(0, s + 0.2 - t) / 0.15) * 0.45
def saw(freq, s, cut=2600, detune=0.006, decay=None):
    t = tt(s); kmax = max(1, int(min(cut * 2, 9000) / freq)); x = 0
    for d in (1 - detune, 1 + detune):
        x = x + sum(np.sin(2 * np.pi * freq * d * k * t + k * d) / k for k in range(1, kmax + 1))
    a = np.minimum(1, t / 0.01) * np.minimum(1, np.maximum(0, s - t) / 0.05)
    if decay: a = a * np.exp(-t / decay)
    return lpf(x * a, cut) * 0.18
def strings(freq, s): return saw(freq, s, 1800, 0.004, decay=0.18) * 1.4   # staccato string section
def sub(freq, s, glide=None):
    t = tt(s); f = freq if glide is None else freq + (glide - freq) * np.exp(-t * 18)
    x = np.tanh(1.6 * np.sin(2 * np.pi * np.cumsum(np.full(len(t), 1.0) * f) / SR)) if np.ndim(f) else np.tanh(1.6 * np.sin(2 * np.pi * f * t))
    return x * np.minimum(1, t / 0.005) * np.minimum(1, np.maximum(0, s - t) / 0.04) * 0.6
def slap(freq, s): return pluck(freq, min(s, 0.35), 0.95) * 1.1 + np.sin(2 * np.pi * freq * 2 * tt(min(s, 0.35))) * env(int(min(s, 0.35) * SR), 0.001, 0.03) * 0.4
def theremin(freq, s):
    t = tt(s); vib = 1 + 0.012 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t / 0.25)
    return np.sin(2 * np.pi * np.cumsum(freq * vib) / SR) * np.minimum(1, t / 0.08) * np.minimum(1, np.maximum(0, s - t) / 0.12) * 0.35
def organ(freq, s):
    t = tt(s); x = sum(a * np.sin(2 * np.pi * freq * m * t) for m, a in ((0.5, 0.5), (1, 1), (2, 0.5), (3, 0.25)))
    return x * np.minimum(1, t / 0.01) * np.minimum(1, np.maximum(0, s - t) / 0.03) * 0.22
def brass_hit(freq, s): return brass(freq, min(s, 0.45)) * 1.5
INSTR = dict(pluck=lambda f, s: pluck(f, max(s, 0.2), 0.8), clar=clar, square=square, triangle=triangle, bell=bell,
             musicbox=musicbox, marimba=marimba, rhodes=rhodes, saw=saw, strings=strings, brass=brass, brasshit=brass_hit,
             sub=sub, slap=slap, theremin=theremin, organ=organ, glock=lambda f, s: ting(f, 0.8) * 0.45, pizz=lambda f, s: pluck(f, 0.3, 0.3))

# ---------- scales ----------
SC = dict(major=[0, 2, 4, 5, 7, 9, 11], minor=[0, 2, 3, 5, 7, 8, 10], dorian=[0, 2, 3, 5, 7, 9, 10], phrygian=[0, 1, 3, 5, 7, 8, 10],
          harm=[0, 2, 3, 5, 7, 8, 11], lydian=[0, 2, 4, 6, 7, 9, 11], mixo=[0, 2, 4, 5, 7, 9, 10],
          pent=[0, 2, 4, 7, 9], mpent=[0, 3, 5, 7, 10], blues=[0, 3, 5, 6, 7, 10], whole=[0, 2, 4, 6, 8, 10])

def soft_pad(freq, s):  # three detuned soft voices, slow swell, gentle fade: a warm string-like bed
    t = tt(s); a = np.minimum(1, t / 0.6) * np.minimum(1, np.maximum(0, s - t) / 0.8)
    x = sum(np.sin(2 * np.pi * freq * d * t + k) + 0.25 * np.sin(4 * np.pi * freq * d * t + k) for k, d in enumerate((0.9975, 1.0, 1.0025)))
    return x * a * (1 + 0.08 * np.sin(2 * np.pi * 0.3 * t)) / 3
_IR = {}
def reverb_ir(s=2.4, decay=0.75):  # diffuse room tail, darker as it decays
    if s in _IR: return _IR[s]
    r = np.random.default_rng(99); t = tt(s); n = r.standard_normal(len(t)) * np.exp(-t / decay * 3)
    ir = lpf(n, 3500) * 0.5 + lpf(n, 1200) * 0.5; ir[: int(0.025 * SR)] = 0; ir /= np.sqrt((ir ** 2).sum())
    _IR[s] = ir; return ir
def reverb(x, wet=0.35):
    from scipy.signal import fftconvolve
    y = fftconvolve(x, reverb_ir())[: len(x)]
    y *= np.sqrt((x ** 2).mean() + 1e-12) / np.sqrt((y ** 2).mean() + 1e-12)
    return (1 - wet) * x + wet * y

# ---------- presets: each is a different band ----------
# steps = grid steps per bar (16 = 4/4 in 16ths, 12 = 3/4 in 16ths); drums = {drum key: grid}; 'x' loud, 'o' soft.
# bass: root | octave | walk | sustain | 808 | oompah | none. chords: pad | stab:<grid> | arp | comp | waltz | none.
# lead_on: per bar in a 4-bar cycle which bars carry the motif. pad = warm bed amount, verb = reverb wet, cut = low-pass.
PRESETS = {
 "sly":     dict(bpm=104, swing=0.18, steps=16, scale="dorian", mel="blues", prog=[[0, 3, 0, 4], [0, 5, 3, 4]],
                 drums=dict(b="....x.......x...", r="..o.....o..o....", k="x.......x......."), bass="walk", bass_i="pizz",
                 chords="stab:..x.......x.....", chord_i="pizz", lead="clar", lead_on="0111", rhythm="xx.x..x.x..x....", pad=0.0, verb=0.25, cut=5000),
 "mystery": dict(bpm=76, swing=0.0, steps=16, scale="harm", mel="harm", prog=[[0, 5, 3, 4], [0, 3, 5, 4]],
                 drums=dict(t="x.x.x.x.x.x.x.x.", e="x..x............"), bass="sustain", bass_i="sub",
                 chords="arp", chord_i="musicbox", lead="theremin", lead_on="0101", rhythm="x.......x...x...", pad=0.6, verb=0.5, cut=4500),
 "upbeat":  dict(bpm=122, swing=0.0, steps=16, scale="major", mel="pent", prog=[[0, 4, 5, 3], [0, 5, 3, 4], [3, 4, 0, 0]],
                 drums=dict(k="x...x...x...x...", c="....x.......x...", h="..x...x...x...x."), bass="octave", bass_i="pluck",
                 chords="stab:..x...x...x...x.", chord_i="marimba", lead="glock", lead_on="0111", rhythm="x.x.x...x.x.x.x.", pad=0.0, verb=0.25, cut=7000),
 "chip":    dict(bpm=150, swing=0.0, steps=16, scale="major", mel="major", prog=[[0, 5, 3, 4], [0, 3, 4, 0]],
                 drums=dict(k="x.......x.......", n="....x.......x...", h="x.x.x.x.x.x.x.x."), bass="octave", bass_i="triangle",
                 chords="arp", chord_i="square", lead="square", lead_on="1111", rhythm="x.xxx.x.x.xxx.x.", pad=0.0, verb=0.12, cut=8000),
 "cozy":    dict(bpm=78, swing=0.22, steps=16, scale="major", mel="pent", prog=[[0, 5, 3, 4], [3, 4, 2, 5], [0, 2, 3, 4]],
                 drums=dict(k="x.........x.....", b="....x.......x...", z="..o...o...o...o."), bass="root", bass_i="sub",
                 chords="comp", chord_i="rhodes", lead="rhodes", lead_on="0110", rhythm="x...x.x.....x...", pad=0.25, verb=0.35, cut=4200),
 "tense":   dict(bpm=112, swing=0.0, steps=16, scale="phrygian", mel="phrygian", prog=[[0, 1, 0, 6], [0, 0, 1, 0]],
                 drums=dict(e="x.......x.......", t="x.x.x.x.x.x.x.x.", h="....x.......x..."), bass="sustain", bass_i="sub",
                 chords="ost16", chord_i="pluck", lead="theremin", lead_on="0001", rhythm="x.......x.......", pad=0.0, verb=0.2, cut=6000),
 "hype":    dict(bpm=140, swing=0.0, steps=16, scale="minor", mel="mpent", prog=[[0, 5, 6, 4], [0, 0, 5, 6]],
                 drums=dict(k="x......x..x.....", c="........x.......", h="x.x.x.xxx.x.xxxx"), bass="808", bass_i="sub",
                 chords="pad", chord_i="saw", lead="saw", lead_on="0011", rhythm="x..x..x...x.x...", pad=0.0, verb=0.2, cut=5000),
 "dreamy":  dict(bpm=72, swing=0.0, steps=16, scale="lydian", mel="lydian", prog=[[0, 1, 0, 4], [0, 4, 5, 1]],
                 drums=dict(), bass="sustain", bass_i="sub",
                 chords="arp8", chord_i="bell", lead="bell", lead_on="0101", rhythm="x.....x.....x...", pad=0.9, verb=0.6, cut=5000),
 "festive": dict(bpm=112, swing=0.2, steps=16, scale="major", mel="major", prog=[[0, 3, 4, 0], [0, 5, 1, 4]],
                 drums=dict(j="x.x.x.x.x.x.x.x.", k="x.......x.......", b="....x.......x..."), bass="oompah", bass_i="pizz",
                 chords="stab:....x.......x...", chord_i="rhodes", lead="glock", lead_on="0111", rhythm="x.x.x...x...x...", pad=0.2, verb=0.35, cut=7000),
 "epic":    dict(bpm=88, swing=0.0, steps=16, scale="minor", mel="minor", prog=[[0, 5, 2, 6], [0, 3, 5, 4]],
                 drums=dict(T="x.....x...x.....", k="x.......x......."), bass="sustain", bass_i="brass",
                 chords="ost", chord_i="strings", lead="brass", lead_on="0101", rhythm="x.....x.x.......", pad=0.5, verb=0.45, cut=4000),
 "quirky":  dict(bpm=118, swing=0.1, steps=16, scale="major", mel="whole", prog=[[0, 3, 0, 4], [0, 1, 4, 0]],
                 drums=dict(w="x...x...x...x...", W="..x.....o.x....."), bass="oompah", bass_i="pizz",
                 chords="none", chord_i="marimba", lead="marimba", lead_on="1111", rhythm="x.x.xx..x.x.x...", pad=0.0, verb=0.2, cut=7000),
 # new presets (7 Dec)
 "lofi":    dict(bpm=76, swing=0.28, steps=16, scale="dorian", mel="mpent", prog=[[0, 3, 6, 2], [0, 5, 3, 4]],
                 drums=dict(k="x.......x.x.....", s="....x.......x...", h="x.x.x.x.x.x.x.x."), bass="root", bass_i="sub",
                 chords="pad", chord_i="rhodes", lead="rhodes", lead_on="0010", rhythm="x.....x...x.....", pad=0.0, verb=0.25, cut=3200, crackle=True),
 "spooky":  dict(bpm=96, swing=0.0, steps=12, scale="harm", mel="harm", prog=[[0, 3, 0, 4], [0, 5, 3, 4]],
                 drums=dict(k="x...........", t="....x...x..."), bass="root", bass_i="pizz",
                 chords="waltz", chord_i="musicbox", lead="theremin", lead_on="0110", rhythm="x...x.......", pad=0.3, verb=0.5, cut=5000),
 "synthwave":dict(bpm=100, swing=0.0, steps=16, scale="minor", mel="minor", prog=[[0, 5, 2, 6], [0, 6, 5, 6]],
                 drums=dict(k="x...x...x...x...", g="....x.......x...", h="..x...x...x...x."), bass="octave", bass_i="saw",
                 chords="arp", chord_i="saw", lead="square", lead_on="0011", rhythm="x...x.x.x.......", pad=0.35, verb=0.4, cut=4500),
 "heroic":  dict(bpm=124, swing=0.0, steps=16, scale="mixo", mel="major", prog=[[0, 6, 3, 0], [0, 4, 6, 4]],
                 drums=dict(T="x.......x.......", s="....x.......x.xx", k="x..x..x.x..x..x."), bass="octave", bass_i="strings",
                 chords="ost", chord_i="strings", lead="brass", lead_on="0111", rhythm="x.....x.x...x...", pad=0.3, verb=0.4, cut=4500),
 "funky":   dict(bpm=108, swing=0.12, steps=16, scale="dorian", mel="blues", prog=[[0, 0, 3, 3], [0, 3, 0, 4]],
                 drums=dict(k="x..x..x...x..x..", c="....x.......x...", h="xoxoxoxoxoxoxoxo"), bass="funk", bass_i="slap",
                 chords="stab:..x..x.x..x..x..", chord_i="organ", lead="clar", lead_on="0010", rhythm="x..x.x......x...", pad=0.0, verb=0.2, cut=6000),
}
PRESETS["chiptune"] = PRESETS["chip"]
MUSIC_FOR = """
 Christmas, winter, snow, holidays ............ festive
 history, empires, ships, expeditions .......... epic (or heroic for triumphs)
 superheroes, movies, sport, big wins .......... heroic
 inventions, lucky accidents, funny animals .... quirky (or upbeat)
 con artists, heists, sneaky plans, weird laws . sly
 money, deals, shopping, dance, music trends ... funky
 unexplained, eerie places, medical mysteries .. mystery
 creepy legends, ghosts, horror-ish ............ spooky
 disasters, chases, countdowns, danger ......... tense
 games, internet, apps, AI, records ............ chip, hype or synthwave (80s/retro tech: synthwave)
 heart-warming animals, friendship, family ..... cozy
 study, late night, sleep, chill science ....... lofi
 space, ocean, nature awe, dreams .............. dreamy
"""

def _crackle(dur, r):
    x = np.zeros(int(dur * SR)); idx = r.integers(0, len(x), int(dur * 14))
    x[idx] = r.uniform(-1, 1, len(idx)); return lpf(x, 5000) * 0.5 + lpf(r.standard_normal(len(x)), 900) * 0.02

def score(dur, preset="sly", seed=1, stop=None, drone_after_stop=True, warm=True):
    if preset not in PRESETS: raise ValueError(f"unknown preset {preset!r}; use one of {sorted(PRESETS)}")
    P = PRESETS[preset]; r = np.random.default_rng(seed); out = blank(dur)
    bpm = P["bpm"] * (1 + r.uniform(-0.04, 0.04)); steps = P["steps"]; st = 60 / bpm / 4   # one 16th
    bar = st * steps; swing = P["swing"]
    root = 43 + int(r.integers(0, 9))                     # G2..D#3: key changes per seed
    sc = SC[P["scale"]]; ms = SC[P["mel"]]
    prog = P["prog"][int(r.integers(0, len(P["prog"])))]
    STOP = dur if stop is None else stop - 0.05
    def deg(d, o=0):  # scale degree -> midi offset (chords stacked in the main scale)
        return sc[d % len(sc)] + 12 * (d // len(sc)) + o
    def triad(c): return [deg(c), deg(c + 2), deg(c + 4)]
    def T(b, s):  # time of step s in bar b (with swing on odd 16ths)
        return 0.08 + b * bar + s * st + (swing * st if s % 2 == 1 else 0)
    cache = {}
    def I(name, m, s):
        k = (name, m, round(s, 3))
        if k not in cache: cache[k] = INSTR[name](nf(m), s)
        return cache[k]
    dcache = {k: f() for k, f in DRUMS.items() if k in P["drums"]}
    # catchy motif: one rhythm, notes picked once per seed, re-shaped to each chord
    rhythm = P["rhythm"]; nslots = [i for i, c in enumerate(rhythm) if c == "x"]
    walk_ = [0]
    for _ in range(len(nslots) - 1): walk_.append(int(np.clip(walk_[-1] + r.choice([-2, -1, 1, 1, 2, 0, 3]), -3, 7)))
    variant = int(r.integers(1, 3))
    def mel_note(i, c, v):
        k = walk_[i] + (v if i >= len(walk_) // 2 else 0)
        base = sc[c % len(sc)]                          # sit the motif on the chord root
        return root + 24 + base + ms[k % len(ms)] + 12 * (k // len(ms)) - (12 if base > 7 else 0)
    chords = []
    nbars = int(np.ceil(STOP / bar)) + 1
    for b in range(nbars):
        c = prog[b % len(prog)]; tri = triad(c); t_bar = T(b, 0)
        if t_bar >= STOP: break
        chords.append((t_bar, root + deg(c)))
        intro = b == 0
        # drums (bar 0 = drums thin so the hook is clean)
        for key, grid in P["drums"].items():
            for s, ch in enumerate(grid[:steps]):
                if ch in "xo" and (not intro or key in "kTejt"):
                    place(out, T(b, s), dcache[key], (0.5 if ch == "x" else 0.25) * (1.2 if key in "kTe" else 1.0))
        # bass
        bi, bs = P["bass_i"], P["bass"]; R = root + deg(c) - (12 if deg(c) > 7 else 0)
        if bs == "root":
            for s in (0, steps // 2 + 2 if steps == 16 else 6): place(out, T(b, s), I(bi, R, st * 5), 0.55)
        elif bs == "octave":
            for s in range(0, steps, 2): place(out, T(b, s), I(bi, R + (12 if (s // 2) % 2 else 0), st * 1.8), 0.45)
        elif bs == "walk":
            nxt = root + deg(prog[(b + 1) % len(prog)]); nxt -= 12 if nxt - root > 7 else 0
            for q, m in enumerate([R, R + tri[1] - tri[0], R + 7, nxt + (1 if r.random() < 0.5 else -1)]): place(out, T(b, q * 4), I(bi, m, st * 3.5), 0.55)
        elif bs == "sustain":
            place(out, T(b, 0), I(bi, R, bar * 1.02), 0.5)
        elif bs == "808":
            for s, ch in enumerate(P["drums"].get("k", "x" + "." * 15)):
                if ch == "x": place(out, T(b, s), sub(nf(R), st * 3.5, glide=nf(R + 12) if s and r.random() < 0.3 else None), 0.7)
        elif bs == "oompah":
            q = steps // 4
            for k in range(0, 4 if steps == 16 else 3): place(out, T(b, k * q), I(bi, R + (0 if k % 2 == 0 else 7), st * 2.5), 0.5 if k % 2 == 0 else 0.35)
        elif bs == "funk":
            for s, m in ((0, R), (3, R + 12), (6, R), (7, R + 10), (10, R + 7), (13, R + 12)): place(out, T(b, s), I(bi, m, st * 1.5), 0.5)
        # chords
        ci, cs = P["chord_i"], P["chords"]; C = [root + 12 + x for x in tri]
        if cs == "pad":
            for m in C: place(out, T(b, 0), I(ci, m, bar), 0.22)
        elif cs.startswith("stab:"):
            for s, ch in enumerate(cs[5:][:steps]):
                if ch == "x":
                    for m in C: place(out, T(b, s), I(ci, m, st * 1.6), 0.2)
        elif cs == "comp":
            for s in (0, 6, 10):
                for m in C + [C[0] + 11 if P["scale"] != "minor" else C[0] + 10]: place(out, T(b, s), I(ci, m, st * 3), 0.16)
        elif cs in ("arp", "arp8"):
            seq = C + [C[0] + 12, C[1] + 12, C[2], C[1]] if cs == "arp" else C + [C[0] + 12]
            stepw = 1 if cs == "arp" else 2
            for k, s in enumerate(range(0, steps, stepw)): place(out, T(b, s), I(ci, seq[k % len(seq)] + 12, st * 1.5), 0.2)
        elif cs == "ost":  # driving 8th ostinato on the root, accents on the beat
            for s in range(0, steps, 2): place(out, T(b, s), I(ci, C[0] - 12 + (7 if s in (6, 14) else 0), st * 1.6), 0.32 if s % 4 == 0 else 0.22)
        elif cs == "ost16":  # nervous 16th pulse high up, the second half of each bar climbs a semitone
            for s in range(steps): place(out, T(b, s), I(ci, C[0] + 12 + (1 if s >= steps // 2 and b % 2 else 0), st * 0.9), 0.26 if s % 4 == 0 else 0.16)
        elif cs == "waltz":
            for s in (4, 8):
                for m in C: place(out, T(b, s), I(ci, m + 12, st * 3), 0.18)
        # lead motif
        if not intro and P["lead_on"][b % 4] == "1":
            v = 0 if b % 8 < 4 else variant
            for i, s in enumerate(nslots):
                ln = st * ((nslots[i + 1] - s) if i + 1 < len(nslots) else steps - s) * 0.95
                place(out, T(b, s), I(P["lead"], mel_note(i, c, v), ln), 0.42)
    if P.get("crackle"): out += _crackle(dur, r) * np.abs(out).max() * 0.25
    if warm:  # Nicole 2 Dec: not dry. Per preset: soft highs, a held chord bed only where it suits, room reverb.
        out = lpf(out, P["cut"])
        if P["pad"] > 0:
            pad = np.zeros_like(out); minor = 3 in sc[:3]
            for t, m in chords:
                if t >= STOP: break
                for iv in (0, 3 if minor else 4, 7):
                    place(pad, t, soft_pad(nf(m + 12 + iv), min(bar * 1.25, STOP - t + 0.6)), 0.5)
            pad = lpf(pad, 2200)
            rx, rp = np.sqrt((out ** 2).mean() + 1e-12), np.sqrt((pad ** 2).mean() + 1e-12)
            out = out + pad * (P["pad"] * 0.6 * rx / rp)
        out = reverb(out, P["verb"])
    if stop is not None:
        i = int(STOP * SR); out[i:] = 0; out[max(0, i - 2880):i] *= np.linspace(1, 0, min(2880, i))
        if drone_after_stop and dur - stop > 0.8:
            place(out, stop, np.sin(2 * np.pi * 55 * tt(2.5)) * env(int(2.5 * SR), 0.003, 0.9) + lpf(noise(2.5), 400) * env(int(2.5 * SR), 0.002, 0.25) * 0.6, 0.9)
            dl = dur - stop - 0.3; t = tt(dl)
            dr = (np.sin(2 * np.pi * 55 * t) + 0.5 * np.sin(2 * np.pi * 82.4 * t)) * np.minimum(1, t / 0.8) * np.minimum(1, (dl - t) / 1.0) * 0.35
            place(out, stop + 0.3, lpf(dr, 900), 1.0)
    return out

# ======================= real music from music_library/ (Nicole, 7 Dec) =======================
# music_library/<preset>/*.mp3 are real recorded tracks (Kevin MacLeod / incompetech.com, CC BY 4.0, fetched by the
# "Fetch music library" Action). pick_music() prefers them; with no track for that mood it falls back to score().
import glob as _glob, os as _os, subprocess as _sp
LIB = "music_library"
def _recent_tracks(n=12, skip=None):
    out = []
    for f in sorted(_glob.glob("work/20*/music_credit.txt")):
        if skip and _os.path.normpath(_os.path.dirname(f)) == _os.path.normpath(skip): continue
        out.append(open(f).read().split("\n")[0])
    return out[-n:]
def _load_mp3(path):
    raw = _sp.check_output(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"])
    return np.frombuffer(raw, np.float32).astype(np.float64)
def pick_music(dur, preset, seed=1, stop=None, workdir=None, drone_after_stop=True):
    """Returns the music stem. Uses a real track for this mood when one exists (and writes workdir/music_credit.txt,
    which tools/add_credit.py puts into the description), else the synthesized score()."""
    cred = json.load(open(f"{LIB}/credits.json")) if _os.path.exists(f"{LIB}/credits.json") else {}
    files = sorted(f for f in _glob.glob(f"{LIB}/{preset}/*.mp3") if f in cred)
    if not files:
        print(f"pick_music: no library track for '{preset}', using synthesized score")
        if workdir and _os.path.exists(f"{workdir}/music_credit.txt"): _os.remove(f"{workdir}/music_credit.txt")
        return score(dur, preset, seed, stop, drone_after_stop)
    recent = _recent_tracks(skip=workdir)
    fresh = [f for f in files if cred[f]["title"] not in recent] or files
    f = fresh[int(np.random.default_rng(seed).integers(0, len(fresh)))]
    x = _load_mp3(f)
    a = np.abs(x); w = int(0.05 * SR); env_ = np.convolve(a, np.ones(w) / w, "same")
    start = int(np.argmax(env_ > env_.max() * 0.15))       # skip silent / very soft intros
    x = x[start:]
    n = int(dur * SR)
    if len(x) < n:  # loop with a short crossfade
        k = int(0.5 * SR); y = x.copy()
        while len(y) < n:
            fade = np.linspace(0, 1, k); y[-k:] = y[-k:] * (1 - fade) + x[:k] * fade; y = np.concatenate([y, x[k:]])
        x = y
    x = x[:n].copy(); x[: int(0.15 * SR)] *= np.linspace(0, 1, int(0.15 * SR))
    end = n if stop is None else int((stop - 0.05) * SR)
    fl = min(int(0.8 * SR), end); x[end - fl:end] *= np.linspace(1, 0, fl); x[end:] = 0
    if stop is None: x[-int(1.0 * SR):] *= np.linspace(1, 0, int(1.0 * SR))
    elif drone_after_stop and dur - stop > 0.8:
        place(x, stop, np.sin(2 * np.pi * 55 * tt(2.5)) * env(int(2.5 * SR), 0.003, 0.9) * np.abs(x).max() * 0.6, 1.0)
    if workdir:
        open(f"{workdir}/music_credit.txt", "w").write(cred[f]["title"] + "\n" + cred[f]["credit"] + "\n")
    print(f"pick_music: {preset} -> {cred[f]['title']} ({f})")
    return x
