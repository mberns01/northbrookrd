"""Convert a Zite export (page*.json, images.json) into content/pages/*.md.

Run: python3 scripts/convert_export.py <export_dir>
"""
import json, re, sys, pathlib

SRC = pathlib.Path(sys.argv[1])
OUT = pathlib.Path(__file__).resolve().parent.parent / "content" / "pages"
SLUG_MAP = json.loads((OUT.parent / "slug-map.json").read_text())

images = json.loads((SRC / "images.json").read_text())["output"]

def yaml_str(s):
    return json.dumps(s, ensure_ascii=False)

for f in sorted(SRC.glob("page*.json")):
    p = json.loads(f.read_text())["output"]
    draft = p["draft"].replace("\r\n", "\n")
    meta_title = re.search(r"^\*\*Meta title:\*\*\s*(.+)$", draft, re.M)
    meta_desc = re.search(r"^\*\*Meta description:\*\*\s*(.+)$", draft, re.M)
    body = re.sub(r"^\*\*Meta (title|description):\*\*.*\n?", "", draft, flags=re.M).lstrip()
    h1 = re.search(r"^# (.+)$", body, re.M)
    body = re.sub(r"^# .+\n?", "", body, count=1, flags=re.M).lstrip()

    page_imgs = {}
    for im in images:
        if im["page"] != p["n"] or not im["url"]:
            continue
        m = re.search(r"Image (\d+)", im["slot"])
        if m:
            page_imgs[int(m.group(1))] = im

    def img_repl(m):
        im = page_imgs.get(int(m.group(1)))
        if not im:
            return ""
        alt = im["alt"].replace("]", "")
        cap = (im["caption"] or "").replace('"', "'")
        return f'\n![{alt}]({im["url"]} "{cap}")\n'

    body = re.sub(r"^\[IMAGE (\d+):[^\]]*\]\s*$", img_repl, body, flags=re.M)

    path = SLUG_MAP[p["slug"]]
    key = path.strip("/").replace("/", "__") or "home"
    fm = [
        "---",
        f"pageNumber: {p['n']}",
        f"path: {yaml_str(path)}",
        f"pageType: {yaml_str(p['type'])}",
        f"title: {yaml_str(h1.group(1).strip() if h1 else p['title'])}",
        f"metaTitle: {yaml_str(meta_title.group(1).strip() if meta_title else p['title'])}",
        f"metaDescription: {yaml_str(meta_desc.group(1).strip() if meta_desc else '')}",
        "---",
        "",
    ]
    (OUT / f"{key}.md").write_text("\n".join(fm) + body.rstrip() + "\n")
    print("wrote", key, path, "images:", len(page_imgs))
