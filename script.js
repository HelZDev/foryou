'use strict';
/* ===== НАСТРОЙКИ ===== */
const CFG={
  hearts:{desktop:3200,mobile:1900},            // количество сердечек
  colors:['#6e0b25','#a30f32','#d3163f','#ff3b61','#ff7597','#ffc2cf'],
  glow:1,                                       // интенсивность свечения
  volume:.8,
  // длительность сцен, секунды
  gather:18, beat:65, dissolve:8, silence:3, love:8, perLang:1.87,
  final1:'И на каком бы языке я это ни говорил — смысл всегда один. Я тебя люблю.',
  final2:'Ты — мой самый любимый человек. ❤️',
  final3:'Для тебя. От всего моего сердца.'
};
/* ===== ЯЗЫКИ: «Название|Фраза», добавляйте через ; ===== */
const LANGS=`Русский|Я тебя люблю;Украинский|Я тебе кохаю;Английский|I love you;Французский|Je t’aime;Итальянский|Ti amo;Испанский|Te amo;Немецкий|Ich liebe dich;Японский|愛してる;Китайский|我爱你;Корейский|사랑해;Арабский|أحبكِ;Турецкий|Seni seviyorum;Польский|Kocham cię;Португальский|Eu te amo;Греческий|Σ’ αγαπώ;Белорусский|Я цябе кахаю;Болгарский|Обичам те;Сербский|Волим те;Хорватский|Volim te;Словенский|Ljubim te;Македонский|Те сакам;Чешский|Miluji tě;Словацкий|Ľúbim ťa;Венгерский|Szeretlek;Румынский|Te iubesc;Албанский|Të dua;Литовский|Aš tave myliu;Латышский|Es tevi mīlu;Эстонский|Ma armastan sind;Финский|Minä rakastan sinua;Шведский|Jag älskar dig;Норвежский|Jeg elsker deg;Датский|Jeg elsker dig;Исландский|Ég elska þig;Фарерский|Eg elski teg;Нидерландский|Ik hou van je;Африкаанс|Ek is lief vir jou;Фризский|Ik hâld fan dy;Люксембургский|Ech hunn dech gär;Идиш|איך האָב דיך ליב;Ирландский|Is breá liom thú;Шотландский гэльский|Tha gaol agam ort;Валлийский|Rwy’n dy garu di;Бретонский|Da garout a ran;Баскский|Maite zaitut;Каталанский|T’estimo;Галисийский|Quérote;Окситанский|T’aimi;Корсиканский|Ti tengu caru;Мальтийский|Inħobbok;Латынь|Te amo, mea cara;Эсперанто|Mi amas vin;Армянский|Ես քեզ սիրում եմ;Грузинский|მე შენ მიყვარხარ;Азербайджанский|Mən səni sevirəm;Казахский|Мен сені жақсы көремін;Киргизский|Мен сени сүйөм;Узбекский|Men seni sevaman;Туркменский|Men seni söýýärin;Татарский|Мин сине яратам;Башкирский|Мин һине яратам;Чувашский|Эпӗ сана юрататӑп;Таджикский|Ман туро дӯст медорам;Персидский|دوستت دارم;Пушту|زه له تا سره مینه لرم;Курдский|Ez ji te hez dikim;Иврит|אני אוהב אותך;Монгольский|Би чамд хайртай;Тибетский|ང་ཁྱེད་རང་ལ་དགའ་པོ་ཡོད;Хинди|मैं तुमसे प्यार करता हूँ;Урду|میں تم سے پیار کرتا ہوں;Бенгальский|আমি তোমাকে ভালোবাসি;Панджаби|ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ;Гуджарати|હું તને પ્રેમ કરું છું;Маратхи|माझं तुझ्यावर प्रेम आहे;Непальский|म तिमीलाई माया गर्छु;Тамильский|நான் உன்னை காதலிக்கிறேன்;Телугу|నేను నిన్ను ప్రేమిస్తున్నాను;Каннада|ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ;Малаялам|ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു;Сингальский|මම ඔයාට ආදරෙයි;Ория|ମୁଁ ତୁମକୁ ଭଲ ପାଏ;Ассамский|মই তোমাক ভাল পাওঁ;Тайский|ผมรักคุณ;Лаосский|ຂ້ອຍຮັກເຈົ້າ;Кхмерский|ខ្ញុំស្រលាញ់អ្នក;Бирманский|မင်းကို ချစ်တယ်;Вьетнамский|Anh yêu em;Кантонский|我愛你;Индонезийский|Aku cinta kamu;Малайский|Saya cintakan awak;Яванский|Aku tresna kowe;Сунданский|Abdi bogoh ka anjeun;Тагальский|Mahal kita;Себуанский|Gihigugma tika;Илоканский|Ay-ayatenka;Гавайский|Aloha wau iā ʻoe;Самоанский|Ou te alofa ia te oe;Тонганский|ʻOku ou ʻofa atu;Маори|Kei te aroha au i a koe;Таитянский|Ua here vau ia oe;Фиджийский|Au domoni iko;Суахили|Nakupenda;Амхарский|እወድሻለሁ;Сомалийский|Waan ku jeclahay;Хауса|Ina sonki;Йоруба|Mo nífẹ̀ẹ́ rẹ;Игбо|Ahụrụ m gị n’anya;Зулу|Ngiyakuthanda;Коса|Ndiyakuthanda;Сесото|Kea o rata;Тсвана|Ke a go rata;Шона|Ndinokuda;Чева|Ndimakukonda;Киньяруанда|Ndagukunda;Лингала|Nalingi yo;Малагасийский|Tiako ianao;Волоф|Dama la nob;Гаитянский креольский|Mwen renmen ou;Папьяменто|Mi stima bo;Кечуа|Munakuyki;Гуарани|Rohayhu;Гренландский|Asavakkit`
.split(';').map(s=>s.split('|'));

