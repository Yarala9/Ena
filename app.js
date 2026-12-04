{
/* ───────────── helpers ───────────── */
const KEY='ena-v1';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const app=$('#app'),tipEl=$('#tip'),sheet=$('#sheet');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pickN=(a,n)=>shuffle(a).slice(0,n);
const rnd=a=>a[Math.random()*a.length|0];
const isKa=s=>/[ა-ჿ]/.test(s||'');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayDiff=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
const TR={'ა':'a','ბ':'b','გ':'g','დ':'d','ე':'e','ვ':'v','ზ':'z','თ':'t','ი':'i','კ':"k'",'ლ':'l','მ':'m','ნ':'n','ო':'o','პ':"p'",'ჟ':'zh','რ':'r','ს':'s','ტ':"t'",'უ':'u','ფ':'p','ქ':'k','ღ':'gh','ყ':"q'",'შ':'sh','ჩ':'ch','ც':'ts','ძ':'dz','წ':"ts'",'ჭ':"ch'",'ხ':'kh','ჯ':'j','ჰ':'h'};
const tl=s=>[...s].map(c=>TR[c]??c).join('');
const PUNCT=/^[.,!?;:„“”"«»¿¡()]+|[.,!?;:„“”"«»¿¡()]+$/g;
const toks=s=>s.split(/\s+/).map(x=>x.replace(PUNCT,'')).filter(Boolean);
const CONTR={"i'm":"i am","you're":"you are","he's":"he is","she's":"she is","it's":"it is","we're":"we are","they're":"they are","don't":"do not","doesn't":"does not","didn't":"did not","isn't":"is not","aren't":"are not","haven't":"have not","hasn't":"has not","won't":"will not","can't":"cannot","i'll":"i will","you'll":"you will","we'll":"we will","it'll":"it will","i've":"i have","what's":"what is","who's":"who is","where's":"where is","that's":"that is","let's":"let us","i'd":"i would"};
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[’‘`]/g,"'").replace(/[.,!?;:„“”"«»¿¡()]/g,' ').split(/\s+/).filter(Boolean).map(w=>CONTR[w]||w).join(' ');
const strip=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'');
function lev(a,b){if(a===b)return 0;let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
const I=(p,sw=2.4)=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ico={
 learn:I('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
 words:I('<path d="M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14C17 4 14 4.5 12 6zM12 6v14"/>'),
 profile:I('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6"/>'),
 fs:I('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
 x:I('<path d="M6 6l12 12M18 6L6 18"/>',3),
 spk:I('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'),
 fire:I('<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-6 1-9z" fill="currentColor" stroke="none"/>'),
 gem:I('<path d="M6 3h12l4 6-10 12L2 9z" fill="currentColor" stroke="none"/><path d="M2 9h20M9 3l3 6 3-6" stroke="rgba(255,255,255,.55)" stroke-width="1.4"/>'),
 star:I('<path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3 6.1 20.5l1.3-6.5L2.5 9.4l6.6-.8z" fill="currentColor" stroke="none"/>'),
 check:I('<path d="M5 12.5l4.5 4.5L19 7.5"/>',3.4),
 lock:I('<rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
 crown:I('<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="currentColor" stroke="none"/>'),
 ok:I('<path d="M5 12.5l4.5 4.5L19 7.5"/>',3.4),
 no:I('<path d="M7 7l10 10M17 7L7 17"/>',3.4),
 target:I('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>'),
 back:I('<path d="M15 5l-7 7 7 7"/>',3),
 trophy:`<svg class="trophy" viewBox="0 0 120 120" aria-hidden="true"><path d="M34 14h52v26a26 26 0 0 1-52 0z" fill="currentColor"/><path d="M34 22H18v8a16 16 0 0 0 16 16M86 22h16v8a16 16 0 0 1-16 16" fill="none" stroke="currentColor" stroke-width="7"/><rect x="52" y="64" width="16" height="20" fill="currentColor"/><rect x="36" y="84" width="48" height="14" rx="4" fill="currentColor"/><path d="M48 24l4 22" stroke="rgba(255,255,255,.5)" stroke-width="6" stroke-linecap="round"/></svg>`
};
const LOGO=`<svg class="logo" viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" rx="28" fill="#2b7de9"/><path d="M28 34h64a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H58L40 99V86H28a8 8 0 0 1-8-8V42a8 8 0 0 1 8-8z" fill="#fff"/><rect x="55" y="40" width="10" height="40" fill="#e5484d"/><rect x="34" y="55" width="52" height="10" fill="#e5484d"/></svg>`;

/* ───────────── languages ───────────── */
const LANGS=['en','ka','es'];
const FLAG={en:'🇬🇧',ka:'🇬🇪',es:'🇪🇸'};
const LN={en:{en:'English',ka:'Georgian',es:'Spanish'},ka:{en:'ინგლისური',ka:'ქართული',es:'ესპანური'},es:{en:'inglés',ka:'georgiano',es:'español'}};
const LIN={en:{en:'in English',ka:'in Georgian',es:'in Spanish'},ka:{en:'ინგლისურად',ka:'ქართულად',es:'ესპანურად'},es:{en:'en inglés',ka:'en georgiano',es:'en español'}};
const LFROM={en:{en:'from English',ka:'from Georgian',es:'from Spanish'},ka:{en:'ინგლისურიდან',ka:'ქართულიდან',es:'ესპანურიდან'},es:{en:'desde el inglés',ka:'desde el georgiano',es:'desde el español'}};
const VOICE={en:'en-US',ka:'ka-GE',es:'es-ES'};
const COURSES=['en-ka','en-es','ka-en','ka-es','es-en','es-ka'];

/* ───────────── course data ───────────── */
const ALPHA=window.ENA_ALPHA,UNITS=window.ENA_UNITS;
const GROUPS=[[0,7],[7,14],[14,21],[21,28],[28,33]];
const UCOL=['#2b7de9','#c0304d','#3a9a2f','#d48a00','#1595a3','#e0613c','#4f6be0','#b3407a','#2f8f6a','#c77700','#3b7fc4'];
UNITS.forEach((u,i)=>u.c=UCOL[i%UCOL.length]);
const WORDS=[],SENTS=[];
const LEX={en:{},ka:{},es:{}},EXTRA={en:{},ka:{},es:{}};
const STOP=new Set(['i','to','the','a','an','will','el','la','los','las','un','una','yo','me','te','lo','todo']);
UNITS.forEach((u,ui)=>{
 u.w=[];u.s=[];
 if(u.words)u.words.trim().split('\n').forEach(line=>{
  const f=line.split('|').map(x=>(x||'').trim());
  const w={id:WORDS.length,ka:f[0].split('/').map(x=>x.trim()),en:f[1].split('/').map(x=>x.trim()),es:f[2].split('/').map(x=>x.trim()),emo:f[3]||'',u:ui};
  WORDS.push(w);u.w.push(w.id);
 });
 if(u.sents)u.sents.forEach(str=>{
  const [ka,en,es]=str.split('||').map(x=>x.split(' ; ').map(y=>y.trim()).filter(Boolean));
  const s={id:SENTS.length,ka,en,es,u:ui};SENTS.push(s);u.s.push(s.id);
 });
});
WORDS.forEach(w=>LANGS.forEach(l=>w[l].forEach(alt=>{
 const k=alt.toLowerCase().replace(/\(.*?\)/g,'').trim();let tk=k.split(/\s+/);
 while(tk.length>1&&STOP.has(tk[0]))tk.shift();
 if(tk.length!==1)return;const key=tk[0];
 (LEX[l][key]=LEX[l][key]||[]);if(!LEX[l][key].includes(w.id))LEX[l][key].push(w.id);
})));
window.ENA_EXTRA.split('\n').forEach(line=>{
 const f=line.split('|');if(f.length<4)return;const lang=f[0],tok=f[1].toLowerCase(),gl=f.slice(2).filter(x=>x!=='');
 const others=LANGS.filter(x=>x!==lang),o={};others.forEach((x,i)=>o[x]=gl[i]||'');EXTRA[lang][tok]=o;
});
function lookup(t,from,to){
 const k=t.toLowerCase();
 if(EXTRA[from][k]&&EXTRA[from][k][to])return EXTRA[from][k][to];
 const ids=LEX[from][k];if(ids)return [...new Set(ids.map(id=>WORDS[id][to][0]))].join(' / ');
 return '';
}
function gloss(t,from,to){
 if(!t||from===to)return '';
 let g=lookup(t,from,to);if(g)return g;
 if(from==='ka'){
  if(t.endsWith('ში')){const b=t.slice(0,-2);g=lookup(b+'ი','ka',to)||lookup(b,'ka',to);if(g)return '→ '+g.split(' / ')[0]+' (in / at)'}
  if(t.endsWith('ზე')){const b=t.slice(0,-2);g=lookup(b+'ი','ka',to)||lookup(b,'ka',to);if(g)return '→ '+g.split(' / ')[0]+' (on)'}
  if(t.endsWith('ზეა')){const b=t.slice(0,-3);g=lookup(b+'ი','ka',to)||lookup(b,'ka',to);if(g)return '→ '+g.split(' / ')[0]+' (is on)'}
  if(t.endsWith('ს')){const b=t.slice(0,-1);g=lookup(b+'ი','ka',to)||lookup(b,'ka',to);if(g)return g.split(' / ')[0]}
  if(t.endsWith('ა')){const b=t.slice(0,-1);g=lookup(b,'ka',to);if(g)return g.split(' / ')[0]+' (+ is)'}
  if(t.endsWith('ები')){const b=t.slice(0,-3);g=lookup(b+'ი','ka',to)||lookup(b,'ka',to);if(g)return g.split(' / ')[0]+' (plural)'}
 }else{
  const k=t.toLowerCase();
  for(const cut of ['s','es','ing']){if(k.endsWith(cut)){g=lookup(k.slice(0,-cut.length),from,to);if(g)return g}}
  if(from==='es'){for(const [a,b] of [['a','o'],['as','o'],['os','o']]){if(k.endsWith(a)){g=lookup(k.slice(0,-a.length)+b,from,to);if(g)return g}}}
 }
 return '';
}

/* ───────────── interface text ───────────── */
const L={
en:{learn:'Learn',words:'Words',profile:'Profile',unit:'Unit',start:'Start',resume:'Resume',guide:'Tips',check:'Check',cont:'Continue',skip:'Skip',newWord:'New word',newLetter:'New letter',
 pick:'Which one is “{w}”?',mcT:'What does this mean?',mcN:'How do you say “{w}”?',match:'Tap the matching pairs',tiles:'Translate this sentence',type:'Write this {L}',
 abc:'What sound does this letter make?',abcRev:'Which letter sounds like “{s}”?',abcM:'Match the letters and sounds',read:'How do you read this word?',
 praise:['Nice!','Great job!','Correct!','Excellent!','You got it!'],sol:'Correct solution:',typo:'Almost! Watch the spelling:',accent:'Correct! Watch the accents:',means:'means',
 done:'Lesson complete!',perfect:'Perfect lesson — no mistakes!',xpE:'Total XP',acc:'Accuracy',streak:'Day streak',quitQ:'Quit this lesson?',quitT:'Your progress in this lesson is saved, so you can pick up where you left off.',keep:'Keep learning',quit:'Quit',
 locked:'Finish the lessons above to unlock this one — or change your level in Profile.',course:'Course',account:'Account',signin:'Sign in',signup:'Create account',signout:'Sign out',email:'Email',pass:'Password (6+ characters)',
 acctOff:'Log in isn’t switched on for this copy of the app yet. Your progress is saved on this device.',acctOffHow:'To turn it on, add a Firebase config to config.js (see README).',acctFail:'Couldn’t connect to the account service. Your progress is saved on this device.',
 signedAs:'Signed in as',savedLocal:'Progress is saved on this device.',savedCloud:'Progress is saved to your account and syncs between devices.',syncErr:'Couldn’t save to your account just now. It will retry.',
 display:'Settings',showTr:'Show pronunciation (latin letters)',sound:'Sound effects and voice',fullscreen:'Fullscreen',fsTitle:'Fullscreen on iPhone',fsIOS:'iPhone Safari doesn’t let websites go fullscreen. Instead: tap the Share button, then “Add to Home Screen”. Open Ena from the new icon and it runs fullscreen like a real app.',
 reset:'Reset progress',resetQ:'Delete all progress for this course?',resetT:'Your XP and streak stay. Lessons in this course go back to the start.',resetYes:'Reset',cancel:'Cancel',search:'Search words',phrases:'Phrases',alphabet:'Alphabet',
 dailyGoal:'Today',lessons:'Lessons done',getStarted:'Get started',haveAcct:'I already have an account',typeHere:'Type your answer',close:'Close',voiceNote:'Tap a word to hear it (if your device has a voice for that language).',
 level:'Level',changeLvl:'Change level',unlockAll:'Unlock all lessons',unlockAllS:'Jump to any lesson, in any order',lvlQ:'How much {L} do you know?',lvlNote:'Lessons before your level stay open for review.',
 lvl1:'I’m new',lvl1s:'Start from the very beginning',lvl2:'I know the basics',lvl2s:'Skip greetings, numbers and colours',lvl3:'I can hold a conversation',lvl3s:'Start with travel, work, past and future',lvl4:'I’m fluent',lvl4s:'Unlock every lesson',
 sec1:'Beginner',sec2:'Intermediate',sec3:'Advanced',iSpeak:'I speak',iLearn:'I want to learn',back:'Back',lessonsN:'lessons',wordsN:'words'},
ka:{learn:'სწავლა',words:'სიტყვები',profile:'პროფილი',unit:'თავი',start:'დაწყება',resume:'გაგრძელება',guide:'სიტყვები',check:'შემოწმება',cont:'გაგრძელება',skip:'გამოტოვება',newWord:'ახალი სიტყვა',newLetter:'ახალი ასო',
 pick:'რომელია „{w}“?',mcT:'რას ნიშნავს ეს?',mcN:'როგორ ითარგმნება „{w}“?',match:'დააწყვილე სიტყვები',tiles:'თარგმნე წინადადება',type:'დაწერე {L}',
 praise:['სწორია!','ყოჩაღ!','შესანიშნავია!','ძალიან კარგი!'],sol:'სწორი პასუხი:',typo:'თითქმის! ყურადღება მიაქციე მართლწერას:',accent:'სწორია! ყურადღება მიაქციე მახვილებს:',means:'ნიშნავს',
 done:'გაკვეთილი დასრულდა!',perfect:'უშეცდომოდ!',xpE:'სულ XP',acc:'სიზუსტე',streak:'დღე ზედიზედ',quitQ:'გასვლა გინდა?',quitT:'ამ გაკვეთილის პროგრესი შენახულია — მოგვიანებით გააგრძელებ იქიდან, სადაც გაჩერდი.',keep:'სწავლის გაგრძელება',quit:'გასვლა',
 locked:'ჯერ წინა გაკვეთილები დაასრულე, ან პროფილში შეცვალე დონე.',course:'კურსი',account:'ანგარიში',signin:'შესვლა',signup:'ანგარიშის შექმნა',signout:'ანგარიშიდან გასვლა',email:'ელფოსტა',pass:'პაროლი (6+ სიმბოლო)',
 acctOff:'ანგარიშები ჯერ ჩართული არ არის. პროგრესი ინახება ამ მოწყობილობაზე.',acctOffHow:'ჩასართავად config.js-ში ჩაწერე Firebase-ის პარამეტრები (იხ. README).',acctFail:'ანგარიშების სერვისს ვერ დავუკავშირდით. პროგრესი ინახება ამ მოწყობილობაზე.',
 signedAs:'შესული ხარ როგორც',savedLocal:'პროგრესი ინახება ამ მოწყობილობაზე.',savedCloud:'პროგრესი ინახება შენს ანგარიშზე და სინქრონდება მოწყობილობებს შორის.',syncErr:'ანგარიშზე შენახვა ვერ მოხერხდა. ხელახლა ვცდით.',
 display:'პარამეტრები',sound:'ხმა',fullscreen:'სრული ეკრანი',fsTitle:'სრული ეკრანი iPhone-ზე',fsIOS:'iPhone-ის Safari საიტებს სრულ ეკრანზე არ უშვებს. სანაცვლოდ დააჭირე Share-ს და აირჩიე „Add to Home Screen“. შემდეგ Ena გახსენი ახალი ხატულიდან — სრულ ეკრანზე გაიხსნება, როგორც აპი.',
 reset:'პროგრესის წაშლა',resetQ:'წავშალო ამ კურსის პროგრესი?',resetT:'XP და სერია დარჩება. გაკვეთილები თავიდან დაიწყება.',resetYes:'წაშლა',cancel:'გაუქმება',search:'მოძებნე სიტყვა',phrases:'ფრაზები',alphabet:'ანბანი',
 dailyGoal:'დღეს',lessons:'დასრულებული გაკვეთილი',getStarted:'დაწყება',haveAcct:'უკვე მაქვს ანგარიში',typeHere:'დაწერე პასუხი',close:'დახურვა',voiceNote:'დააჭირე სიტყვას მოსასმენად (თუ მოწყობილობას ამ ენის ხმა აქვს).',
 level:'დონე',changeLvl:'დონის შეცვლა',unlockAll:'ყველა გაკვეთილის გახსნა',unlockAllS:'გადადი ნებისმიერ გაკვეთილზე, ნებისმიერი თანმიმდევრობით',lvlQ:'რამდენად კარგად იცი {L}?',lvlNote:'შენს დონემდე არსებული გაკვეთილები გამეორებისთვის ღია რჩება.',
 lvl1:'ახალი ვარ',lvl1s:'დავიწყოთ სულ თავიდან',lvl2:'საფუძვლები ვიცი',lvl2s:'გამოტოვე მისალმება, რიცხვები და ფერები',lvl3:'საუბარი შემიძლია',lvl3s:'დაიწყე მოგზაურობით, სამსახურით, წარსულით',lvl4:'თავისუფლად ვფლობ',lvl4s:'ყველა გაკვეთილი გაიხსნება',
 sec1:'დამწყები',sec2:'საშუალო',sec3:'მაღალი',iSpeak:'ვლაპარაკობ',iLearn:'მინდა ვისწავლო',back:'უკან',lessonsN:'გაკვეთილი',wordsN:'სიტყვა'},
es:{learn:'Aprender',words:'Palabras',profile:'Perfil',unit:'Unidad',start:'Empezar',resume:'Continuar',guide:'Palabras',check:'Comprobar',cont:'Continuar',skip:'Saltar',newWord:'Palabra nueva',newLetter:'Letra nueva',
 pick:'¿Cuál es «{w}»?',mcT:'¿Qué significa esto?',mcN:'¿Cómo se dice «{w}»?',match:'Toca los pares',tiles:'Traduce esta frase',type:'Escribe esto {L}',
 abc:'¿Qué sonido tiene esta letra?',abcRev:'¿Qué letra suena como «{s}»?',abcM:'Une las letras con sus sonidos',read:'¿Cómo se lee esta palabra?',
 praise:['¡Bien!','¡Muy bien!','¡Correcto!','¡Excelente!','¡Genial!'],sol:'Solución correcta:',typo:'¡Casi! Fíjate en la ortografía:',accent:'¡Correcto! Fíjate en las tildes:',means:'significa',
 done:'¡Lección completada!',perfect:'¡Lección perfecta, sin errores!',xpE:'XP total',acc:'Precisión',streak:'Racha de días',quitQ:'¿Salir de la lección?',quitT:'Tu progreso en esta lección está guardado; puedes seguir donde lo dejaste.',keep:'Seguir aprendiendo',quit:'Salir',
 locked:'Termina las lecciones anteriores para desbloquear esta, o cambia tu nivel en Perfil.',course:'Curso',account:'Cuenta',signin:'Iniciar sesión',signup:'Crear cuenta',signout:'Cerrar sesión',email:'Correo electrónico',pass:'Contraseña (6+ caracteres)',
 acctOff:'El inicio de sesión aún no está activado. Tu progreso se guarda en este dispositivo.',acctOffHow:'Para activarlo, añade la configuración de Firebase en config.js (ver README).',acctFail:'No se pudo conectar con el servicio de cuentas. Tu progreso se guarda en este dispositivo.',
 signedAs:'Sesión iniciada como',savedLocal:'El progreso se guarda en este dispositivo.',savedCloud:'El progreso se guarda en tu cuenta y se sincroniza entre dispositivos.',syncErr:'No se pudo guardar en tu cuenta. Se volverá a intentar.',
 display:'Ajustes',sound:'Sonidos y voz',fullscreen:'Pantalla completa',fsTitle:'Pantalla completa en iPhone',fsIOS:'Safari en iPhone no permite que las webs usen pantalla completa. En su lugar, toca Compartir y luego «Añadir a pantalla de inicio». Abre Ena desde el nuevo icono y se verá en pantalla completa, como una app.',
 reset:'Borrar progreso',resetQ:'¿Borrar todo el progreso de este curso?',resetT:'Tu XP y tu racha se mantienen. Las lecciones de este curso vuelven al principio.',resetYes:'Borrar',cancel:'Cancelar',search:'Buscar palabras',phrases:'Frases',alphabet:'Alfabeto',
 dailyGoal:'Hoy',lessons:'Lecciones hechas',getStarted:'Empezar',haveAcct:'Ya tengo una cuenta',typeHere:'Escribe tu respuesta',close:'Cerrar',voiceNote:'Toca una palabra para oírla (si tu dispositivo tiene voz para ese idioma).',
 level:'Nivel',changeLvl:'Cambiar nivel',unlockAll:'Desbloquear todas las lecciones',unlockAllS:'Ve a cualquier lección, en cualquier orden',lvlQ:'¿Cuánto {L} sabes?',lvlNote:'Las lecciones anteriores a tu nivel siguen abiertas para repasar.',
 lvl1:'Soy principiante',lvl1s:'Empieza desde cero',lvl2:'Sé lo básico',lvl2s:'Salta saludos, números y colores',lvl3:'Puedo conversar',lvl3s:'Empieza con viajes, trabajo, pasado y futuro',lvl4:'Lo hablo con fluidez',lvl4s:'Desbloquea todas las lecciones',
 sec1:'Principiante',sec2:'Intermedio',sec3:'Avanzado',iSpeak:'Hablo',iLearn:'Quiero aprender',back:'Atrás',lessonsN:'lecciones',wordsN:'palabras'}
};

/* ───────────── state ───────────── */
const DEF=()=>({v:2,dir:'en-ka',xp:0,streak:0,last:'',dxp:{d:'',x:0},prog:{},run:null,tr:true,sound:true,seen:false});
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v){const o=Object.assign(DEF(),s);o.v=2;return o}}catch(e){}return DEF()}
let S=load();
const N=()=>S.dir.split('-')[0], T=()=>S.dir.split('-')[1];
const t=k=>{const d=L[N()];return d&&d[k]!=null?d[k]:L.en[k]};
const fmt=(s,o)=>s.replace(/\{(\w+)\}/g,(m,k)=>esc(o[k]));
const showTr=()=>S.tr&&N()!=='ka';
const prog=(d=S.dir)=>S.prog[d]||(S.prog[d]={done:{}});
const streakNow=()=>S.last&&dayDiff(S.last,today())<=1?S.streak:0;
let pushT=null;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(user){clearTimeout(pushT);pushT=setTimeout(push,700)}}
const isApp=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());

