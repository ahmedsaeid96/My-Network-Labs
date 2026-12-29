// الفصل 4: الجسور الثلاثة — مشاهد 24 إلى 30
(function () {
const H = () => window.H, S = window.SCENES;
const mir = 'background:linear-gradient(#c9d6df,#7f93a3);', red = 'background:linear-gradient(#b8392b,#7d241a);color:#fff;';

function bridge(t, a, n, left, right) {
  const {out, tw, rise} = H(); const p = out(tw(t, a + .4, 1.2));
  return `<div class="abs" style="top:120px;left:0;width:1920px;height:360px">
   <div class="abs" style="left:300px;top:40px;${rise(t,a)}"><div class="card" style="position:relative;font-size:48px;width:360px;text-align:center">${left}</div></div>
   <div class="abs" style="right:300px;top:40px;${rise(t,a)}"><div class="card" style="position:relative;font-size:48px;width:360px;text-align:center">${right}</div></div>
   <svg class="abs" style="left:0;top:0" width="1920" height="360"><path d="M680 110 Q960 ${-40} 1240 110" stroke="#e8b35a" stroke-width="8" fill="none" stroke-dasharray="700" stroke-dashoffset="${700 * (1 - p)}"/>
   <path d="M680 140 L1240 140" stroke="#c8793f" stroke-width="6" stroke-dasharray="560" stroke-dashoffset="${560 * (1 - p)}"/>
   ${[0,1,2,3,4].map(i => `<line x1="${760 + i * 100}" y1="${140}" x2="${760 + i * 100}" y2="${110 - Math.sin((i + .5) / 5 * Math.PI) * 95 * 0.8}" stroke="#c8793f" stroke-width="4" opacity="${p}"/>`).join('')}</svg>
   <div class="abs" style="left:900px;top:200px;width:120px;text-align:center;opacity:${p}"><span style="font-family:Cairo;font-weight:900;font-size:40px;color:#120d0a;background:#e8b35a;border-radius:50%;display:inline-block;width:64px;height:64px;line-height:64px">${n}</span></div></div>`;
}

// 24: الجسر الأول
S['24'] = (t, D, cue) => {
  const {rise, stamp, fade, types} = H();
  const b = cue('بَدِيهِيَّات'), c = cue('ثُمَّ يُطَبِّقُ'), d = cue('أَيْ مَا يَطْبَعُه'), e = cue('بْرُوف');
  const steps = ['لكلِّ عددٍ عددٌ يليه', '⟵ قاعدة', '⟵ قاعدة', '⟵ جملةٌ مُثبَتة'];
  return bridge(t, 0, '١', 'يُثبَت', 'يُطبَع') + `
  <div class="abs" style="top:560px;right:240px;display:flex;gap:26px;align-items:center;direction:rtl">
   ${steps.map((x, i) => `<div style="${rise(t, i ? c + i * .7 : b)}"><div class="card" style="position:relative;font-size:${i ? 30 : 36}px;padding:16px 26px;${i == 3 ? 'outline:4px solid #e8b35a' : ''}">${x}</div></div>`).join('')}</div>
  <div class="abs lbl" style="top:700px;right:240px;font-size:28px;${fade(t,b+.5)}">بديهية: جملةٌ نقبلها بلا برهان</div>
  <div class="abs" style="top:740px;left:300px;${rise(t,d)}"><div class="card" style="position:relative;width:420px;height:260px;font-size:26px;line-height:1.6">٠ = ٠<br>س + ٠ = س<br>…</div></div>
  <div class="abs ltr" style="top:830px;left:330px;${stamp(t,e,-12)}"><div class="stamp" style="color:#b8392b;font-size:72px;font-family:Cairo">PROOF</div></div>
  <div class="abs lbl" style="top:1010px;left:300px;font-size:26px;${fade(t,e+.4)}">بروفة الطباعة = برهان</div>`;
};

// 25: الجمل أرقام — قطع الرصاص تنقلب
S['25'] = (t, D, cue) => {
  const {rise, out, tw, fade} = H();
  const a = cue('الجُمَلُ أَرْقَام'), b = cue('عَلَى ظَهْرِ كُلِّ قِطْعَةٍ'), c = cue('خُذِ المُعَادَلَة'), d = cue('لِلصِّفْرِ الرَّقْمُ'), e = cue('لِعَلَامَةِ يُسَاوِي');
  const blk = (front, back, tf, i) => { const p = out(tw(t, tf + i * .15, .7)); const ang = p * 180;
    return `<div style="width:210px;height:270px;perspective:900px;display:inline-block;margin:0 18px">
     <div style="position:relative;width:100%;height:100%;transform-style:preserve-3d;transform:rotateY(${ang}deg)">
      <div class="type ltr" style="position:absolute;inset:0;font-size:150px;backface-visibility:hidden">${front}</div>
      <div class="type ltr" style="position:absolute;inset:0;font-size:150px;backface-visibility:hidden;transform:rotateY(180deg);background:linear-gradient(#e8b35a,#a8742e);color:#1b1410">${back}</div></div></div>`; };
  return bridge(t, 0, '٢', 'جملة', 'رقم').replace('top:120px', 'top:40px') + `
  <div class="abs" style="top:480px;width:100%;text-align:center;direction:ltr;${fade(t,c)}">${blk('0', '1', d, 0)}${blk('=', '5', e, 1)}${blk('0', '1', d, 2)}</div>
  <div class="abs lbl" style="top:800px;width:100%;text-align:center;font-size:34px;${rise(t,b)}">على ظهر كلِّ قطعة رصاص… رقم</div>`;
};

// 26: 2430
S['26'] = (t, D, cue) => {
  const {rise, fade, stamp, out, tw} = H();
  const a = cue('اثْنَانِ أُسُّ'), b = cue('ثَلَاثَةٍ أُسُّ'), c = cue('خَمْسَةٍ أُسُّ'), d = cue('وَالنَّتِيجَة'), e = cue('وَلِأَنَّ لِكُلِّ'), f = cue('نَعُودَ مِنَ الرَّقْمِ');
  const term = (txt, tt) => `<span style="${rise(t,tt,.5,30)};display:inline-block">${txt}</span>`;
  return `
  <div class="abs ltr" style="top:150px;width:100%;text-align:center;font-family:Amiri;font-size:56px;color:#d8c7a6">${['0','=','0'].map((x,i)=>`<span style="margin:0 30px">${x}<sub style="font-size:28px;color:#e8b35a"> ${[1,5,1][i]}</sub></span>`).join('')}</div>
  <div class="abs ltr" style="top:330px;width:100%;text-align:center;font-family:Amiri;font-size:110px;color:#fff3d6">
   ${term('2<sup style="font-size:60px;color:#e8b35a">1</sup>', a)} ${term('×', b)} ${term('3<sup style="font-size:60px;color:#e8b35a">5</sup>', b)} ${term('×', c)} ${term('5<sup style="font-size:60px;color:#e8b35a">1</sup>', c)}</div>
  <div class="abs ltr" style="top:520px;width:100%;text-align:center;${stamp(t,d,-3)}"><span style="font-family:Cairo;font-weight:900;font-size:170px;color:#e8b35a;text-shadow:0 0 50px rgba(232,179,90,.5)">= 2430</span></div>
  <div class="abs ltr" style="top:790px;width:100%;text-align:center;font-family:Amiri;font-size:54px;color:#d8c7a6;${rise(t,e)}">2430 = 2 × 3<sup>5</sup> × 5 &nbsp; <span style="color:#e8b35a">⟶</span> &nbsp; 0 = 0</div>
  <div class="abs lbl" style="top:900px;width:100%;text-align:center;font-size:30px;${fade(t,f)}">لكلِّ عدد تحليلٌ واحدٌ فقط إلى أعداد أولية ⟸ الطريق يعود دائمًا</div>
  <div class="abs lbl" style="bottom:26px;left:46px;font-size:20px;opacity:.6">تبسيط: جدول رموز غودل الأصلي مختلف</div>`;
};

// 27: البرهان رقم واحد
S['27'] = (t, D, cue) => {
  const {rise, fade, out, tw, lerp, stamp} = H();
  const a = cue('أَسْطُرٌ مِنَ المُعَادَلَات'), b = cue('لِكُلِّ سَطْرٍ رَقْم'), c = cue('رَقْمٌ وَاحِدٌ ضَخْم'), d = cue('وَهُنَا يَحْدُثُ الانْقِلَاب'), e = cue('تَمَامًا مِثْلَ'), f = cue('حَرْفِيًّا');
  const lines = ['0 = 0', 'S(0) = 1', '1 + 1 = 2', '2 = 2'], nums = ['2430', '81 920…', '7 290 000…', '96 040…'];
  const z = out(tw(t, c, 1.2));
  return `
  <div class="abs" style="top:110px;right:220px;width:560px;${rise(t,a)}"><div class="card ltr" style="position:relative;font-size:40px;line-height:1.9;text-align:left">${lines.map((l,i)=>`<div>${l}</div>`).join('')}</div></div>
  ${nums.map((n,i)=>`<div class="abs ltr" style="top:${150+i*76 + z*(330-i*76-150+150)}px;left:${lerp(1020,760,z)-i*0}px;font-family:Cairo;font-weight:700;font-size:34px;color:#e8b35a;opacity:${(t>b+i*.4?1:0)*(1-z)}">⟵ ${n}</div>`).join('')}
  <div class="abs ltr" style="top:240px;left:180px;width:760px;font-family:Cairo;font-weight:900;font-size:44px;color:#fff3d6;word-break:break-all;line-height:1.3;${fade(t,c+.4)}">2<sup>2430</sup>·3<sup>81920…</sup>·5<sup>7290000…</sup>·7<sup>96040…</sup> = <span style="color:#e8b35a">رقمُ البرهان</span></div>
  <div class="abs" style="top:620px;left:200px;${rise(t,d)}"><div class="card" style="position:relative;font-size:40px">«ب برهانٌ للعبارة ع»</div></div>
  <div class="abs" style="top:620px;right:200px;${rise(t,e)}"><div class="card" style="position:relative;font-size:40px">«٧ عددٌ أوّلي»</div></div>
  <div class="abs" style="top:632px;width:100%;text-align:center;${fade(t,e+.4)}"><span style="font-family:Cairo;font-weight:900;font-size:70px;color:#e8b35a">≡</span></div>
  <div class="abs lbl" style="top:770px;width:100%;text-align:center;font-size:34px;${fade(t,e+.6)}">كلتاهما علاقةٌ حسابيةٌ عادية بين أعداد</div>
  <div class="abs" style="top:860px;width:100%;text-align:center;${stamp(t,f,-3)}"><span style="font-family:Cairo;font-weight:900;font-size:58px;color:#fff3d6">الحساب يتكلم عن البراهين</span></div>`;
};

// 28: الجسر الثالث — القالب
S['28'] = (t, D, cue) => {
  const {rise, fade, out, tw, lerp, types} = H();
  const a = cue('تَذَكَّرْ مِرْآةَ'), b = cue('تَصِيرُ هَذِهِ العَمَلِيَّةُ حِسَابًا'), c = cue('كَتَبَ غُودِل قَالَبًا'), d = cue('ثُمَّ أَخَذَ رَقْمَ'), e = cue('وَوَضَعَهُ مَكَانَ');
  const p = out(tw(t, e, 1.3));
  return bridge(t, 0, '٣', 'حساب', 'مرآة').replace('top:120px', 'top:30px') + `
  <div class="abs" style="top:400px;width:100%;text-align:center;${rise(t,b)}"><span class="lbl ltr" style="font-size:40px">مرآة(<span class="gold">ن</span>) &nbsp;=&nbsp; دالّة حسابية مثل &nbsp;ن × ن</span></div>
  <div class="abs" style="top:540px;left:230px;width:1460px;${rise(t,c)}"><div class="card" style="position:relative;font-size:52px;text-align:center;padding:40px">لا يوجد عددٌ هو برهانٌ لمرآة العبارة ذات الرقم
   <span style="display:inline-block;width:110px;height:84px;border:5px dashed #b8392b;vertical-align:middle;border-radius:8px;position:relative">${p>0?`<span style="position:absolute;inset:0;font-family:Ruqaa;color:#b8392b;opacity:${p}">ن</span>`:''}</span></div></div>
  <div class="abs lbl" style="top:770px;width:100%;text-align:center;font-size:30px;${fade(t,c+1)}">قالب: جملةٌ عن الأعداد فقط</div>
  <div class="abs" style="top:${lerp(860,640,p)}px;left:${lerp(1500,690,p)}px;${fade(t,d)};opacity:${t<d?0:1-p}"><span style="font-family:Ruqaa;font-size:90px;color:#e8b35a;background:#2a1c12;border:3px solid #e8b35a;border-radius:14px;padding:0 26px">ن</span><div class="lbl" style="font-size:24px">رقمُ القالب نفسه</div></div>`;
};

// 29: لا حلقة مفرغة
S['29'] = (t, D, cue) => {
  const {rise, fade, stamp, out, tw} = H();
  const a = cue('أَلَا يَكْبُرُ'), b = cue('سُؤَالٌ مُمْتَاز'), c = cue('بَلْ وَضَعَ رَقْمَ القَالَب'), d = cue('لَا حَلْقَةَ مُفْرَغَة');
  const g = out(tw(t, a, b - a + .5));
  const spiral = Array.from({length: 7}, (_, i) => `<div class="abs" style="left:${470 - i * 38 * g}px;top:${400 - i * 34 * g}px;width:${140 + i * 76 * g}px;height:${140 + i * 68 * g}px;border:3px solid rgba(232,179,90,${.8 - i * .1});border-radius:50%;transform:rotate(${t * 40 + i * 30}deg)"></div>`).join('');
  return `
  <div class="abs" style="left:0;top:0;${fade(t,a)}">${spiral}<div class="abs ltr" style="left:470px;top:440px;width:140px;text-align:center;font-family:Cairo;font-weight:900;font-size:${34 + 40 * g}px;color:#fff3d6">#${Math.round(2430 * Math.pow(10, 3 * g))}</div></div>
  <div class="abs" style="left:430px;top:780px;${stamp(t,b,-10)}"><div class="stamp" style="color:#b8392b;font-size:56px">✗ حلقةٌ مفرغة</div></div>
  <div class="abs" style="right:180px;top:300px;width:700px;${rise(t,c)}"><div class="card" style="position:relative;font-size:40px;text-align:center;line-height:1.8">رقمُ <b>القالب</b> (ن)<br>+ المرآة<br>= الجملة الكاملة ج</div></div>
  <div class="abs" style="right:330px;top:680px;${stamp(t,c+1.2,6)}"><div class="stamp" style="color:#7fae5f;font-size:56px">✓ نسخٌ ولصق</div></div>
  <div class="abs lbl" style="top:960px;width:100%;text-align:center;font-size:30px;${fade(t,d)}">كما لم نكتب نحن كلمة «أنا»</div>`;
};

// 30: ج النهائية
S['30'] = (t, D, cue) => {
  const {rise, fade, stamp, out, tw} = H();
  const a = cue('عِبَارَةٌ عَنِ الأَعْدَاد'), b = cue('مَعْنَاهَا'), c = cue('مُفَارَقَةِ الكَذَّاب'), d = cue('الكَذَّابُ يَقُول'), e = cue('أَمَّا جِيم فَتَقُول');
  const strike = out(tw(t, e, .6));
  return `
  <div class="abs ltr" style="top:140px;width:100%;text-align:center;font-family:Amiri;font-size:52px;color:#d8c7a6;${rise(t,0)}">¬∃x · Prf(x, diag(<span class="gold">n</span>))</div>
  <div class="abs" style="top:230px;width:100%;text-align:center;${fade(t,0)}"><span style="font-family:Ruqaa;font-size:150px;color:#e8b35a">ج</span></div>
  <div class="abs" style="top:460px;width:100%;text-align:center;${rise(t,b)}"><div class="card" style="display:inline-block;position:relative;font-size:64px;border-radius:50px;padding:24px 60px">«أنا لا يمكن إثباتي»</div></div>
  <div class="abs" style="top:700px;right:330px;${rise(t,d)}"><div class="card" style="position:relative;font-size:44px">الكذّاب: «أنا أكذب»<div style="position:absolute;left:20px;right:20px;top:50%;height:6px;background:#b8392b;transform:scaleX(${strike});transform-origin:right"></div></div></div>
  <div class="abs" style="top:700px;left:330px;${rise(t,e)}"><div class="card" style="position:relative;font-size:44px;outline:4px solid #e8b35a">ج: «أنا لا أُثبَت»</div></div>
  <div class="abs lbl" style="top:880px;width:100%;text-align:center;font-size:34px;${fade(t,c)}">ليست مفارقة… والفرق بين الجملتين هائل</div>`;
};
})();
