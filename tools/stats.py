"""Writes stats.md: how the channel and each Short are doing. Runs daily in GitHub Actions (stats.yml).

Full mode (needs a refresh token made by tools/get_youtube_token.py with the analytics scopes):
  channel subscribers/views + per video views, subscribers gained, average % watched (last 28 days).
Fallback mode (old upload-only token): views of the latest 15 videos from the channel's public RSS feed.

The daily production runs read stats.md to see which kinds of videos win subscribers (CLAUDE.md "GROWTH PLAN").
"""
import datetime, json, os, re, sys, urllib.request
import xml.etree.ElementTree as ET

CHANNEL_ID = "UCHKWJ883H7HcJaBlBJv1MPw"   # @nuggetsofknowledgee
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "stats.md")
GOALS = [100, 500, 1000]


def titles_from_state():
    try:
        st = json.load(open(os.path.join(ROOT, "state.json"), encoding="utf-8"))
        return {u["video_id"]: (u.get("title", ""), (u.get("publish_at") or "")[:10]) for u in st["uploads"]}
    except Exception:
        return {}


def creds():
    from google.oauth2.credentials import Credentials
    from google.auth.transport.requests import Request
    c = Credentials(None, refresh_token=os.environ["YT_REFRESH_TOKEN"], token_uri="https://oauth2.googleapis.com/token",
                    client_id=os.environ["YT_CLIENT_ID"], client_secret=os.environ["YT_CLIENT_SECRET"])
    c.refresh(Request())
    return c


def full_mode():
    from googleapiclient.discovery import build
    c = creds()
    yt = build("youtube", "v3", credentials=c, cache_discovery=False)
    ya = build("youtubeAnalytics", "v2", credentials=c, cache_discovery=False)
    ch = yt.channels().list(part="statistics", mine=True).execute()["items"][0]["statistics"]
    end = datetime.date.today(); start = end - datetime.timedelta(days=28)
    rep = ya.reports().query(ids="channel==MINE", startDate=str(start), endDate=str(end),
                             metrics="views,subscribersGained,averageViewPercentage,likes,comments",
                             dimensions="video", sort="-views", maxResults=60).execute()
    rows = rep.get("rows", [])
    ids = [r[0] for r in rows]
    names = {}
    for i in range(0, len(ids), 50):
        for v in yt.videos().list(part="snippet", id=",".join(ids[i:i + 50])).execute().get("items", []):
            names[v["id"]] = (v["snippet"]["title"], v["snippet"]["publishedAt"][:10])
    return ch, rows, names, (start, end)


def rss_mode():
    url = f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}"
    xml = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=30).read()
    ns = {"a": "http://www.w3.org/2005/Atom", "media": "http://search.yahoo.com/mrss/", "yt": "http://www.youtube.com/xml/schemas/2015"}
    out = []
    for e in ET.fromstring(xml).findall("a:entry", ns):
        st = e.find("media:group/media:community/media:statistics", ns)
        out.append((e.find("yt:videoId", ns).text, e.find("a:title", ns).text, e.find("a:published", ns).text[:10],
                    int(st.get("views")) if st is not None else 0))
    return out


def main():
    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    lines = [f"# Channel stats — {now}", "Written daily by the \"Channel stats\" Action (`tools/stats.py`). "
             "Used by every run: see CLAUDE.md \"GROWTH PLAN\".", ""]
    try:
        ch, rows, names, (s, e) = full_mode()
        subs = int(ch.get("subscriberCount", 0)); views = int(ch.get("viewCount", 0))
        nxt = next((g for g in GOALS if subs < g), None)
        lines += [f"**Subscribers: {subs}** · total views: {views:,} · videos: {ch.get('videoCount')}",
                  f"Next goal: {nxt} subscribers ({nxt - subs} to go)" if nxt else "All subscriber goals reached.", "",
                  f"## Per video, {s} to {e} (sorted by subscribers gained, then views)", "",
                  "| subs gained | views | avg % watched | likes | comments | published | title |",
                  "|---:|---:|---:|---:|---:|---|---|"]
        for r in sorted(rows, key=lambda r: (-r[2], -r[1])):
            t, d = names.get(r[0], ("?", ""))
            lines.append(f"| {r[2]} | {r[1]} | {r[3]:.0f} % | {r[4]} | {r[5]} | {d} | [{t}](https://youtu.be/{r[0]}) |")
        tot_v = sum(r[1] for r in rows); tot_s = sum(r[2] for r in rows)
        if tot_v:
            lines += ["", f"Subscribers per 1,000 views (28 days): {1000 * tot_s / tot_v:.2f}"]
    except Exception as ex:
        msg = str(ex).replace("\n", " ")[:200]
        try:   # which permissions does the stored token actually have?
            tok = creds().token
            info = json.load(urllib.request.urlopen("https://oauth2.googleapis.com/tokeninfo?access_token=" + tok, timeout=20))
            msg = "token has only: " + info.get("scope", "?") + " | " + msg[:120]
        except Exception:
            pass
        lines += ["**Fallback mode** (no analytics access: " + msg + "). Nicole must re-run `tools/get_youtube_token.py` "
                  "and replace the `YT_REFRESH_TOKEN` secret to get subscribers per video.", "",
                  "## Latest 15 videos (public RSS)", "", "| views | published | title |", "|---:|---|---|"]
        for vid, t, d, v in rss_mode():
            lines.append(f"| {v} | {d} | [{t}](https://youtu.be/{vid}) |")
    open(OUT, "w", encoding="utf-8").write("\n".join(lines) + "\n")
    print("\n".join(lines[:8]))


if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        print("ERROR:", e); sys.exit(1)
