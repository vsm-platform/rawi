// بيانات راوي الأساسية: الولايات، اللغات، نصوص الواجهة، الحكايات الأولية (عينات)، ورسم المشاهد.
export const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let uid=0;
export function rnd(seed){let h=0;for(const c of String(seed))h=(h*31+c.charCodeAt(0))>>>0;return()=>{h=(h*1103515245+12345)>>>0;return (h%10000)/10000}}
export const proj=(lat,lng)=>[(lng-57.9)*400/1.35+20,(23.15-lat)*300/0.85+10];
export function dist(a,b,c,d){const R=6371e3,t=Math.PI/180,x=(c-a)*t,y=(d-b)*t,h=Math.sin(x/2)**2+Math.cos(a*t)*Math.cos(c*t)*Math.sin(y/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
export const keyOf=q=>q.replace(/[^\u0600-\u06FFa-z0-9 ]/gi,'').trim().split(/\s+/).filter(w=>w.length>2).slice(0,6).join('-')||('q'+Date.now());
export const STAR='M200,12 C201.8,26.5 203.5,28.2 218,30 C203.5,31.8 201.8,33.5 200,48 C198.2,33.5 196.5,31.8 182,30 C196.5,28.2 198.2,26.5 200,12 Z';
export const LINE='M22,104 C32,95 43,94 54,99 C64,104 72,105 82,99 C106,85 132,56 158,45 C165,42 170,44 173,51 C179,67 186,90 198,104';
export const GRAD_DARK='<linearGradient id="lgd" gradientUnits="userSpaceOnUse" x1="22" y1="0" x2="198" y2="0"><stop offset="0" stop-color="#3FD0C9"/><stop offset="0.48" stop-color="#F0B66A"/><stop offset="0.68" stop-color="#F08A5A"/><stop offset="0.84" stop-color="#B57AC8"/><stop offset="1" stop-color="#C9C3FF"/></linearGradient>';
export const brand=(sub='')=>`<div class="brand"><svg viewBox="10 4 222 112" aria-hidden="true"><defs>${GRAD_DARK}</defs><path d="${LINE}" fill="none" stroke="url(#lgd)" stroke-width="11" stroke-linecap="round"/><path d="${STAR}" fill="#fff"/></svg><div>راوي<small>${sub||'RAWI'}</small></div></div>`;
export const KN={x:'تجربة يطلبها الزوار · للأهالي',o:'فرصة استثمارية · للمستثمر',s:'فجوة خدمية · للبلدية'},KC={x:'t-x',o:'t-o',s:'t-s'};
export const SKY={morning:['#9FDCE0','#E9F4EC','#FDF3E1'],noon:['#F6D9A2','#FBEBCB','#FFF6E6'],sunset:['#5B2F6B','#E07A55','#F6B26B'],night:['#0B0D28','#1F2347','#3A2E62']};
const DUNE={morning:['#EBC890','#E3A55B','#C98A47'],noon:['#EFCB8E','#E3A55B','#CE8A45'],sunset:['#D98B6A','#B85A3E','#8E3F3A'],night:['#3A3566','#2B2955','#1E1C40']};
const ROCK={morning:['#C9A27E','#A97F5C'],noon:['#D2A97E','#B08560'],sunset:['#B06A55','#7E4245'],night:['#2E2A55','#211F44']};
export function scene(kind,ph){
 const id='s'+(++uid),sk=SKY[ph],d=DUNE[ph],r=ROCK[ph],R=rnd(kind+ph);
 let s=`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}k" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${sk[0]}"/><stop offset=".6" stop-color="${sk[1]}"/><stop offset="1" stop-color="${sk[2]}"/></linearGradient><linearGradient id="${id}p" x1="0" x2="1"><stop offset="0" stop-color="#1FA8A6"/><stop offset="1" stop-color="${ph==='night'?'#2E6E8A':'#6FE3D8'}"/></linearGradient><radialGradient id="${id}g"><stop offset="0" stop-color="#FFC27A" stop-opacity=".9"/><stop offset="1" stop-color="#FFC27A" stop-opacity="0"/></radialGradient></defs><rect width="400" height="300" fill="url(#${id}k)"/>`;
 if(ph==='night'){for(let i=0;i<70;i++){const x=R()*400,y=R()*170,z=R();s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(z*1.3+.3).toFixed(2)}" fill="#fff" opacity="${(.35+z*.65).toFixed(2)}"/>`}
  s+=`<path d="M318,46 a20,20 0 1,0 14,36 a16,16 0 1,1 -14,-36z" fill="#F3E9D2"/>`;
  s+=`<path d="M70,60 L74,72 L86,76 L74,80 L70,92 L66,80 L54,76 L66,72Z" fill="#fff" opacity=".95"/>`}
 else if(ph==='sunset')s+=`<circle cx="210" cy="200" r="58" fill="#FFC27A" opacity=".85"/><circle cx="210" cy="200" r="90" fill="#FFC27A" opacity=".18"/>`;
 else if(ph==='noon')s+=`<circle cx="200" cy="56" r="22" fill="#FFF4D2"/><circle cx="200" cy="56" r="40" fill="#FFF4D2" opacity=".3"/>`;
 else s+=`<circle cx="315" cy="78" r="24" fill="#FFE7B0"/><circle cx="315" cy="78" r="44" fill="#FFE7B0" opacity=".28"/>`;
 if(kind==='wadi'){
  s+=`<path d="M0,0 L0,300 L130,300 C105,250 140,205 110,160 C92,120 125,70 96,0Z" fill="${r[0]}"/><path d="M0,40 L0,300 L80,300 C70,250 96,200 72,150 C58,110 80,80 60,40Z" fill="${r[1]}" opacity=".7"/>
  <path d="M400,0 L400,300 L270,300 C295,250 262,205 290,160 C308,120 276,70 304,0Z" fill="${r[0]}"/><path d="M400,30 L400,300 L322,300 C333,250 304,200 330,150 C344,110 320,80 342,30Z" fill="${r[1]}" opacity=".7"/>
  <ellipse cx="200" cy="262" rx="150" ry="34" fill="url(#${id}p)"/><path d="M110,258 q30,-6 60,0 M210,270 q34,-6 68,0 M150,276 q20,-4 40,0" stroke="#fff" stroke-opacity=".55" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  for(const [x,y,h] of [[118,168,34],[286,160,40]]){s+=`<path d="M${x},${y} q2,-${h/2} 0,-${h}" stroke="${ph==='night'?'#15143A':'#5E6B3A'}" stroke-width="3" fill="none"/><path d="M${x},${y-h} q-16,-2 -22,8 M${x},${y-h} q16,-2 22,8 M${x},${y-h} q-10,-12 -20,-10 M${x},${y-h} q10,-12 20,-10" stroke="${ph==='night'?'#15143A':'#4F7A3E'}" stroke-width="4" fill="none" stroke-linecap="round"/>`}
 }else{
  s+=`<path d="M0,198 C80,170 140,186 200,176 C270,163 330,186 400,170 L400,300 L0,300Z" fill="${d[0]}"/>
  <path d="M0,232 C60,214 110,214 160,192 C178,184 190,186 200,204 C222,240 300,224 400,228 L400,300 L0,300Z" fill="${d[1]}"/>
  <path d="M160,192 C178,184 190,186 200,204 C188,200 176,198 160,192Z" fill="#fff" opacity=".18"/>
  <path d="M0,268 C90,248 200,264 280,250 C330,242 370,252 400,247 L400,300 L0,300Z" fill="${d[2]}"/>`;
  if(kind==='fort'){const c=ph==='night'?'#2A2858':'#D9B48A',c2=ph==='night'?'#201E48':'#C49A6C';
   s+=`<g transform="translate(130,128)"><rect x="0" y="36" width="140" height="62" fill="${c}"/><rect x="-6" y="6" width="34" height="92" fill="${c2}"/><rect x="112" y="16" width="34" height="82" fill="${c2}"/>${[0,8,16,24].map(i=>`<rect x="${-6+i+1}" y="0" width="5" height="8" fill="${c2}"/><rect x="${112+i+1}" y="10" width="5" height="8" fill="${c2}"/>`).join('')}<path d="M60,98 v-26 a10,10 0 0,1 20,0 v26z" fill="${ph==='night'?'#FFB866':'#7A4E2E'}"/><rect x="34" y="52" width="8" height="12" fill="#7A4E2E" opacity=".6"/><rect x="98" y="52" width="8" height="12" fill="#7A4E2E" opacity=".6"/></g>`}
  if(kind==='camp'){const t=ph==='night'?'#3B3768':'#F3E3CC';
   s+=`<circle cx="214" cy="252" r="60" fill="url(#${id}g)" opacity="${ph==='night'?1:.25}"/><path d="M120,252 L160,200 L200,252Z" fill="${t}"/><path d="M152,252 L160,226 L168,252Z" fill="#FFB866" opacity="${ph==='night'?1:.4}"/><path d="M230,256 L262,214 L294,256Z" fill="${t}"/><path d="M256,256 L262,236 L268,256Z" fill="#FFB866" opacity="${ph==='night'?1:.4}"/><path d="M208,258 l6,-14 l6,14z" fill="#FF8A3D"/><path d="M211,258 l3,-8 l3,8z" fill="#FFE08A"/>`}
  if(kind==='home'){const c=ph==='night'?'#2A2858':'#E8CBA2';
   s+=`<g transform="translate(150,150)"><rect x="0" y="30" width="100" height="70" fill="${c}"/><rect x="62" y="6" width="38" height="94" fill="${c}" opacity=".92"/><rect x="18" y="56" width="22" height="44" rx="10" fill="#7A4E2E"/><rect x="72" y="30" width="10" height="14" fill="#FFB866"/><circle cx="52" cy="50" r="5" fill="#FFB866"/><circle cx="52" cy="50" r="16" fill="#FFB866" opacity=".25"/></g>`}
 }
 return s+'</svg>';
}


export const WIL={ibra:{ar:'إبراء',lat:22.69,lng:58.53},mud:{ar:'المضيبي',lat:22.57,lng:58.12},sin:{ar:'سناو',lat:22.50,lng:58.03},qab:{ar:'القابل',lat:22.57,lng:58.69},bid:{ar:'بدية',lat:22.45,lng:58.80},wbk:{ar:'وادي بني خالد',lat:22.61,lng:59.09},dim:{ar:'دماء والطائيين',lat:22.99,lng:58.72}};
export const FOCUS=['wbk','bid'];
export const LANGS={ar:{n:'العربية',dir:'rtl'},en:{n:'English',dir:'ltr'},hi:{n:'हिन्दी',dir:'ltr'},ur:{n:'اردو',dir:'rtl'},ml:{n:'മലയാളം',dir:'ltr'}};
export const UI={
 bikesafe:{ar:'الخوذة إلزامية، ولا قيادة بعد الغروب ولا للأطفال دون 16. القيادة مع مدرّب مرخّص فقط. الطوارئ: 9999',en:'Helmet required; no riding after sunset or under 16. Ride only with a licensed guide. Emergency: 9999'},
 hello:{ar:'اسمع الشرقية من أهلها',en:'Hear Sharqiyah from its people',hi:'शरक़िया को उसके लोगों से सुनिए',ur:'شرقیہ کو اس کے لوگوں سے سنیے',ml:'ശർഖിയ അവിടത്തെ ആളുകളിൽ നിന്ന് കേൾക്കൂ'},
 sub:{ar:'حكايات بأصوات أصحابها، مترجمة بلغتك، ثم تجربة معهم',en:'Stories in their own voices, translated for you — then meet the storyteller',hi:'उनकी अपनी आवाज़ में कहानियाँ, आपकी भाषा में — फिर कहानीकार से मिलिए',ur:'انہی کی آواز میں کہانیاں، آپ کی زبان میں — پھر کہانی سنانے والے سے ملیے',ml:'അവരുടെ സ്വന്തം ശബ്ദത്തിൽ കഥകൾ, നിങ്ങളുടെ ഭാഷയിൽ — പിന്നെ കഥ പറയുന്നയാളെ കാണാം'},
 time:{ar:'كم وقتك؟',en:'How much time?',hi:'कितना समय है?',ur:'کتنا وقت ہے؟',ml:'എത്ര സമയം?'},
 go:{ar:'ابدأ رحلتي',en:'Start my journey',hi:'मेरी यात्रा शुरू करें',ur:'میرا سفر شروع کریں',ml:'യാത്ര തുടങ്ങാം'},
 jt:{ar:'رحلتك من الوادي إلى النجوم',en:'From the wadi to the stars',hi:'वादी से तारों तक',ur:'وادی سے ستاروں تک',ml:'വാദി മുതൽ നക്ഷത്രങ്ങൾ വരെ'},
 lock:{ar:'تُفتح في مكانها',en:'Unlocks on site',hi:'वहीं पहुँचकर खुलेगी',ur:'وہیں پہنچ کر کھلے گی',ml:'സ്ഥലത്ത് എത്തുമ്പോൾ തുറക്കും'},
 unlock:{ar:'امسح رمز المكان لتفتح الحكاية كاملة',en:'Scan the site code to unlock the full story',hi:'पूरी कहानी के लिए जगह का कोड स्कैन करें',ur:'پوری کہانی کے لیے جگہ کا کوڈ اسکین کریں',ml:'മുഴുവൻ കഥയ്ക്കായി കോഡ് സ്കാൻ ചെയ്യൂ'},
 invite:{ar:'يدعوك',en:'invites you',hi:'आपको बुलाते हैं',ur:'آپ کو بلاتے ہیں',ml:'നിങ്ങളെ ക്ഷണിക്കുന്നു'},
 book:{ar:'احجز عبر واتساب',en:'Book on WhatsApp',hi:'व्हाट्सऐप पर बुक करें',ur:'واٹس ایپ پر بک کریں',ml:'വാട്സ്ആപ്പിൽ ബുക്ക് ചെയ്യൂ'},
 safety:{ar:'البرك عميقة في أماكن. لا تقفز من الصخور، وألبس الأطفال سترات النجاة. الطوارئ: 9999',en:'Pools are deep in places. Don’t jump from rocks; children should wear life jackets. Emergency: 9999',hi:'तालाब कई जगह गहरे हैं। चट्टानों से न कूदें, बच्चों को लाइफ जैकेट पहनाएँ। आपातकाल: 9999',ur:'تالاب کئی جگہ گہرے ہیں۔ چٹانوں سے چھلانگ نہ لگائیں، بچوں کو لائف جیکٹ پہنائیں۔ ہنگامی نمبر: 9999',ml:'കുളങ്ങൾ പലയിടത്തും ആഴമുള്ളതാണ്. പാറകളിൽ നിന്ന് ചാടരുത്, കുട്ടികൾക്ക് ലൈഫ് ജാക്കറ്റ് ധരിപ്പിക്കുക. അടിയന്തരം: 9999'},
 t1:{ar:'البداية',en:'Start',hi:'शुरू',ur:'شروع',ml:'തുടക്കം'},t2:{ar:'رحلتي',en:'Journey',hi:'यात्रा',ur:'سفر',ml:'യാത്ര'},t3:{ar:'الحكاية',en:'Story',hi:'कहानी',ur:'کہانی',ml:'കഥ'},t4:{ar:'سمائي',en:'My sky',hi:'मेरा आसमान',ur:'میرا آسمان',ml:'എന്റെ ആകാശം'},
 ask:{ar:'اكتب سؤالك…',en:'Type your question…',hi:'अपना सवाल लिखें…',ur:'اپنا سوال لکھیں…',ml:'ചോദ്യം എഴുതൂ…'}
};
export const OLD_SAMPLES=[
{
"id": "s1",
"site": "برك مقل · وادي بني خالد",
"w": "wbk",
"kind": "wadi",
"ph": "morning",
"time": "8:00",
"teller": "ناصر",
"ini": "ن",
"tcol": "#1FA8A6",
"village": "قرية مقل",
"min": "1:30",
"lat": 22.6155,
"lng": 59.0905,
"r": 350,
"safe": 1,
"title": {
"ar": "الماء الذي لا يغيب",
"en": "The water that never leaves"
},
"lines": [
{
"ar": "هذا الماء يا ضيفنا ما انقطع يومًا، لا في قيظ ولا في سنة محل.",
"en": "This water, our guest, has never stopped — not in the hottest summer, not in a year of drought."
},
{
"ar": "الناس يشوفون بركة زرقاء، ونحن نشوف حياة الوادي كله: النخل والموز والبيوت.",
"en": "People see a blue pool; we see the life of the whole wadi — the palms, the bananas, the houses."
},
{
"ar": "البرك هادئة في الظاهر، لكن بعضها عميق أكثر مما تتخيل.",
"en": "The pools look calm, but some are deeper than you imagine."
},
{
"ar": "اسبح حيث تسبح العائلات، وإذا شفت الماء يعلو بعد مطر فاطلع فورًا.",
"en": "Swim where families swim, and if the water rises after rain, get out at once."
}
],
"listens": 0,
"books": 0,
"order": 0
},
{
"id": "s2",
"site": "عين حمودة · وادي بني خالد",
"w": "wbk",
"kind": "wadi",
"ph": "morning",
"time": "9:00",
"teller": "شيخة",
"ini": "ش",
"tcol": "#2E8C8A",
"village": "وادي بني خالد",
"min": "1:40",
"lat": 22.585,
"lng": 59.07,
"r": 350,
"title": {
"ar": "الفلج يعدّ بالنجوم",
"en": "The falaj counts by the stars"
},
"lines": [
{
"ar": "أبوي كان يعرف دوره في الفلج من غير ساعة: بالشمس في النهار وبالنجوم في الليل.",
"en": "My father knew his turn of falaj water without a clock: by the sun in the day, by the stars at night."
},
{
"ar": "نسمي الحصة «أثر»، وكل أثر له صاحب، والماء يمر على الكل بالعدل.",
"en": "We call each share an \"athar\"; every athar has an owner, and the water passes everyone fairly."
},
{
"ar": "العين هنا ما تنام، ولهذا ما نامت القرية.",
"en": "The spring here never sleeps — and so the village never slept either."
},
{
"ar": "تعال اشرب القهوة عندي، وأعلّمك كيف تحسب أثرك من ظل النخلة.",
"en": "Come for coffee and I will teach you to count your athar from a palm tree’s shadow."
}
],
"exp": {
"t": "قهوة وتمر وحساب الأثر عند الفلج",
"d": "45 دقيقة",
"p": 3,
"c": "her"
},
"listens": 0,
"books": 0,
"order": 1
},
{
"id": "s3",
"site": "كهف مقل",
"w": "wbk",
"kind": "wadi",
"ph": "noon",
"time": "10:30",
"teller": "هلال",
"ini": "ه",
"tcol": "#3B9A5B",
"village": "قرية مقل",
"min": "1:50",
"lat": 22.6238,
"lng": 59.0968,
"r": 300,
"adv": 1,
"safe": 1,
"title": {
"ar": "سالم بن سليم سلام",
"en": "Salim bin Salim, salam"
},
"lines": [
{
"ar": "يُروى أن من يطرق صخر الكهف ويقول «سالم بن سليم سلام» تنفتح له بساتين وأنهار باردة.",
"en": "It is said that whoever knocks on the cave rock and says \"Salim bin Salim, salam\" will see gardens and cool streams open before him."
},
{
"ar": "أنا قلتها مئة مرة وأنا صغير، وما انفتح لي إلا ظلام بارد ورائحة ماء.",
"en": "I said it a hundred times as a boy — all that opened was cool darkness and the smell of water."
},
{
"ar": "الطريق للكهف فيه صخور وماء، والمدخل ضيق، وفي الداخل لا ترى شيئًا بلا مصباح.",
"en": "The path has boulders and water, the entrance is narrow, and inside you see nothing without a torch."
},
{
"ar": "لا تدخله وحدك ولا والماء عالٍ. تعال معي، أعرف وين تحط رجلك.",
"en": "Never enter alone or when the water is high. Come with me — I know where to step."
}
],
"exp": {
"t": "مغامرة المشي إلى كهف مقل مع مرشد من القرية",
"d": "ساعتان",
"p": 6,
"c": "adv"
},
"listens": 0,
"books": 0,
"order": 2
},
{
"id": "s4",
"site": "بستان في قرية بدعة",
"w": "wbk",
"kind": "home",
"ph": "noon",
"time": "12:30",
"teller": "موزة",
"ini": "م",
"tcol": "#E07A55",
"village": "بدعة، وادي بني خالد",
"min": "1:35",
"lat": 22.6,
"lng": 59.08,
"r": 400,
"title": {
"ar": "موز الوادي وهريس الصبر",
"en": "Wadi bananas and the harees of patience"
},
"lines": [
{
"ar": "في الوادي موز ما تلقاه في السوق: صغير وحلو، يكبر في ظل النخل على ماء الفلج.",
"en": "Our wadi bananas are not like the market’s: small and sweet, grown in palm shade on falaj water."
},
{
"ar": "والهريس ما يستعجل. القمح واللحم يبقون على النار من الفجر، ونتناوب على التحريك.",
"en": "And harees cannot be rushed: wheat and meat stay on the fire from dawn, and we take turns stirring."
},
{
"ar": "أمي كانت تقول: اللي يستعجل الهريس يأكل عجينة.",
"en": "My mother used to say: whoever rushes the harees eats dough."
},
{
"ar": "تعال تغدَّ عندنا في البيت، وخذ معك موز من البستان.",
"en": "Come and have lunch at our home, and take some bananas from the garden."
}
],
"exp": {
"t": "غداء هريس في بيت من بدعة مع موز البستان",
"d": "ساعة",
"p": 5,
"c": "her"
},
"listens": 0,
"books": 0,
"order": 3
},
{
"id": "s5",
"site": "حصن المنترب",
"w": "bid",
"kind": "fort",
"ph": "noon",
"time": "15:00",
"teller": "خلفان",
"ini": "خ",
"tcol": "#B8752F",
"village": "المنترب، بدية",
"min": "1:30",
"lat": 22.428,
"lng": 58.8,
"r": 250,
"title": {
"ar": "سبعة قرون على حافة الرمل",
"en": "Seven centuries on the edge of the sand"
},
"lines": [
{
"ar": "يقول كبارنا إن الحجريين بنوا هذا الحصن قبل نحو سبعمائة سنة.",
"en": "Our elders say the Hajri tribe built this fort some seven hundred years ago."
},
{
"ar": "هنا كان الرمل يبدأ، والحصن يحرس الواحة والماء والقوافل.",
"en": "This is where the sand begins; the fort guarded the oasis, the water and the caravans."
},
{
"ar": "رُمّم وفُتح للناس في سنة 1992، ومن سطحه ترى الكثبان تمشي نحو الجنوب.",
"en": "It was restored and opened in 1992; from its roof you see the dunes marching south."
},
{
"ar": "اصعد قبل العصر، وانظر كيف يتغير لون الرمل كل ساعة.",
"en": "Climb up before late afternoon and watch the sand change colour every hour."
}
],
"listens": 0,
"books": 0,
"order": 4
},
{
"id": "s6",
"site": "متحف بدية",
"w": "bid",
"kind": "home",
"ph": "noon",
"time": "15:45",
"teller": "عبدالله",
"ini": "ع",
"tcol": "#7A3F78",
"village": "المنترب، بدية",
"min": "1:30",
"lat": 22.4285,
"lng": 58.8008,
"r": 250,
"title": {
"ar": "تاريخ مكتوب على جلد",
"en": "History written on goat skin"
},
"lines": [
{
"ar": "قبل الورق كان أجدادنا يكتبون على جلود الماعز.",
"en": "Before paper, our ancestors wrote on goat skins."
},
{
"ar": "في هذا البيت الصغير تحفظ جلود فيها تاريخ القبيلة وأسماؤها وأحكامها بالعربية.",
"en": "In this small house, skins keep the tribe’s history, names and judgments, written in Arabic."
},
{
"ar": "كل جلد يحكي اسم رجل أو اتفاق على ماء أو أرض.",
"en": "Each skin tells a man’s name, or an agreement over water or land."
},
{
"ar": "عشرين دقيقة هنا تفهم بها الرمل أكثر من يوم كامل فيه.",
"en": "Twenty minutes here will help you understand the sand more than a whole day in it."
}
],
"listens": 0,
"books": 0,
"order": 5
},
{
"id": "s7",
"site": "كثبان المنترب",
"w": "bid",
"kind": "dunes",
"ph": "noon",
"time": "16:00",
"teller": "يوسف",
"ini": "ي",
"tcol": "#C8452F",
"village": "المنترب، بدية",
"min": "1:20",
"lat": 22.405,
"lng": 58.808,
"r": 700,
"adv": 1,
"bike": 1,
"title": {
"ar": "الرمل يعرف عجلاتي",
"en": "The sand knows my wheels"
},
"lines": [
{
"ar": "أول دراجة ركبتها كانت لعمي، طحت عشرين مرة قبل ما أفهم الرمل.",
"en": "My first bike was my uncle’s — I fell twenty times before I understood the sand."
},
{
"ar": "الرمل الناعم يبغى سرعة ثابتة، والحافة الحادة تبغى احترام.",
"en": "Soft sand wants a steady speed; a sharp crest wants respect."
},
{
"ar": "نلبس الخوذة قبل المحرك، ونرجع قبل الغروب. هذي قاعدة المنترب.",
"en": "Helmet on before the engine, and back before sunset — that’s the Al Mintirib rule."
},
{
"ar": "تعال معي، أعلّمك كيف تقرأ الكثيب قبل ما تصعده.",
"en": "Ride with me and I’ll teach you to read a dune before you climb it."
}
],
"exp": {
"t": "مغامرة الدراجات الرملية مع مدرّب من المنترب (خوذة وتدريب)",
"d": "ساعة ونصف",
"p": 20,
"c": "adv"
},
"listens": 0,
"books": 0,
"order": 6
},
{
"id": "s8",
"site": "رمال الشرقية · المنترب",
"w": "bid",
"kind": "dunes",
"ph": "sunset",
"time": "17:15",
"teller": "حميد",
"ini": "ح",
"tcol": "#E3A55B",
"village": "المنترب، بدية",
"min": "1:40",
"lat": 22.398,
"lng": 58.795,
"r": 700,
"title": {
"ar": "الريح تكتب نفس الخط",
"en": "The wind writes the same line"
},
"lines": [
{
"ar": "الرمل ما يضيّع أحد يعرف يقرأه.",
"en": "The sand never loses anyone who knows how to read it."
},
{
"ar": "الريح الجنوبية تكتب نفس الخط على الكثيب كل يوم، ومنه نعرف الاتجاه.",
"en": "The south wind writes the same line on the dune every day, and from it we know our direction."
},
{
"ar": "الظل الطويل قبل الغروب يرسم لك الطريق إلى البيت.",
"en": "The long shadow before sunset draws you the way home."
},
{
"ar": "اجلس معي على الحافة، ونقرأ الرمل سوا قبل ما تغيب الشمس.",
"en": "Sit with me on the crest and we will read the sand together before the sun goes down."
}
],
"exp": {
"t": "قراءة الكثبان قبل الغروب",
"d": "ساعة",
"p": 8,
"c": "her"
},
"listens": 0,
"books": 0,
"order": 7
},
{
"id": "s9",
"site": "مخيم في قلب الرمال",
"w": "bid",
"kind": "camp",
"ph": "night",
"time": "19:30",
"teller": "سيف",
"ini": "س",
"tcol": "#5B4A8F",
"village": "الواصل، بدية",
"min": "1:50",
"lat": 22.33,
"lng": 58.85,
"r": 1500,
"title": {
"ar": "إذا طلع سهيل",
"en": "When Suhail rises"
},
"lines": [
{
"ar": "إذا طلع سهيل برد الليل، وعرف البدو أن القيظ انكسر.",
"en": "When Suhail rises the nights cool, and the Bedouin know the summer heat has broken."
},
{
"ar": "هنا بلا أضواء مدينة، تشوف النجوم إلى حافة الرمل.",
"en": "Here, with no city lights, you see stars right down to the edge of the sand."
},
{
"ar": "كانت النجوم خريطتنا ودفترنا: متى نزرع، ومتى نرحل، ومتى ينزل المطر.",
"en": "The stars were our map and our calendar: when to plant, when to move, when rain would come."
},
{
"ar": "ابقَ الليلة معنا، وأوريك سهيل قبل الفجر.",
"en": "Stay the night with us and I’ll show you Suhail before dawn."
}
],
"exp": {
"t": "ليلة سهيل: نجوم بلا أضواء في مخيم بالرمال",
"d": "ساعتان",
"p": 10,
"c": "night"
},
"listens": 0,
"books": 0,
"order": 8
},
{
"id": "s10",
"site": "حصن الواصل",
"w": "bid",
"kind": "fort",
"ph": "morning",
"time": "9:30",
"teller": "زاهر",
"ini": "ز",
"tcol": "#8A5414",
"village": "الواصل، بدية",
"min": "1:20",
"lat": 22.47,
"lng": 58.79,
"r": 250,
"side": 1,
"title": {
"ar": "الدرج الذي لا يلمس البرج",
"en": "The stairway that doesn’t touch the tower"
},
"lines": [
{
"ar": "هذا أول حصن بُني في بدية، وأكبرها.",
"en": "This was the first fort built in Bidiya, and the largest."
},
{
"ar": "فيه أربع قلاع وسوق داخلي، كان الناس يتبايعون في حماه.",
"en": "It has four towers and an inner market where people traded under its protection."
},
{
"ar": "انظر للبرج الدائري: درجه من الخارج، مقوّس ومنفصل عنه.",
"en": "Look at the round tower: its stairway is outside, arched and detached from it."
},
{
"ar": "يقول كبارنا: الحصن يحمي، والسوق يطعم، والدرج يذكّرك أن تصعد بحذر.",
"en": "Our elders say: the fort protects, the market feeds, and the stairway reminds you to climb with care."
}
],
"listens": 0,
"books": 0,
"order": 9
},
{
"id": "s11",
"site": "مركاض المنترب",
"w": "bid",
"kind": "dunes",
"ph": "morning",
"time": "7:00",
"teller": "بخيت",
"ini": "ب",
"tcol": "#A8461F",
"village": "المنترب، بدية",
"min": "1:30",
"lat": 22.42,
"lng": 58.79,
"r": 600,
"side": 1,
"title": {
"ar": "عرضة الهجن",
"en": "The camel parade"
},
"lines": [
{
"ar": "العرضة عندنا مو سباق بس، هي عرس للهجن وأهلها.",
"en": "For us the camel parade is not only a race — it is a celebration of the camels and their people."
},
{
"ar": "تبدأ مع الخريف وتستمر لآخر نوفمبر، ونعيدها في العيد مع هبطة بدية.",
"en": "It starts in autumn and runs to the end of November, and we hold it again at Eid with the Bidiya market."
},
{
"ar": "الناقة الأصيلة تعرف صوت صاحبها من بين مئة صوت.",
"en": "A purebred camel knows its owner’s voice among a hundred."
},
{
"ar": "تعال الصبح بدري، واجلس مع أصحاب الهجن، وأعرّفك على ناقتي.",
"en": "Come early in the morning, sit with the camel owners, and I’ll introduce you to my camel."
}
],
"exp": {
"t": "صباح العرضة مع مالك هجن (في الموسم والأعياد)",
"d": "ساعة",
"p": 4,
"c": "her"
},
"listens": 0,
"books": 0,
"order": 10
}
];

export const LC={ar:'ar-SA',en:'en-US',hi:'hi-IN',ur:'ur-PK',ml:'ml-IN'};

// لا حكايات نموذجية: الموقع يعرض ما أضافه المدير فقط
export const SEED_STORIES=[];