const $=id=>document.getElementById(id),cv=$('c'),g=cv.getContext('2d'),R=Math.random,TAU=Math.PI*2;
const small=Math.min(innerWidth,innerHeight)<700,N=small?CFG.hearts.mobile:CFG.hearts.desktop;
const clamp=x=>x<0?0:x>1?1:x,ease=x=>{x=clamp(x);return x*x*(3-2*x)};

function heartPath(c,x,y,s){c.beginPath();c.moveTo(x,y+s*.9);c.bezierCurveTo(x-s*1.5,y,x-s*.8,y-s*1.1,x,y-s*.4);c.bezierCurveTo(x+s*.8,y-s*1.1,x+s*1.5,y,x,y+s*.9);c.fill()}
const sprites=CFG.colors.map(col=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle=col;x.shadowColor=col;x.shadowBlur=14*CFG.glow;heartPath(x,32,32,15);return c});

/* ===== АНАТОМИЧЕСКОЕ СЕРДЦЕ: части от задних к передним, поле 400×480 ===== */
const tube=(d,w,t)=>({p:new Path2D(d),w,t});
const shape=(d,t)=>({p:new Path2D(d),w:0,t});
const parts=[
 tube('M118 235 C112 170 118 100 116 38',34,1),               // верхняя полая вена
 tube('M122 360 C112 390 112 420 114 450',36,1),              // нижняя полая вена
 tube('M205 215 C200 120 192 80 232 76 C285 74 292 140 286 300',40,3), // дуга аорты
 tube('M202 95 L184 22',17,3),tube('M230 78 L232 14',16,3),tube('M256 84 L282 24',16,3),
 tube('M250 175 L345 140',22,1),tube('M255 195 L350 188',19,1),          // лёгочные сосуды
 shape('M255 185 C300 165 345 195 325 245 C310 270 270 260 250 235Z',2), // левое предсердие
 shape('M130 175 C80 165 55 225 75 285 C90 325 140 320 165 280 C185 235 170 185 130 175Z',2), // правое предсердие
 shape('M180 225 C235 195 330 220 338 290 C348 365 305 430 262 462 C225 440 180 330 180 225Z',3), // левый желудочек
 shape('M130 255 C165 215 215 215 245 245 C265 310 270 400 262 460 C200 450 120 400 100 340 C92 300 105 275 130 255Z',4), // правый желудочек
 tube('M205 270 C190 215 215 165 285 160',38,4)               // лёгочный ствол
];
const vessels=['M232 230 C238 290 275 350 262 450','M243 300 L300 345','M258 360 L295 405','M150 262 C110 300 115 345 160 385','M137 335 L185 355'].map(d=>new Path2D(d));
const mask=document.createElement('canvas').getContext('2d');
const inside=(q,x,y)=>{if(!q.w)return mask.isPointInPath(q.p,x,y);mask.lineWidth=q.w;return mask.isPointInStroke(q.p,x,y)};
const topPart=(x,y)=>{for(let i=parts.length-1;i>=0;i--)if(inside(parts[i],x,y))return i;return -1};

