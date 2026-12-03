import json

with open("figma-raw/file-depth2.json", "r", encoding="utf-8") as fh:
    doc = json.load(fh)

doc_root = doc["document"]
print("FILE:", doc.get("name"), "| lastModified:", doc.get("lastModified"), "| version:", doc.get("version"))
print("root:", doc_root.get("id"), doc_root.get("type"), repr(doc_root.get("name")))

def walk(node, depth):
    bb = node.get("absoluteBoundingBox") or {}
    geo = ""
    if bb:
        geo = " %gx%g @%g,%g" % (bb.get("width", 0), bb.get("height", 0), bb.get("x", 0), bb.get("y", 0))
    print("  " * depth + "%s %s %r%s" % (node.get("id"), node.get("type"), node.get("name"), geo))
    for child in node.get("children") or []:
        walk(child, depth + 1)

walk(doc_root, 0)
