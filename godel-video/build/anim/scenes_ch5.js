// الفصل 5: المبرهنتان وما لا تقولانه — مشاهد 31 إلى 38
(function () {
const H = () => window.H, S = window.SCENES;

// 31: نفس شجرة الفصل 3، والكلمات تتبدل أمام المشاهد
S['31'] = (t, D, cue) => {
  const {fade, out, tw} = H();
  const sw = out(tw(t, 1.0, 1.2));
  const swap = (a, b) => `<span style="position:relative;display:inline-block"><span style="opacity:${1 - sw}">${a}</span><span style="position:absolute;right:0;top:0;white-space:nowrap;opacity:${sw};color:#3f6fa8">${b}</span></span>`;
  const w = {
    q: `هل ${swap('تطبع الآلةُ', 'يُثبِت النظامُ')} <b>ج</b>؟`,
    a: cue('لَوْ أَثْبَتَ النِّظَامُ'), b: cue('فَيُثْبِتُ أَنَّ لَهَا'), c: cue('مَا دَامَ النِّظَامُ مُتَّسِقًا'), d: cue('فَهِيَ صَادِقَة'),
    yes: swap('طبعتها', 'أثبتها'), yesWhy: 'فيُثبِت ج ونقيضها معًا', yesStamp: 'متناقض', no: swap('لم تطبعها', 'لم يُثبتها'), noStamp: 'ج صادقة… ولا تُثبَت'};
  return S._tree(t, cue, w) + `<div class="abs lbl" style="top:40px;width:100%;text-align:center;font-size:28px;${fade(t,.2)}">نفس الحجة… بكلمتين مختلفتين: <span class="gold">«أمينة» ← «متّسق»</span></div>`;
};

// 32: روسّر
S['32'] = (t, D, cue) => {
  const {rise, fade, stamp} = H();
  const a = cue('شَرْطًا أَقْوَى'), b = cue('بَارْكْلِي رُوسِّر'), c = cue('لَا الجُمْلَةُ تُثْبَت');
  return `
  <div class="abs lbl" style="top:130px;width:100%;text-align:center;font-size:40px;${rise(t,0)}">وماذا عن نقيض ج؟</div>
  <div class="abs" style="top:330px;right:260px;width:560px;${rise(t,a)}"><div class="card" style="position:relative;font-size:38px;text-align:center;line-height:1.7"><b>غودل 1931</b><br>شرطٌ أقوى قليلًا من الاتساق<br><span style="font-size:28px">ألّا يُثبت أكاذيبَ معيّنة عن الأعداد</span></div></div>
  <div class="abs" style="top:430px;width:100%;text-align:center;${fade(t,b)}"><span style="font-size:90px;color:#e8b35a">⟵</span></div>
  <div class="abs" style="top:330px;left:260px;width:560px;${rise(t,b)}"><div class="card" style="position:relative;font-size:38px;text-align:center;line-height:1.7"><b>روسّر 1936</b><br>تعديلٌ ذكي على الجملة<br><span style="font-size:28px">الاتساق وحده يكفي</span></div></div>
  <div class="abs" style="top:760px;width:100%;text-align:center;${stamp(t,c,-3)}"><span class="stamp" style="color:#e8b35a;font-size:54px;mix-blend-mode:normal">لا الجملة تُثبَت… ولا نقيضها</span></div>`;
};

// 33: المبرهنة الأولى
S['33'] = (t, D, cue) => {
  const {rise, fade, stamp} = H();
  const a = cue('كُلُّ نِظَامٍ مُتَّسِق'), b = cue('بَدِيهِيَّاتُهُ مُحَدَّدَةٌ'), c = cue('وَقَوِيٌّ بِمَا يَكْفِي'), d = cue('فِيهِ عِبَارَةٌ'), e = cue('وَلَوْ أَضَفْنَا'), f = cue('الفَجْوَةُ لَا تُسَدُّ');
  const cond = (n, x, tt) => `<div style="${rise(t,tt)};margin:14px 0"><span style="font-family:Cairo;font-weight:900;color:#e8b35a;font-size:40px">${n}</span> <span style="font-size:40px">${x}</span></div>`;
  return `
  <div class="abs" style="top:60px;width:100%;text-align:center;${stamp(t,0,0)}"><span style="font-family:Cairo;font-weight:900;font-size:62px;color:#e8b35a">المبرهنة الأولى</span></div>
  <div class="abs" style="top:200px;right:200px;width:820px"><div class="card" style="position:relative;padding:30px 46px">
   ${cond('١', 'متّسق', a)}${cond('٢', 'بديهياته يسردها حاسوب', b)}${cond('٣', 'يشمل الحساب الأساسي', c)}</div></div>
  <div class="abs" style="top:290px;left:200px;width:700px;${rise(t,d)}"><div class="card" style="position:relative;font-size:42px;text-align:center;line-height:1.7;outline:5px solid #3f6fa8">⟸ فيه عبارةٌ<br>لا تُثبَت<br>ولا يُثبَت نقيضُها</div></div>
  <div class="abs" style="top:700px;width:100%;text-align:center;${rise(t,e)}"><span class="lbl" style="font-size:36px">أضف ج إلى البديهيات ⟵ نظامٌ جديد ⟵ <span class="gold" style="font-family:Ruqaa;font-size:60px">ج′</span> جديدة</span></div>
  <div class="abs" style="top:860px;width:100%;text-align:center;${stamp(t,f,-2)}"><span style="font-family:Cairo;font-weight:900;font-size:58px;color:#fff3d6">الفجوة لا تُسَدّ أبدًا</span></div>`;
};

// 34: المبرهنة الثانية
S['34'] = (t, D, cue) => {
  const {rise, fade, stamp, out, tw} = H();
  const a = cue('لَقَدْ بَرْهَنَّا'), b = cue('هَذَا الاسْتِدْلَالُ كُلُّهُ'), c = cue('فَلَوِ اسْتَطَاعَ'), d = cue('وَهَذَا مُسْتَحِيل'), e = cue('لَا يَسْتَطِيعُ أَنْ يُثْبِتَ اتِّسَاقَهُ');
  const p = out(tw(t, c + 1, 1));
  return `
  <div class="abs" style="top:60px;width:100%;text-align:center;${stamp(t,0,0)}"><span style="font-family:Cairo;font-weight:900;font-size:62px;color:#e8b35a">المبرهنة الثانية</span></div>
  <div class="abs" style="top:230px;width:100%;display:flex;justify-content:center;gap:40px;align-items:center;direction:rtl">
   <div style="${rise(t,a)}"><div class="card" style="position:relative;font-size:50px">متّسق</div></div>
   <div style="${rise(t,a+.6)}"><span style="font-size:80px;color:#e8b35a">⟸</span></div>
   <div style="${rise(t,a+1)}"><div class="card" style="position:relative;font-size:50px">ج صادقة</div></div></div>
  <div class="abs lbl" style="top:420px;width:100%;text-align:center;font-size:32px;${fade(t,b)}">وهذا الاستدلال كلُّه يُكتب بالأرقام داخل النظام نفسه</div>
  <div class="abs" style="top:540px;width:100%;text-align:center;${rise(t,c)}"><span class="lbl" style="font-size:40px">لو أثبت النظام «أنا متّسق» <span class="gold">⟵</span> <span style="opacity:${p}">لأثبت ج</span></span></div>
  <div class="abs" style="top:660px;width:100%;text-align:center;${stamp(t,d,-6)}"><span class="stamp" style="color:#b8392b;font-size:60px">✗ مستحيل</span></div>
  <div class="abs" style="top:850px;width:100%;text-align:center;${rise(t,e)}"><span style="font-family:Cairo;font-weight:900;font-size:50px;color:#fff3d6">النظام المتّسق لا يستطيع إثبات اتساقه بنفسه</span></div>`;
};

// 35: الدمى
S['35'] = (t, D, cue) => {
  const {fade, out, tw, lerp, rise} = H();
  const a = cue('لَا يَشْهَدُ لِنَفْسِه'), b = cue('غِيرْهَارْد غِنْتْسِن'), c = cue('كَالدُّمَى الرُّوسِيَّة');
  const z = out(tw(t, c - .5, D - c));
  const doll = (i) => { const s = 1 + i * .55; const x = 960 - 110 * s, y = 560 - 150 * s;
    return `<svg class="abs" style="left:${x}px;top:${y}px;opacity:${t > c - .5 + i * .6 ? 1 : 0}" width="${220 * s}" height="${330 * s}" viewBox="0 0 220 330">
     <path d="M110 10 C160 10 175 60 165 100 C200 140 215 210 200 270 C190 310 150 325 110 325 C70 325 30 310 20 270 C5 210 20 140 55 100 C45 60 60 10 110 10Z" fill="${['#b8392b','#c8793f','#3f6fa8','#5f8a4a','#7d241a'][i]}" stroke="#e8b35a" stroke-width="${3 / s}"/>
     <circle cx="110" cy="70" r="34" fill="#efe3c8"/><text x="110" y="220" text-anchor="middle" font-family="Cairo" font-weight="700" font-size="${22}" fill="#fff3d6">من يضمنني؟</text></svg>`; };
  return `<div class="abs" style="inset:0;transform:scale(${lerp(1.15,.55,z)});transform-origin:50% 55%">${[4,3,2,1,0].map(doll).join('')}</div>
  <div class="abs lbl" style="top:110px;width:100%;text-align:center;font-size:44px;${rise(t,a)}">ليس متناقضًا… لكنه لا يشهد لنفسه</div>
  <div class="abs" style="top:190px;right:170px;${rise(t,b)};opacity:${(t>b?1:0)*(1-z)}"><div class="card" style="position:relative;font-size:34px">غنتسن 1936: اتساقُ الحساب<br>بنظامٍ أقوى</div></div>`;
};

// 36: أربع خرافات
S['36'] = (t, D, cue) => {
  const {rise, out, tw} = H();
  const items = [['الرياضيات خاطئة', cue('لَا تَقُولُ إِنَّ الرِّيَاضِيَّاتِ')], ['كلُّ شيءٍ نسبيّ', cue('وَلَا إِنَّ كُلَّ شَيْءٍ')], ['حقائقُ لن يعرفها أحد', cue('وَلَا إِنَّ هُنَاكَ حَقَائِقَ')], ['تنطبق على كلِّ نظام', cue('وَلَا تَنْطَبِقُ')]];
  const notes = ['', '', 'عرفنا أن ج صادقة من خارج النظام', 'هندسة إقليدس الأولية: كاملة ومتّسقة (تارسكي)'];
  return `<div class="abs lbl" style="top:80px;width:100%;text-align:center;font-size:44px;${rise(t,0)}">أربعة أشياء <span class="gold">لا</span> تقولها المبرهنة</div>
  ${items.map(([x, tt], i) => { const s = out(tw(t, tt + 1.2, .5)); return `
   <div class="abs" style="top:${210 + i * 200}px;right:${300}px;width:1320px;display:flex;align-items:center;gap:30px;direction:rtl;${rise(t,tt)}">
    <div class="card" style="position:relative;font-size:44px;min-width:600px">«${x}»<div style="position:absolute;left:16px;right:16px;top:50%;height:6px;background:#b8392b;transform:scaleX(${s});transform-origin:right"></div></div>
    <div class="lbl" style="font-size:30px;opacity:${s}">${notes[i]}</div></div>`; }).join('')}`;
};

// 37: العقل أم الحاسوب
S['37'] = (t, D, cue) => {
  const {rise, fade, out, tw} = H();
  const a = cue('جُون لُوكَاس'), b = cue('رُوجَر بِنْرُوز'), c = cue('رَفَضُوا هَذِهِ الحُجَّة');
  const tilt = 14 * (1 - out(tw(t, c, 2)));
  return `<div class="abs lbl" style="top:100px;width:100%;text-align:center;font-size:44px;${rise(t,0)}">هل يتفوّق العقل على كلّ حاسوب؟</div>
  <svg class="abs" style="left:560px;top:300px" width="800" height="560" viewBox="0 0 800 560"><g stroke="#e8b35a" stroke-width="6" fill="none">
   <line x1="400" y1="80" x2="400" y2="520"/><line x1="260" y1="520" x2="540" y2="520"/>
   <g transform="rotate(${tilt} 400 90)"><line x1="120" y1="90" x2="680" y2="90"/>
    <path d="M120 90 L60 240 L180 240 Z"/><path d="M680 90 L620 240 L740 240 Z"/>
    <text x="120" y="300" fill="#efe3c8" stroke="none" font-family="Cairo" font-size="36" text-anchor="middle">🧠 العقل</text>
    <text x="680" y="300" fill="#efe3c8" stroke="none" font-family="Cairo" font-size="36" text-anchor="middle">💻 الحاسوب</text></g></g></svg>
  <div class="abs" style="top:260px;right:120px;${rise(t,a)}"><div class="card" style="position:relative;font-size:30px">جون لوكاس<br>${t > b ? 'روجر بنروز' : ''}</div></div>
  <div class="abs lbl" style="top:900px;width:100%;text-align:center;font-size:32px;${fade(t,c)}">أغلب المناطقة: الحجة تفترض أننا نعرف أن عقولنا متّسقة</div>`;
};

// 38: الملخص
S['38'] = (t, D, cue) => {
  const {rise} = H();
  const a = cue('أَوَّلًا'), b = cue('ثَانِيًا'), c = cue('ثَالِثًا');
  const row = (n, x, tt) => `<div style="${rise(t,tt)};margin:26px 0;display:flex;gap:30px;align-items:center;direction:rtl"><span style="font-family:Cairo;font-weight:900;font-size:64px;color:#e8b35a;width:80px">${n}</span><span style="font-size:52px">${x}</span></div>`;
  return `<div class="abs" style="top:110px;right:330px;width:1260px"><div class="card" style="position:relative;padding:40px 70px">
   <div style="font-family:Cairo;font-weight:900;font-size:40px;color:#7d241a;${rise(t,0)}">إن نسيت كلَّ شيء…</div>
   ${row('١', 'البراهين يمكن أن تصير أرقامًا', a)}${row('٢', 'بالمرآة: جملةٌ تقول «أنا لا أُثبَت»', b)}${row('٣', 'كلُّ نظامٍ متّسقٍ يحتوي الحساب: ناقص، ولا يشهد لنفسه', c)}</div></div>`;
};
})();