const P=[];
function add(x,y,c,s,z){const a=R()*TAU,d=380+R()*420;
 P.push({x:x-205,y:y-245,z,c,s,sx:Math.cos(a)*d,sy:Math.sin(a)*d,delay:R(),ph:R()*TAU,v:R()})}
for(let tries=0;P.length<N*.9&&tries<N*20;tries++){
 const x=40+R()*320,y=10+R()*455,i=topPart(x,y);if(i<0)continue;
 const edge=[[6,0],[-6,0],[0,6],[0,-6]].some(([a,b])=>topPart(x+a,y+b)!==i);
 const light=clamp(1-Math.hypot(x-165,y-250)/230);
 const tone=[0,1,2,2,3][parts[i].t]+(R()<.3);
 const c=edge?(R()<.7?4:5):Math.max(0,Math.min(3,tone-(light<.25)));
 add(x,y,c,(edge?7:8)+R()*(R()<.04?14:6),edge?0:light);
}
mask.lineWidth=5;
for(let tries=0,n=0;n<N*.1&&tries<N*60;tries++){const x=80+R()*240,y=220+R()*235;
 if(vessels.some(v=>mask.isPointInStroke(v,x,y))){add(x,y,R()<.2?5:4,5+R()*3,1);n++}}
const dust=Array.from({length:small?140:300},()=>({x:R(),y:R(),s:R()*1.6+.3,v:R()*.008+.002,p:R()*TAU}));

let W,H,K;
function resize(){const d=Math.min(devicePixelRatio||1,small?1.5:2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);K=Math.min(W/390,H/540)}
addEventListener('resize',resize);resize();

