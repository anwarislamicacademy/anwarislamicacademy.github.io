
const themeBtn=window.__aoisInline?null:document.querySelector('.theme-btn');
try{if(localStorage.getItem('aois-theme')==='dark')document.documentElement.dataset.theme='dark';}catch(e){}
if(themeBtn)themeBtn.addEventListener('click',()=>{const dark=document.documentElement.dataset.theme!=='dark';
document.documentElement.dataset.theme=dark?'dark':'light';themeBtn.textContent=dark?'☀️':'🌙';
try{localStorage.setItem('aois-theme',dark?'dark':'light');}catch(e){}});
const b=window.__aoisInline?null:document.querySelector('.burger'),m=document.querySelector('.menu');
if(b&&m){b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});}
const form=document.querySelector('#admission-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);
const lines=['Assalamu alaikum, I want to book a free trial class.','Full Name: '+(d.get('name')||''),'Email: '+(d.get('email')||''),'WhatsApp: '+(d.get('whatsapp')||''),'Age: '+(d.get('age')||''),'Country: '+(d.get('country')||''),'Course of Interest: '+(d.get('course')||''),'Message / Preferred Timings: '+(d.get('experience')||'')];
const text=encodeURIComponent(lines.join('\n'));
window.open(`https://wa.me/923407238675?text=${text}`,'_blank');});}
const LETTER_AUDIO={"ا": "alif", "ب": "ba", "ت": "ta", "ث": "tha", "ج": "jeem", "ح": "ha", "خ": "kha", "د": "dal", "ذ": "dhal", "ر": "ra", "ز": "zay", "س": "seen", "ش": "sheen", "ص": "sad", "ض": "dad", "ط": "tta", "ظ": "zha", "ع": "ain", "غ": "ghain", "ف": "fa", "ق": "qaf", "ك": "kaf", "ل": "lam", "م": "meem", "ن": "noon", "ه": "haa", "و": "waw", "ء": "hamzah", "ي": "ya"};let _letterAudio=null;
document.querySelectorAll('[data-say]').forEach(el=>el.addEventListener('click',()=>{
document.querySelectorAll('.letter.playing').forEach(x=>x.classList.remove('playing'));el.classList.add('playing');
const ln=document.querySelector('#letter-name');if(ln&&el.dataset.name)ln.textContent=el.dataset.say+' — '+el.dataset.name;
try{const f=LETTER_AUDIO[el.dataset.say];if(f){if(_letterAudio)_letterAudio.pause();_letterAudio=new Audio('audio/letters/'+f+'.mp3');_letterAudio.play();}}catch(e){}
setTimeout(()=>el.classList.remove('playing'),900);}));
const quiz=document.querySelector('#quiz');
if(quiz){let score=0,answered=0;const total=quiz.querySelectorAll('.quiz-q').length;
quiz.querySelectorAll('button[data-correct]').forEach(btn=>btn.addEventListener('click',()=>{
const q=btn.closest('.quiz-q');if(q.dataset.done)return;q.dataset.done=1;answered++;
if(btn.dataset.correct==='1'){score++;btn.style.background='#0a7a57';btn.style.color='#fff';}
else{btn.style.background='#b3261e';btn.style.color='#fff';const right=q.querySelector('[data-correct="1"]');right.style.background='#0a7a57';right.style.color='#fff';}
if(answered===total)document.querySelector('#quiz-result').textContent=`Your score: ${score} / ${total}. Keep practising with a teacher for correct recitation.`;}));}

const mf=document.querySelector('#message-form');
if(mf){mf.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(mf);
window.location.href='mailto:anwaronlineislamicstudies@gmail.com?subject='+encodeURIComponent('Message from '+(d.get('mname')||''))+'&body='+encodeURIComponent(d.get('message')||'');});}
// Sensor ripple on every tap
document.addEventListener('pointerdown',e=>{const el=e.target.closest('.btn,nav.menu a,.burger,.theme-btn,.chip');
if(!el)return;const r=el.getBoundingClientRect(),d=Math.max(r.width,r.height);
const s=document.createElement('span');s.className='ripple';
s.style.width=s.style.height=d+'px';s.style.left=(e.clientX-r.left-d/2)+'px';s.style.top=(e.clientY-r.top-d/2)+'px';
el.appendChild(s);setTimeout(()=>s.remove(),550);});
// Close small menu on link tap / outside tap
if(b&&m){m.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{m.classList.remove('open');b.setAttribute('aria-expanded','false')}));
document.addEventListener('pointerdown',e=>{if(m.classList.contains('open')&&!e.target.closest('header')){m.classList.remove('open');b.setAttribute('aria-expanded','false')}});}
// Moving home banner carousel (lightweight, pauses on touch/hover)
const car=window.__aoisInline?null:document.querySelector('.carousel');
if(car){const track=car.querySelector('.car-track'),slides=track.children.length,dots=[...car.querySelectorAll('.car-dot')];
let i=0,timer;const go=n=>{i=(n+slides)%slides;track.style.transform=`translateX(-${i*100}%)`;dots.forEach((d,k)=>d.classList.toggle('on',k===i))};
const play=()=>{clearInterval(timer);timer=setInterval(()=>go(i+1),4000)};
dots.forEach((d,k)=>d.addEventListener('click',()=>{go(k);play()}));
['pointerdown','mouseenter'].forEach(ev=>car.addEventListener(ev,()=>clearInterval(timer)));
['pointerup','mouseleave'].forEach(ev=>car.addEventListener(ev,play));
let sx=null;car.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
car.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;
if(Math.abs(dx)>40)go(i+(dx<0?1:-1));sx=null;play()},{passive:true});
go(0);play();}
// Gentle scroll reveal: banners/cards open slowly as user scrolls
(function(){if(window.__aoisInline)return;const els=document.querySelectorAll('.course-block,.card,.step,.pillar,.qari,.contact-card,details,.page-banner,.trial-form');
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
els.forEach(el=>el.classList.add('reveal'));
const show=el=>el.classList.add('in');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){show(e.target);io.unobserve(e.target)}}),{threshold:0,rootMargin:'0px 0px 220px 0px'});
els.forEach(el=>io.observe(el));
const check=()=>els.forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight+80&&r.bottom>0)show(el)});
addEventListener('scroll',check,{passive:true});addEventListener('resize',check);
setTimeout(check,300);setTimeout(check,1200);
setTimeout(()=>els.forEach(show),8000);})();

