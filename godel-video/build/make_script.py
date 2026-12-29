# -*- coding: utf-8 -*-
"""يولّد godel-script-ammiya.md من scenes.py"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from scenes import SCENES, CHAPTERS, SHEET_STEPS, duration

TAGS = {"metaphor": "🟨 تشبيه", "literal": "🟦 حرفياً"}

def ts(sec):
    return f"{int(sec // 60)}:{int(sec % 60):02d}"

out = []
total = sum(duration(s) for s in SCENES)
words = sum(len(s["vo"].split()) for s in SCENES)
out.append("# نواة | مبرهنة غودل بورقة وقلم\n")
out.append("## السكريبت الكامل بالعامية (نسخة التسجيل)\n")
out.append(f"> {len(SCENES)} مشهد · حوالي {words:,} كلمة · المدة التقديرية **{ts(total)}** (بسرعة قراءة هادية، حوالي 117 كلمة في الدقيقة)")
out.append("> الملف ده متولّد من `build/scenes.py`. لو عدلت السكريبت، عدّل هناك وشغّل `python3 build/make_script.py`.\n")
out.append("""### إزاي تقرا الملف
- **VO**: الكلام اللي هتقوله بصوتك.
- **اللقطة**: اللي هيظهر على الشاشة.
- **🟨 تشبيه / 🟦 حرفياً**: الشارة اللي في ركن الشاشة.
- **✍️ ورقة غودل**: مشهد بتصوّره بإيدك بالورقة والقلم (التفاصيل في آخر الملف وفي فيديو `godel-paper-guide.mp4`).

### نصايح التسجيل
- اقرا بهدوء، وما تجريش. الفصلة في النص = وقفة قصيرة، والتلات نقط (…) = وقفة أطول قبل الـ payoff.
- سجّل كل فصل لوحده، وسيب تانيتين سكوت في أول وآخر كل ملف.
- في مشاهد الورقة: سجّل الصوت الأول، وبعدين صوّر إيدك وانت بتكتب على الصوت (أسهل بكتير من الاتنين مع بعض).
- مشهد 28 (وفاة غودل): صوت أوطى وأبطأ. مشهد 27 (الدستور): ابتسامة في الصوت.

---
""")

t = 0.0
cur_ch = None
for s in SCENES:
    if s["ch"] != cur_ch:
        cur_ch = s["ch"]
        out.append(f"\n## الفصل {cur_ch}: {CHAPTERS[cur_ch]}  ·  يبدأ عند {ts(t)}\n")
    d = duration(s)
    head = f"### مشهد {s['id']}  ·  {ts(t)}  ·  ~{int(round(d))} ثانية"
    extras = []
    if s.get("tag"):
        extras.append(TAGS[s["tag"]])
    if s["kind"] == "sheet":
        extras.append(f"✍️ ورقة غودل (خطوة {s['sheet']}: {SHEET_STEPS[s['sheet']]['title']})")
    if extras:
        head += "  ·  " + "  ·  ".join(extras)
    out.append(head + "\n")
    out.append(f"**VO:** {s['vo']}\n")
    out.append(f"**اللقطة:** {s['visual']}\n")
    if s.get("ost"):
        out.append(f"**على الشاشة:** {s['ost']}\n")
    t += d

out.append("\n---\n\n## ورقة غودل: اللي هتكتبه بإيدك بالترتيب\n")
out.append("ورقة A3 بيضا، قلم فلوماستر أسود رفيع للكتابة وأحمر وأخضر للختمين. الكاميرا (الموبايل) على حامل فوق المكتب بالظبط، والإضاءة من الجنب عشان ما يبقاش فيه ظل للإيد.\n")
for k, st in SHEET_STEPS.items():
    if not st["write"]:
        continue
    scene = next(s["id"] for s in SCENES if s.get("sheet") == k)
    out.append(f"**الخطوة {k}: {st['title']}** (مشهد {scene})")
    for line in st["write"]:
        out.append(f"- `{line}`")
    out.append("")

out.append("\n---\n\n## نسخة القراءة (الكلام بس، من غير وصف اللقطات)\n")
cur_ch = None
for s in SCENES:
    if s["ch"] != cur_ch:
        cur_ch = s["ch"]
        out.append(f"\n### الفصل {cur_ch}: {CHAPTERS[cur_ch]}\n")
    out.append(f"**[{s['id']}]** {s['vo']}\n")

out.append("""
---

## مراجعة الحقائق اللي اتعملت على السكريبت ده
- كونيغسبرغ: محاضرة غودل 6 سبتمبر، والإعلان في المائدة المستديرة 7 سبتمبر، وخطاب هيلبرت 8 سبتمبر 1930 (MAA، MacTutor).
- رسالة الدكتوراه 1929: مبرهنة الاكتمال للمنطق من الرتبة الأولى ("المنطق الأساسي كامل").
- خطوة «لو أثبتها، يثبت إن ليها برهان»: صحيحة، لأن أي برهان فعلي ممكن النظام يتحقق منه ويثبت وجوده.
- روسر 1936 (الاتساق كفاية بدل الاتساق-أوميغا)، وغنتسن 1936 (اتساق حساب بيانو بنظام أقوى)، وتارسكي (الهندسة الأولية كاملة وقابلة للحسم).
- BB(5) = 47,176,870 خطوة (مسألة رادو من 1962، واتحلت 2024).
- 643 حالة (Ridenour 2024): مصدرها صفحة Pascal Michel بس، فراجعها قبل النشر.
- جملة أينشتاين عن المشي وقصة الدستور: روايات معاصرين (مورغنسترن)، وعشان كده متقالين بصيغة «بيتقال» و«زي ما بيحكي».
- مقال تاو (9 أكتوبر 2026) ومقال Quanta عن التشفير (11 مايو 2026): راجع الصياغة قبل النشر.
- ترقيم 0 = 0 → 2430: حسابه صحيح (2 × 243 × 5)، بس جدول الرموز تبسيط ومكتوب كده على الشاشة.
""")

path = os.path.join(os.path.dirname(__file__), "..", "godel-script-ammiya.md")
open(path, "w", encoding="utf-8").write("\n".join(out))
print("written", os.path.normpath(path), "total", ts(total), "words", words)
