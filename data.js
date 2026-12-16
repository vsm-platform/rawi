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
export const SEED_STORIES=[
 {id:'s1',site:'برك وادي بني خالد',w:'wbk',kind:'wadi',ph:'morning',time:'8:30',teller:'أم سالم',ini:'س',tcol:'#1FA8A6',village:'قرية مقل',min:'2:10',lat:22.616,lng:59.09,r:300,safe:1,
  title:{ar:'العين التي لا تنام',en:'The spring that never sleeps',hi:'वह झरना जो कभी नहीं सोता',ur:'وہ چشمہ جو کبھی نہیں سوتا',ml:'ഒരിക്കലും ഉറങ്ങാത്ത ഉറവ'},
  lines:[
   {ar:'يا ولدي، هذا الماء ما وقف يوم من أيام جدّي.',en:'My child, this water hasn’t stopped a single day since my grandfather’s time.',hi:'बेटा, यह पानी मेरे दादा के ज़माने से एक दिन भी नहीं रुका।',ur:'بیٹا، یہ پانی میرے دادا کے زمانے سے ایک دن بھی نہیں رکا۔',ml:'മോനേ, എന്റെ മുത്തച്ഛന്റെ കാലം മുതൽ ഈ വെള്ളം ഒരു ദിവസം പോലും നിലച്ചിട്ടില്ല.'},
   {ar:'كنا نقسم ماء الفلج بالأثر، كل أسرة لها وقتها بالليل والنهار.',en:'We shared the falaj water by “athar” — every family had its turn, day and night.',hi:'हम फ़लज का पानी "असर" से बाँटते थे — हर परिवार की बारी होती थी, दिन और रात।',ur:'ہم فلج کا پانی "اثر" سے بانٹتے تھے — ہر خاندان کی باری ہوتی تھی، دن اور رات۔',ml:'ഫലജിലെ വെള്ളം "അഥർ" കണക്കിൽ പങ്കിട്ടിരുന്നു — ഓരോ കുടുംബത്തിനും പകലും രാത്രിയും ഊഴം.'},
   {ar:'والنجوم كانت ساعتنا في الليل، نعرف بها متى يجي دورنا.',en:'At night the stars were our clock; they told us when our turn came.',hi:'रात में तारे हमारी घड़ी थे; उन्हीं से पता चलता था कि बारी कब है।',ur:'رات کو ستارے ہماری گھڑی تھے؛ انہی سے پتا چلتا تھا کہ باری کب ہے۔',ml:'രാത്രിയിൽ നക്ഷത്രങ്ങളായിരുന്നു ഞങ്ങളുടെ ഘടികാരം; ഊഴം എപ്പോഴെന്ന് അവ പറഞ്ഞുതന്നു.'},
   {ar:'تعال بيتي بعد السباحة، أسقيك قهوة وأوريك كيف نحسب الأثر.',en:'Come to my house after your swim — I’ll pour you coffee and show you how we count the athar.',hi:'तैरने के बाद मेरे घर आइए, कहवा पिलाऊँगी और दिखाऊँगी कि हम असर कैसे गिनते हैं।',ur:'تیراکی کے بعد میرے گھر آئیں، قہوہ پلاؤں گی اور دکھاؤں گی کہ ہم اثر کیسے گنتے ہیں۔',ml:'നീന്തിക്കഴിഞ്ഞ് വീട്ടിലേക്ക് വരൂ, കാപ്പി തന്ന് അഥർ എങ്ങനെ കണക്കാക്കുന്നുവെന്ന് കാണിച്ചുതരാം.'}],
  exp:{t:'قهوة وتمر وحساب الأثر',d:'45 دقيقة',p:3,c:'her'},wa:'',listens:0,books:0},
 {id:'s2',site:'بيت أم خالد',w:'wbk',kind:'home',ph:'noon',time:'12:30',teller:'أم خالد',ini:'خ',tcol:'#E07A55',village:'وادي بني خالد',min:'1:20',lat:22.56,lng:59.00,r:150,
  title:{ar:'هريس الصبر',en:'Harees of patience',hi:'सब्र का हरीस',ur:'صبر کا ہریس',ml:'ക്ഷമയുടെ ഹരീസ്'},
  lines:[{ar:'الهريس يحتاج صبر، مثل كل شي حلو في الوادي.',en:'Harees needs patience, like every good thing in the wadi.'},{ar:'نطبخه من الفجر على نار هادئة، ونحركه بيد ما تتعب.',en:'We cook it from dawn on a low fire, stirred by a hand that never tires.'},{ar:'الغدا عندنا، والقصص على السفرة.',en:'Lunch is at ours — and the stories come with it.'}],
  exp:{t:'غداء هريس في بيت أم خالد',d:'ساعة',p:5,c:'her'},listens:0,books:0},
 {id:'s3',site:'كثبان رمال الشرقية',w:'bid',kind:'dunes',ph:'sunset',time:'17:00',teller:'أبو حمد',ini:'ح',tcol:'#E3A55B',village:'المنترب، بدية',min:'1:50',lat:22.40,lng:58.82,r:500,
  title:{ar:'الريح تكتب نفس الخط',en:'The wind writes the same line',hi:'हवा वही रेखा लिखती है',ur:'ہوا وہی لکیر لکھتی ہے',ml:'കാറ്റ് ഒരേ വര എഴുതുന്നു'},
  lines:[{ar:'الرمل يتحرك كل يوم، لكن الريح دايمًا تكتب نفس الخط.',en:'The sand moves every day, but the wind always writes the same line.'},{ar:'الحافة الحادة تقول لك من وين تهب الريح، وبها تعرف طريقك.',en:'The sharp crest tells you where the wind comes from — that’s how you find your way.'},{ar:'اطلع معي قبل الغروب، أوريك كيف نقرأ الكثيب.',en:'Come with me before sunset; I’ll show you how we read a dune.'}],
  exp:{t:'قراءة الكثبان قبل الغروب',d:'ساعة',p:8,c:'her'},listens:0,books:0},
 {id:'s4',site:'مخيم في قلب الرمال',w:'bid',kind:'camp',ph:'night',time:'19:30',teller:'راشد',ini:'ر',tcol:'#7A3F78',village:'بدية',min:'1:40',lat:22.38,lng:58.84,r:300,
  title:{ar:'إذا طلع سهيل',en:'When Suhail rises',hi:'जब सुहैल उगता है',ur:'جب سہیل طلوع ہوتا ہے',ml:'സുഹൈൽ ഉദിക്കുമ്പോൾ'},
  lines:[{ar:'إذا طلع سهيل، برد الليل وطاب السمر.',en:'When Suhail rises, the nights cool and the evening gatherings begin.'},{ar:'أجدادنا عرفوا مواسمهم من النجوم قبل التقاويم.',en:'Our grandfathers knew their seasons from the stars, long before calendars.'},{ar:'الليلة نطفي الأنوار ونعدّ النجوم مع بعض.',en:'Tonight we switch off the lights and count the stars together.'}],
  exp:{t:'ليلة سهيل: نجوم بلا أضواء',d:'ساعتان',p:10,c:'night'},listens:0,books:0},
 {id:'s6',site:'الدرب إلى كهف مقل',w:'wbk',kind:'wadi',ph:'noon',time:'10:30',teller:'سعيد',ini:'ع',tcol:'#3B9A5B',village:'قرية مقل',min:'1:30',lat:22.625,lng:59.095,r:400,adv:1,safe:1,
  title:{ar:'الكهف الذي يتنفس',en:'The cave that breathes',hi:'साँस लेती गुफा',ur:'سانس لیتی غار',ml:'ശ്വസിക്കുന്ന ഗുഹ'},
  lines:[{ar:'من صغري أطلع هذا الدرب مع أبوي، كل حجر فيه يعرفني.',en:'Since I was a boy I climbed this trail with my father; every rock here knows me.',hi:'बचपन से मैं अपने पिता के साथ यह रास्ता चढ़ता हूँ; यहाँ का हर पत्थर मुझे जानता है।',ur:'بچپن سے میں اپنے والد کے ساتھ یہ راستہ چڑھتا ہوں؛ یہاں کا ہر پتھر مجھے جانتا ہے۔',ml:'കുട്ടിക്കാലം മുതൽ അച്ഛനോടൊപ്പം ഈ വഴി കയറുന്നു; ഇവിടത്തെ ഓരോ കല്ലിനും എന്നെ അറിയാം.'},
   {ar:'كهف مقل بارد حتى في القيظ، كأنه يتنفس من قلب الجبل.',en:'Muqal cave stays cool even in midsummer, as if it breathes from the heart of the mountain.',hi:'मुक़ल गुफा भरी गर्मी में भी ठंडी रहती है, जैसे पहाड़ के दिल से साँस लेती हो।',ur:'مقل غار سخت گرمی میں بھی ٹھنڈی رہتی ہے، جیسے پہاڑ کے دل سے سانس لیتی ہو۔',ml:'കഠിനമായ വേനലിലും മുഖൽ ഗുഹ തണുപ്പാണ്, മലയുടെ ഹൃദയത്തിൽ നിന്ന് ശ്വസിക്കുന്നതുപോലെ.'},
   {ar:'تعال معي، أعرف وين تحط رجلك ووين ترتاح، والمصباح علي.',en:'Come with me: I know where to step and where to rest — the torch is on me.',hi:'मेरे साथ चलिए: मुझे पता है कहाँ पैर रखना है और कहाँ रुकना है — टॉर्च मेरी ओर से।',ur:'میرے ساتھ چلیے: مجھے معلوم ہے کہاں قدم رکھنا ہے اور کہاں رکنا ہے — ٹارچ میری طرف سے۔',ml:'എന്നോടൊപ്പം വരൂ: എവിടെ കാൽ വെക്കണം, എവിടെ വിശ്രമിക്കണം എന്ന് എനിക്കറിയാം — ടോർച്ച് ഞാൻ തരാം.'}],
  exp:{t:'مغامرة المشي إلى كهف مقل مع مرشد مكاني',d:'ساعتان',p:6,c:'adv'},listens:0,books:0},
 {id:'s7',site:'كثبان الشرقية · المنترب',w:'bid',kind:'dunes',ph:'noon',time:'15:30',teller:'حمود',ini:'ح',tcol:'#C8452F',village:'المنترب، بدية',min:'1:20',lat:22.41,lng:58.80,r:600,adv:1,bike:1,
  title:{ar:'الرمل يعرف عجلاتي',en:'The sand knows my wheels',hi:'रेत मेरे पहियों को जानती है',ur:'ریت میرے پہیوں کو جانتی ہے',ml:'മണലിന് എന്റെ ചക്രങ്ങളെ അറിയാം'},
  lines:[{ar:'أول دراجة ركبتها كانت لعمي، طحت عشرين مرة قبل ما أفهم الرمل.',en:'My first bike was my uncle’s — I fell twenty times before I understood the sand.',hi:'मेरी पहली बाइक चाचा की थी — रेत को समझने से पहले मैं बीस बार गिरा।',ur:'میری پہلی بائیک چچا کی تھی — ریت کو سمجھنے سے پہلے میں بیس بار گرا۔',ml:'എന്റെ ആദ്യ ബൈക്ക് അമ്മാവന്റേതായിരുന്നു — മണൽ മനസ്സിലാക്കും മുമ്പ് ഇരുപത് തവണ വീണു.'},
   {ar:'الرمل الناعم يبغى سرعة ثابتة، والحافة الحادة تبغى احترام.',en:'Soft sand wants a steady speed; a sharp crest wants respect.',hi:'नरम रेत को स्थिर गति चाहिए; तीखी चोटी को सम्मान।',ur:'نرم ریت کو مستقل رفتار چاہیے؛ تیز چوٹی کو احترام۔',ml:'മൃദുവായ മണലിന് സ്ഥിരവേഗം വേണം; കൂർത്ത മുകൾഭാഗത്തിന് ബഹുമാനം.'},
   {ar:'نلبس الخوذة قبل المحرك، ونرجع قبل الغروب. هذي قاعدة المنترب.',en:'Helmet on before the engine, and back before sunset — that’s the Al Mintirib rule.',hi:'इंजन से पहले हेलमेट, और सूर्यास्त से पहले वापसी — यही अल मिंतिरिब का नियम है।',ur:'انجن سے پہلے ہیلمٹ، اور غروب سے پہلے واپسی — یہی المنترب کا اصول ہے۔',ml:'എഞ്ചിന് മുമ്പ് ഹെൽമറ്റ്, സൂര്യാസ്തമയത്തിന് മുമ്പ് മടക്കം — അൽ മിൻതിരിബിന്റെ നിയമം.'}],
  exp:{t:'مغامرة الدراجات الرملية مع مدرّب من المنترب (خوذة وتدريب)',d:'ساعة ونصف',p:20,c:'adv'},listens:0,books:0},
];

export const LC={ar:'ar-SA',en:'en-US',hi:'hi-IN',ur:'ur-PK',ml:'ml-IN'};
