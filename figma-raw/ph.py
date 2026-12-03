import json, os, urllib.request

NAMES = {
    "88:16": "hero-bg",
    "104:166": "bali",
    "104:177": "raja-ampat",
    "104:188": "bromo",
    "106:208": "destinasi-hero",
    "105:65": "labuan-bajo",
    "105:73": "borobudur",
    "105:81": "danau-toba",
}

with open("figma-raw/photos.json", "r", encoding="utf-8") as fh:
    data = json.load(fh)

if data.get("err"):
    print("ERR", data["err"])
    raise SystemExit(1)

os.makedirs("assets/img", exist_ok=True)
for nid, url in data.get("images", {}).items():
    if not url:
        print(nid, "null")
        continue
    dest = "assets/img/%s.png" % NAMES.get(nid, nid.replace(":", "-"))
    try:
        with urllib.request.urlopen(url) as resp:
            blob = resp.read()
        with open(dest, "wb") as out:
            out.write(blob)
        print("OK %s %s %d" % (nid, dest, len(blob)))
    except Exception as exc:
        print("FAIL %s %s %r" % (nid, NAMES.get(nid), exc))
