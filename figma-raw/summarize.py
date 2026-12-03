import json, sys

PATH = sys.argv[1] if len(sys.argv) > 1 else "figma-raw/node-87-2.json"
with open(PATH, "r", encoding="utf-8") as fh:
    doc = json.load(fh)

if "err" in doc:
    print("ERROR:", doc["err"])
    sys.exit(0)

nodes = doc.get("nodes", {})
for node_id, entry in nodes.items():
    if entry is None:
        print("node", node_id, "-> null")
        continue
    root = entry["document"]

    def color(c):
        a = c.get("a", 1)
        r = round(c.get("r", 0) * 255)
        g = round(c.get("g", 0) * 255)
        b = round(c.get("b", 0) * 255)
        hexv = "#%02X%02X%02X" % (r, g, b)
        return hexv if a >= 1 else "%s/%.2f" % (hexv, a)

    def fills(node):
        out = []
        for f in node.get("fills") or []:
            if not f.get("visible", True):
                continue
            t = f.get("type")
            if t == "SOLID":
                out.append(color(f["color"]))
            elif "GRADIENT" in str(t):
                stops = []
                for s in f.get("gradientStops") or []:
                    stops.append("%s@%.2f" % (color(s["color"]), s.get("position", 0)))
                out.append("%s[%s]" % (t, " ".join(stops)))
            elif t == "IMAGE":
                out.append("IMAGE:%s" % f.get("imageRef", "?"))
            else:
                out.append(str(t))
        return out

    def line(node, depth):
        bb = node.get("absoluteBoundingBox") or {}
        parts = ["  " * depth + "%s %s \"%s\"" % (node.get("id"), node.get("type"), node.get("name"))]
        if bb:
            parts.append("xywh=%g,%g %gx%g" % (bb.get("x", 0), bb.get("y", 0), bb.get("width", 0), bb.get("height", 0)))
        fl = fills(node)
        if fl and node.get("type") not in ("TEXT",):
            parts.append("fill=" + ",".join(fl))
        cr = node.get("cornerRadius")
        if cr:
            parts.append("r=%g" % cr)
        if node.get("type") == "TEXT":
            parts.append("txt=%r" % node.get("characters", ""))
            st = node.get("style") or {}
            if st.get("fontFamily"):
                parts.append("font=%s %s/%s" % (st.get("fontFamily"), st.get("fontWeight"), st.get("fontSize")))
            if st.get("letterSpacing"):
                parts.append("ls=%s" % st.get("letterSpacing"))
            if st.get("lineHeightPx"):
                parts.append("lh=%s" % st.get("lineHeightPx"))
            if st.get("textCase"):
                parts.append("case=%s" % st.get("textCase"))
            if node.get("style", {}).get("textAlignHorizontal"):
                parts.append("align=%s" % st.get("textAlignHorizontal"))
        if node.get("opacity") not in (None, 1):
            parts.append("op=%s" % node.get("opacity"))
        if node.get("visible") is False:
            parts.append("HIDDEN")
        return " | ".join(parts)

    stack = [(root, 0)]
    while stack:
        n, d = stack.pop()
        print(line(n, d))
        kids = n.get("children") or []
        for k in reversed(kids):
            stack.append((k, d + 1))
