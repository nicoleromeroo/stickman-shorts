"""Writes stats_deep.json: everything the YouTube Analytics API gives per Short (read-only).
Per video: views, engagedViews (viewer stayed past the first moments), avg view duration / % watched, likes, comments,
shares, subs, video length, retention curve, traffic sources. Channel: per day, traffic, countries, subscribed status.
stay rate ~ engagedViews / views (proxy for Studio's "viewed vs swiped away")."""
import datetime, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stats import creds, ROOT

START = "2026-11-15"


def main():
    from googleapiclient.discovery import build
    c = creds()
    yt = build("youtube", "v3", credentials=c, cache_discovery=False)
    ya = build("youtubeAnalytics", "v2", credentials=c, cache_discovery=False)
    end = str(datetime.date.today())
    errors = []

    def q(**k):
        try:
            r = ya.reports().query(ids="channel==MINE", startDate=k.pop("startDate", START), endDate=end, **k).execute()
            h = [x["name"] for x in r["columnHeaders"]]
            return [dict(zip(h, row)) for row in r.get("rows", [])]
        except Exception as ex:
            errors.append(f"{k}: {str(ex)[:300]}")
            return []

    out = {"generated": datetime.datetime.now(datetime.timezone.utc).isoformat(), "start": START, "end": end}
    ch = yt.channels().list(part="statistics,contentDetails", mine=True).execute()["items"][0]
    out["channel"] = ch["statistics"]
    pl = ch["contentDetails"]["relatedPlaylists"]["uploads"]
    ids, tok = [], None
    while True:
        r = yt.playlistItems().list(part="contentDetails", playlistId=pl, maxResults=50, pageToken=tok).execute()
        ids += [i["contentDetails"]["videoId"] for i in r["items"]]
        tok = r.get("nextPageToken")
        if not tok:
            break
    vids = {}
    for i in range(0, len(ids), 50):
        for v in yt.videos().list(part="snippet,statistics,contentDetails,status", id=",".join(ids[i:i + 50])).execute()["items"]:
            if v["status"]["privacyStatus"] != "public":
                continue   # never write unpublished videos into this public repo
            vids[v["id"]] = {"title": v["snippet"]["title"], "published": v["snippet"]["publishedAt"],
                             "duration": v["contentDetails"]["duration"], "tags": v["snippet"].get("tags", []),
                             "public_views": int(v["statistics"].get("viewCount", 0))}
    base = "views,averageViewDuration,averageViewPercentage,likes,comments,shares,subscribersGained"
    keys = list(vids)
    for i in range(0, len(keys), 40):
        f = "video==" + ",".join(keys[i:i + 40])
        for r in q(metrics=base, dimensions="video", filters=f, maxResults=200, sort="-views"):
            vids[r.pop("video")].update(r)
        for r in q(metrics="engagedViews", dimensions="video", filters=f, maxResults=200, sort="-engagedViews"):
            vids[r["video"]]["engagedViews"] = r["engagedViews"]
    for k in keys:
        rows = q(metrics="audienceWatchRatio,relativeRetentionPerformance", dimensions="elapsedVideoTimeRatio", filters=f"video=={k}")
        vids[k]["retention"] = [round(r["audienceWatchRatio"], 3) for r in rows]
        vids[k]["relative"] = [round(r["relativeRetentionPerformance"], 2) for r in rows]
        vids[k]["traffic"] = {r["insightTrafficSourceType"]: r["views"] for r in
                              q(metrics="views", dimensions="insightTrafficSourceType", filters=f"video=={k}")}
    out["videos"] = vids
    out["days"] = q(metrics="views,engagedViews,subscribersGained,subscribersLost,estimatedMinutesWatched", dimensions="day", sort="day")
    out["traffic"] = q(metrics="views,estimatedMinutesWatched", dimensions="insightTrafficSourceType")
    out["countries"] = q(metrics="views,averageViewPercentage,subscribersGained", dimensions="country", sort="-views", maxResults=25)
    out["subscribed"] = q(metrics="views,averageViewPercentage", dimensions="subscribedStatus")
    out["errors"] = errors[:20]
    json.dump(out, open(os.path.join(ROOT, "stats_deep.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print("videos", len(vids), "errors", len(errors), errors[:3])


if __name__ == "__main__":
    main()
