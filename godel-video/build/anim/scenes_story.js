// الفصول 0–2 و6–8: الحكاية — مشاهد 01–13 و39–55
(function () {
const H = () => window.H, S = window.SCENES;
const IMG = 'img/';
// صورة أرشيفية بحركة كين بيرنز + إطار ورقي
const photo = (t, D, file, o = {}) => { const {lerp, clamp} = H(); const k = clamp(t / D);
  const s = lerp(o.s0 || 1.05, o.s1 || 1.18, k), x = lerp(o.x0 || 0, o.x1 || -30, k);
  return `<div class="abs" style="left:${o.left ?? 160}px;top:${o.top ?? 110}px;width:${o.w || 1600}px;height:${o.h || 860}px;overflow:hidden;border:14px solid #efe3c8;box-shadow:0 30px 70px rgba(0,0,0,.7);transform:rotate(${o.rot || -1}deg)">
   <img src="${IMG}${file}" style="width:100%;height:100%;object-fit:cover;transform:scale(${s}) translateX(${x}px);filter:sepia(.55) contrast(1.05) brightness(.9)"></div>`; };
// بورتريه حبر (سيلويت) — بديل آمن لأي صورة عليها حقوق
const portrait = (name, years, o = {}) => { const sz = o.size || 340;
  return `<div style="width:${sz}px;text-align:center"><svg width="${sz}" height="${sz}" viewBox="0 0 200 200">
   <defs><radialGradient id="pg"><stop offset="0" stop-color="#e8b35a" stop-opacity=".45"/><stop offset="1" stop-color="#e8b35a" stop-opacity="0"/></radialGradient></defs>
   <circle cx="100" cy="100" r="96" fill="#2a1c12" stroke="#e8b35a" stroke-width="3"/><circle cx="100" cy="90" r="80" fill="url(#pg)"/>
   <path d="M100 42 C124 42 136 62 134 84 C133 100 124 112 114 118 L116 130 C148 138 170 156 176 190 L24 190 C30 156 52 138 84 130 L86 118 C76 112 67 100 66 84 C64 62 76 42 100 42Z" fill="#0d0907"/>
   ${o.glasses ? '<g stroke="#e8b35a" stroke-width="2.5" fill="none"><circle cx="86" cy="84" r="10"/><circle cx="114" cy="84" r="10"/><line x1="96" y1="84" x2="104" y2="84"/></g>' : ''}</svg>
   <div style="font-family:Cairo;font-weight:900;font-size:${sz / 8}px;color:#efe3c8">${name}</div><div class="lbl" style="font-size:${sz / 13}px">${years}</div></div>`; };
S._portrait = portrait; S._photo = photo;
const big = (txt, sz = 70, col = '#fff3d6') => `<span style="font-family:Cairo;font-weight:900;font-size:${sz}px;color:${col};text-shadow:0 4px 30px #000">${txt}</span>`;

// ───── الفصل 0 ─────
S['01'] = (t, D, cue) => { const {rise, stamp, fade} = H();
  return photo(t, D, 'koenigsberg_univ.jpg', {s0: 1.25, s1: 1.05, x1: 0}) +
  `<div class="abs" style="right:170px;bottom:150px;${rise(t,.4)}"><div class="card" style="position:relative;font-size:52px;text-align:center">كونيغسبرغ<br><span style="font-size:30px">كالينينغراد الروسية اليوم</span></div></div>
   <div class="abs" style="left:200px;top:150px;${stamp(t,cue('السَّابِعُ مِنْ سِبْتَمْبَر'),-6)}"><div class="stamp" style="color:#efe3c8;font-size:56px;mix-blend-mode:normal;background:rgba(0,0,0,.35)">٧ سبتمبر ١٩٣٠</div></div>
   <div class="abs lbl" style="left:180px;bottom:40px;font-size:18px;opacity:.55">صورة: مكتبة الكونغرس، بلا قيود معروفة</div>`; };
S['02'] = (t, D, cue) => { const {rise, fade, out, tw} = H(); const g = cue('وَفِي الطَّرَف');
  const seats = Array.from({length: 9}, (_, i) => { const a = i / 9 * Math.PI * 2, x = 960 + Math.cos(a) * 420, y = 560 + Math.sin(a) * 200, me = i == 2;
    return `<div class="abs" style="left:${x - 50}px;top:${y - 130}px;opacity:${me ? out(tw(t,g,.8)) : .55};${me ? 'filter:drop-shadow(0 0 30px #e8b35a)' : ''}">
     <svg width="100" height="140" viewBox="0 0 100 140"><circle cx="50" cy="32" r="24" fill="${me ? '#2a1c12' : '#0a0705'}" stroke="${me ? '#e8b35a' : '#3a2a1e'}" stroke-width="3"/><path d="M8 140 C10 90 30 66 50 66 C70 66 90 90 92 140Z" fill="${me ? '#2a1c12' : '#0a0705'}" stroke="${me ? '#e8b35a' : '#3a2a1e'}" stroke-width="3"/>${me ? '<g stroke="#e8b35a" stroke-width="2" fill="none"><circle cx="41" cy="32" r="7"/><circle cx="59" cy="32" r="7"/></g>' : ''}</svg></div>`; }).join('');
  return `<svg class="abs" style="left:0;top:0" width="1920" height="1080"><ellipse cx="960" cy="560" rx="360" ry="150" fill="#3a2516" stroke="#c8793f" stroke-width="5"/></svg>${seats}
   <div class="abs" style="top:120px;width:100%;text-align:center;${rise(t,.3)}">${big('هل الرياضيات يقينٌ مطلق؟', 60)}</div>
   <div class="abs lbl" style="left:440px;top:720px;font-size:30px;${fade(t,g+.6)}">٢٤ عامًا</div>`; };
S['03'] = (t, D, cue) => { const {types, fade} = H(); const w = 'قد توجد في الحساب عبارات صادقة لا يمكن إثباتها داخل النظام'.split(' ');
  const n = Math.floor(Math.min(w.length, (t / (D * .8)) * w.length + 1));
  return `<div class="abs" style="top:330px;left:200px;width:1520px;text-align:center;line-height:2.4">${types(w.slice(0, n).join(' '), 64, 8)}</div>`; };
S['04'] = (t, D, cue) => { const {rise, fade} = H(); const q = cue('يَجِبُ أَنْ نَعْرِف');
  return `<div class="abs" style="left:240px;top:200px;${rise(t,0)}">${portrait('دافيد هيلبرت', '1862 – 1943', {size: 420})}</div>
   <svg class="abs" style="left:820px;top:300px" width="300" height="300" viewBox="0 0 300 300"><rect x="110" y="40" width="80" height="140" rx="40" fill="#3a2a1e" stroke="#e8b35a" stroke-width="4"/>
   ${[0,1,2].map(i => `<path d="M${60 - i * 30} ${110 - i * 30} Q${40 - i * 30} 110 ${60 - i * 30} ${110 + i * 30 + 0}" stroke="#e8b35a" stroke-width="4" fill="none" opacity="${.3 + .7 * ((Math.sin(t * 4 - i) + 1) / 2)}"/>`).join('')}<line x1="150" y1="180" x2="150" y2="260" stroke="#c8793f" stroke-width="6"/></svg>
   <div class="abs" style="right:160px;top:330px;width:700px;text-align:center;${rise(t,q)}"><div class="card" style="position:relative;font-size:60px;line-height:1.6">«يجب أن نعرف…<br>وسوف نعرف»</div><div class="lbl ltr" style="font-size:30px;margin-top:20px">Wir müssen wissen. Wir werden wissen.</div></div>`; };
S['05'] = (t, D) => { const {out, tw, stamp} = H(); const p = out(tw(t, .5, 1));
  return `<div class="abs" style="top:300px;width:100%;text-align:center;clip-path:inset(0 0 ${p * 50}% 0);transform:translateY(${-p * 60}px) rotate(${-p * 3}deg);opacity:${1 - p}"><div class="card" style="display:inline-block;position:relative;font-size:60px">«يجب أن نعرف… وسوف نعرف»</div></div>
   <div class="abs" style="top:460px;width:100%;text-align:center;${stamp(t,1.4,-3)}">${big('مبرهنة غودل', 130, '#e8b35a')}</div>`; };
S['06'] = (t, D, cue) => { const {fade, rise} = H();
  return `<div class="abs" style="left:650px;top:110px;${fade(t,0,1)}">${S._press(t, {paper: '؟', glow: 1})}</div>
   <div class="abs" style="top:860px;width:100%;text-align:center;${rise(t,cue('سَنَبْنِي مَعًا'))}">${big('سنبني آلةً من ورقٍ وحبر', 54)}</div>`; };

// ───── الفصل 1 ─────
S['07'] = (t, D, cue) => { const {rise, stamp, out, tw} = H(); const p = out(tw(t, .3, 2));
  const pts = [['1900', 'بداية القرن', 0], ['1901', 'مفارقة راسل', cue('مُفَارَقَةُ رَاسِل')], ['1930', 'كونيغسبرغ', D - 3]];
  return `<svg class="abs" style="left:0;top:0" width="1920" height="1080"><line x1="1700" y1="540" x2="${1700 - 1480 * p}" y2="540" stroke="#c8793f" stroke-width="8"/></svg>
   ${pts.map(([y, l, tt], i) => `<div class="abs" style="left:${1640 - i * 700}px;top:430px;width:220px;text-align:center;${rise(t,tt)}"><div style="font-family:Cairo;font-weight:900;font-size:56px;color:#e8b35a">${y}</div><div class="lbl" style="font-size:30px;margin-top:90px">${l}</div></div>`).join('')}
   <div class="abs" style="left:860px;top:700px;${stamp(t,cue('قَادَتْ إِلَى تَنَاقُض'),-8)}"><div class="stamp" style="color:#b8392b;font-size:52px">تناقض!</div></div>`; };
S['08'] = (t, D, cue) => { const {stamp, rise} = H(); const ks = [['كامل', cue('أَنَّ النِّظَامَ كَامِل')], ['متّسق', cue('وَأَنَّهُ مُتَّسِق')], ['يُثبت اتساقه', cue('وَأَنَّ هَذَا الاتِّسَاقَ')]];
  return `<div class="abs" style="top:120px;width:100%;text-align:center;${rise(t,0)}">${big('خطة هيلبرت', 64, '#e8b35a')}</div>
   <div class="abs lbl" style="top:250px;width:100%;text-align:center;font-size:36px;${rise(t,cue('بَدِيهِيَّاتٌ قَلِيلَة'))}">بديهياتٌ قليلة + قواعد محددة ⟵ كلُّ الحقائق</div>
   ${ks.map(([k, tt], i) => `<div class="abs" style="top:480px;right:${260 + i * 500}px;${stamp(t,tt,[-8,4,-3][i])}"><div class="stamp" style="color:#e8b35a;font-size:64px;mix-blend-mode:normal">${k}</div></div>`).join('')}`; };
S['09'] = (t, D, cue) => { const {fade, rise} = H();
  const eq = ['١+١=٢', 'أ×ب=ب×أ', '٧ أولي', '…', 'π>٣', '٢²=٤'];
  return `<div class="abs" style="left:560px;top:60px;transform:scale(1.25);transform-origin:top">${S._press(t, {paper: eq[Math.floor(t / 2.2) % eq.length], glow: 1})}</div>
   <div class="abs lbl" style="bottom:70px;width:100%;text-align:center;font-size:36px;${rise(t,cue('هَذَا كَانَ الحُلْم'))}">مطبعةٌ تطبع كلَّ حقيقة… ولا تطبع كذبًا أبدًا</div>`; };

// ───── الفصل 2 ─────
S['10'] = (t, D, cue) => { const {rise, fade} = H();
  const cups = Array.from({length: 7}, (_, i) => `<div class="abs" style="left:${250 + i * 230}px;top:${640 + (i % 2) * 40}px;opacity:${i == 6 ? 1 : .45}"><svg width="120" height="170" viewBox="0 0 100 140"><circle cx="50" cy="32" r="24" fill="${i == 6 ? '#2a1c12' : '#0a0705'}" stroke="${i == 6 ? '#e8b35a' : '#3a2a1e'}" stroke-width="3"/><path d="M8 140 C10 90 30 66 50 66 C70 66 90 90 92 140Z" fill="${i == 6 ? '#2a1c12' : '#0a0705'}" stroke="${i == 6 ? '#e8b35a' : '#3a2a1e'}" stroke-width="3"/>${i == 6 ? '<g stroke="#e8b35a" stroke-width="2" fill="none"><circle cx="41" cy="32" r="7"/><circle cx="59" cy="32" r="7"/></g>' : ''}</svg></div>`).join('');
  return `<div class="abs" style="top:170px;width:100%;text-align:center;${rise(t,.3)}">${big('فيينا', 120, '#e8b35a')}<div class="lbl" style="font-size:36px;margin-top:10px">حلقة فيينا الفلسفية</div></div>${cups}
   <div class="abs lbl" style="left:1560px;top:860px;font-size:28px;${fade(t,cue('فِي الصَّفِّ الأَخِيرِ'))}">الصفّ الأخير</div>`; };
S['11'] = (t, D, cue) => { const {rise, stamp} = H();
  return `<div class="abs" style="left:300px;top:190px;${rise(t,0)}">${portrait('كورت غودل', 'برنو 1906 – برينستون 1978', {size: 440, glasses: true})}</div>
   <div class="abs" style="right:260px;top:330px;${stamp(t,cue('السَّيِّدَ لِمَاذَا'),-5)}"><div class="card" style="position:relative;font-size:62px;text-align:center">«السيّد لماذا»<div class="ltr lbl" style="font-size:30px;color:#7d241a">Herr Warum</div></div></div>`; };
S['12'] = (t, D, cue) => { const {stamp, rise} = H();
  return `<div class="abs" style="left:560px;top:170px;width:800px;${rise(t,0)}"><div class="card" style="position:relative;height:620px;font-size:40px;text-align:center;padding-top:80px">جامعة فيينا<br><span style="font-size:30px">أطروحة دكتوراه · 1929</span><br><br><span style="font-size:32px">المنطق الأساسي كامل</span></div></div>
   <div class="abs" style="left:1100px;top:620px;${stamp(t,cue('أَنَّ المَنْطِقَ الأَسَاسِيَّ كَامِل'),-12)}"><div class="stamp" style="color:#5f8a4a;font-size:70px">كامل ✓</div></div>`; };
S['13'] = (t, D) => `<div class="abs" style="top:250px;width:100%;text-align:center;${H().fade(t,.2,1)}"><span style="font-family:Ruqaa;font-size:340px;color:#e8b35a;text-shadow:0 0 60px rgba(232,179,90,.4)">؟</span><div class="lbl" style="font-size:44px">كيف يتكلم نظامٌ من الأرقام عن نفسه؟</div></div>`;

// ───── الفصل 6 ─────
S['39'] = (t, D, cue) => { const {rise, out, tw} = H(); const p = out(tw(t, cue('وَكَتَبَ إِلَى غُودِل'), 1.6));
  return `<div class="abs" style="left:240px;top:220px;${rise(t,0)}">${portrait('جون فون نويمان', '1903 – 1957', {size: 380})}</div>
   <div class="abs" style="right:300px;top:260px;${rise(t,0)}">${portrait('كورت غودل', '1906 – 1978', {size: 300, glasses: true})}</div>
   <div class="abs" style="left:${700 + p * 560}px;top:${520 - Math.sin(p * Math.PI) * 160}px;transform:rotate(${-10 + p * 20}deg);opacity:${t > cue('وَكَتَبَ إِلَى غُودِل') ? 1 : 0}"><div class="card" style="position:relative;width:200px;height:130px;font-size:30px;text-align:center">✉️<br>نوفمبر 1930</div></div>
   <div class="abs lbl" style="bottom:110px;width:100%;text-align:center;font-size:36px;${rise(t,cue('لِيَجِدَ'))}">…لكن غودل كان قد سبقه</div>`; };
S['40'] = (t, D, cue) => { const {rise, fade} = H(); const cells = Array.from({length: 15}, (_, i) => `<div style="width:90px;height:90px;border:3px solid #c8793f;display:inline-flex;align-items:center;justify-content:center;font-family:Cairo;font-size:44px;color:#efe3c8;background:#2a1c12">${(i * 7 + Math.floor(t * 3)) % 3 ? '1' : '0'}</div>`).join('');
  return `<div class="abs" style="left:240px;top:150px;${rise(t,0)}">${portrait('آلان تورنغ', '1912 – 1954', {size: 320})}</div>
   <div class="abs ltr" style="left:${-40 - (t * 30) % 90}px;top:640px;white-space:nowrap">${cells}</div><div class="abs" style="left:930px;top:600px;width:60px;height:170px;border:5px solid #e8b35a;border-radius:6px"></div>
   <div class="abs" style="right:200px;top:240px;width:820px;${rise(t,cue('هَلْ يُوجَدُ بَرْنَامَجٌ'))}"><div class="card" style="position:relative;font-size:40px;text-align:center">هل يوجد برنامجٌ يعرف عن أيّ برنامج:<br>هل سيتوقف… أم يعمل إلى الأبد؟</div></div>
   <div class="abs" style="right:520px;top:470px;${H().stamp(t,cue('جَاءَ الجَوَاب'),-6)}"><div class="stamp" style="color:#b8392b;font-size:70px">لا</div></div>`; };
S['41'] = (t, D, cue) => { const {rise, lerp, clamp} = H(); const k = clamp(t / D);
  return `<svg class="abs" style="left:0;top:0" width="1920" height="1080"><path d="M0 900 Q960 760 1920 900" stroke="#c8793f" stroke-width="5" fill="none" stroke-dasharray="20 18"/></svg>
   <div class="abs" style="left:${lerp(1500,500,k)}px;top:560px;transform:scale(.75)">${portrait('غودل', '', {size: 300, glasses: true})}</div>
   <div class="abs" style="left:${lerp(1780,780,k)}px;top:560px;transform:scale(.75)">${portrait('أينشتاين', '', {size: 300})}</div>
   <div class="abs" style="top:120px;width:100%;text-align:center;${rise(t,0)}">${big('برينستون', 64, '#e8b35a')}<div class="lbl" style="font-size:30px">معهد الدراسات المتقدمة</div></div>
   <div class="abs" style="top:300px;width:100%;text-align:center;${rise(t,cue('يَذْهَبُ إِلَى مَكْتَبِهِ'))}"><div class="card" style="display:inline-block;position:relative;font-size:38px">«أذهب إلى مكتبي… لأحظى بشرف المشي مع غودل»</div><div class="lbl" style="font-size:22px">كما يُروى عن أينشتاين</div></div>`; };
S['42'] = (t, D, cue) => { const {rise, stamp, lerp, clamp, out, tw} = H(); const g = out(tw(t, cue('وَجَدَ فِيهِ ثَغْرَةً'), 1));
  return `<div class="abs" style="left:420px;top:150px;${rise(t,0)}"><div class="card ltr" style="position:relative;width:1080px;height:760px;font-family:Amiri;font-size:30px;line-height:1.7;color:#3a2a1e">
   <div style="text-align:center;font-size:56px">We the People</div>${'of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence… Article V. The Congress, whenever two thirds of both Houses shall deem it necessary, shall propose Amendments to this Constitution…'}</div></div>
   <div class="abs" style="left:${lerp(1500,900,g)}px;top:${lerp(800,460,g)}px;width:260px;height:260px;border-radius:50%;border:12px solid #c8793f;box-shadow:inset 0 0 40px rgba(232,179,90,.4);opacity:${g}"></div>
   <div class="abs" style="left:1150px;top:640px;${stamp(t,cue('وَنَالَ الجِنْسِيَّة'),-12)}"><div class="stamp" style="color:#5f8a4a;font-size:72px;background:rgba(239,227,200,.9)">مقبول ✓ 1947</div></div>`; };
S['43'] = (t, D, cue) => { const {fade, rise} = H();
  return `<div class="abs" style="inset:0;background:rgba(0,0,0,${.3 + .3 * H().clamp(t / D)})"></div>
   <svg class="abs" style="left:760px;top:380px;${fade(t,1)}" width="400" height="200" viewBox="0 0 400 200"><ellipse cx="200" cy="110" rx="190" ry="70" fill="#efe3c8" opacity=".9"/><ellipse cx="200" cy="105" rx="120" ry="40" fill="none" stroke="#bfa77a" stroke-width="3"/></svg>
   <div class="abs" style="top:720px;width:100%;text-align:center;${rise(t,cue('وَفِي الرَّابِعَ عَشَرَ'))}"><span style="font-family:Amiri;font-size:56px;color:#d8c7a6">١٤ يناير ١٩٧٨</span></div>`; };
S['44'] = (t, D) => { const {out, tw} = H(); const p = out(tw(t, D * .5, D * .5));
  return `<div class="abs" style="inset:0;background:#000;opacity:${.85 - p * .5}"></div><div class="abs" style="left:${960 - 20 - p * 300}px;top:${540 - 20 - p * 300}px;width:${40 + p * 600}px;height:${40 + p * 600}px;border-radius:50%;background:radial-gradient(circle,#fff4cf,#e8b35a 30%,rgba(232,179,90,0) 70%)"></div>
   <div class="abs lbl" style="top:200px;width:100%;text-align:center;font-size:40px;${H().fade(t,.5)}">«أعظم المناطقة منذ أرسطو»</div>`; };

// ───── الفصل 7 ─────
S['45'] = (t, D, cue) => { const {rise} = H(); const cnt = Math.floor(t * 12345) % 9999999;
  return `<div class="abs" style="top:130px;width:100%;text-align:center;${rise(t,0)}">${big('2026', 90, '#e8b35a')}</div>
   <div class="abs" style="top:330px;width:100%;text-align:center;${rise(t,cue('القُنْدُسُ المَشْغُول'))}">${big('القندس المشغول', 84)}<div class="lbl ltr" style="font-size:32px">Busy Beaver</div></div>
   <div class="abs ltr" style="top:640px;width:100%;text-align:center;font-family:Cairo;font-weight:900;font-size:80px;color:#e8b35a;${rise(t,cue('أَيُّهَا يَعْمَلُ'))}">${cnt.toLocaleString('en')} خطوة</div>`; };
S['46'] = (t, D, cue) => { const {rise, clamp} = H(); const target = '47,176,870'; const a = cue('وَالجَوَاب'); const k = clamp((t - a) / 3);
  const shown = t < a ? '' : target.slice(0, Math.max(1, Math.ceil(k * target.length)));
  return `<div class="abs lbl" style="top:180px;width:100%;text-align:center;font-size:40px;${rise(t,0)}">آلة الحالات الخمس · bbchallenge · 2024</div>
   <div class="abs ltr" style="top:380px;width:100%;text-align:center">${big(shown, 170, '#e8b35a')}</div>
   <div class="abs lbl" style="top:640px;width:100%;text-align:center;font-size:34px;${rise(t,a+3)}">خطوة… ثم تتوقف · برهانٌ راجعه الحاسوب سطرًا سطرًا</div>`; };
S['47'] = (t, D, cue) => { const {rise} = H(); let n = 27, pts = []; for (let i = 0; i < 110; i++) { pts.push(n); n = n % 2 ? 3 * n + 1 : n / 2; }
  const mx = Math.max(...pts), vis = Math.floor(H().clamp(t / (D * .8)) * pts.length);
  const path = pts.slice(0, vis).map((v, i) => `${i ? 'L' : 'M'}${260 + i * 13} ${880 - v / mx * 520}`).join(' ');
  return `<svg class="abs" style="left:0;top:0" width="1920" height="1080"><path d="${path}" stroke="#e8b35a" stroke-width="4" fill="none"/></svg>
   <div class="abs" style="top:110px;width:100%;text-align:center;${rise(t,cue('أَنْتِيهِيدْرَا'))}">${big('أنتيهيدرا', 90, '#e8b35a')}</div>
   <div class="abs lbl" style="top:250px;width:100%;text-align:center;font-size:32px;${rise(t,cue('كُولَاتْز'))}">تشبه حدسية كولاتز: إن كان زوجيًّا اقسم على ٢، وإلا ×٣ + ١</div>`; };
S['48'] = (t, D, cue) => { const {rise, stamp} = H(); const data = [['7,910', '2016', cue('أَلْفَيْنِ وَسِتَّةَ عَشَر')], ['745', '2023', cue('أَلْفَيْنِ وَسِتَّةَ عَشَر') + 2.5], ['643', '2024', cue('أَلْفَيْنِ وَسِتَّةَ عَشَر') + 4], ['230', 'أكتوبر 2026', cue('إِلْيُوت غْلَيْزَر')]];
  return `<div class="abs lbl" style="top:110px;width:100%;text-align:center;font-size:36px;${rise(t,0)}">أصغر آلةٍ لا تستطيع نظرية المجموعات أن تحسم أمرها</div>
   ${data.map(([n, y, tt], i) => `<div class="abs ltr" style="left:${200 + i * 400}px;top:${340 + i * 40}px;width:360px;text-align:center;${i < 3 ? rise(t,tt) : stamp(t,tt,-4)}"><div style="font-family:Cairo;font-weight:900;font-size:${i == 3 ? 150 : 90}px;color:${i == 3 ? '#e8b35a' : '#d8c7a6'}">${n}</div><div class="lbl" style="font-size:30px">${y}</div></div>`).join('')}
   <div class="abs lbl" style="bottom:120px;width:100%;text-align:center;font-size:34px;${rise(t,cue('إِنَّهَا المُبَرْهَنَةُ الثَّانِيَةُ'))}">تتوقف ⟺ نظرية المجموعات متناقضة · <span class="gold">المبرهنة الثانية في صورة آلة</span></div>`; };
S['49'] = (t, D, cue) => { const {rise, fade} = H();
  return `<div class="abs ltr" style="left:180px;top:150px;width:860px;${rise(t,0)}"><div style="background:#0c0a08;border:2px solid #3a2a1e;border-radius:10px;padding:30px;font-family:monospace;font-size:30px;line-height:1.7;color:#d8c7a6">theorem godel_ex : ¬ Provable G := by<br>&nbsp;&nbsp;exact incompleteness₁ T hCon<br><span style="color:#7fae5f">✔ checked by kernel</span><br><span style="color:#b8392b;opacity:${t > cue('ثَغَرَاتٌ') ? 1 : 0}">⚠ kernel soundness bug · 2026 (fixed)</span></div></div>
   <div class="abs" style="right:180px;top:200px;width:620px;${rise(t,cue('تُومَاس هِيلْز'))}"><div class="card" style="position:relative;font-size:34px">توماس هيلز · أكتوبر 2026<br><span style="font-size:26px">مقالٌ على مدوّنة تيرنس تاو</span></div></div>
   <div class="abs" style="top:640px;width:100%;text-align:center;${rise(t,cue('يَصْطَدِمُ بِمُبَرْهَنَةِ'))}">${big('من يراجع المراجِع؟', 72, '#e8b35a')}</div>
   <div class="abs lbl" style="top:850px;width:100%;text-align:center;font-size:30px;${fade(t,cue('يَرَى تَاو'))}">تاو: خطورة الثغرات ضُخِّمت كثيرًا</div>`; };
S['50'] = (t, D, cue) => { const {rise} = H(); const ch = [['🔒 الموقع', cue('حِينَ يَفْتَحُ')], ['جهة وسيطة', cue('تَضْمَنُهَا جِهَةٌ أَعْلَى')], ['الجذر', cue('حَتَّى نَصِلَ')], ['من يضمنه؟', cue('نُقَرِّرُ أَنْ نَثِقَ')]];
  return `<div class="abs lbl" style="top:110px;width:100%;text-align:center;font-size:40px;${rise(t,0)}">من عالم الشبكات: سلسلة الثقة</div>
   ${ch.map(([x, tt], i) => `<div class="abs" style="right:${200 + i * 400}px;top:${430 - i * 60}px;${rise(t,tt)}"><div class="card" style="position:relative;font-size:38px;${i == 3 ? 'outline:5px dashed #e8b35a' : ''}">${x}</div>${i < 3 ? '<div style="position:absolute;left:-90px;top:20px;font-size:60px;color:#e8b35a">⟵</div>' : ''}</div>`).join('')}`; };
S['51'] = (t, D, cue) => { const {rise, fade} = H();
  return `<div class="abs" style="left:820px;top:330px;${fade(t,0)}"><svg width="280" height="340" viewBox="0 0 140 170"><path d="M30 70 V45 A40 40 0 0 1 110 45 V70" stroke="#e8b35a" stroke-width="12" fill="none"/><rect x="15" y="70" width="110" height="90" rx="10" fill="#c8793f"/><circle cx="70" cy="110" r="12" fill="#2a1c12"/></svg></div>
   <div class="abs ltr" style="left:0;top:780px;white-space:nowrap;font-family:Amiri;font-size:30px;color:rgba(232,179,90,.6);transform:translateX(${-t * 60}px)">${'⊢ φ₁ → φ₂ → φ₃ → … → φ₁₀¹⁰⁰ '.repeat(12)}</div>
   <div class="abs" style="top:150px;width:100%;text-align:center;${rise(t,cue('إِثْبَاتَاتِ المَعْرِفَةِ الصِّفْرِيَّة'))}">${big('إثباتات المعرفة الصفرية', 60)}<div class="lbl" style="font-size:30px">أن تُثبت أنك تعرف السر… دون أن تكشفه</div></div>
   <div class="abs lbl" style="bottom:40px;width:100%;text-align:center;font-size:26px;${fade(t,cue('حَدْسِيَّةٍ لَمْ تُثْبَتْ'))}">راهول إيلانغو · تقوم على حدسيةٍ لم تُثبت بعد</div>`; };
S['52'] = (t, D, cue) => { const {rise, out, tw} = H(); const p = out(tw(t, cue('اسْتَعَانَ فَرِيقُ'), 3));
  const steno = Array.from({length: 9}, (_, i) => `<path d="M${40} ${80 + i * 70} ${Array.from({length: 14}, (_, j) => `q ${12 + (i * j) % 9} ${-18 + (i + j) % 7 * 5} ${28 + (j % 4) * 6} ${(i * 3 + j) % 9 - 4}`).join(' ')}" stroke="#3a2a1e" stroke-width="3" fill="none"/>`).join('');
  return `<div class="abs" style="left:300px;top:120px;${rise(t,0)}"><div class="card" style="position:relative;width:600px;height:800px;padding:0"><svg width="600" height="800">${steno}</svg></div></div>
   <div class="abs" style="left:1020px;top:120px;width:600px;height:800px;opacity:${p}"><div class="card" style="position:relative;height:800px;font-size:40px;line-height:2.1;text-align:center;padding-top:120px"><b>663</b> نظريةً مرشّحة<br><span style="color:#5f8a4a">≈ 400 صحيحة</span><br><span style="color:#c8793f">≈ 200 تحتاج إصلاحًا</span><br><span style="color:#b8392b">≈ 50 خاطئة</span><br><span style="font-size:26px">مراجعة بالحاسوب (Coq)</span></div></div>
   <div class="abs" style="left:930px;top:460px;font-size:80px;color:#e8b35a;opacity:${p}">⟵</div>
   <div class="abs lbl" style="bottom:50px;width:100%;text-align:center;font-size:30px;${rise(t,cue('يَان فُون بْلَاتُو'))}">دفاتر غودل · خطّ اختزال Gabelsberger · فريق يان فون بلاتو · 1,009 صفحات</div>`; };

// ───── الفصل 8 ─────
S['53'] = (t, D, cue) => { const {rise} = H(); const base = S['02'](40, D, () => 0).replace(/<div class="abs" style="top:120px;width:100%;text-align:center;[^"]*">.*?<\/div>/, '').replace(/<div class="abs lbl" style="left:440px[^>]*>[^<]*<\/div>/, '');
  return base + `<div class="abs" style="left:800px;top:430px;transform:scale(.5);transform-origin:top left">${S._press(t, {glow: 1, run: false})}</div>
   <div class="abs" style="top:110px;width:100%;text-align:center;${rise(t,cue('سَتَبْقَى أَمَامَهَا'))}">${big('جملةٌ صادقة… لا تستطيع طباعتها', 54)}</div>`; };
S['54'] = (t, D) => { const {lerp, clamp} = H(); const k = clamp(t / D);
  const nums = Array.from({length: 120}, (_, i) => `<span class="abs ltr" style="left:${(Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * 1880}px;top:${(Math.sin(i * 78.233) * 12345.678 % 1 + 1) % 1 * 1040}px;font-size:${20 + (i % 6) * 6}px;color:rgba(232,179,90,${.1 + (i % 5) * .06})">${(i * 7919) % 97}</span>`).join('');
  return `<div class="abs" style="inset:0;opacity:${k}">${nums}</div><div class="abs" style="left:${960 - 60}px;top:${540 - 60}px;transform:scale(${lerp(3,.6,k)})"><svg width="120" height="160" viewBox="0 0 100 140"><rect x="20" y="10" width="60" height="70" rx="6" fill="#2a1c12" stroke="#e8b35a" stroke-width="3"/><rect x="14" y="80" width="72" height="14" fill="#3a2516" stroke="#e8b35a" stroke-width="3"/><line x1="22" y1="94" x2="22" y2="135" stroke="#e8b35a" stroke-width="3"/><line x1="78" y1="94" x2="78" y2="135" stroke="#e8b35a" stroke-width="3"/></svg></div>
   <div class="abs" style="top:160px;width:100%;text-align:center;${H().rise(t,1)}">${big('الحقيقة أوسع من البرهان', 64, '#e8b35a')}</div>`; };
S['55'] = (t, D) => { const {out, tw} = H(); const p = out(tw(t, .2, 1.2));
  return `<div class="abs" style="left:${960 - 200 * p}px;top:${380 - 200 * p}px;width:${400 * p}px;height:${400 * p}px;border-radius:50%;background:radial-gradient(circle,#fff4cf,#e8b35a 30%,rgba(232,179,90,0) 70%)"></div>
   <div class="abs" style="top:470px;width:100%;text-align:center;opacity:${p}">${big('نَواة', 140, '#e8b35a')}</div>`; };
})();