/* ───────────── lessons ───────────── */
const LCACHE={};
function lessons(dir=S.dir){
 if(LCACHE[dir])return LCACHE[dir];
 const tg=dir.split('-')[1],out=[];
 UNITS.forEach((u,ui)=>{
  if(u.abc){
   if(tg!=='ka')return;
   GROUPS.forEach((g,i)=>{const letters=[],cum=[];for(let k=g[0];k<g[1];k++)letters.push(k);for(let k=0;k<g[1];k++)cum.push(k);out.push({id:'abc-'+i,u:ui,kind:'abc',g:letters,cum})});
   const all=ALPHA.map((_,i)=>i);out.push({id:'abc-r',u:ui,kind:'abcr',g:all,cum:all});
  }else{
   const n=u.w.length,k=Math.max(2,Math.ceil(n/5)),size=Math.ceil(n/k);
   for(let i=0;i<k;i++)out.push({id:u.id+'-'+i,u:ui,kind:'words',w:u.w.slice(i*size,(i+1)*size),s:u.s.filter((_,j)=>j%k===i)});
   out.push({id:u.id+'-r',u:ui,kind:'review',w:u.w,s:u.s});
  }
 });
 return LCACHE[dir]=out;
}
function applyLevel(l,dir=S.dir){
 const P=prog(dir),list=lessons(dir);
 P.lvl=l;P.all=l===4;
 P.start=(l===2||l===3)?Math.max(0,list.findIndex(x=>UNITS[x.u].lvl>=l)):0;
 save();
}
const keyOf=(w,l)=>w[l][0].toLowerCase().replace(/\(.*?\)/g,'').trim();
const wt=(w,l)=>w[l][0];
function distract(w,n,pool,emo){
 const tg=T(),nv=N();
 const okW=x=>x.id!==w.id&&keyOf(x,tg)!==keyOf(w,tg)&&keyOf(x,nv)!==keyOf(w,nv)&&(!emo||x.emo);
 let r=pickN(pool.map(i=>WORDS[i]).filter(okW).map(x=>x.id),n);
 if(r.length<n)r=r.concat(pickN(WORDS.filter(x=>okW(x)&&!r.includes(x.id)).map(x=>x.id),n-r.length));
 return r;
}
function tileEx(sid,to){
 const s=SENTS[sid],ans=toks(s[to][0]),have=new Set(ans.map(x=>norm(x)));
 const pool=[];SENTS.forEach(o=>{if(o.id!==sid&&Math.abs(o.u-s.u)<=1)toks(o[to][0]).forEach(x=>{const k=norm(x);if(!have.has(k)&&!pool.some(p=>norm(p)===k))pool.push(x)})});
 const d=pickN(pool,ans.length<4?3:Math.min(5,Math.ceil(ans.length/2)+1));
 return {t:'tiles',s:sid,to,bank:shuffle(ans.concat(d))};
}
function build(les){
 const tg=T(),nv=N(),q=[],rest=[];
 if(les.kind==='abc'||les.kind==='abcr'){
  const G=les.g,C=les.cum,cset=new Set(C.map(i=>ALPHA[i][0]));
  const opt=l=>shuffle([l,...pickN(C.filter(x=>x!==l),3)]);
  const readable=WORDS.filter(w=>[...w.ka[0]].every(c=>cset.has(c))&&w.ka[0].length<=9).map(w=>w.id);
  const readEx=id=>{const others=pickN(WORDS.filter(x=>x.id!==id&&tl(x.ka[0])!==tl(WORDS[id].ka[0])&&x.ka[0].length<=10).map(x=>x.id),3);return {t:'read',w:id,opts:shuffle([id,...others])}};
  if(les.kind==='abc'){
   G.forEach(l=>q.push({t:'abc',l,opts:opt(l),nw:1}));
   rest.push({t:'abcm',ls:pickN(G,Math.min(5,G.length))});
   pickN(G,4).forEach(l=>rest.push({t:'abc',l,rev:1,opts:opt(l)}));
   pickN(readable,3).forEach(id=>rest.push(readEx(id)));
  }else{
   rest.push({t:'abcm',ls:pickN(G,5)},{t:'abcm',ls:pickN(G,5)});
   pickN(G,5).forEach(l=>rest.push({t:'abc',l,opts:opt(l)}));
   pickN(G,4).forEach(l=>rest.push({t:'abc',l,rev:1,opts:opt(l)}));
   pickN(readable,4).forEach(id=>rest.push(readEx(id)));
  }
  return q.concat(shuffle(rest));
 }
 const u=UNITS[les.u],pool=u.w;
 if(les.kind==='words'){
  les.w.forEach(id=>{const w=WORDS[id];
   const emoPool=pool.filter(i=>WORDS[i].emo);
   if(w.emo){const d=distract(w,2,emoPool,1);q.push({t:'pick',a:id,opts:shuffle([id,...d]),nw:1})}
   else q.push({t:'mcT',a:id,opts:shuffle([id,...distract(w,3,pool)]),nw:1});
  });
  const mids=les.w.length>=4?pickN(les.w,5):les.w.concat(pickN(pool.filter(i=>!les.w.includes(i)),4-les.w.length));
  rest.push({t:'match',ids:mids});
  pickN(les.w,3).forEach(id=>rest.push({t:'mcN',a:id,opts:shuffle([id,...distract(WORDS[id],3,pool)])}));
  les.s.forEach((sid,i)=>rest.push(tileEx(sid,i%2?nv:tg)));
  if(les.s.length){rest.push(tileEx(les.s[0],tg));rest.push({t:'type',s:les.s[les.s.length-1]})}
  return q.concat(shuffle(rest));
 }
 rest.push({t:'match',ids:pickN(pool,5)});
 pickN(pool,3).forEach(id=>rest.push({t:'mcN',a:id,opts:shuffle([id,...distract(WORDS[id],3,pool)])}));
 pickN(pool,2).forEach(id=>rest.push({t:'mcT',a:id,opts:shuffle([id,...distract(WORDS[id],3,pool)])}));
 shuffle(les.s).slice(0,6).forEach((sid,i)=>rest.push(tileEx(sid,i%3===2?nv:tg)));
 pickN(les.s,2).forEach(sid=>rest.push({t:'type',s:sid}));
 return shuffle(rest);
}