/* ===== ВРЕМЕННАЯ ШКАЛА ===== */
const T1=CFG.gather,T2=T1+CFG.beat,T3=T2+CFG.dissolve,T4=T3+CFG.silence,T5=T4+CFG.love,T6=T5+LANGS.length*CFG.perLang;
const phrase=$('phrase'),label=$('lang');let current=-2,spans=[],effect=0;
function setText(text,name,fx){
 effect=fx;phrase.textContent='';label.textContent=name;phrase.dir='auto';
 const joined=/[\u0590-\u08ff\u0900-\u109f\u1200-\u139f\u1780-\u17ff]/.test(text); // эти письменности не делим на буквы
 spans=(joined?[text]:text.split(/(\s+)/).flatMap(w=>w.trim()?[[...w.normalize()]]:[w])).map(w=>{
  const word=document.createElement('span');
  const kids=(Array.isArray(w)?w:[w]).map(ch=>{const s=document.createElement('span');s.textContent=ch;word.append(s);return s});
  phrase.append(/^\s+$/.test(w)?' ':word);return kids}).flat();
 const base=Math.min(W*.13,H*.14,110);
 phrase.style.fontSize=Math.max(28,base*Math.min(1,14/text.length+.25)*(fx%3?1:1.1))+'px';
}
function animateText(u,dur){ // u: секунды с начала фразы
 const out=ease((u-dur+.4)/.4),inn=ease(u/.7);
 phrase.style.opacity=(effect===2?1:inn)*(1-out);label.style.opacity=inn*(1-out)*.9;
 const scale=effect===3?.82+.18*inn+u*.02:1+u*.015;
 phrase.style.transform=`scale(${scale+(effect===4?out*.15:0)})`;
 phrase.style.filter=`blur(${(effect===4?(1-inn)*18:(1-inn)*5)+out*8}px) brightness(${1+(effect===4?(1-inn)*2:0)})`;
 spans.forEach((s,i)=>{const k=i/spans.length,a=ease((u-k*.7)/.35);
  s.style.opacity=effect===2?+(u>k*.8):effect===1||effect===5?a:1;
  s.style.transform=effect===1?`translate(${(1-a)*Math.sin(i*7)*40}px,${(1-a)*Math.cos(i*5)*40}px)`:'';
  s.style.color=effect===5?`hsl(${345+Math.sin(u*4-i*.5)*20} 100% ${82+Math.sin(u*5-i*.6)*14}%)`:''});
}

function beatPulse(t){const q=(t%1.15)/1.15,b=(m,w)=>Math.exp(-(((q-m)/w)**2));return{p:b(.12,.055)+.55*b(.34,.06),q}}

function draw(t,now){
 g.globalCompositeOperation='source-over';g.fillStyle='#050104';g.fillRect(0,0,W,H);
 const cx=W/2,cy=H/2,dark=t>T2&&t<T4?.4:1;
 const alive=t>T1&&t<T3,{p,q}=alive?beatPulse(t-T1):{p:0,q:0};
 const rad=Math.max(W,H)*.6,bg=g.createRadialGradient(cx,cy,0,cx,cy,rad),fade=1-ease((t-T2)/CFG.dissolve);
 bg.addColorStop(0,`rgba(140,8,45,${(.16+p*.22*fade)*dark*CFG.glow})`);bg.addColorStop(1,'rgba(20,0,15,0)');
 g.fillStyle=bg;g.fillRect(0,0,W,H);
 g.globalCompositeOperation='lighter';
 g.fillStyle='#ff8aa5';
 for(const d of dust){g.globalAlpha=(.2+.25*Math.sin(now+d.p))*dark;g.fillRect(d.x*W,((d.y-now*d.v)%1+1)%1*H,d.s,d.s)}

 if(t<T3){
  const turn=Math.sin(t*.28)*.22,beatK=1+p*.075*fade,dis=clamp((t-T2)/CFG.dissolve);
  if(alive&&fade>0){g.strokeStyle='#ff2e63';for(let i=0;i<2;i++){const a=(q+i*.12)%1;g.globalAlpha=(1-a)**2*.2*fade;g.lineWidth=2+a*10;g.beginPath();g.arc(cx,cy,(80+a*330)*K,0,TAU);g.stroke()}}
  for(const h of P){
   const a=ease((t-h.delay*6)/(CFG.gather-6)),away=1-a;
   const depth=h.z*45-20,burst=1+p*(h.v>.93?.13:.012);
   let x=(h.x*Math.cos(turn*.5)+depth*Math.sin(turn))*beatK*burst,y=h.y*beatK*burst;
   x=x*a+h.sx*away+Math.sin(now*.7+h.ph)*(1+away*30);y=y*a+h.sy*away+Math.cos(now*.6+h.ph)*(1+away*30);
   const l=ease(dis*1.8-h.v*.8);
   x+=Math.sin(h.ph+l*5)*90*l;y-=l*l*(350+h.v*500);
   const s=h.s*K*(1+p*.12)*(1+h.z*.15)*.82;g.globalCompositeOperation='source-over';
   g.globalAlpha=ease((t-h.delay*5)/3)*(.7+.2*h.z+p*.2)*(1-ease((l-.55)/.45))*(.9+.1*Math.sin(now*2+h.ph));
   g.drawImage(sprites[h.c],cx+x*K-s,cy+y*K-s,s*2,s*2);
  }
 }else if(t>T4){
  const f=ease((t-T6)/9);
  for(let i=0;i<(small?150:300);i++){
   const h=P[i*5%P.length],a=h.ph+now*(.03+h.v*.04),r=.34+h.v*.4;
   let x=cx+Math.cos(a)*W*r,y=cy+Math.sin(a)*H*r*.85;
   // финал: всё собирается в большое сердце вокруг текста
   const u=h.ph,hx=16*Math.sin(u)**3,hy=-(13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u));
   const k=Math.min(W/36,H/34)*(.94+h.v*.12);
   x+=(cx+hx*k-x)*f;y+=(cy+hy*k-y)*f;
   const s=h.s*(.7+f*.3);g.globalAlpha=ease((t-T4)/5)*(.3+.3*Math.sin(now+h.ph*3)**2+f*.2);
   g.drawImage(sprites[h.c],x-s,y-s,s*2,s*2);
  }
 }
 g.globalAlpha=1;
}

