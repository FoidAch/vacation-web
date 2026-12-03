import json
import os
import urllib.request

NAMES = {"73:4": "beranda", "79:3": "destinasi", "79:5": "footer-contact"}

with open("figma-raw/images.json", "r", encoding="utf-8") as fh:
    data = json.load(fh)

if data.get("err"):
    print("ERROR:", data["err"])
    raise SystemExit(0)

print("image keys:", list(data.get("images", {}).keys()))

os.makedirs("design-ref", exist_ok=True)

images = data.get("images", {})
for node_id, url in images.items():
    if not url:
        print(node_id, "-> no image (null)")
        continue
    name = NAMES.get(node_id, node_id.replace(":", "-"))
    dest = os.path.join("design-ref", name + ".png")
    urllib.request.urlretrieve(url, dest)
    size = os.path.getsize(dest)
    print("%s -> %s (%d bytes)" % (node_id, dest, size))