/* ───────────── voice + sound ───────────── */
let voices=[];
const loadV=()=>{try{voices=speechSynthesis.getVoices()||[]}catch(e){}};
if(window.speechSynthesis){loadV();try{speechSynthesis.onvoiceschanged=loadV}catch(e){}}
const hasVoice=l=>voices.some(v=>v.lang&&v.lang.toLowerCase().replace('_','-').startsWith(l));
function say(text,lang){
 if(!S.sound||!window.speechSynthesis||!hasVoice(lang))return;
 try{const u=new SpeechSynthesisUtterance(text);u.lang=VOICE[lang];const v=voices.find(v=>v.lang.toLowerCase().replace('_','-').startsWith(lang));if(v)u.voice=v;u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}
}
let AC=null;
function sfx(k){
 if(!S.sound)return;
 try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const n=AC.currentTime;
  const notes=k===1?[[660,0],[880,.09]]:k===2?[[523,0],[659,.1],[784,.2],[1047,.3]]:[[220,0],[175,.13]];
  notes.forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=k===0?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,n+d);g.gain.exponentialRampToValueAtTime(.16,n+d+.02);g.gain.exponentialRampToValueAtTime(.0001,n+d+.22);o.connect(g).connect(AC.destination);o.start(n+d);o.stop(n+d+.25)})}catch(e){}
}