function text(t){
 if(t>=T4&&t<T5){if(current!==-1){current=-1;setText('Я ТЕБЯ ЛЮБЛЮ','',1)}
  animateText(t-T4,CFG.love);phrase.style.opacity=ease((t-T4)/4)*(1-ease((t-T5+1)/1));phrase.style.transform=`scale(${.85+(t-T4)*.018})`}
 else if(t>=T5&&t<T6){const i=Math.floor((t-T5)/CFG.perLang);
  if(i!==current){current=i;setText(LANGS[i][1],LANGS[i][0],i%6)}
  animateText((t-T5)%CFG.perLang,CFG.perLang)}
 else{phrase.style.opacity=label.style.opacity=0;current=-2}
 ['f1','f2','f3'].forEach((id,i)=>$(id).classList.toggle('on',t>T6+3+i*4));
}
['final1','final2','final3'].forEach((k,i)=>$('f'+(i+1)).textContent=CFG[k]);

/* ===== ЗВУК ===== */
const music=$('music'),btn=$('sound');let start=performance.now();
// ?t=60 в адресе — начать с 60-й секунды (для проверки)
start-=(+new URLSearchParams(location.search).get('t')||0)*1000;
const elapsed=()=>(performance.now()-start)/1000;
// пока звук не разрешён, история ждёт и начнётся вместе с музыкой
const offset=performance.now()-start;
let waiting=true;
function begin(){waiting=false;btn.hidden=true;start=performance.now()-offset}
function playMusic(){
 if(!waiting)return;
 if(music.error){begin();return}
 music.volume=0;
 if(music.duration)music.currentTime=(offset/1000)%music.duration;
 music.play().then(()=>{if(waiting)begin()}).catch(()=>{if(waiting)btn.hidden=false});
}
['click','touchend','keydown'].forEach(e=>document.addEventListener(e,playMusic));
music.onerror=begin;
playMusic();
let hiddenAt=0;
document.addEventListener('click',()=>{if(!waiting&&music.paused&&!music.error)music.play().then(()=>{btn.hidden=true}).catch(()=>{})});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){hiddenAt=performance.now();music.pause()}
 else{start+=performance.now()-hiddenAt;if(!waiting)music.play().catch(()=>{btn.hidden=false})}
});
function frame(ms){
 if(waiting)start=performance.now()-offset;
 const t=elapsed();draw(t,ms/1000);text(t);
 // плавное нарастание и затухание на стыке повтора (на iPhone громкость задаётся самим файлом)
 const left=(music.duration||1e9)-music.currentTime;
 music.volume=CFG.volume*clamp(Math.min(music.currentTime/4+.05,left/4));
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
