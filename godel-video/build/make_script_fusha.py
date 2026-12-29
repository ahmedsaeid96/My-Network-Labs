# -*- coding: utf-8 -*-
"""يولّد godel-script-fusha.md و godel-vo-fusha.txt من scenes_fusha.py"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from scenes_fusha import SCENES, CHAPTERS, duration
TAGS = {"metaphor": "🟨 تشبيه", "literal": "🟦 حرفيًّا"}
def ts(x): return f"{int(x//60)}:{int(x%60):02d}"
root = os.path.join(os.path.dirname(__file__), "..")
total = sum(duration(s) for s in SCENES); words = sum(len(s["vo"].split()) for s in SCENES)
o = ["# نواة | مبرهنة غودل: الآلة التي لا تطبع الحقيقة\n",
     "## السكريبت الكامل بالفصحى المُشكَّلة (للصوت المولَّد)\n",
     f"> {len(SCENES)} مشهدًا · {words:,} كلمة · المدة التقديرية **{ts(total)}** (حوالي 110 كلمة في الدقيقة)\n",
     "> المصدر: `build/scenes_fusha.py`. النسخة الواحدة للنسخ موجودة في `godel-vo-fusha.txt` وفي آخر هذا الملف.\n",
     """### الفكرة الإبداعية في سطرين
بدل تشبيهات متفرقة، الحلقة كلها مبنية على **شيء واحد** يراه المشاهد: «مطبعة أمينة» لغتها كلمتان فقط، «تُطبَعُ» و«مرآة».
يرى المشاهد بعينه جملة تقول «أنا لن أُطبَع» (لغز ريموند سمليان)، ثم **ثلاثة جسور** تنقل الآلة نفسها إلى داخل الحساب كما فعل غودل:
الطباعة = البرهان، الجمل = أرقام (2430)، المرآة = عملية حسابية. فتصير شجرة الفصل 3 هي برهان الفصل 5 حرفيًّا، بكلمتين مختلفتين.

### تعليمات الصوت المولّد
- الصق النص كما هو بالتشكيل. الفاصلة = وقفة قصيرة، و(…) = وقفة أطول قبل الجملة المهمة.
- ولّد كل فصل في ملف منفصل (أسهل في المونتاج والإعادة).
- السرعة: هادئة (0.9 تقريبًا). المشهد 43 (وفاة غودل) أبطأ وأخفض.
- راجع نطق الأسماء الأجنبية بعد التوليد: كونيغسبرغ، هيلبرت، سمليان، روسّر، غنتسن، غلَيزر، هيلز، إيلانغو، فون بلاتو.

---
"""]
t = 0.0; cur = None
for s in SCENES:
    if s["ch"] != cur:
        cur = s["ch"]; o.append(f"\n## الفصل {cur}: {CHAPTERS[cur]}  ·  يبدأ عند {ts(t)}\n")
    d = duration(s)
    tag = f" · {TAGS[s['tag']]}" if s.get("tag") else ""
    o.append(f"### مشهد {s['id']}  ·  {ts(t)}{tag}\n")
    o.append(f"**النص (VO):**\n\n> {s['vo']}\n")
    o.append(f"**اللقطة:** {s['visual']}\n")
    if s.get("ost"): o.append(f"**نص على الشاشة:** {s['ost']}\n")
    t += d
vo_chapters = []
cur = None
for s in SCENES:
    if s["ch"] != cur:
        cur = s["ch"]; vo_chapters.append([])
    vo_chapters[-1].append(s["vo"])
vo = "\n\n".join("\n".join(c) for c in vo_chapters)
o.append("\n---\n\n## النص الكامل للنسخ (مقطع واحد)\n\n" + vo + "\n")
o.append("""
---

## قائمة التحقق قبل النشر
- رقم 230 حالة (إليوت غلَيزر، أكتوبر 2026): المصدر مستودع k230-rocq وويكي bbchallenge. الويكي يذكر أرقامًا أصغر لم نؤكدها، لذلك النص يقول «والرقم ما زال يصغر».
- مقال توماس هيلز على مدونة تاو (9 أكتوبر 2026): راجع أن ربطه بمبرهنة غودل الثانية مذكور فيه بهذا المعنى.
- دفاتر غودل (نوفمبر 2026): ارجع لتقرير الغارديان الأصلي، فالأرقام التي رأيتها من مواقع ناقلة.
- رسالة فون نويمان (نوفمبر 1930) ومقولة أينشتاين (رواية مورغنشترن).
- جدول رموز غودل في مشهد 26 تبسيط؛ الإشارة لذلك موجودة على الشاشة.
""")
open(os.path.join(root, "godel-script-fusha.md"), "w", encoding="utf-8").write("\n".join(o))
open(os.path.join(root, "godel-vo-fusha.txt"), "w", encoding="utf-8").write(vo + "\n")
print(len(SCENES), words, ts(total), len(vo), "chars")