/* ───────────── tooltip + sheet ───────────── */
let tipT=null;
function showTip(el,text,ms){
 if(!text)return;
 clearTimeout(tipT);
 tipEl.innerHTML=`<span class="${isKa(text)?'ge':''}">${esc(text)}</span>`+(isKa(text)&&showTr()?`<small>${esc(tl(text))}</small>`:'');
 tipEl.hidden=false;
 const r=el.getBoundingClientRect(),w=tipEl.offsetWidth,h=tipEl.offsetHeight;
 tipEl.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';
 let top=r.top-h-8;if(top<8)top=r.bottom+8;tipEl.style.top=top+'px';
 if(ms)tipT=setTimeout(hideTip,ms);
}
function hideTip(){tipEl.hidden=true}
function openSheet(html){sheet.innerHTML=`<div class="sh" role="dialog" aria-modal="true">${html}</div>`;sheet.hidden=false;const f=sheet.querySelector('button,input');f&&f.focus({preventScroll:true})}
function closeSheet(){sheet.hidden=true;sheet.innerHTML=''}

/* ───────────── cloud (Firebase, optional) ───────────── */
let cloud=null,user=null,cloudState=window.ENA_FIREBASE&&window.ENA_FIREBASE.apiKey?'loading':'off',authErr='',syncErr=false,busy=false;
function merge(a,b){
 if(!b||!b.v)return a;
 const o=Object.assign(DEF(),b);
 o.xp=Math.max(a.xp||0,b.xp||0);
 if((a.last||'')>(b.last||'')){o.last=a.last;o.streak=a.streak}else if(a.last===b.last)o.streak=Math.max(a.streak||0,b.streak||0);
 o.prog={};
 for(const d of new Set([...Object.keys(a.prog||{}),...Object.keys(b.prog||{})])){
  const pa=(a.prog||{})[d]||{},pb=(b.prog||{})[d]||{};
  o.prog[d]=Object.assign({},pb,pa,{done:Object.assign({},pb.done,pa.done)});
 }
 if(a.dxp&&b.dxp&&a.dxp.d===b.dxp.d)o.dxp={d:a.dxp.d,x:Math.max(a.dxp.x,b.dxp.x)};else if(a.dxp&&(a.dxp.d||'')>(b.dxp&&b.dxp.d||''))o.dxp=a.dxp;
 o.run=a.run||b.run;o.dir=a.seen?a.dir:b.dir||a.dir;o.tr=a.tr;o.sound=a.sound;o.seen=true;o.v=2;
 return o;
}
async function initCloud(){
 if(cloudState!=='loading')return;
 try{
  const B='https://www.gstatic.com/firebasejs/10.12.2/';
  const [A,AU,FS]=await Promise.all([import(B+'firebase-app.js'),import(B+'firebase-auth.js'),import(B+'firebase-firestore.js')]);
  const fa=A.initializeApp(window.ENA_FIREBASE),auth=AU.getAuth(fa),db=FS.getFirestore(fa);
  cloud={auth,db,AU,FS};cloudState='on';
  AU.onAuthStateChanged(auth,async u=>{
   user=u;
   if(u){try{const snap=await FS.getDoc(FS.doc(db,'users',u.uid));if(snap.exists()){const d=snap.data();S=merge(S,JSON.parse(d.state||'{}'))}S.seen=true;save();await push()}catch(e){console.warn(e);syncErr=true}}
   softRender();
  });
 }catch(e){console.warn(e);cloudState='fail';softRender()}
}
async function push(){
 if(!user||!cloud)return;
 try{await cloud.FS.setDoc(cloud.FS.doc(cloud.db,'users',user.uid),{state:JSON.stringify(S),updated:Date.now()});syncErr=false}catch(e){console.warn(e);syncErr=true}
}
const AUTHERR={'auth/invalid-credential':'Wrong email or password.','auth/wrong-password':'Wrong email or password.','auth/user-not-found':'No account with that email — create one instead.','auth/email-already-in-use':'That email already has an account — sign in instead.','auth/weak-password':'Password needs at least 6 characters.','auth/invalid-email':'That email doesn’t look right.','auth/missing-password':'Type a password.','auth/network-request-failed':'No internet connection.','auth/too-many-requests':'Too many tries. Wait a minute and try again.','auth/unauthorized-domain':'This website isn’t allowed yet. In Firebase: Authentication → Settings → Authorized domains → add your github.io address.','auth/operation-not-allowed':'Email sign-in is off. In Firebase: Authentication → Sign-in method → turn on Email/Password.'};
async function doAuth(kind){
 if(!cloud||busy)return;
 const em=(($('#em')||{}).value||'').trim(),pw=($('#pw')||{}).value||'';
 const keep=()=>{const a=$('#em'),b=$('#pw');if(a){a.value=em;b.value=pw}};
 busy=true;authErr='';softRender(true);keep();
 try{
  if(kind==='up')await cloud.AU.createUserWithEmailAndPassword(cloud.auth,em,pw);
  else await cloud.AU.signInWithEmailAndPassword(cloud.auth,em,pw);
 }catch(e){authErr=AUTHERR[e.code]||('Something went wrong ('+(e.code||e.message)+').')}
 busy=false;softRender(true);if(authErr)keep();
}

