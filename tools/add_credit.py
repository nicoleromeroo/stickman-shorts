"""python3 tools/add_credit.py work/<dir>
If the video uses a real library track (work/<dir>/music_credit.txt exists), put its CC BY 4.0 credit into meta.json's
description (before the hashtags). Required by the licence: run it before queueing every video. Safe to run twice."""
import json, os, sys
d = sys.argv[1]; cf, mf = f"{d}/music_credit.txt", f"{d}/meta.json"
if not os.path.exists(cf): print("no library music, nothing to credit"); sys.exit(0)
credit = open(cf).read().split("\n", 1)[1].strip()
m = json.load(open(mf)); desc = m["description"]
if "incompetech.com" in desc: print("credit already there"); sys.exit(0)
parts = desc.rsplit("\n\n", 1)
desc = (parts[0] + "\n\n" + credit + "\n\n" + parts[1]) if len(parts) == 2 and parts[1].lstrip().startswith("#") else desc + "\n\n" + credit
if len(desc) > 4900: sys.exit("description too long for YouTube")
m["description"] = desc; json.dump(m, open(mf, "w"), indent=1, ensure_ascii=False); print("credit added")
