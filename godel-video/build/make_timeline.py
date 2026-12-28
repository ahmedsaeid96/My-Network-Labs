# -*- coding: utf-8 -*-
"""يحوّل scenes.py لـ timeline.json اللي بيستخدمه render.html"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from scenes import SCENES, CHAPTERS, SHEET_STEPS, duration

def sentences(vo):
    parts = [p.strip() for p in re.split(r'(?<=[.؟…!:])\s+', vo) if p.strip()]
    # دمج الجمل القصيرة جداً مع اللي بعدها عشان الكابشن ما يرعشش
    out = []
    for p in parts:
        if out and len(out[-1].split()) < 4:
            out[-1] = out[-1] + " " + p
        else:
            out.append(p)
    return out

def build(mode):
    scenes = SCENES if mode == "animatic" else [s for s in SCENES if s["kind"] == "sheet"]
    t = 0.0
    tl = []
    for s in scenes:
        d = duration(s)
        sents = sentences(s["vo"])
        w = [len(x.split()) for x in sents]
        tot = sum(w)
        acc, segs = 0.0, []
        speak = d - 1.0  # آخر ثانية سكوت
        for x, n in zip(sents, w):
            a = 0.5 + speak * acc / tot
            acc += n
            b = 0.5 + speak * acc / tot
            segs.append(dict(text=x, a=round(a, 2), b=round(b, 2)))
        tl.append(dict(id=s["id"], ch=s["ch"], chName=CHAPTERS[s["ch"]], kind=s["kind"],
                       art=s["art"], tag=s.get("tag"), ost=s.get("ost", ""),
                       visual=s["visual"], sheet=s.get("sheet"), start=round(t, 2),
                       dur=d, segs=segs))
        t += d
    return dict(mode=mode, total=round(t, 2), scenes=tl, steps=SHEET_STEPS)

if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "animatic"
    data = build(mode)
    out = os.path.join(sys.argv[2] if len(sys.argv) > 2 else ".", f"timeline-{mode}.json")
    json.dump(data, open(out, "w", encoding="utf-8"), ensure_ascii=False)
    print(out, data["total"], "sec", len(data["scenes"]), "scenes")