/* ───────────── navigation (hash, so the phone's back button works) ───────────── */
let view='learn',run=null,X={},lastRes=null,wz={step:1,nat:null,tgt:null},enteredLesson=false;
function go(v,replace){const h='#'+v;if(location.hash===h){route();return}if(replace)location.replace(h);else location.hash=v}
function route(){
 closeSheet();hideTip();
 const h=location.hash.slice(1)||'learn';
 if(!S.seen){view='welcome';render();return}
 if(h==='lesson'){if(run){view='lesson';render()}else go('learn',true);return}
 if(view==='lesson'&&run){save();run=null}
 view=['learn','words','profile','done'].includes(h)?h:'learn';
 if(view==='done'&&!lastRes)view='learn';
 render(view==='learn');
 if(view!=='learn')scrollTo(0,0);
}
addEventListener('hashchange',route);

/* ───────────── views ───────────── */
const unitName=(u,l)=>u.n[l]||u.n.en;
function header(){
 const st=streakNow(),standalone=isApp||navigator.standalone||matchMedia('(display-mode: standalone)').matches;
 return `<header class="hd"><button class="chip" data-a="tab" data-v="profile" aria-label="${esc(t('course'))}"><span>${FLAG[T()]}</span><span class="${N()==='ka'?'ge':''}">${esc(LN[N()][T()])}</span></button>
 <div class="stats"><span class="stat fire ${st?'':'off'}" title="${esc(t('streak'))}">${ico.fire}<b>${st}</b></span><span class="stat gem" title="XP">${ico.gem}<b>${S.xp}</b></span></div>
 ${standalone?'<span style="width:44px;flex:none"></span>':`<button class="ib" data-a="fs" aria-label="${esc(t('fullscreen'))}">${ico.fs}</button>`}</header>`;
}
function tabs(){return `<nav class="tabs">${['learn','words','profile'].map(v=>`<button data-a="tab" data-v="${v}" class="${view===v?'on':''}" ${view===v?'aria-current="page"':''}>${ico[v]}<span>${esc(t(v))}</span></button>`).join('')}</nav>`}
function pathState(){
 const list=lessons(),P=prog(),start=P.start||0;
 let cur=list.findIndex((l,i)=>i>=start&&!P.done[l.id]);
 if(cur<0)cur=list.findIndex(l=>!P.done[l.id]);
 if(cur<0)cur=list.length;
 return {list,P,start,cur,open:i=>P.all||i<=cur||i<start||!!P.done[list[i].id]};
}
function vLearn(){
 const {list,P,cur,open}=pathState();
 let h='',uNum=0,idx=0,lastLvl=0;
 const byU={};list.forEach((l,i)=>{(byU[l.u]=byU[l.u]||[]).push([l,i])});
 for(const ui of Object.keys(byU).map(Number)){
  const u=UNITS[ui];uNum++;
  if(u.lvl!==lastLvl){lastLvl=u.lvl;h+=`<div class="sec"><span>${esc(t('sec'+u.lvl))}</span></div>`}
  h+=`<section class="unit" style="--u:${u.c}"><div class="uhead"><div><p>${esc(t('unit'))} ${uNum}</p><h2 class="${N()==='ka'?'ge':''}">${esc(unitName(u,N()))}</h2><small class="${T()==='ka'?'ge':''}">${esc(unitName(u,T()))}</small></div><button data-a="guide" data-v="${ui}">${esc(t('guide'))}</button></div><div class="nodes">`;
  byU[ui].forEach(([l,i],k)=>{
   const done=P.done[l.id],isCur=i===cur,lock=!open(i),rev=l.kind==='review'||l.kind==='abcr';
   const resume=S.run&&S.run.id===l.id&&S.run.dir===S.dir;
   const x=Math.round(Math.sin(idx++*0.95)*64);
   const bub=isCur||resume;
   h+=`<div class="nodew${bub?' c':''}" style="transform:translateX(${x}px)">${bub?`<div class="bub">${esc(resume?t('resume'):t('start'))}</div>`:''}<button class="node ${done?'done':lock?'lock':''} ${isCur?'cur':''}" data-a="${lock?'locked':'open'}" data-v="${l.id}" aria-label="${esc(t('unit'))} ${uNum} · ${k+1}">${lock?ico.lock:done?(rev?ico.crown:ico.check):rev?ico.crown:ico.star}</button></div>`;
  });
  h+='</div></section>';
 }
 return h;
}
function wordRow(w){
 const tg=T(),nv=N();
 return `<button class="wr" data-a="say" data-t="${esc(wt(w,tg))}" data-lg="${tg}" data-k="${esc(LANGS.map(l=>w[l].join(' ')).join(' ').toLowerCase()+' '+tl(w.ka[0]))}"><span class="emo">${w.emo||''}</span><span><b class="${tg==='ka'?'ge':''}">${esc(w[tg].join(', '))}</b>${tg==='ka'&&showTr()?`<small>${esc(tl(w.ka[0]))}</small>`:''}</span><span class="en ${nv==='ka'?'ge':''}">${esc(w[nv].join(', '))}</span></button>`;
}
function vWords(){
 const tg=T(),nv=N();
 let h=`<div class="pg"><h1>${esc(t('words'))} <small class="cnt">${WORDS.length} ${esc(t('wordsN'))}</small></h1><div class="search"><input class="in" id="q" type="search" placeholder="${esc(t('search'))}" autocomplete="off" aria-label="${esc(t('search'))}"></div><p class="muted">${esc(t('voiceNote'))}</p>`;
 if(tg==='ka')h+=`<h3>${esc(t('alphabet'))}</h3><div class="ag">`+ALPHA.map(a=>`<button class="ac" data-a="say" data-t="${a[0]}" data-lg="ka" title="${esc(nv==='es'?a[3]:a[2])}"><b>${a[0]}</b><span>${esc(a[1])}</span></button>`).join('')+'</div>';
 UNITS.forEach(u=>{if(!u.w.length)return;
  h+=`<div class="wu"><h3><span class="${nv==='ka'?'ge':''}">${esc(unitName(u,nv))}</span> · <span class="${tg==='ka'?'ge':''}">${esc(unitName(u,tg))}</span></h3>`+u.w.map(id=>wordRow(WORDS[id])).join('')
  +`<details><summary>${esc(t('phrases'))} (${u.s.length})</summary>`+u.s.map(id=>{const s=SENTS[id];return `<button class="wr" data-a="say" data-t="${esc(s[tg][0])}" data-lg="${tg}" data-k="${esc(LANGS.map(l=>s[l][0]).join(' ').toLowerCase())}"><span><b class="${tg==='ka'?'ge':''}" style="font-size:17px">${esc(s[tg][0])}</b>${tg==='ka'&&showTr()?`<small>${esc(tl(s.ka[0]))}</small>`:''}</span><span class="en ${nv==='ka'?'ge':''}">${esc(s[nv][0])}</span></button>`}).join('')+'</details></div>';
 });
 return h+'</div>';
}
function account(){
 if(cloudState==='off')return `<p class="muted">${esc(t('acctOff'))}</p><p class="muted">${esc(t('acctOffHow'))}</p>`;
 if(cloudState==='fail')return `<p class="muted">${esc(t('acctFail'))}</p>`;
 if(cloudState==='loading')return `<p class="muted">…</p>`;
 if(user)return `<p style="margin:0 0 4px">${esc(t('signedAs'))} <b>${esc(user.email)}</b></p><p class="muted">${esc(syncErr?t('syncErr'):t('savedCloud'))}</p><button class="btn ghost wide" data-a="signout">${esc(t('signout'))}</button>`;
 return `<p class="muted">${esc(t('savedLocal'))}</p><form id="af" onsubmit="return false"><input class="in" id="em" type="email" autocomplete="email" placeholder="${esc(t('email'))}" aria-label="${esc(t('email'))}"><input class="in" id="pw" type="password" autocomplete="current-password" placeholder="${esc(t('pass'))}" aria-label="${esc(t('pass'))}">${authErr?`<p class="err">${esc(authErr)}</p>`:''}<div class="two"><button class="btn" data-a="signin" ${busy?'disabled':''}>${esc(t('signin'))}</button><button class="btn ghost" data-a="signup" ${busy?'disabled':''}>${esc(t('signup'))}</button></div></form>`;
}
function courseCard(c,ui){
 const [n,g]=c.split('-');
 return `<button class="opt copt ${S.dir===c?'on':''}" data-a="dir" data-v="${c}"><span class="flag">${FLAG[g]}</span><span><b class="${ui==='ka'?'ge':''}">${esc(LN[ui][g])}</b><span class="${ui==='ka'?'ge':''}">${esc(LFROM[ui][n])}</span></span></button>`;
}
function levelOpts(dir){
 const P=prog(dir),cur=P.lvl||0;
 return [1,2,3,4].map(l=>`<button class="opt copt lvl ${cur===l?'on':''}" data-a="lvl" data-v="${l}"><span class="bars" aria-hidden="true">${[1,2,3,4].map(b=>`<i class="${b<=l?'f':''}"></i>`).join('')}</span><span><b>${esc(t('lvl'+l))}</b><span>${esc(t('lvl'+l+'s'))}</span></span></button>`).join('');
}
function vProfile(){
 const {list,P}=pathState(),n=list.filter(l=>P.done[l.id]).length,dx=S.dxp.d===today()?S.dxp.x:0,ui=N();
 const mine=COURSES.filter(c=>c===S.dir||Object.keys((S.prog[c]||{}).done||{}).length||(S.prog[c]||{}).lvl);
 return `<div class="pg"><h1>${esc(t('profile'))}</h1>
 <div class="sg"><div class="sc" style="color:var(--fire)">${ico.fire}<div><b>${streakNow()}</b><span>${esc(t('streak'))}</span></div></div><div class="sc" style="color:var(--pri)">${ico.gem}<div><b>${S.xp}</b><span>XP</span></div></div><div class="sc" style="color:var(--gold)">${ico.crown}<div><b>${n}/${list.length}</b><span>${esc(t('lessons'))}</span></div></div><div class="sc" style="color:var(--ok)">${ico.target}<div><b>${dx}/30</b><span>${esc(t('dailyGoal'))} XP</span></div></div></div>
 <div class="box"><h3>${esc(t('course'))}</h3><div class="list">${COURSES.map(c=>courseCard(c,ui)).join('')}</div></div>
 <div class="box"><h3>${esc(t('level'))}</h3><p class="muted">${esc(t('lvlNote'))}</p><div class="list">${levelOpts(S.dir)}</div>
 <div class="row" style="margin-top:8px"><span><b style="display:block">${esc(t('unlockAll'))}</b><span class="muted" style="margin:0">${esc(t('unlockAllS'))}</span></span><button class="sw" role="switch" aria-checked="${!!P.all}" data-a="unlock" aria-label="${esc(t('unlockAll'))}"></button></div></div>
 <div class="box"><h3>${esc(t('account'))}</h3>${account()}</div>
 <div class="box"><h3>${esc(t('display'))}</h3>${ui!=='ka'?`<div class="row"><span>${esc(t('showTr'))}</span><button class="sw" role="switch" aria-checked="${S.tr}" data-a="toggle" data-v="tr" aria-label="${esc(t('showTr'))}"></button></div>`:''}<div class="row"><span>${esc(t('sound'))}</span><button class="sw" role="switch" aria-checked="${S.sound}" data-a="toggle" data-v="sound" aria-label="${esc(t('sound'))}"></button></div>
 <div class="two" style="margin-top:12px">${isApp?'':`<button class="btn ghost" data-a="fs">${esc(t('fullscreen'))}</button>`}<button class="btn ghost" data-a="reset">${esc(t('reset'))}</button></div></div><p class="muted" style="text-align:center">Ena · ${WORDS.length} ${esc(t('wordsN'))} · ${SENTS.length} ${esc(t('phrases').toLowerCase())}</p></div>`;
}
function vWelcome(){
 if(wz.step===1)return `<div class="wel">${LOGO}<h1>Ena</h1><p class="tag">Learn Georgian, English and Spanish.</p><p class="tag ge sub2">ისწავლე ქართული, ინგლისური და ესპანური.</p><p class="tag sub2">Aprende georgiano, inglés y español.</p>
 <p class="q">I speak · <span class="ge">ვლაპარაკობ</span> · Hablo</p><div class="list">${LANGS.map(l=>`<button class="opt copt" data-a="nat" data-v="${l}"><span class="flag">${FLAG[l]}</span><b class="${l==='ka'?'ge':''}">${esc({en:'English',ka:'ქართული',es:'Español'}[l])}</b></button>`).join('')}</div>
 <button class="btn ghost wide" data-a="have">I already have an account</button></div>`;
 const ui=wz.nat;const tt=k=>L[ui][k]??L.en[k];
 if(wz.step===2)return `<div class="wel"><button class="ib backb" data-a="wback" aria-label="${esc(tt('back'))}">${ico.back}</button><p class="q big ${ui==='ka'?'ge':''}">${esc(tt('iLearn'))}</p><div class="list">${LANGS.filter(l=>l!==ui).map(l=>`<button class="opt copt" data-a="tgt" data-v="${l}"><span class="flag">${FLAG[l]}</span><span><b class="${ui==='ka'?'ge':''}">${esc(LN[ui][l])}</b><span class="${ui==='ka'?'ge':''}">${esc(LFROM[ui][ui])}</span></span></button>`).join('')}</div></div>`;
 const dir=wz.nat+'-'+wz.tgt;
 return `<div class="wel"><button class="ib backb" data-a="wback" aria-label="${esc(tt('back'))}">${ico.back}</button><p class="q big ${ui==='ka'?'ge':''}">${fmt(tt('lvlQ'),{L:LN[ui][wz.tgt]})}</p><div class="list">${[1,2,3,4].map(l=>`<button class="opt copt lvl" data-a="wlvl" data-v="${l}"><span class="bars" aria-hidden="true">${[1,2,3,4].map(b=>`<i class="${b<=l?'f':''}"></i>`).join('')}</span><span><b class="${ui==='ka'?'ge':''}">${esc(tt('lvl'+l))}</b><span class="${ui==='ka'?'ge':''}">${esc(tt('lvl'+l+'s'))}</span></span></button>`).join('')}</div></div>`;
}
function vDone(){
 const r=lastRes||{xp:10,acc:100};
 return `<div class="fdone">${ico.trophy}<h1>${esc(t('done'))}</h1>${r.perfect?`<p style="margin:0;font-weight:800">${esc(t('perfect'))}</p>`:''}
 <div class="ds"><div class="dc" style="--c:var(--gold)"><p>${esc(t('xpE'))}</p><b>${ico.gem}+${r.xp}</b></div><div class="dc" style="--c:var(--ok)"><p>${esc(t('acc'))}</p><b>${r.acc}%</b></div><div class="dc" style="--c:var(--fire)"><p>${esc(t('streak'))}</p><b>${ico.fire}${streakNow()}</b></div></div>
 <button class="btn wide" data-a="donecont" autofocus>${esc(t('cont'))}</button></div>`;
}
function render(scrollCur){
 hideTip();
 document.documentElement.lang=N()==='ka'?'ka':N();
 if(view==='lesson'){renderLesson();return}
 if(view==='welcome'){app.innerHTML=vWelcome();return}
 if(view==='done'){app.innerHTML=vDone();return}
 app.innerHTML=header()+`<main>${view==='learn'?vLearn():view==='words'?vWords():vProfile()}</main>`+tabs();
 if(view==='learn'&&scrollCur){const c=$('.node.cur')||$('.nodew.c .node');if(c)c.scrollIntoView({block:'center'});else scrollTo(0,0)}
}
function softRender(force){
 if(view==='lesson'||view==='welcome')return;
 const a=document.activeElement;if(!force&&a&&a.tagName==='INPUT'&&a.value)return;
 const y=scrollY;render();scrollTo(0,y);
}
function levelSheet(dir){
 const ui=dir.split('-')[0];
 openSheet(`<h2 class="${ui==='ka'?'ge':''}">${fmt(t('lvlQ'),{L:LN[ui][dir.split('-')[1]]})}</h2><p class="muted">${esc(t('lvlNote'))}</p><div class="list">${levelOpts(dir)}</div>`);
}

