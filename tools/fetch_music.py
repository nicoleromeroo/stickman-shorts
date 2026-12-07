"""Download a real-music library for the Shorts (Nicole, 7 Dec 2026: "copyright-free music that fits the video").
Runs inside the GitHub Action "Fetch music library" (the Claude workspace can't reach music sites).
Source: Kevin MacLeod / incompetech.com, Creative Commons Attribution 4.0: free for monetized YouTube videos as long as
the credit is in the description (tools/add_credit.py does that automatically).
Writes music_library/<mood>/<file>.mp3 (first 2 min, mono 96 kbps), music_library/credits.json and fetch_log.txt."""
import json, os, re, subprocess, sys, urllib.parse, urllib.request

OUT = "music_library"; PER_MOOD = 4
BASE = "https://incompetech.com/music/royalty-free/"
UA = {"User-Agent": "Mozilla/5.0 (music library for a YouTube Shorts channel; credits every track)"}
# mood = preset name in engine3d/sound3d.py. Hand-picked titles first, then keyword matches from the catalogue.
CURATED = {
    "festive":  ["Jingle Bells", "We Wish You a Merry Christmas", "Deck the Halls B", "Carol of the Bells"],
    "epic":     ["Heroic Age", "Five Armies", "Rites", "Clash Defiant"],
    "heroic":   ["Impact Prelude", "Heroic Age", "Achilles", "Crusade - Heavy Industry"],
    "quirky":   ["Monkeys Spinning Monkeys", "Fluffing a Duck", "Pixel Peeker Polka - faster", "Carefree"],
    "upbeat":   ["Carefree", "Life of Riley", "Wholesome", "Happy Alley"],
    "sly":      ["Sneaky Snitch", "Investigations", "Scheming Weasel faster", "Night on the Docks - Sax"],
    "funky":    ["Funkorama", "Groove Grove", "Cut and Run", "Disco Lounge"],
    "mystery":  ["Investigations", "Mysterious Ambience", "Gathering Darkness", "Ossuary 6 - Air"],
    "spooky":   ["Darkest Child", "Ghost Story", "Ghostpocalypse - 7 Master", "Danse Macabre"],
    "tense":    ["Volatile Reaction", "Movement Proposition", "Hitman", "Unholy Knight"],
    "chip":     ["8bit Dungeon Boss", "Pixelland", "8bit Dungeon Level", "Arcadia"],
    "hype":     ["Raving Energy", "Hyperfun", "Severe Tire Damage", "Zap Beat"],
    "synthwave":["Voxel Revolution", "Inspired", "Cyborg Ninja", "Spazzmatica Polka"],
    "cozy":     ["Wallpaper", "Easy Lemon", "Daily Beetle", "Local Forecast - Elevator"],
    "lofi":     ["Lobby Time", "Local Forecast - Elevator", "Bossa Antigua", "Smooth Lovin"],
    "dreamy":   ["Dreamer", "Floating Cities", "Meditation Impromptu 02", "Healing"],
}
KEYWORDS = {
    "festive": ["christmas", "holiday", "jingle", "noel", "carol", "sleigh", "winter"],
    "epic": ["epic", "cinematic", "dramatic", "intense", "majestic"],
    "heroic": ["heroic", "triumph", "victory", "uplifting", "action"],
    "quirky": ["humorous", "quirky", "silly", "comedy", "bouncy", "playful"],
    "upbeat": ["bright", "happy", "upbeat", "cheerful", "positive"],
    "sly": ["sneaky", "suspense", "jazz", "mysterious", "humorous"],
    "funky": ["funk", "disco", "groove", "grooving"],
    "mystery": ["mysterious", "mystery", "suspense", "eerie", "ambient"],
    "spooky": ["horror", "dark", "eerie", "creepy", "spooky", "ominous"],
    "tense": ["tense", "suspenseful", "action", "driving", "intense"],
    "chip": ["8bit", "8 bit", "chiptune", "pixel", "arcade", "video game"],
    "hype": ["electronica", "dance", "driving", "electronic", "energetic"],
    "synthwave": ["synth", "electronica", "retro", "80s"],
    "cozy": ["calming", "relaxed", "peaceful", "easy listening", "jazz", "warm"],
    "lofi": ["hip hop", "relaxed", "chill", "laid back", "lounge"],
    "dreamy": ["dreamy", "peaceful", "mystical", "ambient", "calm", "floating"],
}
log = []
def say(*a): s = " ".join(str(x) for x in a); print(s); log.append(s)
def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()

catalogue = []
try:
    raw = json.loads(get(BASE + "pieces.json"))
    catalogue = raw if isinstance(raw, list) else raw.get("pieces", [])
    say(f"catalogue: {len(catalogue)} pieces")
except Exception as e:
    say(f"catalogue not available ({e}); using hand-picked titles only")

def entry(title):
    t = title.lower()
    for p in catalogue:
        if str(p.get("title", "")).lower() == t: return p
    return {"title": title}
def text(p): return " ".join(str(v) for v in p.values()).lower()

credits = json.load(open(f"{OUT}/credits.json")) if os.path.exists(f"{OUT}/credits.json") else {}
used = {v["title"].lower() for v in credits.values()}
def fetch(mood, p):
    title = str(p.get("title")).strip()
    fn = p.get("filename") or (title + ".mp3")
    safe = re.sub(r"[^A-Za-z0-9 _.-]", "", title).strip().replace(" ", "_") or "track"
    dst = f"{OUT}/{mood}/{safe}.mp3"
    if os.path.exists(dst): return True
    url = BASE + "mp3-royaltyfree/" + urllib.parse.quote(fn)
    try:
        data = get(url)
        if len(data) < 50_000: raise ValueError(f"too small ({len(data)} bytes)")
        os.makedirs(f"{OUT}/{mood}", exist_ok=True); tmp = "/tmp/in.mp3"; open(tmp, "wb").write(data)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-t", "120", "-ac", "1", "-ar", "44100", "-b:a", "96k", dst], check=True)
    except Exception as e:
        say(f"  MISS {mood}: {title} ({e})"); return False
    credits[dst] = {"title": title, "mood": mood, "source": url,
                    "credit": f'Music: "{title}" Kevin MacLeod (incompetech.com)\nLicensed under Creative Commons: By Attribution 4.0\nhttps://creativecommons.org/licenses/by/4.0/'}
    used.add(title.lower()); say(f"  ok   {mood}: {title}"); return True

for mood in CURATED:
    have = len([f for f in os.listdir(f"{OUT}/{mood}")]) if os.path.isdir(f"{OUT}/{mood}") else 0
    say(f"{mood}: {have} already")
    for title in CURATED[mood]:
        if have >= PER_MOOD: break
        have += fetch(mood, entry(title))
    if have < PER_MOOD and catalogue:
        ranked = sorted(catalogue, key=lambda p: -sum(k in text(p) for k in KEYWORDS[mood]))
        for p in ranked:
            if have >= PER_MOOD: break
            if str(p.get("title", "")).lower() in used or sum(k in text(p) for k in KEYWORDS[mood]) == 0: continue
            have += fetch(mood, p)
    say(f"{mood}: {have} tracks")
os.makedirs(OUT, exist_ok=True)
json.dump(credits, open(f"{OUT}/credits.json", "w"), indent=1, ensure_ascii=False)
open(f"{OUT}/fetch_log.txt", "w").write("\n".join(log) + "\n")
say(f"total {len(credits)} tracks")
sys.exit(0 if credits else 1)
