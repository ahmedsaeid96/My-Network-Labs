// الفصل 3: الآلة والمرآة — مشاهد 14 إلى 23
window.SCENES = window.SCENES || {};
(function () {
const H = () => window.H;

// ---------- المطبعة (SVG) ----------
// cyc: 0..1 دورة طباعة ، glow: قوة النواة ، paper: نص الورقة الخارجة
function press(t, o = {}) {
  const {clamp, ease} = H();
  const run = o.run !== false;
  const ph = run ? (t % 2.2) / 2.2 : 0;
  const drop = run ? (ph < .35 ? ease(ph / .35) : ph < .55 ? 1 : 1 - ease((ph - .55) / .3)) : 0;
  const lever = -25 + 50 * drop;
  const outp = run ? clamp((ph - .55) / .45) : 0;
  const glow = o.glow ?? .8;
  const paperTxt = o.paper || '';
  const W = o.w || 620;
  return `<svg width="${W}" height="${W * 1.13}" viewBox="0 0 620 700" style="overflow:visible">
  <defs><linearGradient id="wood" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4a2f1c"/><stop offset="1" stop-color="#2a1a10"/></linearGradient>
  <radialGradient id="nuc"><stop offset="0" stop-color="#fff4cf"/><stop offset=".35" stop-color="#e8b35a"/><stop offset="1" stop-color="#e8b35a" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="310" cy="660" rx="300" ry="26" fill="#000" opacity=".45"/>
  <circle cx="310" cy="470" r="${150 + 30 * glow}" fill="url(#nuc)" opacity="${.35 * glow}"/>
  <rect x="70" y="610" width="480" height="40" rx="6" fill="url(#wood)" stroke="#c8793f" stroke-width="3"/>
  <rect x="100" y="130" width="34" height="482" fill="url(#wood)" stroke="#c8793f" stroke-width="3"/>
  <rect x="486" y="130" width="34" height="482" fill="url(#wood)" stroke="#c8793f" stroke-width="3"/>
  <rect x="80" y="104" width="460" height="44" rx="6" fill="url(#wood)" stroke="#c8793f" stroke-width="3"/>
  <rect x="300" y="60" width="20" height="${150 + 80 * drop}" fill="#9a6a3e" stroke="#e8b35a" stroke-width="2"/>
  <g transform="translate(310 78) rotate(${lever})"><rect x="-150" y="-7" width="300" height="14" rx="7" fill="#b4743c" stroke="#e8b35a" stroke-width="2"/><circle cx="-150" cy="0" r="16" fill="#7c4a26" stroke="#e8b35a" stroke-width="2"/></g>
  <rect x="170" y="${300 + 120 * drop}" width="280" height="48" rx="4" fill="#5a3a22" stroke="#e8b35a" stroke-width="3"/>
  <rect x="140" y="500" width="340" height="30" rx="3" fill="#3a2516" stroke="#c8793f" stroke-width="3"/>
  <rect x="180" y="486" width="260" height="16" fill="#efe3c8" opacity="${run ? 1 - outp : 1}"/>
  <g transform="translate(${-outp * 420} ${-outp * 30}) rotate(${-outp * 6} 310 494)" opacity="${run && outp > 0 ? 1 : 0}">
    <rect x="180" y="470" width="260" height="${40 + 120 * outp}" fill="#efe3c8" stroke="#bfa77a"/>
    <text x="310" y="${510 + 40 * outp}" font-family="Amiri" font-size="26" fill="#1b1410" text-anchor="middle">${paperTxt}</text></g>
  </svg>`;
}
SCENES._press = press;

const S = SCENES;

// 14: اتفاق الشارات
S['14'] = (t, D, cue) => {
  const {stamp, lerp, out, tw} = H();
  const a = cue('عَلَامَةً صَفْرَاء'), b = cue('عَلَامَةً زَرْقَاء');
  const m = out(tw(t, D - 1.6, 1.2));
  return `
  <div class="abs lbl" style="top:250px;width:100%;text-align:center;font-size:44px;${H().rise(t,.2)}">اتفاقٌ سريع قبل أن نبني الآلة</div>
  <div class="abs" style="top:${lerp(450,60,m)}px;right:${lerp(1060,330,m)}px;transform-origin:center"><div style="${stamp(t,a,-6)}"><div class="t-metaphor" style="font-family:Cairo;font-weight:900;font-size:${lerp(84,26,m)}px;padding:${lerp(16,6,m)}px ${lerp(46,18,m)}px;border-radius:10px">تشبيه</div></div></div>
  <div class="abs" style="top:${lerp(450,60,m)}px;right:${lerp(560,170,m)}px"><div style="${stamp(t,b,5)}"><div class="t-literal" style="font-family:Cairo;font-weight:900;font-size:${lerp(84,26,m)}px;padding:${lerp(16,6,m)}px ${lerp(46,18,m)}px;border-radius:10px">حرفيًّا</div></div></div>
  <div class="abs lbl" style="top:700px;width:100%;text-align:center;font-size:34px;opacity:${(t>b+.8?1:0)*(1-m)}">الأصفر: صورة تقريبية · الأزرق: الرياضيات كما هي</div>`;
};

// 15: المطبعة الأمينة
S['15'] = (t, D, cue) => {
  const {stamp, rise, fade} = H();
  const a = cue('أَمِينَة'), q = cue('وَالسُّؤَالُ الوَحِيدُ');
  return `
  <div class="abs" style="left:640px;top:120px;${fade(t,0,.8)}">${press(t, {paper: '٢ + ٢ = ٤', glow: .9})}</div>
  <div class="abs" style="left:1260px;top:300px;${stamp(t,a,-10)}"><div class="stamp" style="color:#e8b35a;font-size:64px;mix-blend-mode:normal">أمينة</div></div>
  <div class="abs lbl" style="left:1230px;top:430px;width:560px;font-size:30px;${rise(t,a+.5)}">لا تطبع جملةً كاذبةً أبدًا</div>
  <div class="abs" style="right:1300px;top:420px;width:520px;text-align:center;${rise(t,q)}">
    <div class="card" style="position:relative;font-size:46px">هل تطبع <b>كلَّ</b><br>جملةٍ صادقة؟</div></div>`;
};

// 16: الكلمة الأولى «تُطبَعُ»
S['16'] = (t, D, cue) => {
  const {rise, types} = H();
  const a = cue('«تُطْبَعُ»'), b = cue('سَتَطْبَعُ الآلَةُ'), c = cue('سَبَقَتْهَا «لَا»'), d = cue('لَنْ تَطْبَعَهَا أَبَدًا');
  return `
  <div class="abs lbl" style="top:110px;width:100%;text-align:center;font-size:38px;${rise(t,0)}">لغة الآلة: كلمتان فقط</div>
  <div class="abs" style="top:260px;width:100%;text-align:center;${rise(t,a)}">${types('تُطبَعُ',70)} <span style="font-size:90px;color:#e8b35a;font-family:Amiri"> ( … ) </span></div>
  <div class="abs" style="top:430px;width:100%;text-align:center;${rise(t,b)}"><span class="card" style="position:relative;font-size:42px">= ستطبعُ الآلةُ هذه الجملةَ يومًا ما</span></div>
  <div class="abs" style="top:590px;width:100%;text-align:center;${rise(t,c)}">${types('لا',70,6,'background:linear-gradient(#b8392b,#7d241a);color:#fff;')}&nbsp;${types('تُطبَعُ',70)} <span style="font-size:90px;color:#e8b35a"> ( … ) </span></div>
  <div class="abs" style="top:760px;width:100%;text-align:center;${rise(t,d)}"><span class="card" style="position:relative;font-size:42px">= لن تطبعَها أبدًا</span></div>`;
};

// 17: المرآة
S['17'] = (t, D, cue) => {
  const {rise, types, out, tw, lerp, fade} = H();
  const a = cue('«مِرْآة»'), b = cue('مِرْآةُ كَلِمَةِ شَمْس'), c = cue('انْسَخْ');
  const p = out(tw(t, b + 1.2, 1.4));
  return `
  <div class="abs" style="top:130px;width:100%;text-align:center;${rise(t,a)}">${types('مرآة',80,8,'background:linear-gradient(#c9d6df,#7f93a3);')}</div>
  <div class="abs lbl" style="top:300px;width:100%;text-align:center;font-size:34px;${rise(t,a+.6)}">مرآةُ أيّ عبارة = العبارة نفسها، وبعدها نسخةٌ منها بين قوسين</div>
  <div class="abs" style="top:520px;right:${lerp(820,1000,p)}px;${fade(t,b)}">${types('شمس',84)}</div>
  <div class="abs" style="top:${lerp(520,520,p)}px;right:${lerp(820,560,p)}px;opacity:${t>b+1.2?1:0}"><span style="font-size:110px;color:#e8b35a;opacity:${p}">(</span>${types('شمس',84,6,'opacity:.95')}<span style="font-size:110px;color:#e8b35a;opacity:${p}">)</span></div>
  <div class="abs" style="top:500px;right:${lerp(900,500,p)}px;width:14px;height:200px;background:linear-gradient(90deg,transparent,rgba(230,240,255,.8),transparent);opacity:${p>0&&p<1?1:0}"></div>
  <div class="abs lbl" style="top:800px;width:100%;text-align:center;font-size:38px;${rise(t,c)}"><span class="gold">انسخ</span> ثم <span class="gold">ضع النسخة بين قوسين</span> · عمليةٌ آلية بسيطة</div>`;
};

// 18: «لا تُطبَعُ مرآةُ (س)»
S['18'] = (t, D, cue) => {
  const {rise, types} = H();
  const a = cue('تُطْبَعُ مِرْآةُ'), b = cue('لَا تُطْبَعُ مِرْآةُ'), c = cue('هَذِهِ هِيَ اللُّغَةُ');
  const mir = 'background:linear-gradient(#c9d6df,#7f93a3);';
  return `
  <div class="abs" style="top:170px;width:100%;text-align:center;${rise(t,a)}">${types('تُطبَعُ',64)} ${types('مرآةُ',64,6,mir)} <span style="font-size:84px;color:#e8b35a">( س )</span></div>
  <div class="abs" style="top:330px;width:100%;text-align:center;${rise(t,a+1)}"><span class="card" style="position:relative;font-size:38px">= ستطبع الآلةُ مرآةَ «س»</span></div>
  <div class="abs" style="top:500px;width:100%;text-align:center;${rise(t,b)}">${types('لا',64,6,'background:linear-gradient(#b8392b,#7d241a);color:#fff;')} ${types('تُطبَعُ',64)} ${types('مرآةُ',64,6,mir)} <span style="font-size:84px;color:#e8b35a">( س )</span></div>
  <div class="abs" style="top:660px;width:100%;text-align:center;${rise(t,b+1)}"><span class="card" style="position:relative;font-size:38px">= مرآةُ «س» لن تُطبع أبدًا</span></div>
  <div class="abs lbl" style="top:860px;width:100%;text-align:center;font-size:40px;${rise(t,c)}">هذه هي اللغة كلُّها</div>`;
};

// 19: بناء ج
S['19'] = (t, D, cue) => {
  const {rise, types, out, tw, lerp, fade, stamp} = H();
  const a = cue('خُذِ العِبَارَةَ القَصِيرَة'), b = cue('وَضَعْ بَعْدَهَا'), c = cue('سَنُسَمِّيهَا');
  const red = 'background:linear-gradient(#b8392b,#7d241a);color:#fff;', mir = 'background:linear-gradient(#c9d6df,#7f93a3);';
  const phrase = s => `${types('لا',58,5,red+s)} ${types('تُطبَعُ',58,5,s)} ${types('مرآةُ',58,5,mir+s)}`;
  const p = out(tw(t, b + .4, 1.6));
  return `
  <div class="abs lbl" style="top:120px;width:100%;text-align:center;font-size:36px;${rise(t,0)}">الحركة التي يقوم عليها كلُّ شيء</div>
  <div class="abs" style="top:330px;right:${lerp(700,980,p)}px;${fade(t,a)}">${phrase('')}</div>
  <div class="abs" style="top:${lerp(140,330,p)}px;right:${lerp(700,190,p)}px;opacity:${t>b?1:0};transform:scale(${lerp(1.1,.92,p)})"><span style="font-size:96px;color:#e8b35a;opacity:${p}">(</span>${phrase('')}<span style="font-size:96px;color:#e8b35a;opacity:${p}">)</span></div>
  <div class="abs" style="top:560px;width:100%;text-align:center;${stamp(t,c,-4)}"><span style="font-family:Ruqaa;font-size:220px;color:#e8b35a;text-shadow:0 0 40px rgba(232,179,90,.5)">ج</span></div>
  <div class="abs lbl" style="top:900px;width:100%;text-align:center;font-size:32px;${rise(t,c+.6)}">الجملة «ج» = العبارة + نسختها بين قوسين</div>`;
};

// 20: قراءة ج
S['20'] = (t, D, cue) => {
  const {rise, types, out, tw, lerp, fade, stamp} = H();
  const a = cue('جِيم تَقُول'), b = cue('فَمَا هِيَ هَذِهِ المِرْآة'), c = cue('إِنَّهَا جِيم'), d = cue('أَنَا لَنْ أُطْبَعَ'), e = cue('لَمْ نَكْتُبْ');
  const red = 'background:linear-gradient(#b8392b,#7d241a);color:#fff;', mir = 'background:linear-gradient(#c9d6df,#7f93a3);';
  const phrase = (s='') => `${types('لا',46,4,red+s)} ${types('تُطبَعُ',46,4,s)} ${types('مرآةُ',46,4,mir+s)}`;
  const full = (s='') => `${phrase(s)}<span style="font-size:72px;color:#e8b35a">(</span>${phrase(s)}<span style="font-size:72px;color:#e8b35a">)</span>`;
  const p = out(tw(t, b + .5, 1.4)); const m = t > c ? 1 : 0;
  return `
  <div class="abs" style="top:140px;width:100%;text-align:center"><span style="font-family:Ruqaa;font-size:70px;color:#e8b35a">ج = </span>${full()}</div>
  <div class="abs lbl" style="top:300px;width:100%;text-align:center;font-size:34px;${rise(t,a)}">ج تقول: مرآةُ <span class="gold">«لا تُطبَعُ مرآةُ»</span> لن تُطبَع أبدًا</div>
  <div class="abs" style="top:430px;width:100%;text-align:center;${fade(t,b)}"><span class="lbl" style="font-size:32px">ما هي هذه المرآة؟ ⟵ </span></div>
  <div class="abs" style="top:${lerp(560,520,p)}px;width:100%;text-align:center;opacity:${t>b+.5?1:0};filter:drop-shadow(0 0 ${m*24}px rgba(232,179,90,.9))">${full(m?'outline:3px solid #e8b35a;':'')}</div>
  <div class="abs" style="top:690px;width:100%;text-align:center;${stamp(t,c,-3)}"><span class="stamp" style="color:#e8b35a;font-size:54px;mix-blend-mode:normal">إنها ج نفسها، حرفًا بحرف</span></div>
  <div class="abs" style="top:830px;left:620px;width:680px;${rise(t,d)}"><div class="card" style="position:relative;font-size:54px;text-align:center;border-radius:40px">ج: «أنا لن أُطبَع»</div></div>
  <div class="abs lbl" style="top:990px;width:100%;text-align:center;font-size:28px;${fade(t,e)}">لم نكتب كلمة «أنا»… المرآة هي التي صنعت الإشارة إلى النفس</div>`;
};

// شجرة القرار (تُستخدم أيضًا في الفصل 5)
function tree(t, cue, w) {
  const {rise, stamp, fade} = H();
  return `
  <svg class="abs" style="left:0;top:0" width="1920" height="1080"><g stroke="#c8793f" stroke-width="6" fill="none" stroke-linecap="round">
   <path d="M960 290 L960 360 L520 360 L520 450" stroke-dasharray="1200" stroke-dashoffset="${1200*(1-H().out(H().tw(t,w.a,1)))}"/>
   <path d="M960 360 L1400 360 L1400 450" stroke-dasharray="1200" stroke-dashoffset="${1200*(1-H().out(H().tw(t,w.c,1)))}"/></g></svg>
  <div class="abs" style="top:150px;width:100%;text-align:center;${rise(t,0)}"><div class="card" style="display:inline-block;position:relative;font-size:46px">${w.q}</div></div>
  <div class="abs" style="top:470px;left:1180px;width:440px;text-align:center;${rise(t,w.a)}"><div class="card" style="position:relative;font-size:40px">${w.yes}</div></div>
  <div class="abs" style="top:640px;left:1190px;width:420px;text-align:center;${fade(t,w.b)}"><div class="lbl" style="font-size:30px">${w.yesWhy}</div></div>
  <div class="abs" style="top:740px;left:1250px;${stamp(t,w.b+.6,-10)}"><div class="stamp" style="color:#b8392b;font-size:58px;mix-blend-mode:normal">✗ ${w.yesStamp}</div></div>
  <div class="abs" style="top:470px;left:300px;width:440px;text-align:center;${rise(t,w.c)}"><div class="card" style="position:relative;font-size:40px">${w.no}</div></div>
  <div class="abs" style="top:740px;left:250px;${stamp(t,w.d,6)}"><div class="stamp" style="color:#7fae5f;font-size:52px;mix-blend-mode:normal">✓ ${w.noStamp}</div></div>`;
}
SCENES._tree = tree;

// 21: الشجرة
S['21'] = (t, D, cue) => tree(t, cue, {
  q: 'هل تطبع الآلةُ <b>ج</b>؟', a: cue('لَوْ طَبَعَتْهَا'), b: cue('وَالآلَةُ أَمِينَة'), c: cue('إِذَنْ، لَنْ تَطْبَعَهَا'), d: cue('إِذَنْ، جِيم صَادِقَة'),
  yes: 'طبعتها', yesWhy: 'فتكون ج كاذبة… والآلة أمينة', yesStamp: 'مستحيل', no: 'لم تطبعها', noStamp: 'ج صادقة… ولا تُطبَع'});

// 22: لا ج ولا نقيضها
S['22'] = (t, D, cue) => {
  const {rise, stamp, fade} = H();
  const a = cue('نَقِيضُ جِيم'), b = cue('لَنْ تَطْبَعَهُ أَيْضًا'), c = cue('الآلَةُ نَاقِصَة'), d = cue('لَا لِعَيْبٍ');
  return `
  <div class="abs" style="left:730px;top:300px;opacity:.85">${press(t,{paper:'٧ عددٌ أوّلي',w:460,glow:.6})}</div>
  <div class="abs" style="top:200px;right:170px;width:470px;${rise(t,0)}"><div class="card" style="position:relative;font-size:42px;text-align:center">ج<br><span style="font-size:30px">«أنا لن أُطبَع»</span></div></div>
  <div class="abs" style="top:430px;right:230px;${stamp(t,.6,-8)}"><div class="stamp" style="color:#b8392b;font-size:46px">لا تُطبَع</div></div>
  <div class="abs" style="top:200px;left:170px;width:470px;${rise(t,a)}"><div class="card" style="position:relative;font-size:42px;text-align:center">نقيضُ ج<br><span style="font-size:30px">«ج ستُطبَع» ← كذب</span></div></div>
  <div class="abs" style="top:430px;left:230px;${stamp(t,b,7)}"><div class="stamp" style="color:#b8392b;font-size:46px">لا تُطبَع</div></div>
  <div class="abs" style="top:860px;width:100%;text-align:center;${stamp(t,c,0)}"><span style="font-family:Cairo;font-weight:900;font-size:66px;color:#e8b35a">الآلة ناقصة</span></div>
  <div class="abs lbl" style="top:970px;width:100%;text-align:center;font-size:30px;${fade(t,d)}">لا لعيبٍ في تصميمها… بل لأنها تستطيع الكلام عن نفسها</div>`;
};

// 23: سمليان، ثم الدخول إلى المطبعة
S['23'] = (t, D, cue) => {
  const {rise, out, tw, lerp, fade} = H();
  const a = cue('رِيمُونْد سْمَلْيَان'), b = cue('لَكِنَّهَا تَبْقَى لُعْبَة'), c = cue('مُخَبَّأَةً دَاخِلَ الحِسَاب');
  const z = out(tw(t, b, D - b - .4));
  const nums = Array.from({length: 46}, (_, i) => {const x = (i * 397) % 1800 + 40, y = (i * 263) % 980 + 40, n = ['٢','٣','٥','٧','×','=','٠','١','+','٢٤٣٠','٣⁵'][i % 11];
    return `<span class="abs ltr" style="left:${x}px;top:${y}px;font-size:${30 + (i % 5) * 14}px;color:rgba(232,179,90,${.25 + (i % 4) * .15});font-family:Amiri">${n}</span>`;}).join('');
  return `
  <div class="abs" style="left:${lerp(650,-1900,z)}px;top:${lerp(150,-1700,z)}px;transform-origin:310px 470px;transform:scale(${lerp(1,6,z)});opacity:${1 - z * .9}">${press(t,{w:620,glow:.9})}</div>
  <div class="abs" style="inset:0;opacity:${z}">${nums}</div>
  <div class="abs" style="top:780px;right:160px;${rise(t,a)};opacity:${(t>a?1:0)*(1-z)}"><div class="card" style="position:relative;font-size:36px">اللغز: <b>ريموند سمَليان</b><br><span style="font-size:26px">عالم منطق أمريكي (1919–2017)</span></div></div>
  <div class="abs" style="top:460px;width:100%;text-align:center;${fade(t,c)}"><span style="font-family:Cairo;font-weight:900;font-size:76px;color:#fff3d6;text-shadow:0 0 30px #000">الآلة… داخل الحساب</span></div>`;
};
})();