/* ───────────── lesson engine ───────────── */
function openLesson(id){
 const les=lessons().find(l=>l.id===id);if(!les)return;
 if(S.run&&S.run.id===id&&S.run.dir===S.dir)run=S.run;
 else{const q=build(les);run={id,dir:S.dir,q,i:0,ok:0,wrong:0,base:q.length};S.run=run;save()}
 enteredLesson=true;view='lesson';go('lesson');
}
function renderLesson(){
 app.innerHTML=`<div class="les"><div class="ltop"><button class="ib" data-a="quit" aria-label="${esc(t('close'))}">${ico.x}</button><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i id="pb"></i></div></div><div class="lbody" id="lb"></div><div class="foot" id="ft"></div></div>`;
 progress();rEx(run.q[run.i]);
}
function progress(){const p=Math.min(100,Math.round(run.ok/run.base*100));const b=$('#pb');if(b){b.style.width=p+'%';b.parentNode.setAttribute('aria-valuenow',p)}}
const spkBtn=(text,lang)=>hasVoice(lang)?`<button class="spk" data-a="say" data-t="${esc(text)}" data-lg="${lang}" aria-label="Listen">${ico.spk}</button>`:'';
function bigWord(text,lang){
 return `<div class="big">${spkBtn(text,lang)}<div><b class="${lang==='ka'?'ge':''}" lang="${lang}">${esc(text)}</b>${lang==='ka'&&showTr()?`<small>${esc(tl(text))}</small>`:''}</div></div>`;
}
function sentence(text,lang,other){
 const words=text.split(' ').map(raw=>{const core=raw.replace(PUNCT,'');const g=gloss(core,lang,other);return g?`<button class="hw" data-a="hint" data-g="${esc(g)}">${esc(raw)}</button>`:`<span>${esc(raw)}</span>`}).join(' ');
 return `<div class="sent">${spkBtn(text,lang)}<div><p class="${lang==='ka'?'ge':''}" lang="${lang}">${words}</p>${lang==='ka'&&showTr()?`<small>${esc(tl(text))}</small>`:''}</div></div>`;
}
const optWord=(w,l,i)=>`<button class="opt" data-a="sel" data-v="${w.id}"><span><span class="${l==='ka'?'ge':''}" lang="${l}">${esc(wt(w,l))}</span>${l==='ka'&&showTr()?`<small class="tr">${esc(tl(w.ka[0]))}</small>`:''}</span><kbd>${i+1}</kbd></button>`;
function rEx(ex){
 X={};const tg=T(),nv=N(),lb=$('#lb');let h='';
 const opts=ex.opts?(ex.re?shuffle(ex.opts):ex.opts):null;
 if(ex.nw)h+=`<p class="nw">${esc(ex.t==='abc'?t('newLetter'):t('newWord'))}</p>`;
 if(ex.t==='pick'){
  const w=WORDS[ex.a];
  h+=`<h2>${fmt(t('pick'),{w:wt(w,nv)})}</h2><div class="cards">`+opts.map((id,i)=>{const o=WORDS[id];return `<button class="opt card" data-a="sel" data-v="${id}"><span class="emo">${o.emo}</span><b class="${tg==='ka'?'ge':''}" lang="${tg}">${esc(wt(o,tg))}</b>${tg==='ka'&&showTr()?`<small>${esc(tl(o.ka[0]))}</small>`:''}<kbd>${i+1}</kbd></button>`}).join('')+'</div>';
  X.check=()=>({ok:X.sel==ex.a,sol:wt(w,tg)});
  X.onSel=v=>say(wt(WORDS[v],tg),tg);
 }else if(ex.t==='mcT'){
  const w=WORDS[ex.a];
  h+=`<h2>${esc(t('mcT'))}</h2>`+bigWord(wt(w,tg),tg)+'<div class="list">'+opts.map((id,i)=>optWord(WORDS[id],nv,i)).join('')+'</div>';
  X.check=()=>({ok:X.sel==ex.a,sol:w[nv].join(', ')});
  X.auto=[wt(w,tg),tg];
 }else if(ex.t==='mcN'){
  const w=WORDS[ex.a];
  h+=`<h2>${fmt(t('mcN'),{w:wt(w,nv)})}</h2><div class="list">`+opts.map((id,i)=>optWord(WORDS[id],tg,i)).join('')+'</div>';
  X.check=()=>({ok:X.sel==ex.a,sol:wt(w,tg)});
  X.onSel=v=>say(wt(WORDS[v],tg),tg);
 }else if(ex.t==='match'||ex.t==='abcm'){
  const ids=ex.t==='match'?ex.ids:ex.ls;
  const lab=ex.t==='match'?[id=>wt(WORDS[id],tg),id=>wt(WORDS[id],nv)]:[id=>ALPHA[id][0],id=>ALPHA[id][1]];
  const lk=ex.t==='match'?tg:'ka',rk=ex.t==='match'?nv:'en';
  h+=`<h2>${esc(ex.t==='match'?t('match'):t('abcM'))}</h2><div class="mt"><div>`+shuffle(ids).map(id=>`<button class="opt mb" data-a="m" data-s="L" data-v="${id}"><span class="${lk==='ka'?'ge':''}" style="${ex.t==='abcm'?'font-size:28px':''}">${esc(lab[0](id))}</span></button>`).join('')+'</div><div>'+shuffle(ids).map(id=>`<button class="opt mb" data-a="m" data-s="R" data-v="${id}"><span class="${rk==='ka'?'ge':''}">${esc(lab[1](id))}</span></button>`).join('')+'</div></div>';
  X.match={n:ids.length,done:0,L:null,R:null,lk,abc:ex.t==='abcm'};X.noCheck=1;
 }else if(ex.t==='tiles'){
  const s=SENTS[ex.s],to=ex.to,from=to===tg?nv:tg;
  h+=`<h2>${esc(t('tiles'))}</h2>`+sentence(s[from][0],from,to)+`<div class="ans" id="ans" aria-live="polite"></div><div class="bank">`+ex.bank.map((tk,i)=>`<button class="tile ${to==='ka'?'ge':''}" data-a="tile" data-i="${i}" lang="${to}">${esc(tk)}</button>`).join('')+'</div>';
  X.picked=[];X.tiles=ex;X.from=from;
  X.check=()=>{const got=norm(X.picked.map(i=>ex.bank[i]).join(' '));if(s[to].some(a=>norm(a)===got))return {ok:true};if(to!=='ka'&&s[to].some(a=>strip(norm(a))===strip(got)))return {ok:true};return {ok:false,sol:s[to][0]}};
  if(from===tg)X.auto=[s[from][0],from];
 }else if(ex.t==='type'){
  const s=SENTS[ex.s],into=tg==='ka'?nv:tg,from=into===tg?nv:tg;
  h+=`<h2>${fmt(t('type'),{L:LIN[nv][into]})}</h2>`+sentence(s[from][0],from,into)+`<textarea id="ta" rows="3" placeholder="${esc(t('typeHere'))}" autocapitalize="sentences" autocomplete="off" autocorrect="off" spellcheck="false" lang="${into}" aria-label="${esc(t('typeHere'))}"></textarea>`;
  X.check=()=>{
   const v=norm($('#ta').value);let best=99,acc=false;
   for(const a of s[into]){const na=norm(a);if(v===na)return {ok:true};if(strip(v)===strip(na))acc=true;best=Math.min(best,lev(strip(v),strip(na)))}
   if(acc)return {ok:true,typo:true,accent:true,sol:s[into][0]};
   const tol=Math.max(1,Math.floor(v.length/14));if(v.length>3&&best<=tol)return {ok:true,typo:true,sol:s[into][0]};
   return {ok:false,sol:s[into][0]};
  };
  if(from===tg)X.auto=[s[from][0],from];
 }else if(ex.t==='abc'){
  const a=ALPHA[ex.l],hint=nv==='es'?a[3]:a[2];
  if(!ex.rev){h+=`<h2>${esc(t('abc'))}</h2><div class="letter ge">${a[0]}</div>${ex.nw?`<p class="sub">${esc(hint)}</p>`:''}<div class="list">`+opts.map((li,i)=>`<button class="opt" data-a="sel" data-v="${li}"><span>${esc(ALPHA[li][1])}</span><kbd>${i+1}</kbd></button>`).join('')+'</div>';X.auto=[a[0],'ka']}
  else h+=`<h2>${fmt(t('abcRev'),{s:a[1]})}</h2><p class="sub">${esc(hint)}</p><div class="cards c4">`+opts.map((li,i)=>`<button class="opt card" data-a="sel" data-v="${li}" style="min-height:104px"><b class="bigl">${ALPHA[li][0]}</b><kbd>${i+1}</kbd></button>`).join('')+'</div>';
  X.check=()=>({ok:X.sel==ex.l,sol:`${a[0]} = ${a[1]}`,note:hint});
 }else if(ex.t==='read'){
  const w=WORDS[ex.w];
  h+=`<h2>${esc(t('read'))}</h2><div class="letter ge word">${esc(w.ka[0])}</div><div class="list">`+opts.map((id,i)=>`<button class="opt" data-a="sel" data-v="${id}"><span>${esc(tl(WORDS[id].ka[0]))}</span><kbd>${i+1}</kbd></button>`).join('')+'</div>';
  X.check=()=>({ok:X.sel==ex.w,sol:tl(w.ka[0]),note:`${w.ka[0]} ${t('means')} “${w[nv][0]}”`,noTr:1});
 }
 lb.innerHTML=h;lb.classList.remove('locked');lb.scrollTop=0;
 foot('idle');
 if(X.auto){const au=X.auto;setTimeout(()=>say(au[0],au[1]),250)}
 const ta=$('#ta');if(ta){ta.addEventListener('input',()=>setReady(ta.value.trim().length>0));if(matchMedia('(hover:hover)').matches)ta.focus()}
}
function setReady(on){const c=$('#chk');if(c)c.disabled=!on}
function foot(state,r){
 const ft=$('#ft');ft.className='foot'+(state==='ok'?' ok':state==='bad'?' bad':'');
 if(state==='idle'){ft.innerHTML=`<div class="fin"><button class="btn ghost" data-a="skip">${esc(t('skip'))}</button>${X.noCheck?'':`<button class="btn" id="chk" data-a="check" disabled>${esc(t('check'))}</button>`}</div>`;return}
 const title=r.ok?(r.accent?t('accent'):r.typo?t('typo'):rnd(t('praise'))):t('sol');
 const body=(r.ok&&!r.typo)?'':(r.sol||'');
 ft.innerHTML=`<div class="fin" role="status"><div class="fbm"><span class="fic">${r.ok?ico.ok:ico.no}</span><div><b>${esc(title)}</b>${body?`<p class="${isKa(body)?'ge':''}">${esc(body)}${isKa(body)&&showTr()&&!r.noTr?`<small>${esc(tl(body))}</small>`:''}</p>`:''}${r.note?`<p class="note">${esc(r.note)}</p>`:''}</div></div><button class="btn ${r.ok?'g':'r'}" id="cont" data-a="cont">${esc(t('cont'))}</button></div>`;
 $('#cont').focus({preventScroll:true});
}
function resolve(r){
 if(X.done)return;X.done=true;hideTip();
 $('#lb').classList.add('locked');
 const ex=run.q[run.i];
 if(r.ok){run.ok++;sfx(1)}else{run.wrong++;sfx(0);if(!ex.re){const c=Object.assign({},ex,{re:1,nw:0});if(c.t==='tiles')c.bank=shuffle(c.bank);run.q.push(c)}}
 save();progress();foot(r.ok?'ok':'bad',r);
}
function cont(){run.i++;save();if(run.i>=run.q.length)return finish();rEx(run.q[run.i])}
function finish(){
 const P=prog();P.done[run.id]=1;
 const xp=10+(run.wrong===0?5:0),d=today();S.xp+=xp;
 if(S.dxp.d!==d)S.dxp={d,x:0};S.dxp.x+=xp;
 if(S.last!==d){S.streak=(S.last&&dayDiff(S.last,d)===1)?S.streak+1:1;S.last=d}
 lastRes={xp,acc:Math.round(run.base/(run.base+run.wrong)*100),perfect:run.wrong===0};
 S.run=null;run=null;save();sfx(2);view='done';go('done',true);
}
function mTap(b){
 const M=X.match;if(!M||X.done||b.classList.contains('gone'))return;
 const s=b.dataset.s;$$(`#lb .mb[data-s="${s}"]`).forEach(x=>x.classList.remove('on'));b.classList.add('on');M[s]=b;
 const lang=s==='L'?M.lk:(M.abc?null:N());if(lang)say(b.textContent,lang);
 if(M.L&&M.R){const a=M.L,c=M.R;M.L=M.R=null;
  if(a.dataset.v===c.dataset.v){[a,c].forEach(x=>{x.classList.remove('on');x.classList.add('good');setTimeout(()=>{x.classList.add('gone');x.disabled=true},300)});sfx(1);if(++M.done===M.n)setTimeout(()=>{run.wrong+=M.miss||0;resolve({ok:true})},450)}
  else{[a,c].forEach(x=>{x.classList.remove('on');x.classList.add('badf');setTimeout(()=>x.classList.remove('badf'),450)});sfx(0);M.miss=(M.miss||0)+1}}
}
function drawAns(){
 const ex=X.tiles,to=ex.to,ans=$('#ans');
 ans.innerHTML=X.picked.map((i,k)=>`<button class="tile ${to==='ka'?'ge':''}" data-a="untile" data-k="${k}" lang="${to}">${esc(ex.bank[i])}</button>`).join('');
 $$('#lb .bank .tile').forEach((b,i)=>b.classList.toggle('used',X.picked.includes(i)));
 setReady(X.picked.length>0);
}

/* ───────────── events ───────────── */
document.addEventListener('click',e=>{
 if(e.target===sheet){closeSheet();return}
 const b=e.target.closest('[data-a]');
 if(!b){hideTip();return}
 const a=b.dataset.a,v=b.dataset.v;
 if(a!=='hint')hideTip();
 switch(a){
 case 'tab':closeSheet();go(v);break;
 case 'open':openLesson(v);break;
 case 'locked':showTip(b,t('locked'),2600);break;
 case 'guide':{const u=UNITS[v],tg=T(),nv=N(),tip=nv==='en'&&u.tip?u.tip[tg]:'';openSheet(`<h2 class="${nv==='ka'?'ge':''}">${esc(unitName(u,nv))}</h2>${tip?`<p class="tipp">${esc(tip)}</p>`:''}${u.abc?'<div class="ag">'+ALPHA.map(a=>`<button class="ac" data-a="say" data-t="${a[0]}" data-lg="ka" title="${esc(nv==='es'?a[3]:a[2])}"><b>${a[0]}</b><span>${esc(a[1])}</span></button>`).join('')+'</div>':u.w.map(id=>wordRow(WORDS[id])).join('')}<button class="btn wide" data-a="close" style="margin-top:16px">${esc(t('close'))}</button>`);break}
 case 'close':closeSheet();break;
 case 'fs':{const d=document,el=d.documentElement;
  if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d);break}
  const rq=el.requestFullscreen||el.webkitRequestFullscreen;
  const help=()=>openSheet(`<h2>${esc(t('fsTitle'))}</h2><p class="tipp">${esc(t('fsIOS'))}</p><button class="btn wide" data-a="close">${esc(t('close'))}</button>`);
  if(rq){try{const p=rq.call(el);if(p&&p.catch)p.catch(help)}catch(err){help()}}else help();break}
 case 'dir':{if(S.dir===v)break;S.dir=v;save();render();const P=prog();if(!P.lvl&&!Object.keys(P.done).length)levelSheet(v);break}
 case 'lvl':applyLevel(+v);closeSheet();if(view==='profile')render();else go('learn');break;
 case 'unlock':{const P=prog();P.all=!P.all;save();render();break}
 case 'nat':wz.nat=v;wz.step=2;render();scrollTo(0,0);break;
 case 'tgt':wz.tgt=v;wz.step=3;render();scrollTo(0,0);break;
 case 'wback':wz.step=Math.max(1,wz.step-1);render();break;
 case 'wlvl':S.dir=wz.nat+'-'+wz.tgt;applyLevel(+v);S.seen=true;save();view='learn';if(location.hash==='#learn')route();else go('learn',true);break;
 case 'have':S.seen=true;save();go('profile',true);setTimeout(()=>{const em=$('#em');if(em)em.focus()},80);break;
 case 'toggle':S[v]=!S[v];save();render();break;
 case 'reset':openSheet(`<h2>${esc(t('resetQ'))}</h2><p>${esc(t('resetT'))}</p><div class="two"><button class="btn ghost" data-a="close">${esc(t('cancel'))}</button><button class="btn r" data-a="resetYes">${esc(t('resetYes'))}</button></div>`);break;
 case 'resetYes':{const P=prog();P.done={};if(S.run&&S.run.dir===S.dir)S.run=null;save();closeSheet();render();break}
 case 'signin':doAuth('in');break;
 case 'signup':doAuth('up');break;
 case 'signout':if(cloud)cloud.AU.signOut(cloud.auth);break;
 case 'say':say(b.dataset.t,b.dataset.lg);break;
 case 'hint':showTip(b,b.dataset.g);break;
 case 'sel':if(X.done)break;$$('#lb .opt[data-a="sel"]').forEach(x=>x.classList.remove('on'));b.classList.add('on');X.sel=v;setReady(true);X.onSel&&X.onSel(v);break;
 case 'm':mTap(b);break;
 case 'tile':{if(X.done)break;const i=+b.dataset.i;if(X.picked.includes(i))break;X.picked.push(i);drawAns();const ex=X.tiles,last=$('#ans').lastElementChild;say(ex.bank[i],ex.to);const g=gloss(ex.bank[i],ex.to,X.from);if(last&&g)showTip(last,g,1800);break}
 case 'untile':if(X.done)break;X.picked.splice(+b.dataset.k,1);drawAns();break;
 case 'check':if(X.check&&!b.disabled)resolve(X.check());break;
 case 'skip':{const r=X.check?X.check():{};r.ok=false;r.typo=false;r.accent=false;resolve(r);break}
 case 'cont':cont();break;
 case 'quit':openSheet(`<h2>${esc(t('quitQ'))}</h2><p>${esc(t('quitT'))}</p><div class="two"><button class="btn" data-a="close">${esc(t('keep'))}</button><button class="btn ghost" data-a="quitYes">${esc(t('quit'))}</button></div>`);break;
 case 'quitYes':closeSheet();if(X.done&&run){run.i++;if(run.i>=run.q.length){finish();break}}save();if(enteredLesson&&history.length>1)history.back();else go('learn',true);break;
 case 'donecont':lastRes=null;go('learn',true);break;
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!sheet.hidden){closeSheet();return}
 if(view!=='lesson'||!sheet.hidden)return;
 const ae=document.activeElement;
 if(e.key==='Enter'&&!e.shiftKey){if(ae&&ae.tagName==='BUTTON')return;const c=$('#cont')||$('#chk');if(c&&!c.disabled){e.preventDefault();c.click()}return}
 if(/^[1-9]$/.test(e.key)&&!(ae&&ae.tagName==='TEXTAREA')){const o=$$('#lb .opt[data-a="sel"]')[+e.key-1];if(o)o.click()}
});
document.addEventListener('input',e=>{
 if(e.target.id!=='q')return;const q=e.target.value.trim().toLowerCase();
 $$('.wr[data-k]').forEach(r=>{r.hidden=q&&!r.dataset.k.includes(q)});
 $$('.wu').forEach(u=>{const any=[...u.querySelectorAll('.wr[data-k]')].some(r=>!r.hidden);u.hidden=!any;const d=u.querySelector('details');if(d&&q)d.open=true});
});
addEventListener('scroll',hideTip,{passive:true});

if(location.hash==='#lesson'||location.hash==='#done')location.replace('#learn');
route();
initCloud();
}
